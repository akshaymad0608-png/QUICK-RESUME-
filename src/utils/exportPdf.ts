import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const A4_W = 794;   // px @96dpi
const A4_H = 1123;

/** Wait until every <img> inside the node has finished loading (or errored). */
const waitForImages = (node: HTMLElement) =>
  Promise.all(
    Array.from(node.querySelectorAll('img')).map(img => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>(resolve => {
        img.addEventListener('load', () => resolve(), { once: true });
        img.addEventListener('error', () => resolve(), { once: true });
        setTimeout(resolve, 5000);
      });
    }),
  );

/**
 * Convert every <img> to an inline data-URL so cross-origin photos
 * (Unsplash / Google / Firebase avatars) can never taint or drop out
 * of the canvas. Falls back silently if fetch fails.
 */
const inlineImages = async (node: HTMLElement) => {
  const imgs = Array.from(node.querySelectorAll('img'));
  await Promise.all(imgs.map(async img => {
    const src = img.getAttribute('src') || '';
    if (!src || src.startsWith('data:')) return;
    try {
      const res = await fetch(src, { mode: 'cors' });
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      const dataUrl: string = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result as string);
        r.onerror = reject;
        r.readAsDataURL(blob);
      });
      img.src = dataUrl;
    } catch {
      // CORS-blocked image: hide it rather than risk a tainted/blank canvas.
      img.style.visibility = 'hidden';
    }
  }));
};

/**
 * Detect an all-white (blank) capture.
 *
 * The old check read five single pixel rows of the full-size canvas. On a
 * resume where those rows fell between lines of text (sparse or short
 * resumes, tag lists, wide margins) it saw only white, called a good capture
 * "blank", threw it away and reported "PDF Generation failed".
 *
 * This shrinks the whole canvas to a small thumbnail first, which averages
 * ink from every row into visible grey, then looks for any non-white pixel.
 * A truly blank capture stays pure white and still counts as blank.
 */
const canvasLooksBlank = (canvas: HTMLCanvasElement): boolean => {
  if (canvas.width === 0 || canvas.height === 0) return true;
  const w = Math.min(240, canvas.width);
  const h = Math.max(1, Math.round((canvas.height * w) / canvas.width));
  const small = document.createElement('canvas');
  small.width = w;
  small.height = h;
  const ctx = small.getContext('2d', { willReadFrequently: true });
  if (!ctx) return true;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(canvas, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);
  let ink = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) ink++;
  }
  return ink < 8;
};

const capture = (node: HTMLElement, height: number) =>
  html2canvas(node, {
    scale: 2,
    useCORS: true,
    allowTaint: false,
    logging: false,
    backgroundColor: '#ffffff',
    imageTimeout: 8000,
    width: A4_W,
    // Must be a real desktop width. 834 (A4 + 40) makes current Chrome collapse the
    // cloned layout: the capture comes out blank or with every line of text piled
    // into the top-left corner. 1280 also keeps the lg: breakpoint on, so the PDF
    // looks the same whatever size window the export is started from.
    windowWidth: 1280,
    height,
    scrollX: 0,
    scrollY: 0,
  });

/**
 * Last-resort exporter: opens the browser's own print dialog with the resume
 * laid out on A4 pages. The browser's print engine renders everything the
 * screen can render, so this can never come out blank — the user just
 * chooses "Save as PDF" as the destination.
 */
