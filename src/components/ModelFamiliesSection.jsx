import { useState } from 'react';
import { ArrowLeftRight, ArrowRight, FileText, Image as ImageIcon, Mic } from 'lucide-react';
import { MODEL_FAMILIES } from '../data/llmContent';

export function ModelFamiliesSection() {
  const [activeExperts, setActiveExperts] = useState([1, 5]);
  const [selectedTokenLabel, setSelectedTokenLabel] = useState('python');

  const routeToken = (word, pair) => {
    setSelectedTokenLabel(word);
    setActiveExperts(pair);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <h3 className="text-lg font-bold text-on-surface">1. The 3 Transformer Family Trees</h3>
        <p className="mt-1 text-sm text-on-surface-variant">
          Every Transformer uses an Encoder (bidirectional reader), a Decoder (causal generator), or
          both together:
        </p>

        <div className="mt-5 space-y-4">
          {MODEL_FAMILIES.map((family) => (
            <div
              key={family.id}
              className={`rounded-2xl border p-5 ${
                family.highlight
                  ? 'border-primary bg-primary-container/40'
                  : 'border-outline-variant bg-surface'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-white px-2.5 py-0.5 text-xs font-bold text-on-primary-container ring-1 ring-outline-variant">
                    {family.badge}
                  </span>
                  <h4 className="text-lg font-bold text-on-surface">{family.nickname}</h4>
                </div>
                {family.statPill && (
                  <span className="rounded-full bg-primary px-3 py-0.5 text-xs font-bold text-white">
                    {family.statPill}
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-semibold text-on-surface-variant ring-1 ring-outline-variant">
                  {family.id === 'encoder-only' ? (
                    <ArrowLeftRight className="h-3.5 w-3.5 text-primary" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5 text-primary" />
                  )}
                  {family.readingStyle}
                </span>
                {family.examples.map((ex) => (
                  <span
                    key={ex}
                    className="rounded-lg bg-surface-container px-2.5 py-1 font-semibold text-on-surface"
                  >
                    {ex}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-sm text-on-surface-variant">
                <strong>Best for:</strong> {family.bestFor.join(', ')}.{' '}
                <span className="text-outline">({family.limitation})</span>
              </p>

              <p className="mt-2.5 rounded-xl border border-amber-border bg-amber-note px-3 py-2 text-xs text-amber-ink">
                <strong>Analogy:</strong> {family.analogy}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <h3 className="text-lg font-bold text-on-surface">
          2. Dense vs. Sparse Mixture of Experts (MoE)
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-outline-variant bg-surface p-4">
            <p className="text-sm font-bold text-on-surface">Dense Model</p>
            <p className="mt-1 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
              100% of feed-forward parameters activate for every token. Simple and compact in RAM,
              but compute grows linearly with total parameter count.
            </p>
          </div>
          <div className="rounded-xl border border-primary/30 bg-primary-container p-4">
            <p className="text-sm font-bold text-on-primary-container">MoE (Mixture of Experts)</p>
            <p className="mt-1 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
              Splits FFN layers into many experts and wakes only a small subset (typically 1 to 8—e.g.
              1 in Switch Transformer, 2 in Mixtral, 8+1 in DeepSeek-V3) per token. Saves compute,
              though all experts must still fit in VRAM.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-outline-variant bg-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-outline">
              Top-2 Router Illustration (Token: &quot;{selectedTokenLabel}&quot;)
            </span>
            <div className="flex gap-1.5">
              {[
                { label: 'python', pair: [1, 5] },
                { label: 'recipe', pair: [0, 6] },
                { label: 'algebra', pair: [2, 7] },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => routeToken(btn.label, btn.pair)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    selectedTokenLabel === btn.label
                      ? 'bg-primary text-white'
                      : 'border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
              const active = activeExperts.includes(idx);
              return (
                <div
                  key={idx}
                  className={`rounded-lg py-2 text-center text-xs font-bold transition ${
                    active
                      ? 'bg-primary text-white shadow-sm'
                      : 'border border-outline-variant bg-white text-outline'
                  }`}
                >
                  E{idx + 1}
                </div>
              );
            })}
          </div>
          <p className="mt-2.5 text-xs text-on-surface-variant">
            Here <strong>2 of 8 experts</strong> run for this token. In real models, a learned
            gating network routes each token at every layer based on abstract token dynamics rather
            than fixed human topic labels.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <h3 className="text-lg font-bold text-on-surface">3. Text-Only vs. Multimodal</h3>
        <p className="mt-1 text-sm text-on-surface-variant">
          Multimodal models project image patches, audio waveforms, and text subwords into vectors
          inside one shared Transformer—letting you show a chart or speak aloud and get a unified
          response.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-surface px-3 py-2 text-on-surface">
            <FileText className="h-4 w-4 text-primary" /> Text Tokens
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-surface px-3 py-2 text-on-surface">
            <ImageIcon className="h-4 w-4 text-primary" /> Image Patches
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-surface px-3 py-2 text-on-surface">
            <Mic className="h-4 w-4 text-primary" /> Audio Frames
          </span>
          <ArrowRight className="h-4 w-4 text-outline" />
          <span className="rounded-lg bg-primary px-3.5 py-2 text-white">
            1 Shared Transformer
          </span>
        </div>
      </div>
    </div>
  );
}
