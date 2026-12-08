import { BookOpen, MessageSquare, Award } from 'lucide-react';
import { TRAINING_PHASES } from '../data/llmContent';

const PHASE_ICONS = [BookOpen, MessageSquare, Award];

export function TrainingPhasesSection() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
          A newly initialized Transformer does not know grammar, facts, or how to answer politely.
          Modern chat LLMs go through <strong className="text-on-surface">three training stages</strong>{' '}
          in strict order:
        </p>

        <div className="mt-6 space-y-4">
          {TRAINING_PHASES.map((item, idx) => {
            const Icon = PHASE_ICONS[idx];
            return (
              <div
                key={item.phase}
                className="rounded-2xl border border-outline-variant bg-surface p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-on-primary-container">
                      {item.phase}
                    </span>
                    <h3 className="text-lg font-bold text-on-surface">{item.title}</h3>
                  </div>
                </div>

                <p className="mt-3 text-sm font-semibold text-on-surface">{item.goal}</p>
                <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">
                  {item.whatHappens}
                </p>

                <div className="mt-3 rounded-xl border border-outline-variant bg-white p-3 text-xs text-on-surface-variant">
                  <strong>Example:</strong> {item.example}
                </div>

                <div className="mt-2.5 rounded-xl bg-primary-container px-3.5 py-2 text-xs font-semibold text-on-primary-container">
                  Outcome: {item.result}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <span className="rounded-full border border-amber-border bg-amber-note px-3 py-0.5 text-xs font-bold text-amber-ink">
          Parameter-Efficient Fine-Tuning (PEFT): LoRA
        </span>
        <h3 className="mt-2 text-xl font-bold text-on-surface">
          How Real Teams Fine-Tune Without Updating Billions of Weights
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant sm:text-base">
          Full fine-tuning updates every massive weight matrix <code className="font-mono">W</code>.{' '}
          <strong className="text-on-surface">LoRA (Low-Rank Adaptation)</strong> freezes{' '}
          <code className="font-mono">W</code> completely and injects two thin rank-
          <code className="font-mono">r</code> matrices (<code className="font-mono">B</code> and{' '}
          <code className="font-mono">A</code>, where <code className="font-mono">r</code> is tiny,
          such as 8 or 16, and <code className="font-mono">B</code> starts at zero so step 0 equals
          the exact base model):
        </p>

        <div className="mt-4 rounded-xl border border-outline-variant bg-surface p-5 text-center">
          <p className="font-mono text-lg font-extrabold text-on-surface sm:text-2xl">
            W<sub>new</sub> = <span className="text-on-surface-variant">W</span> + (α / r) · (
            <span className="text-primary">B × A</span>)
          </p>
          <p className="mt-3 text-xs text-on-surface-variant">
            Example for one 4,096 × 4,096 layer at rank <strong>r = 16</strong>: frozen{' '}
            <strong>W</strong> has <strong>16,777,216</strong> weights, while trainable{' '}
            <strong>B (4,096 × 16)</strong> + <strong>A (16 × 4,096)</strong> total just{' '}
            <strong>131,072</strong> weights (<strong>0.78%</strong>)—scaled by hyperparameter{' '}
            <code className="font-mono">α / r</code> for stable updates!
          </p>
        </div>
      </div>
    </div>
  );
}