const printFallback = (element: HTMLElement): Promise<void> =>
  new Promise(resolve => {
    const iframe = document.createElement('iframe');
    Object.assign(iframe.style, { position: 'fixed', right: '0', bottom: '0', width: '0', height: '0', border: '0' });
    document.body.appendChild(iframe);

    const doc = iframe.contentDocument!;
    doc.open();
    doc.write('<!DOCTYPE html><html><head><meta charset="utf-8"></head><body></body></html>');
    doc.close();

    // Copy every stylesheet + inline style block so the clone looks identical.
    document.querySelectorAll('link[rel="stylesheet"], style').forEach(node => {
      doc.head.appendChild(node.cloneNode(true));
    });
    const pageCss = doc.createElement('style');
    pageCss.textContent = `
      @page { size: A4; margin: 0; }
      html, body { margin: 0; padding: 0; background: #fff; }
      body > * { width: 794px !important; }
    `;
    doc.head.appendChild(pageCss);
    doc.body.appendChild(element.cloneNode(true));

    const done = () => {
      setTimeout(() => { iframe.remove(); resolve(); }, 500);
    };
    iframe.contentWindow!.addEventListener('afterprint', done, { once: true });

    // Give cloned stylesheets/fonts a moment to apply, then print.
    setTimeout(() => {
      try {
        iframe.contentWindow!.focus();
        iframe.contentWindow!.print();
      } finally {
        // In browsers that don't fire afterprint reliably, clean up anyway.
        setTimeout(done, 60000);
      }
    }, 600);
  });

export type PdfExportResult = 'downloaded' | 'print-dialog';

/**
 * Renders a resume DOM element to a crisp, multi-page A4 PDF.
 * `element` MUST be an unscaled, unclipped node (the hidden print node),
 * 794px wide, mounted in the document.
 * Returns 'downloaded' when the PDF was saved directly, or 'print-dialog'
 * when the browser print dialog was used as a fallback.
 */
export async function exportElementToPdf(element: HTMLElement, fileName: string, returnBlobUrl?: boolean): Promise<PdfExportResult | string> {
  // 1. Make sure fonts and images are fully ready before painting.
  if (document.fonts?.ready) {
    try { await document.fonts.ready; } catch { /* non-fatal */ }
  }
  await inlineImages(element);
  await waitForImages(element);
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

  const contentHeight = Math.max(A4_H, element.scrollHeight);

  // 2. Capture. If it comes out blank, retry once without photos,
  //    then fall back to the browser's print engine (never blank).
  let canvas: HTMLCanvasElement | null = null;
  let failure: unknown = null;
  try {
    canvas = await capture(element, contentHeight);
    if (canvasLooksBlank(canvas)) {
      element.querySelectorAll('img').forEach(img => { img.style.display = 'none'; });
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      canvas = await capture(element, contentHeight);
      element.querySelectorAll('img').forEach(img => { img.style.display = ''; });
      if (canvasLooksBlank(canvas)) {
        canvas = null;
        failure = new Error('capture looked blank after retry');
      }
    }
  } catch (err) {
    canvas = null;
    failure = err;
  }

  if (!canvas) {
    if (returnBlobUrl) {
      // Keep the real reason: the toast is generic, so the console is the only
      // place a user can copy a useful error from.
      const reason = failure instanceof Error ? failure.message : String(failure ?? 'unknown');
      console.error('[PDF] capture failed:', failure);
      throw new Error(`PDF Generation failed: ${reason}`);
    }
    await printFallback(element);
    return 'print-dialog';
  }

  // 3. Slice the tall canvas into A4 pages.
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const pxPerPage = (canvas.width * pageH) / pageW;
  const totalPages = Math.max(1, Math.ceil(canvas.height / pxPerPage));

  for (let page = 0; page < totalPages; page++) {
    const sliceHeight = Math.min(pxPerPage, canvas.height - page * pxPerPage);
    if (page > 0 && sliceHeight <= pxPerPage * 0.01) break; // skip sliver page

    const pageCanvas = document.createElement('canvas');
    pageCanvas.width = canvas.width;
    pageCanvas.height = Math.ceil(pxPerPage);
    const ctx = pageCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
      ctx.drawImage(canvas, 0, page * pxPerPage, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight);
    }

    if (page > 0) pdf.addPage();
    pdf.addImage(pageCanvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, pageW, pageH);
  }

  if (returnBlobUrl) {
    return String(pdf.output('bloburl'));
  }

  pdf.save(fileName);
  return 'downloaded';
}
