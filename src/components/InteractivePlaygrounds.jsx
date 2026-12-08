import { useMemo, useState } from 'react';
import { Sliders, RefreshCw } from 'lucide-react';

const COMMON_SUFFIXES = ['ingly', 'edly', 'ably', 'tion', 'ment', 'ness', 'ing', 'est', 'ers', 'ful', 'ies', 'ed', 'ly', 'es'];
const COMMON_PREFIXES = ['un', 're', 'pre', 'dis', 'mis', 'over', 'sub'];

function tokenizeText(input) {
  if (!input.trim()) return [];
  const rawParts = input.match(/[A-Za-z0-9]+|[^\sA-Za-z0-9]/g) || [];
  const tokens = [];

  rawParts.forEach((part) => {
    if (/^[^\sA-Za-z0-9]$/.test(part) || part.length <= 4) {
      tokens.push(part);
      return;
    }

    let remaining = part;
    const rawSubwords = [];

    const lower = remaining.toLowerCase();
    const matchedPrefix = COMMON_PREFIXES.find(
      (p) => lower.startsWith(p) && remaining.length - p.length >= 3
    );
    if (matchedPrefix) {
      rawSubwords.push(remaining.slice(0, matchedPrefix.length));
      remaining = remaining.slice(matchedPrefix.length);
    }

    const remLower = remaining.toLowerCase();
    const matchedSuffix = COMMON_SUFFIXES.find(
      (s) => remLower.endsWith(s) && remaining.length - s.length >= 3
    );
    let tail = null;
    if (matchedSuffix) {
      tail = remaining.slice(remaining.length - matchedSuffix.length);
      remaining = remaining.slice(0, remaining.length - matchedSuffix.length);
    }

    if (remaining.length > 7) {
      const mid = Math.ceil(remaining.length / 2);
      rawSubwords.push(remaining.slice(0, mid));
      rawSubwords.push(remaining.slice(mid));
    } else if (remaining.length > 0) {
      rawSubwords.push(remaining);
    }

    if (tail) rawSubwords.push(tail);

    // Every continuation chunk after index 0 receives the ## marker consistently
    rawSubwords.forEach((chunk, idx) => {
      tokens.push(idx === 0 ? chunk : `##${chunk}`);
    });
  });

  return tokens;
}

function getTokenId(token) {
  let hash = 1000;
  for (let i = 0; i < token.length; i += 1) {
    hash = (hash * 31 + token.charCodeAt(i)) % 49152;
  }
  return hash + 500;
}

const PROMPT_CANDIDATES = {
  cat: [
    { word: 'mat', baseProb: 0.72 },
    { word: 'floor', baseProb: 0.12 },
    { word: 'roof', baseProb: 0.05 },
  ],
  coffee: [
    { word: 'morning', baseProb: 0.68 },
    { word: 'desk', baseProb: 0.16 },
    { word: 'moonlight', baseProb: 0.04 },
  ],
  code: [
    { word: 'works', baseProb: 0.64 },
    { word: 'runs', baseProb: 0.21 },
    { word: 'sings', baseProb: 0.03 },
  ],
};

function applyTemperature(candidates, temperature) {
  const safeTemp = Math.max(0.1, temperature);
  const otherProb = Math.max(0.01, 1 - candidates.reduce((sum, c) => sum + c.baseProb, 0));
  const all = [...candidates.map((c) => c.baseProb), otherProb];
  const scaled = all.map((p) => Math.pow(p, 1 / safeTemp));
  const sumScaled = scaled.reduce((sum, v) => sum + v, 0);

  const topRows = candidates.map((c, idx) => ({
    word: c.word,
    probability: Math.round((scaled[idx] / sumScaled) * 100),
    isOther: false,
  }));
  const usedPct = topRows.reduce((s, r) => s + r.probability, 0);
  const remainderPct = Math.max(0, 100 - usedPct);

  return [
    ...topRows,
    { word: 'all other tokens', probability: remainderPct, isOther: true },
  ];
}

