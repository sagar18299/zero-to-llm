import { Clock, BrainCircuit, Unlink, ArrowRight } from 'lucide-react';
import { RNN_PROBLEMS } from '../data/llmContent';

const ICONS = {
  slow: Clock,
  forgetting: BrainCircuit,
  'weak-context': Unlink,
};

export function WhyNewIdeaSection() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <p className="text-base leading-relaxed text-on-surface-variant sm:text-lg">
          Before 2017, language AI relied on sequential models called{' '}
          <strong className="font-semibold text-on-surface">RNNs</strong> and{' '}
          <strong className="font-semibold text-on-surface">LSTMs</strong>. Even bidirectional
          versions (BiLSTMs) that scanned both forward and backward still had to march{' '}
          <strong className="font-semibold text-on-surface">one step at a time</strong>—creating
          three fundamental bottlenecks:
        </p>

        <div className="mt-6 space-y-4">
          {RNN_PROBLEMS.map((item) => {
            const Icon = ICONS[item.id];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-outline-variant bg-surface p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-on-surface">{item.title}</h3>
                      <p className="text-sm text-on-surface-variant">{item.summary}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-outline-variant bg-white px-3 py-0.5 text-xs font-semibold text-on-surface-variant">
                    {item.badge}
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-outline-variant bg-white p-3.5">
                  {item.visualWords && (
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      {item.visualWords.map((w, i) => (
                        <span key={`${w}-${i}`} className="inline-flex items-center gap-2">
                          <span className="rounded-lg bg-surface-container-low px-2.5 py-1 text-on-surface">
                            {w}
                          </span>
                          {i < item.visualWords.length - 1 && (
                            <ArrowRight className="h-3.5 w-3.5 text-outline" />
                          )}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.fadeDemo && (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                      {item.fadeDemo.map((token) => (
                        <span
                          key={token.word}
                          className={`rounded-lg bg-primary-container px-2.5 py-1 text-on-primary-container ${token.opacity}`}
                        >
                          {token.word}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.sentenceHighlight && (
                    <p className="text-xs leading-relaxed text-on-surface-variant">
                      The{' '}
                      <span className="rounded bg-primary-container px-1.5 py-0.5 font-bold text-on-primary-container">
                        dog
                      </span>{' '}
                      that chased the red ball down the long noisy street finally dropped{' '}
                      <span className="rounded bg-amber-note px-1.5 py-0.5 font-bold text-amber-ink ring-1 ring-amber-border">
                        it
                      </span>
                      .
                    </p>
                  )}
                </div>

                <p className="mt-3 rounded-xl border border-amber-border bg-amber-note px-3.5 py-2.5 text-xs text-amber-ink">
                  <strong>Everyday Analogy:</strong> {item.analogy}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-primary/30 bg-primary-container p-6 sm:p-7">
        <span className="inline-block rounded-full bg-primary px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
          The 2017 Breakthrough
        </span>
        <h3 className="mt-3 text-xl font-bold text-on-surface">
          In 2017, Google published &quot;Attention Is All You Need&quot; and invented the
          Transformer.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant sm:text-base">
          By replacing sequential recurrence with <strong>Self-Attention</strong>, the Transformer
          trains across all tokens in parallel and connects any two words in a{' '}
          <strong>single direct hop</strong>—no matter how far apart they sit.
        </p>
      </div>
    </div>
  );
}
