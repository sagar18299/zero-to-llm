import { useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/llmContent';

const SCENARIOS = [
  {
    id: 'one-off',
    label: 'Summarize an email or output a basic JSON schema',
    winner: 'Prompting (+ API Structured Outputs)',
    reason:
      'Zero training needed—modern LLM APIs even enforce JSON Schemas directly via constrained decoding.',
  },
  {
    id: 'changing-facts',
    label: 'Answer company HR questions with live citations',
    winner: 'RAG (Retrieval-Augmented Generation)',
    reason:
      'Policies change frequently, and RAG retrieves fresh passages at query time so every claim cites a page.',
  },
  {
    id: 'format-tone',
    label: 'Internalize specialized domain habits on a compact local model',
    winner: 'Fine-Tuning (with LoRA)',
    reason:
      'Bakes implicit domain conventions, style, and tool-calling instincts directly into weights without long few-shot prompts.',
  },
];

export function ComparisonSection() {
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[1]);

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto rounded-2xl border border-outline-variant bg-white">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-outline-variant bg-surface">
              <th className="p-4 font-bold text-outline">Compare</th>
              <th className="p-4 font-bold text-on-surface">1. Prompting</th>
              <th className="p-4 font-bold text-on-primary-container">2. RAG</th>
              <th className="p-4 font-bold text-secondary">3. Fine-Tuning</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.feature}>
                <td className="p-4 font-semibold text-on-surface">{row.feature}</td>
                <td className="p-4 text-on-surface-variant">{row.prompting}</td>
                <td className="p-4 text-on-surface-variant">{row.rag}</td>
                <td className="p-4 text-on-surface-variant">{row.finetuning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-2xl border border-outline-variant bg-white p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-outline">
          Decision Helper — Pick a Goal
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setSelectedScenario(sc)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                selectedScenario.id === sc.id
                  ? 'border-primary bg-primary text-white'
                  : 'border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-primary/30 bg-primary-container p-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm font-bold text-on-surface">
              Best Choice:{' '}
              <span className="text-on-primary-container">{selectedScenario.winner}</span>
            </p>
            <p className="mt-0.5 text-sm text-on-surface-variant">{selectedScenario.reason}</p>
          </div>
        </div>
      </div>

      <aside className="flex items-start gap-3 rounded-xl border border-amber-border bg-amber-note p-4 text-xs text-amber-ink sm:text-sm">
        <Layers className="mt-0.5 h-5 w-5 shrink-0" />
        <p>
          <strong>Pro Tip — They Combine!</strong> Real production systems rarely pick just one: a
          LoRA fine-tuned model can still retrieve live documents via <strong>RAG</strong> and follow
          a carefully structured system <strong>Prompt</strong> at the exact same time.
        </p>
      </aside>
    </div>
  );
}