export function InteractivePlaygrounds() {
  const [sentence, setSentence] = useState('The cat sat on the mat comfortably!');
  const [promptInput, setPromptInput] = useState('The cat sat on the');
  const [temperature, setTemperature] = useState(1.0);
  const [pickedWord, setPickedWord] = useState('mat');

  const tokens = useMemo(() => tokenizeText(sentence), [sentence]);
  const wordCount = useMemo(
    () => (sentence.trim() ? sentence.trim().split(/\s+/).length : 0),
    [sentence]
  );

  const activeCandidateSet = useMemo(() => {
    const lower = promptInput.toLowerCase();
    if (lower.includes('coffee') || lower.includes('cup')) return PROMPT_CANDIDATES.coffee;
    if (lower.includes('code') || lower.includes('program')) return PROMPT_CANDIDATES.code;
    return PROMPT_CANDIDATES.cat;
  }, [promptInput]);

  const predictions = useMemo(
    () => applyTemperature(activeCandidateSet, temperature),
    [activeCandidateSet, temperature]
  );

  const tempLabel =
    temperature <= 0.5
      ? 'Low = Safe & Predictable'
      : temperature <= 1.2
      ? 'Balanced = Natural'
      : 'High = Creative & Surprising';

  const handleSampleChoice = () => {
    const concrete = predictions.filter((p) => !p.isOther);
    const total = concrete.reduce((s, p) => s + p.probability, 0);
    if (total <= 0) {
      setPickedWord(concrete[0].word);
      return;
    }
    let roll = Math.random() * total;
    for (const pred of concrete) {
      roll -= pred.probability;
      if (roll <= 0) {
        setPickedWord(pred.word);
        return;
      }
    }
    setPickedWord(concrete[0].word);
  };

  return (
    <div className="space-y-6">
      {/* Lab 1 */}
      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <span className="rounded-full bg-secondary-container px-3 py-0.5 text-xs font-bold text-on-secondary-container">
          Exercise 1 of 2
        </span>
        <h3 className="mt-2 text-xl font-bold text-on-surface">Tokenizer Lab</h3>
        <p className="mt-1 text-sm text-on-surface-variant">
          Type any sentence below to see how long words split into continuation pieces (marked with{' '}
          <code className="rounded bg-surface-container px-1 font-mono text-xs">##</code>) and
          punctuation. (Simplified WordPiece-style illustration; rule of thumb: 1 token ≈ ¾ of an
          English word.)
        </p>

        <textarea
          rows={2}
          value={sentence}
          onChange={(e) => setSentence(e.target.value)}
          className="mt-4 w-full rounded-xl border border-outline-variant bg-surface p-3.5 text-sm text-on-surface focus:border-primary focus:bg-white focus:outline-none"
          placeholder="Try words like unbelievably or comfortably..."
        />

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-primary/30 bg-primary-container p-3.5">
            <span className="text-xs font-medium text-on-primary-container">Token Count</span>
            <p className="mt-0.5 text-2xl font-extrabold text-on-primary-container">
              {tokens.length}
            </p>
          </div>
          <div className="rounded-xl border border-outline-variant bg-surface p-3.5">
            <span className="text-xs font-medium text-outline">Plain Word Count</span>
            <p className="mt-0.5 text-2xl font-extrabold text-on-surface">{wordCount}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 rounded-xl border border-outline-variant bg-surface p-3.5">
          {tokens.map((tok, i) => (
            <span
              key={`${tok}-${i}`}
              className="inline-flex items-center gap-1 rounded-lg border border-outline-variant bg-white px-2.5 py-1 font-mono text-xs font-semibold text-on-surface"
            >
              <span>{tok}</span>
              <span className="text-outline">#{getTokenId(tok)}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Lab 2 */}
      <div className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-primary-container px-3 py-0.5 text-xs font-bold text-on-primary-container">
            Exercise 2 of 2
          </span>
          <span className="rounded-full border border-outline-variant bg-surface px-3 py-0.5 text-xs font-semibold text-on-surface-variant">
            {tempLabel}
          </span>
        </div>
        <h3 className="mt-2 text-xl font-bold text-on-surface">
          Next-Token &amp; Temperature Lab
        </h3>
        <p className="mt-1 text-sm text-on-surface-variant">
          Drag the <strong>Temperature</strong> slider (`softmax(logits / T)`)—notice how high
          temperature shifts probability mass away from the top choice into rarer words so all
          options still sum to <strong>100%</strong>.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            'The cat sat on the',
            'She drank hot coffee in the',
            'My Python code finally',
          ].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setPromptInput(preset);
                setPickedWord(
                  preset.includes('coffee') ? 'morning' : preset.includes('code') ? 'works' : 'mat'
                );
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                promptInput === preset
                  ? 'bg-primary text-white'
                  : 'border border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              &quot;{preset}...&quot;
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-outline-variant bg-surface p-4">
          <div className="flex items-center justify-between">
            <label htmlFor="temp-slider" className="flex items-center gap-2 text-sm font-bold text-on-surface">
              <Sliders className="h-4 w-4 text-primary" />
              Temperature: {temperature.toFixed(1)}
            </label>
            <button
              type="button"
              onClick={() => setTemperature(1.0)}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Reset to 1.0
            </button>
          </div>
          <input
            id="temp-slider"
            type="range"
            min="0.1"
            max="2.0"
            step="0.1"
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="mt-2.5 w-full accent-primary"
          />
          <div className="mt-1 flex justify-between text-xs text-outline">
            <span>0.1 (Safe)</span>
            <span>1.0 (Balanced)</span>
            <span>2.0 (Creative)</span>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {predictions.map((item) => (
            <div key={item.word} className="rounded-xl border border-outline-variant bg-surface p-3">
              <div className="flex justify-between text-xs font-semibold text-on-surface">
                <span className={item.isOther ? 'italic text-outline' : 'font-mono'}>
                  {item.word}
                </span>
                <span className="tabular-nums text-on-primary-container">{item.probability}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-container-high">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    item.isOther ? 'bg-outline/45' : 'bg-primary'
                  }`}
                  style={{ width: `${Math.min(100, item.probability)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary-container p-4">
          <div className="text-sm text-on-surface">
            {promptInput}{' '}
            <span className="rounded-md bg-primary px-2 py-0.5 font-mono font-bold text-white">
              {pickedWord}
            </span>
          </div>
          <button
            type="button"
            onClick={handleSampleChoice}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-on-surface ring-1 ring-outline-variant transition hover:bg-surface-container-low"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Roll Next Word
          </button>
        </div>
      </div>
    </div>
  );
}
