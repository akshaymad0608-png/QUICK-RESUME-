import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResumePage } from './TemplateCard';
import { sampleLayout, sampleToResume, type ResumeSample } from '../data/samples';

/* A complete sample resume. Opening it loads the text into the builder. */
export const SampleCard: FC<{ sample: ResumeSample }> = ({ sample }) => {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);
  const data = useMemo(() => sampleToResume(sample), [sample]);
  const href = `/build?sample=${sample.id}`;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const size = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    size.observe(el);
    // Draw the page only when it is about to be seen, like the template cards.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(el);
    return () => { size.disconnect(); io.disconnect(); };
  }, []);

  return (
    <article className="bg-card border border-line rounded-2xl overflow-hidden flex flex-col hover:shadow-lift transition-shadow">
      <Link to={href} tabIndex={-1} aria-hidden="true" className="block bg-pine-tint px-4 pt-4">
        <div ref={box} className="relative h-[300px] overflow-hidden bg-white rounded-t-md shadow-card">
          {visible && width > 0 && (
            <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${width / 794})` }}>
              <ResumePage layout={sampleLayout(sample)} data={data} />
            </div>
          )}
        </div>
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-[17px] font-bold text-ink">{sample.title}</h3>
        <p className="text-[14px] text-mist mt-1 mb-4 flex-1">{sample.text}</p>
        <Link to={href} className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-pine text-white rounded-full text-sm font-bold hover:bg-pine-deep transition-colors">
          Edit this sample <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <a href={sample.guide.href} className="mt-3 py-1 text-center text-[13px] font-semibold text-pine-deep underline">{sample.guide.label}</a>
      </div>
    </article>
  );
};
