import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  NotebookPen,
  Network,
  ArrowRight,
  Repeat,
  GitCompare,
} from 'lucide-react';

function clockCoords(deg, r = 27) {
  const rad = (deg * Math.PI) / 180;
  return {
    x2: Number((45 + r * Math.sin(rad)).toFixed(1)),
    y2: Number((45 - r * Math.cos(rad)).toFixed(1)),
  };
}

const EXAMPLES = {
  dog: {
    id: 'dog',
    label: 'Example A: "The dog chased its tail..."',
    promptText: 'The dog chased its tail because it was bored',
    qkvExample: {
      queryToken: '"it" (pos 7)',
      queryAsk: 'Looking for a singular animal or subject mentioned earlier',
      keyToken: '"dog" (pos 2)',
      keyOffer: 'Singular noun, animate subject ("dog")',
      valuePayload: 'Passes "dog" meaning vector forward into "it"',
    },
    tokens: [
      { word: 'The', raw: 'The', id: 791 },
      { word: 'dog', raw: '␣dog', id: 5679 },
      { word: 'chased', raw: '␣chased', id: 44589 },
      { word: 'its', raw: '␣its', id: 1202 },
      { word: 'tail', raw: '␣tail', id: 16216 },
      { word: 'because', raw: '␣because', id: 1606 },
      { word: 'it', raw: '␣it', id: 433 },
      { word: 'was', raw: '␣was', id: 574 },
      { word: 'bored', raw: '␣bored', id: 28829 },
    ],
    mapCluster: { main: 'dog', near: 'puppy', far: 'bored' },
    vectors: [
      ['"dog"', '[0.81, -0.24, 0.55, …]'],
      ['"tail"', '[0.42, 0.67, -0.19, …]'],
      ['"it"', '[0.18, -0.09, 0.72, …]'],
    ],
    ropePresets: [
      { word: 'dog', pos: 2, deg: 24 },
      { word: 'tail', pos: 5, deg: 60 },
      { word: 'it', pos: 7, deg: 84 },
    ],
    defaultSelectedIdx: 6, // "it"
    heads: {
      pronoun: {
        name: 'Head 1 · Pronoun & Subject Link',
        desc: 'Tracks who pronouns like "its" and "it" refer back to.',
        targets: [
          { 0: 1.0 },
          { 0: 0.28, 1: 0.72 },
          { 1: 0.62, 2: 0.28, 0: 0.1 },
          { 1: 0.74, 2: 0.16, 3: 0.1 },
          { 3: 0.48, 1: 0.34, 4: 0.18 },
          { 2: 0.46, 4: 0.24, 5: 0.3 },
          { 1: 0.82, 4: 0.11, 6: 0.07 },
          { 6: 0.61, 1: 0.19, 7: 0.2 },
          { 1: 0.48, 6: 0.34, 8: 0.18 },
        ],
      },
      action: {
        name: 'Head 2 · Action & Cause Link',
        desc: 'Connects actions and reasons ("bored" → "chased", "tail" → "chased").',
        targets: [
          { 0: 1.0 },
          { 0: 0.35, 1: 0.65 },
          { 1: 0.58, 2: 0.42 },
          { 2: 0.52, 1: 0.33, 3: 0.15 },
          { 2: 0.64, 3: 0.21, 4: 0.15 },
          { 2: 0.62, 4: 0.2, 5: 0.18 },
          { 2: 0.44, 1: 0.41, 6: 0.15 },
          { 5: 0.42, 6: 0.38, 7: 0.2 },
          { 2: 0.54, 5: 0.28, 8: 0.18 },
        ],
      },
    },
    predictions: [
      { word: '"."', pct: 58, primaryBar: true },
      { word: '"and"', pct: 24, primaryBar: false },
      { word: '"so"', pct: 12, primaryBar: false },
      { word: 'others', pct: 6, primaryBar: false },
    ],
  },
  cat: {
    id: 'cat',
    label: 'Example B: "The cat sat on the"',
    promptText: 'The cat sat on the',
    qkvExample: {
      queryToken: '"the" (pos 5)',
      queryAsk: 'After "sat on", looking for what kind of noun comes next',
      keyToken: '"sat" / "cat"',
      keyOffer: 'Indoor pet sitting on a flat household surface',
      valuePayload: 'Blends "cat + sat + on" context to predict "mat"',
    },
    tokens: [
      { word: 'The', raw: 'The', id: 791 },
      { word: 'cat', raw: '␣cat', id: 8415 },
      { word: 'sat', raw: '␣sat', id: 7731 },
      { word: 'on', raw: '␣on', id: 389 },
      { word: 'the', raw: '␣the', id: 279 },
    ],
    mapCluster: { main: 'cat', near: 'kitten', far: 'sat' },
    vectors: [
      ['"cat"', '[0.77, 0.31, -0.18, …]'],
      ['"sat"', '[-0.29, 0.64, 0.41, …]'],
      ['"the"', '[0.11, -0.38, 0.69, …]'],
    ],
    ropePresets: [
      { word: 'The', pos: 1, deg: 12 },
      { word: 'sat', pos: 3, deg: 36 },
      { word: 'the', pos: 5, deg: 60 },
    ],
    defaultSelectedIdx: 4, // "the"
    heads: {
      pronoun: {
        name: 'Head 1 · Phrase & Preposition Link',
        desc: 'Links trailing "the" to "on" and "sat" to expect a surface noun next.',
        targets: [
          { 0: 1.0 },
          { 0: 0.32, 1: 0.68 },
          { 1: 0.66, 2: 0.24, 0: 0.1 },
          { 2: 0.58, 1: 0.27, 3: 0.15 },
          { 3: 0.52, 2: 0.31, 1: 0.17 },
        ],
      },
      action: {
        name: 'Head 2 · Actor–Verb Link',
        desc: 'Tracks who performed the action ("sat" → "cat") so cat-sized places rank higher.',
        targets: [
          { 0: 1.0 },
          { 0: 0.3, 1: 0.7 },
          { 1: 0.78, 2: 0.22 },
          { 1: 0.49, 2: 0.36, 3: 0.15 },
          { 1: 0.56, 3: 0.29, 4: 0.15 },
        ],
      },
    },
    predictions: [
      { word: '"mat"', pct: 72, primaryBar: true },
      { word: '"floor"', pct: 12, primaryBar: false },
      { word: '"roof"', pct: 5, primaryBar: false },
      { word: 'others', pct: 11, primaryBar: false },
    ],
  },
};

