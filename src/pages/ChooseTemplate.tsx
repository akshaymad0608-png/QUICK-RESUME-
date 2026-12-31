import { useState, useMemo, useCallback } from 'react';
import { Seo } from '../components/Seo';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { TemplateCard } from '../components/TemplateCard';
import { SampleCard } from '../components/SampleCard';
import { RESUME_SAMPLES } from '../data/samples';
import { TEMPLATES } from '../data/templates';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Search, LayoutTemplate, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

/* Categories grouped so 21 chips don't overwhelm — especially on mobile */
const CATEGORY_GROUPS: { label: string; items: string[] }[] = [
  { label: 'Popular', items: ['All', 'ATS Friendly', 'Professional', 'Modern', 'Minimal'] },
  { label: 'Career stage', items: ['Fresher', 'Student', 'Executive', 'Corporate'] },
  { label: 'By role', items: ['Developer', 'Designer', 'Engineering', 'Marketing', 'Healthcare', 'Finance', 'Teacher'] },
  { label: 'By style', items: ['Creative', 'Colorful', 'Two Column', 'Infographic', 'Google Docs Style'] },
];

const ALL_CATEGORIES = CATEGORY_GROUPS.flatMap(g => g.items);

/* Layout filter: what the page looks like, independent of role. */
const LAYOUT_FILTERS: { id: string; label: string; layouts: string[] }[] = [
  { id: 'any', label: 'Any layout', layouts: [] },
  { id: 'single', label: 'Single column', layouts: ['classic', 'modern', 'minimal', 'executive'] },
  { id: 'two-column', label: 'Two column', layouts: ['two-column', 'sidebar'] },
  { id: 'creative', label: 'Creative', layouts: ['creative'] },
  { id: 'timeline', label: 'Timeline', layouts: ['timeline'] },
];

/* Shortcuts for the three questions people actually arrive with. */
const QUICK_PICKS: { title: string; text: string; category: string; layout?: string }[] = [
  { title: 'First job or internship', text: 'Education, projects and skills first.', category: 'Fresher' },
  { title: 'Applying through a portal', text: 'Plain single-column layouts that parse cleanly.', category: 'ATS Friendly' },
  { title: 'Senior or experienced role', text: 'Summary first, then results by role.', category: 'Executive' },
  { title: 'Design or creative work', text: 'More personality, with room for a portfolio link.', category: 'Designer' },
];

const FAQS: { q: string; a: string }[] = [
  { q: 'Are these resume templates free to download?', a: 'Yes. Every template is free to use and exports to a PDF with no sign-up and no watermark. You can also download a Word-compatible copy from the export panel.' },
  { q: 'Which resume template is best for freshers?', a: 'Pick a single-column Fresher or Student template. They put education, projects and skills near the top, which is where a first resume is strongest. Keep it to one page.' },
  { q: 'Which template is safest for ATS?', a: 'Single-column layouts with standard headings, such as the ATS Friendly, Classic and Minimal templates. Two-column and creative layouts look good to people but can confuse some parsers, so use them when you send the resume directly to a person.' },
  { q: 'Should I use a template with a photo?', a: 'For most private-sector jobs in India a photo is optional, and many recruiters prefer none. Add one only if the employer asks for it, as is common for some government, hospitality and overseas roles. Photo templates are tagged on the card.' },
  { q: 'Can I switch template after I start writing?', a: 'Yes. Your content is stored separately from the design, so you can change template, accent colour and font at any time without retyping anything.' },
  { q: 'What is the difference between a resume sample and a resume template?', a: 'A template is an empty design that you fill in. A sample is the same design with a complete example resume already written in it. Open a sample to see what to write in each section, then replace every line with your own details.' },
  { q: 'Is a resume template the same as a resume format?', a: 'Not quite. The format is the order of sections, such as fresher or experienced. The template is how it looks: fonts, colours and columns. Choose the format for your stage first, then a template that carries it well.' },
];

