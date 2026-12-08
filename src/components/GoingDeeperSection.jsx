import { useMemo, useState } from 'react';
import {
  ScrollText,
  Dice5,
  Database,
  TrendingDown,
  TrendingUp,
  HardDrive,
  Zap,
  Bot,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
} from 'lucide-react';

function Panel({ title, children }) {
  return (
    <div className="rounded-2xl border border-outline-variant bg-surface p-5">
      {title && (
        <p className="text-xs font-bold uppercase tracking-wider text-outline">{title}</p>
      )}
      <div className={title ? 'mt-3' : ''}>{children}</div>
    </div>
  );
}

function Bar({ pct, active = true }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-high">
      <div
        className={`h-full rounded-full transition-all duration-300 ${
          active ? 'bg-primary' : 'bg-stone-300'
        }`}
        style={{ width: `${Math.max(0, Math.min(100, pct))}%` }}
      />
    </div>
  );
}

/* 1. Context Window */
const CHAT = [
  { who: 'You', text: 'Hi! My name is Priya and I love cricket.', tokens: 12 },
  { who: 'AI', text: 'Nice to meet you, Priya! Cricket is a great sport.', tokens: 13 },
  { who: 'You', text: 'Explain what a token is.', tokens: 7 },
  { who: 'AI', text: 'A token is a small chunk of text, roughly ¾ of a word.', tokens: 16 },
  { who: 'You', text: 'And what is an embedding?', tokens: 7 },
  { who: 'AI', text: 'An embedding is a list of numbers capturing meaning.', tokens: 15 },
  { who: 'You', text: 'Give me a fun fact about space.', tokens: 10 },
  { who: 'AI', text: 'A day on Venus is longer than a year on Venus!', tokens: 13 },
  { who: 'You', text: 'By the way, what is my name?', tokens: 10 },
];

function ContextWindowDemo() {
  const [windowSize, setWindowSize] = useState(60);

  const { visible, used } = useMemo(() => {
    const set = new Set();
    let total = 0;
    for (let i = CHAT.length - 1; i >= 0; i -= 1) {
      if (total + CHAT[i].tokens > windowSize) break;
      total += CHAT[i].tokens;
      set.add(i);
    }
    return { visible: set, used: total };
  }, [windowSize]);

  const remembersName = visible.has(0);

  return (
    <Panel title="Interactive Demo — Shrink or Grow the Memory Window">
      <label htmlFor="ctx-slider" className="flex items-center justify-between text-sm font-semibold text-on-surface">
        <span>Context window: {windowSize} tokens</span>
        <span className="text-xs text-outline">Using {used} / {windowSize}</span>
      </label>
      <input
        id="ctx-slider"
        type="range"
        min="20"
        max="110"
        step="5"
        value={windowSize}
        onChange={(e) => setWindowSize(Number(e.target.value))}
        className="mt-2 w-full accent-primary"
      />

      <div className="mt-3 space-y-1.5">
        {CHAT.map((m, i) => {
          const inside = visible.has(i);
          return (
            <div
              key={m.text}
              className={`flex items-start justify-between gap-3 rounded-xl px-3 py-2 text-xs sm:text-sm ${
                inside
                  ? 'border border-outline-variant bg-white text-on-surface'
                  : 'bg-surface-container text-outline line-through'
              }`}
            >
              <span>
                <strong>{m.who}:</strong> {m.text}
              </span>
              <span className="shrink-0 text-xs text-outline">{m.tokens}t</span>
            </div>
          );
        })}
      </div>

      <div
        className={`mt-3 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
          remembersName
            ? 'border border-emerald-200 bg-emerald-50 text-emerald-950'
            : 'border border-amber-border bg-amber-note text-amber-ink'
        }`}
      >
        <strong>AI reply:</strong>{' '}
        {remembersName
          ? 'Your name is Priya!'
          : "I don't know your name—message #1 fell outside my context window."}
      </div>
    </Panel>
  );
}

/* 2. Sampling */
const NEXT_WORDS = [
  { word: 'mat', p: 0.72 },
  { word: 'floor', p: 0.12 },
  { word: 'roof', p: 0.05 },
  { word: 'sofa', p: 0.04 },
  { word: 'bed', p: 0.03 },
  { word: 'chair', p: 0.02 },
  { word: 'table', p: 0.01 },
  { word: 'moon', p: 0.01 },
];

