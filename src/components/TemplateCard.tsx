import { FC, useState, useRef, useEffect } from 'react';
import { TemplateData } from '../data/templates';
import type { ResumeData } from '../types';
import { buildPreviewData, previewShowsPhoto } from '../data/templatePreviews';
import Classic from './templates/Classic';
import Modern from './templates/Modern';
import Minimal from './templates/Minimal';
import Executive from './templates/Executive';
import TwoColumn from './templates/TwoColumn';
import Sidebar from './templates/Sidebar';
import Timeline from './templates/Timeline';
import Creative from './templates/Creative';

/* `template` is optional: the card passes it so the preview uses a role-matched
   sample persona; the homepage and builder pass only a layout and get the
   general one. */
export const ActualResume: FC<{ layout: string; color: string; template?: TemplateData }> = ({ layout, color, template }) => {
  const data = buildPreviewData(template ?? { id: 'preview', layout, category: 'Professional' } as TemplateData, color);
  return <ResumePage layout={layout} data={data} />;
};

/* One A4 page of a resume, drawn in the given layout. */
export const ResumePage: FC<{ layout: string; data: ResumeData }> = ({ layout, data }) => {
  return (
    <div style={{ width: "794px", minWidth: "794px", height: "1123px", minHeight: "1123px" }} className="bg-white overflow-hidden text-left relative pointer-events-none">
       {layout === 'modern' && <Modern data={data} />}
       {layout === 'minimal' && <Minimal data={data} />}
       {layout === 'executive' && <Executive data={data} />}
       {layout === 'two-column' && <TwoColumn data={data} />}
       {layout === 'sidebar' && <Sidebar data={data} />}
       {layout === 'timeline' && <Timeline data={data} />}
       {layout === 'creative' && <Creative data={data} />}
       {(layout === 'classic' || !['modern','minimal','executive','two-column','sidebar','timeline','creative'].includes(layout)) && <Classic data={data} />}
    </div>
  );
};

const LAYOUT_LABEL: Record<string, string> = {
  classic: 'Single column',
  modern: 'Single column',
  minimal: 'Single column',
  executive: 'Single column',
  'two-column': 'Two column',
  sidebar: 'Sidebar',
  creative: 'Creative',
  timeline: 'Timeline',
};

/* Accent swatches offered on every card */
const SWATCHES = ['#171D2F', '#5B3DF5', '#1D4ED8', '#0F766E', '#B91C1C', '#EA580C'];

/* Default accent per template, so the "Colorful" templates open as different
   colours instead of all starting blue. Anything not listed falls back to the
   category default below. */
const DEFAULT_COLOR_BY_ID: Record<string, string> = {
  'pro-blue': '#1D4ED8',
  'modern-orange': '#EA580C',
  'sky-blue-minimal': '#0284C7',
  'creative-red': '#B91C1C',
  'creative-pink': '#DB2777',
  'colorful-teal': '#0F766E',
  'colorful-emerald': '#047857',
  'colorful-purple': '#6D28D9',
  'colorful-navy': '#1E3A8A',
  'colorful-gold': '#A16207',
  'layout-darkhead': '#171D2F',
  'layout-gradient': '#7C3AED',
  'general-grey': '#475569',
  'twocol-dark': '#171D2F',
};

const defaultColorFor = (template: TemplateData): string => {
  const byId = DEFAULT_COLOR_BY_ID[template.id];
  if (byId) return byId;
  if (template.id.includes('blue')) return '#1D4ED8';
  if (template.id.includes('red')) return '#B91C1C';
  if (template.id.includes('black')) return '#171D2F';
  switch (template.category) {
    case 'Colorful': return '#1D4ED8';
    case 'Creative':
    case 'Designer': return '#7C3AED';
    case 'Developer': return '#3A4FD8';
    case 'Healthcare': return '#0F766E';
    case 'Marketing': return '#B91C1C';
    case 'Teacher': return '#0F766E';
    case 'Engineering': return '#1D4ED8';
    default: return '#171D2F';
  }
};