export function ArchitectureExplorer() {
  const [exampleKey, setExampleKey] = useState('dog');
  const [depth, setDepth] = useState('kid'); // 'kid' | 'pro'
  const [playing, setPlaying] = useState(false);
  const [finishedFlow, setFinishedFlow] = useState(false);
  const [activeSeq, setActiveSeq] = useState(1);
  const [ropeIdx, setRopeIdx] = useState(0);
  const [headKey, setHeadKey] = useState('pronoun');
  const [blockSubLayer, setBlockSubLayer] = useState('attention'); // 'qkv' | 'attention' | 'ffn' | 'norm'
  const [selectedWordIdx, setSelectedWordIdx] = useState(EXAMPLES.dog.defaultSelectedIdx);

  const stageRefs = useRef({});
  const ex = EXAMPLES[exampleKey];

  const handleSelectExample = (key) => {
    setExampleKey(key);
    setRopeIdx(0);
    setSelectedWordIdx(EXAMPLES[key].defaultSelectedIdx);
  };

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setActiveSeq((prev) => {
        if (prev >= 5) {
          setPlaying(false);
          setFinishedFlow(true);
          return 5;
        }
        const next = prev + 1;
        const el = stageRefs.current[next];
        if (el && typeof el.scrollIntoView === 'function') {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return next;
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [playing]);

  const handlePlayToggle = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    setFinishedFlow(false);
    setActiveSeq(1);
    setPlaying(true);
  };

  const rope = ex.ropePresets[ropeIdx] || ex.ropePresets[0];
  const hand = clockCoords(rope.deg);

  const safeWordIdx = Math.min(selectedWordIdx, ex.tokens.length - 1);
  const selectedWord = ex.tokens[safeWordIdx].word;
  const activeHead = ex.heads[headKey];
  const currentTargets = activeHead.targets[safeWordIdx] || { 0: 1 };

  const strongestEarlier = Object.entries(currentTargets).reduce(
    (best, [k, v]) => (Number(k) !== safeWordIdx && v > best.val ? { idx: Number(k), val: v } : best),
    { idx: safeWordIdx, val: 0 }
  );
  const strongestWord = ex.tokens[strongestEarlier.idx]?.word || selectedWord;
  const strongestPct = Math.round(
    (strongestEarlier.val || currentTargets[safeWordIdx] || 1) * 100
  );

  const stageBorder = (num) =>
    activeSeq === num
      ? 'border-2 border-primary bg-primary-container/25'
      : 'border border-outline-variant bg-surface';

  const stageBadge = (num) =>
    activeSeq === num
      ? 'bg-primary text-on-primary'
      : 'bg-surface-container-high text-on-surface';

  return (
    <div className="space-y-6">
      <p className="max-w-prose text-[17px] leading-[27px] text-on-surface">
        When you type a prompt into a language model, every word passes through five clear stages—from
        subword tokens to 32–96 stacked Transformer blocks—until one next token is chosen and fed
        back in to continue speaking.
      </p>

      {/* Main 5-Stage Interactive Card */}
      <section className="flex flex-col gap-5 rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 sm:p-8">
        {/* Top Controls Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-outline-variant pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-on-surface">
              5-Stage Interactive Transformer Flow
            </h2>
            <p className="text-sm text-on-surface-variant">
              Follow one sentence end-to-end, or toggle between Kid-Friendly and Technical Deep-Dive.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePlayToggle}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-xs font-bold text-on-primary transition hover:bg-on-primary-container"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause Flow
                </>
              ) : finishedFlow ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay Flow
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Play Flow
                </>
              )}
            </button>

            <div
              className="inline-flex rounded-md border border-outline-variant bg-surface-container-low p-0.5"
              role="group"
              aria-label="Explanation depth"
            >
              <button
                type="button"
                onClick={() => setDepth('kid')}
                className={`rounded-sm px-3 py-1.5 text-xs font-bold transition ${
                  depth === 'kid'
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant'
                }`}
              >
                Kid-Friendly
              </button>
              <button
                type="button"
                onClick={() => setDepth('pro')}
                className={`rounded-sm px-3 py-1.5 text-xs font-bold transition ${
                  depth === 'pro'
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant'
                }`}
              >
                Deep-Dive
              </button>
            </div>
          </div>
        </div>

        {/* Consistent Sentence Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-outline-variant bg-surface-container-low px-3.5 py-2.5">
          <span className="text-xs font-bold text-on-surface-variant">
            Trace this prompt across all 5 stages:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {Object.values(EXAMPLES).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectExample(item.id)}
                className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                  exampleKey === item.id
                    ? 'bg-primary text-on-primary'
                    : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* STAGE 1: TOKENIZATION */}
        <div
          ref={(el) => {
            stageRefs.current[1] = el;
          }}
          onClick={() => setActiveSeq(1)}
          className={`flex cursor-pointer flex-col gap-3 rounded-lg p-4 transition sm:p-5 ${stageBorder(1)}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${stageBadge(1)}`}>
                1
              </span>
              <span className="text-[13px] font-bold text-primary">
                Tokenization · Subword Pieces &amp; Vocabulary IDs
              </span>
            </div>
            <span className="font-mono text-xs font-semibold text-on-surface-variant">
              {ex.tokens.length} tokens · BPE (V = 128,256)
            </span>
          </div>

          {depth === 'kid' ? (
            <p className="text-sm text-on-surface-variant">
              Subword tokenizers (like Byte-Pair Encoding) keep common words whole and split rare
              words into smaller known bricks—so the model never crashes on an &quot;unknown
              word&quot;. Even spaces (<code className="rounded bg-surface-container px-1 font-mono text-xs">␣</code>)
              are attached, giving <strong>&quot;The&quot; (#791)</strong> and{' '}
              <strong>&quot;␣the&quot; (#279)</strong> different IDs.
            </p>
          ) : (
            <p className="font-mono text-xs text-on-surface-variant">
              Byte-level BPE segments UTF-8 byte streams without [UNK] fallbacks into vocabulary indices V = 128,256 (leading whitespace merged into word prefixes) → tensor shape [1, {ex.tokens.length}] int32.
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            {ex.tokens.map((t, i) => (
              <span
                key={`${t.raw}-${i}`}
                className="rounded border border-outline-variant bg-surface-container-lowest px-2.5 py-1.5 font-mono text-xs font-semibold text-on-surface"
              >
                {t.raw} <span className="text-on-surface-variant">#{t.id}</span>
              </span>
            ))}
          </div>
        </div>

        <FlowArrow />

        {/* STAGE 2: EMBEDDING */}
        <div
          ref={(el) => {
            stageRefs.current[2] = el;
          }}
          onClick={() => setActiveSeq(2)}
          className={`flex cursor-pointer flex-col gap-3 rounded-lg p-4 transition sm:p-5 ${stageBorder(2)}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${stageBadge(2)}`}>
                2
              </span>
              <span className="text-[13px] font-bold text-primary">
                Token Embedding · Turning IDs into Meaning Vectors
              </span>
            </div>
            <span className="font-mono text-xs font-semibold text-on-surface-variant">
              d_model = 4,096
            </span>
          </div>

          {depth === 'kid' ? (
            <p className="text-sm text-on-surface-variant">
              Each token ID is looked up in an embedding table of 4,096 numbers. Words with related
              meanings (&quot;{ex.mapCluster.main}&quot; and &quot;{ex.mapCluster.near}&quot;) sit
              close together in this meaning space.
            </p>
          ) : (
            <p className="font-mono text-xs text-on-surface-variant">
              Equivalent to multiplying a one-hot vector by embedding matrix W_E ∈ ℝ^(128256 × 4096) (2017 base used d_model = 512), yielding initial residual stream X₀ ∈ ℝ^({ex.tokens.length} × 4096).
            </p>
          )}

          <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
            <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-3 sm:col-span-5">
              <svg viewBox="0 0 220 110" className="h-auto w-full" role="img" aria-label="2D embedding map">
                <line x1="16" y1="94" x2="206" y2="94" stroke="#D9E1E8" strokeWidth="1.5" />
                <line x1="22" y1="12" x2="22" y2="98" stroke="#D9E1E8" strokeWidth="1.5" />
                <circle cx="74" cy="38" r="28" fill="#EEF4FF" opacity="0.9" />
                <circle cx="64" cy="34" r="4.5" fill="#0056D2" />
                <text x="72" y="38" fill="#00419E" fontSize="12" fontWeight="700">
                  {ex.mapCluster.main}
                </text>
                <circle cx="80" cy="50" r="4" fill="#0E8A4E" />
                <text x="88" y="53" fill="#0E7A45" fontSize="11" fontWeight="600">
                  {ex.mapCluster.near}
                </text>
                <circle cx="160" cy="72" r="4.5" fill="#92400E" />
                <text x="168" y="75" fill="#92400E" fontSize="12" fontWeight="700">
                  {ex.mapCluster.far}
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:col-span-7">
              {ex.vectors.map(([w, vec]) => (
                <div
                  key={w}
                  className="flex items-center justify-between gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-xs"
                >
                  <span className="font-semibold text-on-surface">{w}</span>
                  <span className="text-on-surface-variant">{vec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <FlowArrow />

        {/* REPEATED TRANSFORMER STACK WRAPPER */}
        <div className="flex flex-col gap-4 rounded-xl border-2 border-dashed border-primary/40 bg-primary-container/15 p-3.5 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 text-xs font-extrabold text-on-primary-container">
              <Repeat className="h-3.5 w-3.5" />
              Stacked Transformer Blocks · Repeated 32 to 96 Times
            </span>
            <span className="text-xs font-semibold text-on-surface-variant">
              Stages 3 &amp; 4 execute inside every layer
            </span>
          </div>

          {/* STAGE 3: POSITIONAL ENCODING / RoPE */}
          <div
            ref={(el) => {
              stageRefs.current[3] = el;
            }}
            onClick={() => setActiveSeq(3)}
            className={`flex cursor-pointer flex-col gap-3 rounded-lg p-4 transition sm:p-5 ${stageBorder(3)}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${stageBadge(3)}`}>
                  3
                </span>
                <span className="text-[13px] font-bold text-primary">
                  Positional Info (RoPE) · Curing Attention&apos;s Order-Blindness
                </span>
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums text-on-surface-variant">
                pos {rope.pos} (1-indexed) × 12° → θ = {rope.deg}°
              </span>
            </div>

            {depth === 'kid' ? (
              <p className="text-sm text-on-surface-variant">
                On its own, Attention reads all words in parallel like a scrambled bag—without
                positions, <em>&quot;dog bites man&quot;</em> and <em>&quot;man bites dog&quot;</em>{' '}
                look identical! While 2017 Transformers added wave numbers once at the start, modern{' '}
                <strong>RoPE</strong> rotates only <strong>Query</strong> and <strong>Key</strong>{' '}
                vectors (never Value) across fast and slow clock hands inside every layer.
              </p>
            ) : (
              <p className="font-mono text-xs text-on-surface-variant">
                Attention is permutation-equivariant without positions. 2017 added sin/cos waves PE(pos,2i)=sin(pos/10000^(2i/d)) once to X₀; modern RoPE rotates Q &amp; K (leaving V unrotated) in d_k/2 2D frequency pairs by m·θᵢ (θᵢ = b^(−2i/d), b = 500,000 in Llama 3) so q_mᵀ k_n depends only on relative offset (m − n).
              </p>
            )}

            <div className="flex flex-col items-center gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-4 sm:flex-row">
              <svg viewBox="0 0 90 90" className="h-20 w-20 shrink-0" role="img" aria-label="Rotary position clock dial">
                <circle cx="45" cy="45" r="36" fill="#F5F7FA" stroke="#D9E1E8" strokeWidth="2" />
                <line x1="45" y1="9" x2="45" y2="15" stroke="#94A3B8" strokeWidth="1.5" />
                <text x="41" y="23" fill="#475569" fontSize="8" fontWeight="700">
                  0°
                </text>
                <circle cx="45" cy="45" r="3.5" fill="#0D0D0D" />
                <line
                  x1="45"
                  y1="45"
                  x2={hand.x2}
                  y2={hand.y2}
                  stroke="#0056D2"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>

              <div className="flex flex-wrap gap-2">
                {ex.ropePresets.map((r, idx) => (
                  <button
                    key={r.word}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSeq(3);
                      setRopeIdx(idx);
                    }}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition ${
                      idx === ropeIdx
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    &quot;{r.word}&quot; (pos {r.pos} · {r.deg}°)
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* STAGE 4: TRANSFORMER BLOCK (4 Complete Sub-Tabs!) */}
          <div
            ref={(el) => {
              stageRefs.current[4] = el;
            }}
            onClick={() => setActiveSeq(4)}
            className={`flex cursor-pointer flex-col gap-4 rounded-lg p-4 transition sm:p-5 ${stageBorder(4)}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${stageBadge(4)}`}>
                  4
                </span>
                <span className="text-[13px] font-bold text-primary">
                  Inside Each Transformer Block · 4 Core Mechanisms
                </span>
              </div>
              <span className="font-mono text-xs font-semibold text-on-surface-variant">
                Q/K/V + GQA + SwiGLU + Pre-RMSNorm
              </span>
            </div>

            {/* 4 Sub-Component Tabs */}
            <div
              className="flex flex-wrap gap-1.5 border-b border-outline-variant pb-3"
              onClick={(e) => e.stopPropagation()}
            >
              {[
                { id: 'attention', label: '4a. Multi-Head & GQA Spotlight' },
                { id: 'qkv', label: '4b. Q, K, V & √dₖ Scaling' },
                { id: 'ffn', label: '4c. Feed-Forward (SwiGLU)' },
                { id: 'norm', label: '4d. Residual & Pre-Norm' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveSeq(4);
                    setBlockSubLayer(tab.id);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                    blockSubLayer === tab.id
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* 4a. Multi-Head Self-Attention, GQA & KV Cache */}
            {blockSubLayer === 'attention' && (
              <div className="flex flex-col gap-3" onClick={(e) => e.stopPropagation()}>
                {depth === 'kid' ? (
                  <p className="text-sm text-on-surface-variant">
                    <strong>Multi-Head</strong> runs 32 attention spotlights in parallel (then mixes
                    their findings together with an output layer <strong>W_O</strong>). Modern LLMs
                    also share 8 Key/Value memories across 32 Query heads (
                    <strong>Grouped-Query Attention</strong>) and save past Keys &amp; Values in a{' '}
                    <strong>KV Cache</strong> so generating new words stays fast!
                  </p>
                ) : (
                  <p className="font-mono text-xs text-on-surface-variant">
                    GQA (32 Q-heads, 8 KV-heads, d_k = 128) shrinks inference KV-cache RAM 4× during token-by-token decoding after parallel prefill; head outputs Z₁..Z₃₂ are concatenated and projected via W_O ∈ ℝ^(4096 × 4096).
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  {Object.entries(ex.heads).map(([key, hObj]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setHeadKey(key)}
                      className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                        headKey === key
                          ? 'border border-primary bg-primary-container text-on-primary-container'
                          : 'border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                    >
                      {hObj.name}
                    </button>
                  ))}
                  <span className="text-xs text-on-surface-variant">— {activeHead.desc}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {ex.tokens.map((item, idx) => {
                    const weight = currentTargets[idx] || 0;
                    const isSelected = idx === safeWordIdx;
                    const isStrongTarget = !isSelected && weight >= 0.45;
                    const isFuture = idx > safeWordIdx;

                    return (
                      <button
                        key={`${item.word}-${idx}`}
                        type="button"
                        onClick={() => {
                          setActiveSeq(4);
                          setSelectedWordIdx(idx);
                        }}
                        className={`rounded-md border px-3 py-1.5 text-[15px] transition ${
                          isSelected
                            ? 'border-primary bg-primary font-bold text-on-primary'
                            : isStrongTarget
                            ? 'border-emerald-complete bg-secondary-container font-bold text-on-secondary-container'
                            : weight > 0
                            ? 'border-primary/40 bg-primary-container font-semibold text-on-primary-container'
                            : isFuture
                            ? 'border-outline-variant bg-surface-container-low text-outline opacity-60 hover:opacity-100'
                            : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary'
                        }`}
                      >
                        {item.word}
                        {!isSelected && weight > 0 && (
                          <span className="ml-1 text-xs opacity-85">
                            {Math.round(weight * 100)}%
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5 rounded-md border border-outline-variant bg-surface-container-lowest p-3.5 text-sm text-on-surface">
                  <Network className="h-5 w-5 shrink-0 text-primary" />
                  {safeWordIdx === 0 ? (
                    <p>
                      Because <strong>&quot;{selectedWord}&quot;</strong> is the very first token, no
                      earlier words exist yet—so the causal mask sets all future words to{' '}
                      <code>−∞</code> (0% after Softmax) and keeps <strong>100%</strong> on itself.
                    </p>
                  ) : (
                    <p>
                      In <strong>{activeHead.name}</strong>, processing{' '}
                      <strong>&quot;{selectedWord}&quot;</strong> routes{' '}
                      <strong>{strongestPct}%</strong> of its attention to{' '}
                      <strong>&quot;{strongestWord}&quot;</strong> while future words to the right
                      are masked out with <code>−∞</code> → 0%.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* 4b. Query, Key, Value (Q, K, V) & Scaled Dot-Product */}
            {blockSubLayer === 'qkv' && (
              <div className="flex flex-col gap-3" onClick={(e) => e.stopPropagation()}>
                {depth === 'kid' ? (
                  <p className="text-sm text-on-surface-variant">
                    How does Attention decide which words match? Every word creates{' '}
                    <strong>three small vectors</strong> using learned matrices (
                    <strong>W_Q, W_K, W_V</strong>)—just like searching a filing cabinet:
                  </p>
                ) : (
                  <p className="font-mono text-xs text-on-surface-variant">
                    Q = X W_Q, K = X W_K, V = X W_V (with W_Q ≠ W_K allowing asymmetric relevance). Attention(Q,K,V) = softmax((Q Kᵀ) / √d_k + M_causal) V.
                  </p>
                )}

                <div className="grid gap-2.5 sm:grid-cols-3">
                  <div className="rounded-md border border-primary/40 bg-primary-container/50 p-3">
                    <span className="text-xs font-extrabold text-on-primary-container">
                      1. Query (Q) · &quot;What I seek&quot;
                    </span>
                    <p className="mt-1 font-mono text-xs font-bold text-on-surface">
                      {ex.qkvExample.queryToken}
                    </p>
                    <p className="mt-1 text-xs text-on-surface-variant">{ex.qkvExample.queryAsk}</p>
                  </div>
                  <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-3">
                    <span className="text-xs font-extrabold text-primary">
                      2. Key (K) · &quot;My index label&quot;
                    </span>
                    <p className="mt-1 font-mono text-xs font-bold text-on-surface">
                      {ex.qkvExample.keyToken}
                    </p>
                    <p className="mt-1 text-xs text-on-surface-variant">{ex.qkvExample.keyOffer}</p>
                  </div>
                  <div className="rounded-md border border-emerald-complete bg-secondary-container/60 p-3">
                    <span className="text-xs font-extrabold text-on-secondary-container">
                      3. Value (V) · &quot;What I pass on&quot;
                    </span>
                    <p className="mt-1 font-mono text-xs font-bold text-on-surface">
                      Weighted Content
                    </p>
                    <p className="mt-1 text-xs text-on-surface-variant">
                      {ex.qkvExample.valuePayload}
                    </p>
                  </div>
                </div>

                <div className="grid gap-2 rounded-md border border-outline-variant bg-surface-container-lowest p-3.5 text-xs sm:grid-cols-2">
                  <div>
                    <strong className="text-on-surface">Why divide by √dₖ (e.g. √128)?</strong>
                    <p className="mt-0.5 text-on-surface-variant">
                      Long vectors produce huge dot-product scores that push Softmax to extreme
                      100%/0% spikes where training gradients vanish. Dividing by √dₖ keeps scores
                      balanced.
                    </p>
                  </div>
                  <div>
                    <strong className="text-on-surface">How does the Causal Mask work?</strong>
                    <p className="mt-0.5 text-on-surface-variant">
                      Before Softmax, future word positions get <code>−∞</code> added to their
                      score. Since <code>e^(−∞) = 0</code>, the model trains on all words in
                      parallel without ever peeking ahead!
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 4c. Feed-Forward Network (SwiGLU vs ReLU/GELU) */}
            {blockSubLayer === 'ffn' && (
              <div className="flex flex-col gap-3" onClick={(e) => e.stopPropagation()}>
                {depth === 'kid' ? (
                  <p className="text-sm text-on-surface-variant">
                    After Attention blends context across words, each word passes alone through a{' '}
                    <strong>Position-wise Feed-Forward Network</strong>—where ~⅔ of parameters store
                    factual knowledge. Modern LLMs use <strong>SwiGLU</strong> (a smart &quot;volume
                    gate&quot; controlling which neurons fire) instead of 2017&apos;s simple ReLU
                    switch.
                  </p>
                ) : (
                  <p className="font-mono text-xs text-on-surface-variant">
                    2017 used ReLU(x W₁ + b₁) W₂ + b₂ (4× expansion; GPT/BERT used GELU). Modern SwiGLU uses gated product (SiLU(x W_gate) ⊙ (x W_up)) W_down: 4,096 → 14,336 → 4,096.
                  </p>
                )}

                <div className="grid grid-cols-1 items-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest p-4 sm:grid-cols-11">
                  <div className="rounded-md border border-outline-variant bg-surface p-3 text-center sm:col-span-3">
                    <span className="block text-xs text-on-surface-variant">Per-Token Input</span>
                    <span className="font-mono text-sm font-bold text-on-surface">4,096 dims</span>
                  </div>
                  <div className="flex justify-center sm:col-span-1">
                    <ArrowRight className="h-4 w-4 rotate-90 text-primary sm:rotate-0" />
                  </div>
                  <div className="rounded-md border border-primary bg-primary-container p-3 text-center sm:col-span-3">
                    <span className="block text-xs font-bold text-on-primary-container">
                      SwiGLU Gate ⊙ Up
                    </span>
                    <span className="font-mono text-sm font-bold text-on-primary-container">
                      14,336 dims
                    </span>
                  </div>
                  <div className="flex justify-center sm:col-span-1">
                    <ArrowRight className="h-4 w-4 rotate-90 text-primary sm:rotate-0" />
                  </div>
                  <div className="rounded-md border border-emerald-complete bg-secondary-container p-3 text-center sm:col-span-3">
                    <span className="block text-xs font-bold text-on-secondary-container">
                      Down-Projection
                    </span>
                    <span className="font-mono text-sm font-bold text-on-secondary-container">
                      4,096 dims
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* 4d. Residual + Pre-RMSNorm vs 2017 Post-LayerNorm */}
            {blockSubLayer === 'norm' && (
              <div className="flex flex-col gap-3" onClick={(e) => e.stopPropagation()}>
                {depth === 'kid' ? (
                  <p className="text-sm text-on-surface-variant">
                    Every sub-layer has a <strong>Residual Highway (+)</strong> that adds the input
                    back so meaning never fades across 96 layers. Modern LLMs normalize{' '}
                    <em>before</em> each sub-layer using fast <strong>RMSNorm</strong> (Pre-Norm),
                    whereas 2017 normalized <em>after</em> adding (Post-LayerNorm), which was much
                    harder to train stably.
                  </p>
                ) : (
                  <p className="font-mono text-xs text-on-surface-variant">
                    2017 Post-LN: LayerNorm(x + Sublayer(x)) required strict warmup. Modern Pre-RMSNorm: x + Sublayer(x / √(mean(x²) + ε) · γ) omits mean-centering and keeps residual gradient highway unobstructed.
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest p-4 font-mono text-xs font-semibold">
                  <span className="rounded bg-surface-container-low px-2.5 py-1.5 text-on-surface">
                    Stream x
                  </span>
                  <span className="text-primary">→</span>
                  <span className="rounded bg-primary-container px-2.5 py-1.5 text-on-primary-container">
                    Sublayer(RMSNorm(x))
                  </span>
                  <span className="text-primary">+</span>
                  <span className="rounded bg-secondary-container px-2.5 py-1.5 text-on-secondary-container">
                    x (Residual Bypass)
                  </span>
                  <span className="text-primary">=</span>
                  <span className="rounded border border-outline-variant bg-surface px-2.5 py-1.5 text-on-surface">
                    Clean Next Layer Input
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <FlowArrow />

        {/* STAGE 5: FINAL NORM + UNEMBEDDING + SOFTMAX + AUTOREGRESSIVE LOOP */}
        <div
          ref={(el) => {
            stageRefs.current[5] = el;
          }}
          onClick={() => setActiveSeq(5)}
          className={`flex cursor-pointer flex-col gap-3 rounded-lg p-4 transition sm:p-5 ${stageBorder(5)}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${stageBadge(5)}`}>
                5
              </span>
              <span className="text-[13px] font-bold text-primary">
                Final Norm + Output Head · Softmax &amp; Autoregressive Loop
              </span>
            </div>
            <span className="font-mono text-xs font-semibold text-on-surface-variant">
              Σ probabilities = 100% → append &amp; repeat
            </span>
          </div>

          {depth === 'kid' ? (
            <p className="text-sm text-on-surface-variant">
              After a final cleanup (<strong>Final RMSNorm</strong>), a Linear{' '}
              <strong>Unembedding layer</strong> scores all 128,256 vocabulary tokens (smaller models
              even reuse the Stage 2 embedding table in reverse—called <strong>Weight Tying</strong>
              !). <strong>Softmax</strong> turns scores into percentages for{' '}
              <strong>&quot;{ex.promptText}&quot;</strong>, picks one token, appends it to the prompt,
              and loops back to generate the next word!
            </p>
          ) : (
            <p className="font-mono text-xs text-on-surface-variant">
              logits z = RMSNorm(X_L[t]) · W_U (where W_U ∈ ℝ^(4096 × 128256) is either untied or weight-tied to W_Eᵀ to halve embedding params); P(wₜ₊₁) = softmax(z / T), sampled and appended autoregressively.
            </p>
          )}

          <div className="flex flex-col gap-2.5">
            {ex.predictions.map((row) => (
              <div key={row.word} className="flex items-center gap-3">
                <span className="w-16 shrink-0 font-mono text-sm font-semibold text-on-surface">
                  {row.word}
                </span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-surface-container-high">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      row.primaryBar ? 'bg-primary' : 'bg-primary/30'
                    }`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <span className="w-10 text-right text-xs font-bold tabular-nums text-on-surface">
                  {row.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2017 Original Encoder-Decoder (Cross-Attention) vs Modern Decoder-Only Comparison */}
      <section className="flex flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 sm:p-7">
        <div className="flex items-center gap-2">
          <GitCompare className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-extrabold text-on-surface">
            2017 Original Transformer vs. Today&apos;s Decoder-Only LLMs
          </h3>
        </div>
        <p className="text-sm text-on-surface-variant">
          Google&apos;s 2017 paper was built for language translation using <strong>two</strong>{' '}
          towers (Encoder + Decoder), whereas chat LLMs like GPT, Claude, Llama, and Gemini keep
          only the streamlined <strong>Decoder</strong> tower:
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-outline-variant bg-surface p-4 text-xs sm:text-sm">
            <span className="font-bold text-on-surface">2017 Encoder–Decoder (Vaswani et al.)</span>
            <ul className="mt-2 space-y-1.5 text-on-surface-variant">
              <li>
                • <strong>Encoder Tower:</strong> Unmasked <em>bidirectional</em> self-attention
                (every input word sees past &amp; future input words).
              </li>
              <li>
                • <strong>Cross-Attention Bridge:</strong> Decoder sends <strong>Queries (Q)</strong>{' '}
                into the Encoder&apos;s <strong>Keys &amp; Values (K, V)</strong> to translate.
              </li>
              <li>
                • <strong>Math choices:</strong> Sinusoidal positions added once, ReLU FFN, Post-LayerNorm.
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-primary/40 bg-primary-container/35 p-4 text-xs sm:text-sm">
            <span className="font-bold text-on-primary-container">
              Modern Decoder-Only LLMs (GPT / Llama / Claude)
            </span>
            <ul className="mt-2 space-y-1.5 text-on-surface-variant">
              <li>
                • <strong>Single Decoder Tower:</strong> Drops the Encoder and Cross-Attention—prompt
                and reply live in one causal sequence.
              </li>
              <li>
                • <strong>Fast Inference:</strong> Causal Self-Attention + GQA + KV Cache speeds up
                token-by-token generation.
              </li>
              <li>
                • <strong>Math upgrades:</strong> RoPE inside every layer, SwiGLU FFN, Pre-RMSNorm.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Warm Amber Everyday Analogy Sticky-Note Card */}
      <aside className="flex flex-col gap-2.5 rounded-lg border border-amber-border bg-amber-note p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 text-amber-ink">
          <div className="flex items-center gap-2">
            <NotebookPen className="h-5 w-5" />
            <span className="text-[17px] font-extrabold">Everyday Analogy — Margin Note</span>
          </div>
          <span className="text-[13px] font-bold">★ Key Intuition</span>
        </div>
        <p className="text-base leading-relaxed text-on-surface">
          Think of each Transformer block as a two-step team repeated 32 to 96 times:{' '}
          <strong>Self-Attention</strong> uses <em>Queries, Keys, and Values</em> like a detective
          linking clues across the page (connecting <em>&quot;it&quot;</em> back to{' '}
          <em>&quot;dog&quot;</em>), and the <strong>Feed-Forward Network</strong> acts like an
          encyclopedia recalling stored world knowledge about what was just connected.
        </p>
      </aside>
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="-my-2 flex justify-center" aria-hidden="true">
      <svg viewBox="0 0 28 28" className="h-6 w-6">
        <path
          d="M14 3 L14 23"
          fill="none"
          stroke="#0056D2"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M9 18 L14 24 L19 18"
          fill="none"
          stroke="#0056D2"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
