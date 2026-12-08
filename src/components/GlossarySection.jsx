import { useMemo, useState } from 'react';
import { BookMarked, Search } from 'lucide-react';
import { GLOSSARY_ITEMS } from '../data/llmContent';
import { Reveal } from '../hooks/useScrollReveal';

export function GlossarySection() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_ITEMS;
    return GLOSSARY_ITEMS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.analogy.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="glossary" className="bg-slate-50 py-20 text-slate-900 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-800">
                <BookMarked className="h-4 w-4 text-purple-700" />
                Pocket Dictionary
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
                10-Term LLM Glossary
              </h2>
              <p className="mt-3 text-lg text-slate-600">
                Every important AI term explained in one plain-English sentence—plus a quick analogy.
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter glossary terms..."
                aria-label="Filter glossary terms"
                className="w-full rounded-2xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <Reveal key={item.term} delay={(idx % 3) * 60}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-purple-300 hover:shadow-md">
                <div>
                  <span className="inline-block rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1 text-sm font-bold text-white">
                    {item.term}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{item.definition}</p>
                </div>
                <p className="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                  <span className="font-bold text-blue-700">Analogy: </span>
                  {item.analogy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-8 text-center text-sm text-slate-500">
            No glossary term matched &quot;{query}&quot;. Try clearing the search box.
          </p>
        )}
      </div>
    </section>
  );
}