function SamplingDemo() {
  const [topK, setTopK] = useState(8);
  const [topP, setTopP] = useState(1.0);

  const rows = useMemo(() => {
    let cumulative = 0;
    let reachedP = false;
    const kept = NEXT_WORDS.map((w, i) => {
      if (i >= topK || reachedP) return false;
      cumulative += w.p;
      if (cumulative >= topP - 1e-9) reachedP = true;
      return true;
    });
    const keptTotal = NEXT_WORDS.reduce((s, w, i) => (kept[i] ? s + w.p : s), 0);
    return NEXT_WORDS.map((w, i) => ({
      ...w,
      kept: kept[i],
      newP: kept[i] ? (w.p / keptTotal) * 100 : 0,
    }));
  }, [topK, topP]);

  return (
    <Panel title='Interactive Demo — Sequential Top-k then Top-p Filter ("The cat sat on the...")'>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-on-surface">
          1. Top-k = {topK}
          <input
            type="range"
            min="1"
            max="8"
            value={topK}
            onChange={(e) => setTopK(Number(e.target.value))}
            className="mt-1.5 w-full accent-primary"
          />
          <span className="block text-xs font-normal text-outline">
            First keep at most the top k ranked tokens.
          </span>
        </label>
        <label className="block text-sm font-semibold text-on-surface">
          2. Top-p = {topP.toFixed(2)}
          <input
            type="range"
            min="0.5"
            max="1"
            step="0.05"
            value={topP}
            onChange={(e) => setTopP(Number(e.target.value))}
            className="mt-1.5 w-full accent-primary"
          />
          <span className="block text-xs font-normal text-outline">
            Then keep the smallest top set summing to at least p (≥ p).
          </span>
        </label>
      </div>

      <div className="mt-4 space-y-2">
        {rows.map((r) => (
          <div key={r.word} className={r.kept ? '' : 'opacity-40'}>
            <div className="flex justify-between text-xs font-semibold">
              <span className="font-mono text-on-surface">
                {r.word} {!r.kept && '(filtered out)'}
              </span>
              <span className="text-on-surface-variant">
                {Math.round(r.p * 100)}% →{' '}
                <strong className="text-on-primary-container">
                  {r.kept ? `${r.newP.toFixed(0)}%` : '0%'}
                </strong>
              </span>
            </div>
            <Bar pct={r.newP} active={r.kept} />
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* 3. RAG */
const RAG_STEPS = [
  { stage: 'Setup once', title: 'Chunk', text: 'Split long documents into overlapping passages of a few hundred tokens.', example: 'HR_Policy.pdf → Chunk #87: "New staff receive 18 paid leave days."' },
  { stage: 'Setup once', title: 'Embed', text: 'Convert each passage into a dense semantic vector (plus keyword index for exact IDs).', example: 'Chunk #87 → [0.12, -0.48, 0.91, ...]' },
  { stage: 'Setup once', title: 'Store', text: 'Index vectors and metadata in a searchable vector/hybrid database.', example: '220 chunks indexed with section & page metadata.' },
  { stage: 'Per question', title: 'Retrieve', text: 'Run hybrid search (vector meaning + BM25 keywords) and rerank the top matches.', example: 'Question matches Chunk #87 (reranker score 0.94).' },
  { stage: 'Per question', title: 'Augment', text: 'Insert retrieved passages into the LLM prompt with strict grounding instructions.', example: '"Answer using ONLY Source [4.2] below and cite it..."' },
  { stage: 'Per question', title: 'Generate', text: 'LLM synthesizes a cited answer (dramatically reducing—though still verifying against—hallucinations).', example: '"New staff get 18 paid leave days per year [HR Policy §4.2]."' },
];

function RagDemo() {
  const [step, setStep] = useState(0);
  const s = RAG_STEPS[step];

  return (
    <Panel title="Click Through the 6-Stage Production RAG Pipeline">
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
        {RAG_STEPS.map((r, i) => (
          <button
            key={r.title}
            type="button"
            onClick={() => setStep(i)}
            className={`rounded-lg px-2 py-1.5 text-xs font-bold transition ${
              i === step
                ? 'bg-primary text-white'
                : 'border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            {i + 1}. {r.title}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-outline-variant bg-white p-4">
        <span className="text-xs font-semibold text-on-primary-container">{s.stage}</span>
        <p className="mt-0.5 text-base font-bold text-on-surface">
          Step {step + 1}: {s.title}
        </p>
        <p className="mt-1 text-sm text-on-surface-variant">{s.text}</p>
        <p className="mt-2.5 rounded-lg bg-surface-container-low px-3 py-2 font-mono text-xs text-on-surface">
          {s.example}
        </p>
      </div>
    </Panel>
  );
}

/* 4. Loss */
function LossDemo() {
  const [prob, setProb] = useState(72);
  const p = prob / 100;
  const loss = -Math.log(p);
  const perplexity = Math.exp(loss);

  return (
    <Panel title='Interactive Demo — Drag the Slider to Test Loss on True Word "mat"'>
      <label htmlFor="loss-slider" className="flex items-center justify-between text-sm font-semibold text-on-surface">
        <span>Model&apos;s predicted chance for &quot;mat&quot;: {prob}%</span>
        <span className="text-xs font-normal text-outline">Drag from 1% to 99%</span>
      </label>
      <input
        id="loss-slider"
        type="range"
        min="1"
        max="99"
        value={prob}
        onChange={(e) => setProb(Number(e.target.value))}
        className="mt-2 w-full accent-primary"
      />
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-outline-variant bg-white p-3.5">
          <p className="text-xs text-outline">Cross-Entropy Loss = −ln(p)</p>
          <p className="mt-1 text-2xl font-extrabold text-on-primary-container">{loss.toFixed(2)}</p>
          <p className="mt-1 text-xs text-outline">Closer to 0.00 = lower error.</p>
        </div>
        <div className="rounded-xl border border-outline-variant bg-white p-3.5">
          <p className="text-xs text-outline">Perplexity = e^loss (= 1 / p here)</p>
          <p className="mt-1 text-2xl font-extrabold text-on-surface">{perplexity.toFixed(1)}</p>
          <p className="mt-1 text-xs text-outline">
            Equivalent uncertainty to choosing among ~{perplexity.toFixed(1)} equally likely tokens.
          </p>
        </div>
      </div>
    </Panel>
  );
}

/* 5. Scaling */
function ScalingDemo() {
  const [size, setSize] = useState(70);
  const optimal = size * 20;
  const label =
    optimal >= 1000 ? `${(optimal / 1000).toFixed(1)} trillion` : `${optimal} billion`;

  return (
    <Panel title="Chinchilla Compute-Optimal Calculator (~20 Tokens per Parameter)">
      <div className="flex flex-wrap gap-2">
        {[1, 7, 70, 175, 405].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSize(s)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              s === size
                ? 'bg-primary text-white'
                : 'border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            {s}B params
          </button>
        ))}
      </div>
      <p className="mt-3 rounded-xl border border-outline-variant bg-white p-3.5 text-sm text-on-surface-variant">
        For a fixed training-compute budget, a <strong>{size}B</strong> model needs roughly{' '}
        <strong className="text-on-primary-container">{label} tokens</strong> (Chinchilla, 2022).
        Modern labs also intentionally <em>over-train</em> smaller models (e.g. Llama 3 8B on 15T+
        tokens) for cheaper serving, and scale <strong>test-time compute</strong> (letting reasoning
        models like o1 / R1 think longer before answering).
      </p>
    </Panel>
  );
}

/* 6. Quantization */
const PRECISIONS = [
  { id: 'fp32', label: 'FP32 (4 bytes/param)', bytes: 4 },
  { id: 'fp16', label: 'FP16 / BF16 (2 bytes/param)', bytes: 2 },
  { id: 'int8', label: 'INT8 (1 byte/param)', bytes: 1 },
  { id: 'int4', label: '4-bit (~0.5–0.56 bytes w/ scales)', bytes: 0.5 },
];

function QuantizationDemo() {
  const [params, setParams] = useState(7);
  const [precision, setPrecision] = useState('int4');
  const chosen = PRECISIONS.find((p) => p.id === precision);
  const gb = params * chosen.bytes;

  const hardwareNote =
    gb <= 6
      ? 'Fits on a modern 8–16 GB laptop for typical chat context!'
      : gb <= 18
      ? 'Fits on a single 24 GB desktop GPU with room for moderate context.'
      : gb <= 40
      ? 'Fits on a 48 GB GPU (or 2 × 24 GB GPUs) at short/medium context, or 80 GB for long context.'
      : 'Requires an 80 GB server GPU or multi-GPU tensor parallelism.';

  return (
    <Panel title="Weight Memory Calculator (+ Context-Dependent KV Cache)">
      <div className="flex gap-2">
        {[7, 13, 70].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setParams(p)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              p === params
                ? 'bg-primary text-white'
                : 'border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            {p}B Model
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {PRECISIONS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPrecision(p.id)}
            className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${
              p.id === precision
                ? 'border-primary bg-primary-container text-on-primary-container'
                : 'border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <div className="flex justify-between gap-2">
              <span>{p.label}</span>
              <span className="shrink-0 font-bold">{params * p.bytes} GB</span>
            </div>
          </button>
        ))}
      </div>

      <p className="mt-3 rounded-xl border border-outline-variant bg-white p-3 text-xs leading-relaxed text-on-surface-variant">
        Raw weight memory: <strong>{gb} GB</strong> (block scales add ~10% on 4-bit, e.g. ~4.0 GB
        for 7B). <strong>{hardwareNote}</strong> Note: extra RAM for the KV cache scales with{' '}
        <em>context length, batch size, and GQA</em>—not a fixed percentage of weight size.
      </p>
    </Panel>
  );
}

/* 7. KV Cache */
const CONTEXT_STEPS = [512, 2048, 4096, 8192, 32768];

function KvCacheDemo() {
  const [idx, setIdx] = useState(2);
  const tokens = CONTEXT_STEPS[idx];
  const mhaGb = (tokens * 524288) / 1024 ** 3; // Llama-2-7B (32 KV heads)
  const gqaGb = mhaGb / 4; // Llama-3-8B (8 KV heads = 4x smaller)
  const withoutCache = (tokens * (tokens + 1)) / 2;

  return (
    <Panel title="KV Cache Memory & Compute Savings (FP16, Batch = 1)">
      <label htmlFor="kv-slider" className="text-sm font-semibold text-on-surface">
        Sequence length: {tokens.toLocaleString()} tokens
      </label>
      <input
        id="kv-slider"
        type="range"
        min="0"
        max={CONTEXT_STEPS.length - 1}
        value={idx}
        onChange={(e) => setIdx(Number(e.target.value))}
        className="mt-2 w-full accent-primary"
      />
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-outline-variant bg-white p-3.5">
          <p className="text-xs text-outline">KV Cache RAM (MHA vs. Modern GQA)</p>
          <p className="mt-1 text-xl font-extrabold text-on-primary-container">
            {mhaGb.toFixed(2)} GiB <span className="text-xs font-semibold text-outline">(32 KV heads)</span>
          </p>
          <p className="mt-0.5 text-sm font-bold text-secondary">
            → {gqaGb.toFixed(2)} GiB with 8-head GQA (4× smaller!)
          </p>
        </div>
        <div className="rounded-xl border border-outline-variant bg-white p-3.5 text-xs text-on-surface-variant">
          <p>
            Without cache: <strong className="text-rose-700">{withoutCache.toLocaleString()}</strong>{' '}
            token steps
          </p>
          <p className="mt-1">
            With cache: <strong className="text-secondary">{tokens.toLocaleString()}</strong>{' '}
            token steps
          </p>
        </div>
      </div>
    </Panel>
  );
}

/* 8. Agents */
const AGENT_STEPS = [
  { label: '1. Goal', who: 'User', body: 'Should I carry an umbrella in Mumbai tomorrow?' },
  { label: '2. Think', who: 'LLM', body: 'I need live weather data. I will output a structured get_weather call.' },
  { label: '3. Act', who: 'LLM → Host App', body: '{ "tool": "get_weather", "city": "Mumbai", "day": "tomorrow" }', code: true },
  { label: '4. Observe', who: 'Host App → LLM', body: '{ "rain_chance": 80, "temp_c": 29 }', code: true },
  { label: '5. Answer', who: 'LLM', body: 'Yes—carry an umbrella! Rain chance in Mumbai tomorrow is 80%.' },
];

function AgentDemo() {
  const [step, setStep] = useState(0);

  return (
    <Panel title="Step Through One Agent Tool-Call Loop">
      <div className="space-y-2">
        {AGENT_STEPS.slice(0, step + 1).map((s) => (
          <div key={s.label} className="rounded-xl border border-outline-variant bg-white p-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded bg-primary px-2 py-0.5 font-bold text-white">{s.label}</span>
              <span className="text-outline">{s.who}</span>
            </div>
            <p className={`mt-1.5 text-xs sm:text-sm ${s.code ? 'font-mono text-on-primary-container' : 'text-on-surface'}`}>
              {s.body}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between">
        <button
          type="button"
          onClick={() => setStep(0)}
          className="rounded-lg border border-outline-variant bg-white px-3 py-1.5 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
        >
          Reset
        </button>
        <button
          type="button"
          disabled={step === AGENT_STEPS.length - 1}
          onClick={() => setStep(step + 1)}
          className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-on-primary-container disabled:bg-surface-container disabled:text-outline"
        >
          {step < AGENT_STEPS.length - 1 ? 'Next Step' : 'Loop Completed'}
        </button>
      </div>
    </Panel>
  );
}

/* 9. Evaluation */
const SAFEGUARDS = [
  'Ground answers in retrieved documents (RAG) with verifiable citations',
  'Instruct the model to say "I don’t know" when context is insufficient',
  'Use low temperature (0.0–0.3) for factual extraction tasks',
  'Enforce JSON schemas in code and validate tool outputs',
  'Run regression evals on 50–200 real domain test cases before every release',
];

function EvalDemo() {
  const [checked, setChecked] = useState([0, 2]);
  const toggle = (i) =>
    setChecked((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  return (
    <Panel title="Interactive Checklist — Click Safeguards to Build Your Defense">
      <div className="space-y-2">
        {SAFEGUARDS.map((s, i) => {
          const on = checked.includes(i);
          return (
            <button
              key={s}
              type="button"
              onClick={() => toggle(i)}
              className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition sm:text-sm ${
                on
                  ? 'border-emerald-complete bg-secondary-container text-on-secondary-container font-medium'
                  : 'border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {on ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
              ) : (
                <Circle className="h-4 w-4 shrink-0 text-outline" />
              )}
              {s}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs font-semibold text-on-surface-variant">
        {checked.length} of {SAFEGUARDS.length} safeguards active (click any row above to toggle).
      </p>
    </Panel>
  );
}

const TOPICS = [
  {
    id: 'context',
    level: 'Intermediate',
    icon: ScrollText,
    title: 'Context Window',
    oneLiner: 'The maximum number of tokens an LLM can attend to in a single request.',
    why: 'LLM APIs are stateless between calls. Once total prompt + reply tokens exceed the context limit, older messages must be truncated or summarized.',
    Demo: ContextWindowDemo,
  },
  {
    id: 'sampling',
    level: 'Intermediate',
    icon: Dice5,
    title: 'Top-k & Top-p Sampling',
    oneLiner: 'Truncation rules that prune unlikely tail tokens before random sampling.',
    why: 'Combining temperature (~0.7) with top-p (~0.9, nucleus sampling) keeps prose natural while blocking erratic 0.01% tokens.',
    Demo: SamplingDemo,
  },
  {
    id: 'rag',
    level: 'Intermediate',
    icon: Database,
    title: 'How RAG Works Inside',
    oneLiner: 'Chunk → Embed → Store → Hybrid Retrieve & Rerank → Augment → Generate.',
    why: 'Connects parametric LLM reasoning to live, non-parametric documents with citations—without retraining weights.',
    Demo: RagDemo,
  },
  {
    id: 'loss',
    level: 'Intermediate',
    icon: TrendingDown,
    title: 'Training Loss & Perplexity',
    oneLiner: 'Cross-entropy loss (−ln p) measures how surprised the model was by the true next token.',
    why: 'Pre-training and SFT use backpropagation and gradient descent to steadily push this single loss metric downward across trillions of tokens.',
    Demo: LossDemo,
  },
  {
    id: 'scaling',
    level: 'Advanced',
    icon: TrendingUp,
    title: 'Scaling Laws (Pre-Train & Test-Time)',
    oneLiner: 'Predictable power laws govern parameter count, data tokens (~20× params), and thinking tokens.',
    why: 'Explains both Chinchilla pre-training balance, modern small-model over-training for cheap serving, and test-time reasoning scaling.',
    Demo: ScalingDemo,
  },
  {
    id: 'quant',
    level: 'Advanced',
    icon: HardDrive,
    title: 'Quantization (16-bit → 4-bit)',
    oneLiner: 'Stores weights in lower bit-widths (INT8 / 4-bit) with block scaling factors.',
    why: 'Cuts weight VRAM ~3.5×–4× compared to FP16 so 7B–70B open-weight models run on laptops and single workstations.',
    Demo: QuantizationDemo,
  },
  {
    id: 'kv',
    level: 'Advanced',
    icon: Zap,
    title: 'KV Cache & Inference Speed',
    oneLiner: 'Caches past Key and Value tensors per layer after prefill so decode steps run in linear time.',
    why: 'Eliminates quadratic re-computation during generation—and motivates Grouped-Query Attention (GQA) to shrink cache RAM 4×–8×.',
    Demo: KvCacheDemo,
  },
  {
    id: 'agents',
    level: 'Advanced',
    icon: Bot,
    title: 'Agents & Tool Calling',
    oneLiner: 'An LLM operating in a Goal → Think → Act → Observe loop with external tools.',
    why: 'Note that the LLM only emits structured JSON requests—your host application executes the tool with proper permissions and returns results.',
    Demo: AgentDemo,
  },
  {
    id: 'eval',
    level: 'Advanced',
    icon: ClipboardCheck,
    title: 'Evaluation & Hallucination Control',
    oneLiner: 'Domain test suites, grounding, and schema validation before shipping to production.',
    why: 'Because next-token predictors optimize plausibility rather than truth, systematic evals and citations are essential in real apps.',
    Demo: EvalDemo,
  },
];

export function GoingDeeperSection({ level = 'Intermediate' }) {
  const subset = useMemo(() => TOPICS.filter((t) => t.level === level), [level]);
  const [subIdx, setSubIdx] = useState(0);

  const safeIdx = Math.min(subIdx, subset.length - 1);
  const active = subset[safeIdx];
  const ActiveIcon = active.icon;
  const ActiveDemo = active.Demo;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <p className="text-sm text-on-surface-variant">
          Read these <strong>{subset.length} focused topics</strong> in order:
        </p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {subset.map((t, idx) => {
            const isActive = idx === safeIdx;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubIdx(idx)}
                className={`rounded-xl border p-3 text-left transition ${
                  isActive
                    ? 'border-primary bg-primary text-white'
                    : 'border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <span
                  className={`block text-xs font-bold ${
                    isActive ? 'text-white/85' : 'text-on-primary-container'
                  }`}
                >
                  Part {idx + 1} of {subset.length}
                </span>
                <span className="mt-0.5 block text-sm font-bold leading-snug">{t.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 border-t border-outline-variant pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                <ActiveIcon className="h-5 w-5" />
              </span>
              <div>
                <span className="text-xs font-bold text-on-primary-container">
                  Topic {safeIdx + 1} of {subset.length}
                </span>
                <h3 className="text-xl font-bold text-on-surface">{active.title}</h3>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setSubIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-outline-variant bg-white px-3 py-1.5 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev Topic
              </button>
              <button
                type="button"
                disabled={safeIdx === subset.length - 1}
                onClick={() => setSubIdx((i) => Math.min(subset.length - 1, i + 1))}
                className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-on-primary-container disabled:bg-surface-container disabled:text-outline"
              >
                Next Topic
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <p className="mt-4 rounded-xl border border-primary/30 bg-primary-container px-4 py-2.5 text-sm font-medium text-on-primary-container">
            {active.oneLiner}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-on-surface-variant sm:text-base">
            {active.why}
          </p>

          <div className="mt-5">
            <ActiveDemo key={active.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
