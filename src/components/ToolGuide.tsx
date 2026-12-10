import { useLayoutEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TOOL_GUIDES } from '../content/toolGuides';
import { toolBySlug } from '../data/tools';

const FAQ_SCHEMA_ID = 'verbo-faq-schema';

/**
 * Crawlable how-to, explainer, FAQ and related-tools block rendered under a
 * tool. FAQs are also published as FAQPage JSON-LD in their own <script>, so
 * they don't fight with the per-route schema managed by <SEO>.
 */
const ToolGuide = ({ slug }: { slug: string }) => {
  const guide = TOOL_GUIDES[slug];
  const faqs = useMemo(() => guide?.faqs ?? [], [guide]);

  useLayoutEffect(() => {
    document.getElementById(FAQ_SCHEMA_ID)?.remove();
    if (!faqs.length) return;
    const tag = document.createElement('script');
    tag.id = FAQ_SCHEMA_ID;
    tag.type = 'application/ld+json';
    tag.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
    document.head.appendChild(tag);
    return () => tag.remove();
  }, [faqs]);

  if (!guide) return null;

  const related = guide.related.map(toolBySlug).filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <section className="mt-16 space-y-8 max-w-4xl" aria-label="Guide">
      <div className="bg-white p-8 md:p-12 rounded-[32px] border border-slate-100 shadow-sm">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6 tracking-tight">{guide.title}</h2>
        <ol className="space-y-3 list-decimal pl-6 text-slate-600 leading-relaxed">
          {guide.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      {guide.sections.map((section) => (
        <div key={section.heading} className="bg-white p-8 md:p-12 rounded-[32px] border border-slate-100 shadow-sm">
          <h2 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{section.heading}</h2>
          {section.paragraphs?.map((p) => (
            <p key={p} className="text-slate-600 leading-relaxed mb-4 last:mb-0">{p}</p>
          ))}
          {section.list && (
            <ul className="space-y-2 list-disc pl-6 text-slate-600 leading-relaxed">
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {faqs.length > 0 && (
        <div className="bg-white p-8 md:p-12 rounded-[32px] border border-slate-100 shadow-sm">
          <h2 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold text-slate-900">{f.q}</h3>
                <p className="text-slate-600 mt-1 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {(related.length > 0 || guide.readMore?.length) && (
        <div className="bg-slate-50 p-8 md:p-12 rounded-[32px] border border-slate-100">
          {related.length > 0 && (
            <>
              <h2 className="text-xl font-black text-slate-900 mb-6">Related tools</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((t) => (
                  <Link
                    key={t.slug}
                    to={t.path}
                    className="block bg-white p-5 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all"
                  >
                    <span className="font-bold text-slate-900">{t.name}</span>
                    <span className="block text-sm text-slate-500 mt-1">{t.blurb}</span>
                  </Link>
                ))}
              </div>
            </>
          )}
          {guide.readMore && guide.readMore.length > 0 && (
            <div className={related.length ? 'mt-8' : ''}>
              <h2 className="text-xl font-black text-slate-900 mb-4">Read more</h2>
              <ul className="space-y-2">
                {guide.readMore.map((r) => (
                  <li key={r.path}>
                    <Link to={r.path} className="text-indigo-600 font-bold hover:underline">{r.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default ToolGuide;