export default function ChooseTemplate() {
  const navigate = useNavigate();
  const { data, updateSection } = useResume();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') || '');

  /* The category lives in the URL so the resource pages can link straight to the
     templates that fit them — /templates?category=Fresher from the fresher guide
     rather than dropping everyone into the unfiltered grid. An unrecognised value
     falls back to All. The canonical is a bare /templates (see <Seo path>), so the
     parameter never splits the page in the index. */
  const param = searchParams.get('category');
  const activeCategory = param && ALL_CATEGORIES.includes(param) ? param : 'All';

  const layoutParam = searchParams.get('layout');
  const activeLayout = LAYOUT_FILTERS.find(l => l.id === layoutParam)?.id ?? 'any';

  const setActiveLayout = useCallback((id: string) => {
    const next = new URLSearchParams(searchParams);
    if (id === 'any') next.delete('layout');
    else next.set('layout', id);
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const setActiveCategory = useCallback((category: string) => {
    const next = new URLSearchParams(searchParams);
    if (category === 'All') next.delete('category');
    else next.set('category', category);
    // replace: browsing chips should not fill the back button
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const handleSelect = (templateId: string, selectedColor?: string) => {
    updateSection('design', {
      ...data.design,
      template: templateId,
      color: selectedColor || '#171D2F',
    });
    navigate('/build');
  };

  const filteredTemplates = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const layouts = LAYOUT_FILTERS.find(l => l.id === activeLayout)?.layouts ?? [];
    return TEMPLATES.filter(tpl => {
      const matchesCategory = activeCategory === 'All' || tpl.category === activeCategory;
      const matchesLayout = layouts.length === 0 || layouts.includes(tpl.layout);
      const matchesSearch = !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.description.toLowerCase().includes(q) ||
        tpl.category.toLowerCase().includes(q);
      return matchesCategory && matchesLayout && matchesSearch;
    });
  }, [activeCategory, activeLayout, searchTerm]);

  return (
    <div className="min-h-screen bg-paper text-body font-sans flex flex-col selection:bg-pine selection:text-white">
      <Seo
        path="/templates"
        title="Free Resume Templates & Samples 2026: Business, Fresher, PDF"
        description="Free resume templates and filled-in resume samples: business, fresher, part-time, accountant and more. Edit a sample online and download a PDF. No sign-up."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Resume Templates and Samples",
          "description": "Free resume templates and complete sample resumes by role and career stage.",
          "url": "https://quickresume.business/templates"
        }}
      />

      <Navbar />

      <main className="flex-1 pt-16 md:pt-[72px]">
        {/* Page head */}
        <section className="bg-ruled border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10 lg:pt-16 lg:pb-14">
            <p className="eyebrow mb-4">Template library</p>
            <h1 className="font-display text-4xl sm:text-6xl text-ink mb-4 max-w-3xl leading-[1.05]">
              Free resume templates and samples for every job
            </h1>
            <p className="text-lg max-w-xl">
              {TEMPLATES.length} free resume templates, organised by role, career stage and layout. Preview with realistic content, pick an accent colour and export a PDF. Switch template anytime — your content moves with you.
            </p>
            <p className="mt-4 text-[15px]">
              Don’t want a blank page? <a className="text-pine-deep underline font-semibold" href="#samples">Start from a filled-in resume sample</a>.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {QUICK_PICKS.map(q => (
                <button
                  key={q.title}
                  onClick={() => { setActiveCategory(q.category); document.getElementById('template-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                  className="text-left bg-card border border-line rounded-2xl p-4 hover:border-pine hover:shadow-lift transition-all"
                >
                  <span className="block text-[15px] font-bold text-ink">{q.title}</span>
                  <span className="block text-[13px] text-mist mt-1">{q.text}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Filled-in samples: open one in the builder instead of a blank page */}
        <section id="samples" className="border-b border-line bg-paper scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
            <h2 className="font-display text-3xl sm:text-4xl text-ink mb-3">Resume samples you can edit</h2>
            <p className="text-[16px] max-w-2xl mb-8">
              {RESUME_SAMPLES.length} complete resumes with a summary, work history and skills already written. Open one, replace the details with your own and download a free PDF. The people and companies are made up.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {RESUME_SAMPLES.map(s => <SampleCard key={s.id} sample={s} />)}
            </div>
          </div>
        </section>

        {/* Sticky filter bar */}
        <div className="sticky top-16 md:top-[72px] z-30 bg-paper/95 backdrop-blur border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist w-4 h-4" />
              <input
                type="search"
                placeholder="Search templates…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search templates"
                className="w-full pl-10 pr-4 py-2.5 bg-card border border-line rounded-full focus:border-pine outline-none text-sm text-ink placeholder:text-mist"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
              {CATEGORY_GROUPS.flatMap(g => g.items).map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-[13px] font-semibold border transition-colors ${
                    activeCategory === category
                      ? 'bg-ink text-white border-ink'
                      : 'text-ink-soft border-transparent bg-pine-tint hover:bg-line'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-3 flex items-center gap-2 overflow-x-auto no-scrollbar" role="group" aria-label="Layout">
            <span className="text-[12px] font-semibold text-mist whitespace-nowrap mr-1">Layout</span>
            {LAYOUT_FILTERS.map(l => (
              <button
                key={l.id}
                onClick={() => setActiveLayout(l.id)}
                aria-pressed={activeLayout === l.id}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-colors ${
                  activeLayout === l.id ? 'bg-pine text-white border-pine' : 'text-ink-soft border-line bg-card hover:bg-pine-tint'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <section id="template-results" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14 scroll-mt-40">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-ink">
              {activeCategory === 'All' ? 'All templates' : `${activeCategory} templates`}
            </h2>
            <span className="text-sm font-semibold text-mist">{filteredTemplates.length} results</span>
          </div>

          {filteredTemplates.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
              {filteredTemplates.map(tpl => (
                <TemplateCard key={tpl.id} template={tpl} onSelect={handleSelect} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-card border border-line rounded-2xl">
              <LayoutTemplate className="w-10 h-10 text-mist mx-auto mb-4" />
              <h3 className="text-lg font-bold text-ink mb-1">No templates match "{searchTerm}"</h3>
              <p className="text-sm mb-6">Try a shorter search, or browse a category instead.</p>
              <button
                onClick={() => { setSearchTerm(''); setSearchParams(new URLSearchParams(), { replace: true }); }}
                className="px-6 py-3 bg-pine text-white rounded-full text-sm font-bold hover:bg-pine-deep transition-colors"
              >
                Show all templates
              </button>
            </div>
          )}
        </section>

        {/* How to choose + guides: real on-page content, not just a grid */}
        <section className="border-t border-line bg-pine-tint/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
            <p className="eyebrow mb-4">Choosing a template</p>
            <h2 className="font-display text-3xl sm:text-4xl text-ink mb-6">How to pick a resume template that works</h2>
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-6 text-[15px] leading-relaxed">
              <p><strong className="text-ink">Start with the format, then the look.</strong> A fresher needs education and projects near the top; an experienced candidate needs a summary and results by role. Our guides on the <a className="text-pine-deep underline" href="/resume-format-for-freshers">fresher format</a> and the <a className="text-pine-deep underline" href="/resume-format-for-experienced">experienced format</a> show the section order. Then choose a template that carries it cleanly.</p>
              <p><strong className="text-ink">Applying on a job portal? Keep it single column.</strong> Applicant tracking systems read left to right and top to bottom. Single-column layouts with standard headings are the safest. See <a className="text-pine-deep underline" href="/what-is-an-ats-resume">what an ATS resume is</a>, and test yours with the <Link className="text-pine-deep underline" to="/improve">free ATS checker</Link>.</p>
              <p><strong className="text-ink">Use colour sparingly.</strong> One accent colour on headings and rules is enough. Dark backgrounds and heavy graphics print badly and add nothing a recruiter scans for.</p>
              <p><strong className="text-ink">Photo or no photo?</strong> Leave it off unless the employer asks. We explain when it is expected in <a className="text-pine-deep underline" href="/photo-on-resume-india">photo on resume in India</a>. Templates that include a photo are tagged on the card.</p>
              <p><strong className="text-ink">Keep it to one page where you can.</strong> Early-career resumes should fit one page; the <a className="text-pine-deep underline" href="/how-long-should-a-resume-be">length guide</a> covers when two is fine.</p>
              <p><strong className="text-ink">Send a PDF unless told otherwise.</strong> It keeps your layout intact on every device. <a className="text-pine-deep underline" href="/pdf-or-word-resume">PDF or Word</a> explains the exceptions.</p>
            </div>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <p className="eyebrow mb-4">FAQ</p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink mb-8">Resume template questions</h2>
          <div className="divide-y divide-line border-y border-line">
            {FAQS.map(f => (
              <details key={f.q} className="group py-4">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-[16px] font-semibold text-ink">
                  {f.q}
                  <ChevronDown className="w-5 h-5 shrink-0 text-mist transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
