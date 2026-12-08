import {
  ArrowRight,
  Check,
  CheckCircle2,
  NotebookPen,
  RotateCcw,
  Award,
} from 'lucide-react';
import { COURSE_PARTS, COURSE_STEPS } from '../data/courseSteps';

export function RoadmapHome({
  completedSteps,
  onStartStep,
  onToggleStep,
  onResetProgress,
}) {
  const total = COURSE_STEPS.length;
  const doneCount = completedSteps.length;
  const pct = Math.round((doneCount / total) * 100);

  const nextStep =
    COURSE_STEPS.find((s) => !completedSteps.includes(s.step)) || COURSE_STEPS[0];

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-12">
      {/* Stitch Hero Card */}
      <section aria-labelledby="hero-heading">
        <article className="flex flex-col gap-6 rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <span className="inline-flex items-center self-start rounded-full bg-primary-container px-3 py-1 text-xs font-bold text-on-primary-container">
                Interactive Textbook · 10 Steps
              </span>

              <div className="flex flex-col gap-1">
                <h1
                  id="hero-heading"
                  className="text-3xl font-extrabold tracking-tight text-on-surface sm:text-[38px] sm:leading-[46px]"
                >
                  How Do Machines Learn to Talk?
                </h1>
                <div className="mt-2 h-1 w-16 rounded-full bg-primary" aria-hidden="true" />
              </div>

              <p className="text-[15px] leading-relaxed text-on-surface-variant sm:text-[17px]">
                A calm, visual path from your very first word token to modern reasoning models—built
                for curious minds with zero prior math required.
              </p>

              {/* Overall Progress */}
              <div className="flex flex-col gap-2 pt-1">
                <div className="flex items-center justify-between gap-2 text-[13px] font-bold">
                  <span className="text-on-surface">Course Progress</span>
                  <span className="tabular-nums text-primary">
                    {doneCount} of {total} Steps Completed ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-container-high">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onStartStep(nextStep.step)}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-on-primary-container"
                >
                  {doneCount === 0
                    ? 'Start at Step 1'
                    : doneCount === total
                    ? 'Review from Step 1'
                    : `Continue to Step ${nextStep.step}`}
                  <ArrowRight className="h-4 w-4" />
                </button>

                <span className="text-[13px] font-bold text-on-surface-variant">
                  ~40 min total · Self-paced
                </span>

                {doneCount > 0 && (
                  <button
                    type="button"
                    onClick={onResetProgress}
                    className="inline-flex items-center gap-1 text-xs font-bold text-outline transition hover:text-on-surface"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Structured Course Overview Diagram (Consistent 4-Beat Prompt, Zero Clipping) */}
            <div className="flex flex-col gap-3 rounded-xl border border-outline-variant bg-surface p-5 lg:col-span-5">
              <span className="text-[13px] font-bold text-on-surface">
                The Core Idea in 4 Beats
              </span>
              <svg
                viewBox="0 0 340 194"
                className="h-auto w-full"
                role="img"
                aria-label="Diagram showing text flowing into tokens, attention, and next-word prediction"
              >
                <rect x="10" y="16" width="142" height="48" rx="8" fill="#FFFFFF" stroke="#D9E1E8" strokeWidth="1.5" />
                <text x="20" y="34" fill="#475569" fontSize="10" fontWeight="700">1. INPUT PROMPT</text>
                <text x="20" y="51" fill="#0D0D0D" fontFamily="Source Code Pro, monospace" fontSize="10.5">&quot;The dog chased its&quot;</text>

                <path d="M157 40 L181 40" fill="none" stroke="#0056D2" strokeWidth="2" strokeLinecap="round" />
                <path d="M176 35 L182 40 L176 45" fill="none" stroke="#0056D2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                <rect x="188" y="16" width="142" height="48" rx="8" fill="#FFFFFF" stroke="#D9E1E8" strokeWidth="1.5" />
                <text x="198" y="34" fill="#475569" fontSize="10" fontWeight="700">2. TOKENS</text>
                <text x="198" y="51" fill="#0056D2" fontFamily="Source Code Pro, monospace" fontSize="10.5">[The][dog][chased][its]</text>

                <path d="M259 68 L259 94" fill="none" stroke="#0056D2" strokeWidth="2" strokeLinecap="round" />
                <path d="M254 89 L259 95 L264 89" fill="none" stroke="#0056D2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                <rect x="188" y="100" width="142" height="48" rx="8" fill="#EEF4FF" stroke="#0056D2" strokeWidth="1.5" />
                <text x="198" y="118" fill="#00419E" fontSize="10" fontWeight="700">3. SELF-ATTENTION</text>
                <text x="198" y="135" fill="#00419E" fontSize="11" fontWeight="600">Links &quot;its&quot; → &quot;dog&quot;</text>

                <path d="M182 124 L158 124" fill="none" stroke="#0056D2" strokeWidth="2" strokeLinecap="round" />
                <path d="M163 119 L157 124 L163 129" fill="none" stroke="#0056D2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                <rect x="10" y="100" width="142" height="48" rx="8" fill="#E6F4ED" stroke="#0E8A4E" strokeWidth="1.5" />
                <text x="20" y="118" fill="#0B6136" fontSize="10" fontWeight="700">4. NEXT TOKEN</text>
                <text x="20" y="135" fill="#0D0D0D" fontFamily="Source Code Pro, monospace" fontSize="11">&quot;tail&quot; (74%)</text>

                <text x="10" y="177" fill="#475569" fontSize="12" fontWeight="600">
                  One step at a time—intuition before equations.
                </text>
              </svg>
            </div>
          </div>
        </article>
      </section>

      {doneCount === total && (
        <div className="flex items-center gap-4 rounded-xl border border-emerald-complete bg-secondary-container p-5 text-on-secondary-container">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-white">
            <Award className="h-5 w-5" />
          </span>
          <div>
            <p className="text-base font-extrabold">Course Completed — All 10 Steps Finished!</p>
            <p className="text-sm">
              You have completed the entire Zero-to-Advanced LLM path. Review any lesson anytime.
            </p>
          </div>
        </div>
      )}

      {/* Warm Amber Study Note Annotation */}
      <aside className="flex flex-col justify-between gap-4 rounded-lg border border-amber-border bg-amber-note p-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-amber-ink">
            <NotebookPen className="h-5 w-5" />
            <span className="text-[17px] font-extrabold">
              Study Note: Read in Order, or Jump Anywhere
            </span>
          </div>
          <p className="text-[15px] text-on-surface">
            {doneCount === total
              ? 'All 10 notebook pages are marked complete! Click any step card below whenever you want a refresher.'
              : `Each card below is a focused notebook page. Green checkmarks track what you've finished; Step ${nextStep.step} is queued up next.`}
          </p>
        </div>
        <span className="shrink-0 text-[13px] font-bold text-amber-ink">
          ★ Tip: Open Glossary anytime
        </span>
      </aside>

      {/* Vertical Connected 10-Step Learning Path */}
      <section id="roadmap-path" aria-labelledby="roadmap-heading" className="flex flex-col gap-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              id="roadmap-heading"
              className="text-[26px] font-extrabold leading-[34px] text-on-surface"
            >
              Your 10-Step Learning Path
            </h2>
            <p className="text-[15px] text-on-surface-variant">
              Follow the connected path from foundational intuition to advanced systems.
            </p>
          </div>
          <span className="text-xs font-bold tabular-nums text-on-surface-variant">
            Total reading time: ~40 min
          </span>
        </div>

        {COURSE_PARTS.map((part, pIdx) => {
          const partSteps = COURSE_STEPS.filter((s) => s.partId === part.id);
          const partDone = partSteps.filter((s) => completedSteps.includes(s.step)).length;
          const partPct = Math.round((partDone / partSteps.length) * 100);

          return (
            <div
              key={part.id}
              className="flex flex-col gap-5 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 sm:p-7"
            >
              <div className="flex flex-col gap-3 border-b border-outline-variant pb-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center rounded-full bg-primary-container px-3 py-1 text-xs font-bold text-on-primary-container">
                      Module {pIdx + 1} · {part.partLabel.split('·')[1]?.trim() || part.partLabel}
                    </span>
                    <span className="text-base font-extrabold text-on-surface">{part.title}</span>
                  </div>
                  <span className="text-xs font-bold tabular-nums text-secondary">
                    {partDone} of {partSteps.length} completed
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
                  <div
                    className="h-full rounded-full bg-secondary transition-all duration-300"
                    style={{ width: `${partPct}%` }}
                  />
                </div>
              </div>

              <div className="relative ml-3 flex flex-col gap-1 border-l-2 border-outline-variant pl-6 sm:pl-8">
                {partSteps.map((item, idx) => {
                  const isDone = completedSteps.includes(item.step);
                  const isUpNext = nextStep.step === item.step && doneCount < total;

                  return (
                    <div key={item.step}>
                      <article
                        className={`relative flex flex-col justify-between gap-4 rounded-lg border bg-surface-container-lowest p-5 transition sm:flex-row sm:items-center sm:p-6 ${
                          isUpNext
                            ? 'border-primary ring-2 ring-primary/10'
                            : 'border-outline-variant hover:border-primary'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onToggleStep(item.step)}
                          aria-label={`Toggle Step ${item.step} completion`}
                          className={`absolute -left-[35px] top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface text-xs font-extrabold transition sm:-left-[43px] ${
                            isDone
                              ? 'bg-secondary-container text-secondary'
                              : isUpNext
                              ? 'bg-primary text-white'
                              : 'bg-surface-container-high text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container'
                          }`}
                        >
                          {isDone ? <Check className="h-4 w-4" /> : item.step}
                        </button>

                        <div className="flex flex-col gap-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            {item.milestone && (
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${
                                  item.step === 1 ? 'bg-primary' : 'bg-secondary'
                                }`}
                              >
                                {item.milestone}
                              </span>
                            )}
                            {isUpNext && (
                              <span className="inline-flex items-center rounded-full bg-primary-container px-2.5 py-0.5 text-xs font-bold text-on-primary-container">
                                Up Next
                              </span>
                            )}
                            <span className="text-xs font-bold tabular-nums text-on-surface-variant">
                              {item.duration} read
                            </span>
                            {isDone && (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-secondary">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Completed
                              </span>
                            )}
                          </div>

                          <h3 className="text-[17px] font-extrabold text-on-surface">
                            {item.step}. {item.title}
                          </h3>
                          <p className="text-sm text-on-surface-variant">{item.goal}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onStartStep(item.step)}
                          className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-md px-4 py-2 text-[13px] font-bold transition sm:self-center ${
                            isUpNext
                              ? 'bg-primary text-white hover:bg-on-primary-container'
                              : 'border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container'
                          }`}
                        >
                          {isDone ? 'Review Step' : 'Read Step'}
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </article>

                      {idx < partSteps.length - 1 && (
                        <div className="flex justify-start py-0.5 pl-6" aria-hidden="true">
                          <svg viewBox="0 0 24 24" className="h-5 w-5">
                            <path
                              d="M12 2 L12 19"
                              fill="none"
                              stroke={isDone ? '#0E8A4E' : '#D9E1E8'}
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              className="flow-dash"
                            />
                            <path
                              d="M8 15 L12 20 L16 15"
                              fill="none"
                              stroke={isDone ? '#0E8A4E' : '#D9E1E8'}
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
