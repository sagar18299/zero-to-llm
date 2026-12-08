import { BookOpen, BookMarked } from 'lucide-react';
import { COURSE_STEPS } from '../data/courseSteps';

export function Navbar({
  view,
  onShowRoadmap,
  onOpenGlossary,
  completedSteps,
}) {
  const total = COURSE_STEPS.length;
  const doneCount = completedSteps.length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={onShowRoadmap}
          className="flex min-w-0 items-center gap-2.5 text-left text-on-surface transition hover:opacity-85"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary-container text-on-primary-container">
            <BookOpen className="h-5 w-5" />
          </span>
          <span className="truncate text-base font-extrabold tracking-tight text-on-surface">
            LLM Explained — Zero to Advanced
          </span>
        </button>

        {/* Slim Course Progress Bar (Desktop) */}
        <div className="hidden max-w-xs flex-1 items-center gap-3 md:flex">
          <div
            className="h-2 flex-1 overflow-hidden rounded-full bg-surface-container-high"
            role="progressbar"
            aria-valuenow={doneCount}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-label="Course progress"
          >
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="whitespace-nowrap text-xs font-bold tabular-nums text-on-surface-variant">
            {doneCount} of {total} Steps Completed
          </span>
        </div>

        {/* Two Quiet Actions */}
        <nav className="flex shrink-0 items-center gap-2" aria-label="Primary">
          <button
            type="button"
            onClick={onShowRoadmap}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-bold transition sm:text-[13px] ${
              view === 'roadmap'
                ? 'border-primary bg-primary-container text-on-primary-container'
                : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
            }`}
          >
            Roadmap
          </button>
          <button
            type="button"
            onClick={onOpenGlossary}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 py-2 text-xs font-bold text-on-surface transition hover:bg-surface-container-low sm:text-[13px]"
          >
            <BookMarked className="h-4 w-4 text-on-surface-variant" />
            Glossary
          </button>
        </nav>
      </div>

      {/* Mobile Slim Progress Bar */}
      <div className="flex items-center gap-3 px-4 pb-2.5 md:hidden">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-container-high">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-xs font-bold tabular-nums text-on-surface-variant">
          {doneCount} of {total} Steps Completed
        </span>
      </div>
    </header>
  );
}
