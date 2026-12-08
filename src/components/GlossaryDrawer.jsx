import { useMemo, useState } from 'react';
import { X, Search } from 'lucide-react';
import { GLOSSARY_ITEMS } from '../data/llmContent';

export function GlossaryDrawer({ open, onClose }) {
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

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-on-surface/30 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col border-l border-outline-variant bg-surface-container-lowest text-on-surface shadow-xl">
        <header className="flex shrink-0 items-center justify-between border-b border-outline-variant px-6 py-5">
          <div>
            <h2 className="text-xl font-extrabold text-on-surface">10-Term Glossary</h2>
            <p className="text-sm text-on-surface-variant">
              Plain-English definitions for key LLM terms.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant transition hover:bg-surface-container-low"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="border-b border-outline-variant px-6 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-outline" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search token, LoRA, KV cache..."
              className="w-full rounded-md border border-outline-variant bg-surface py-2 pl-9 pr-3 text-sm text-on-surface focus:border-primary focus:bg-surface-container-lowest focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
          {filtered.map((item, idx) => (
            <div key={item.term} className="border-b border-outline-variant pb-4 last:border-b-0">
              <h3 className="text-base font-extrabold text-on-surface">
                {idx + 1}. {item.term}
              </h3>
              <p className="mt-1 text-sm text-on-surface-variant">{item.definition}</p>
              <p className="mt-2 rounded-md border border-amber-border bg-amber-note px-3 py-2 text-xs text-amber-ink">
                <strong>Analogy:</strong> {item.analogy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