export const ResumeTemplateCard: FC<{
  template: TemplateData;
  onSelect?: (id: string, color?: string) => void;
}> = ({ template, onSelect }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.1);
  const [visible, setVisible] = useState(false); // lazy-mount heavy preview
  const [activeColor, setActiveColor] = useState(() => defaultColorFor(template));

  useEffect(() => {
    setActiveColor(defaultColorFor(template));
  }, [template]);

  /* Only mount the full resume DOM when the card scrolls near the viewport.
     Rendering 60 previews at once made the templates page crawl. */
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setVisible(true)),
      { rootMargin: '400px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const obs = new ResizeObserver((entries) => {
      for (const e of entries) {
        const { width, height } = e.contentRect;
        setScale(Math.min(width / 794, height / 1123));
      }
    });
    if (wrapperRef.current) obs.observe(wrapperRef.current);
    return () => obs.disconnect();
  }, []);

  const handleSelect = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (onSelect) onSelect(template.id, activeColor);
  };

  return (
    <div className="flex flex-col group h-full">
      {/* Preview */}
      <div
        ref={wrapperRef}
        className="w-full bg-pine-tint rounded-2xl p-5 sm:p-7 flex justify-center items-center h-[400px] sm:h-[460px] relative overflow-hidden cursor-pointer ring-1 ring-transparent group-hover:ring-seal/40 group-hover:shadow-lift transition-all duration-300"
        onClick={handleSelect}
      >
        <div
          style={{ width: `${794 * scale}px`, height: `${1123 * scale}px` }}
          className="bg-white shadow-lg rounded-md shrink-0 relative group-hover:scale-[1.03] transition-transform duration-500 origin-center overflow-hidden"
        >
          {visible ? (
            <div className="origin-top-left absolute top-0 left-0" style={{ transform: `scale(${scale})`, width: "794px", height: "1123px" }}>
              <ActualResume layout={template.layout} color={activeColor} template={template} />
            </div>
          ) : (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-b from-white to-pine-tint" aria-hidden="true" />
          )}
        </div>

        {/* Hover action */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-5 pointer-events-none">
          <button
            className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 bg-white hover:bg-pine-tint text-ink rounded-full px-6 py-2.5 text-sm font-bold shadow-lift translate-y-3 group-hover:translate-y-0 transition-all duration-300 pointer-events-auto"
            onClick={handleSelect}
          >
            Use this template
          </button>
        </div>

        {/* Badges: layout type, plus Photo where the layout carries a profile picture */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {LAYOUT_LABEL[template.layout] && (
            <span className="text-[11px] font-bold bg-white/95 text-ink px-2.5 py-1 rounded-full shadow-sm">{LAYOUT_LABEL[template.layout]}</span>
          )}
          {previewShowsPhoto(template) && (
            <span className="text-[11px] font-bold bg-ink text-white px-2.5 py-1 rounded-full">Photo</span>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="pt-4 px-1 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[17px] font-bold text-ink leading-snug">{template.name}</h3>
            <p className="text-[13px] text-mist mt-0.5 line-clamp-2">{template.description}</p>
          </div>
          <span className="text-[12px] font-semibold text-seal-deep bg-seal-tint rounded-full px-3 py-1 whitespace-nowrap mt-0.5">{template.category}</span>
        </div>

        <div className="flex justify-between items-center mt-auto pt-1">
          <div className="flex gap-4" role="group" aria-label="Accent color">
            {SWATCHES.map(c => (
              <button
                key={c}
                onClick={(e) => { e.stopPropagation(); setActiveColor(c); }}
                aria-label={`Accent ${c}`}
                aria-pressed={activeColor === c}
                className={`relative w-7 h-7 rounded-full transition-transform ring-offset-2 after:content-[''] after:absolute after:-inset-2 ${activeColor === c ? 'ring-2 ring-ink scale-110' : 'hover:scale-110'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <span className="text-[12px] font-medium text-mist">PDF · Word</span>
        </div>
      </div>
    </div>
  );
};

export const TemplateCard = ResumeTemplateCard;
