import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../data/llmContent';

export function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = TIMELINE_MILESTONES[activeIndex];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <p className="text-sm text-on-surface-variant sm:text-base">
          Click each milestone in order from <strong>2017</strong> to <strong>2025–2026</strong> to
          trace how one research paper evolved into modern reasoning and agent systems.
        </p>

        <div className="timeline-scroll mt-5 flex gap-2 overflow-x-auto pb-2">
          {TIMELINE_MILESTONES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.year}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 rounded-xl border px-4 py-2.5 text-left transition ${
                  isActive
                    ? 'border-primary bg-primary text-white shadow-sm'
                    : 'border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <span className="block text-sm font-extrabold">{item.year}</span>
                <span className={`block text-xs ${isActive ? 'text-white/85' : 'text-outline'}`}>
                  {item.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-outline-variant bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-4">
            <div className="flex items-center gap-2.5">
              <span className="rounded-lg bg-primary px-3 py-1 text-sm font-extrabold text-white">
                {selected.year}
              </span>
              <span className="rounded-full border border-outline-variant bg-white px-3 py-0.5 text-xs font-semibold text-on-surface-variant">
                {selected.tag}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-outline-variant bg-white px-3 py-1.5 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Earlier
              </button>
              <button
                type="button"
                disabled={activeIndex === TIMELINE_MILESTONES.length - 1}
                onClick={() =>
                  setActiveIndex((prev) => Math.min(TIMELINE_MILESTONES.length - 1, prev + 1))
                }
                className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-on-primary-container disabled:bg-surface-container disabled:text-outline"
              >
                Next Year
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <h3 className="mt-4 text-xl font-bold text-on-surface">{selected.headline}</h3>
          <p className="mt-2 text-base font-medium text-on-surface">{selected.summary}</p>
          <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{selected.details}</p>

          <div className="mt-4 rounded-xl border border-amber-border bg-amber-note p-3.5 text-xs text-amber-ink sm:text-sm">
            <strong>Analogy:</strong> {selected.analogy}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-outline">Landmarks:</span>
            {selected.models.map((m) => (
              <span
                key={m}
                className="rounded-lg border border-outline-variant bg-white px-2.5 py-1 text-xs font-semibold text-on-surface-variant"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
