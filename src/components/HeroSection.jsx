import { ArrowRight, Layers, Sparkles, Cpu } from 'lucide-react';
import { HERO_STATS } from '../data/llmContent';
import { Reveal } from '../hooks/useScrollReveal';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-950 bg-grid-navy pb-20 pt-16 sm:pb-28 sm:pt-24"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-300">
                <Sparkles className="h-4 w-4 text-purple-400" />
                Beginner-Friendly Interactive Guide
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                How Do Machines{' '}
                <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                  Learn to Talk?
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                The full journey of LLMs, from 2017 to today, explained in simple language.
              </p>

              <p className="mt-3 max-w-2xl text-base text-slate-400">
                No math degree required. Every big idea comes with a real-life analogy and an interactive demo you can click and test yourself.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#why-new-idea"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-purple-500"
                >
                  Start Learning
                  <ArrowRight className="h-5 w-5" />
                </a>
                <a
                  href="#architecture"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-navy-900/90 px-6 py-3.5 text-base font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-purple-400/60 hover:bg-navy-800"
                >
                  <Layers className="h-5 w-5 text-purple-400" />
                  See Architecture
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={150}>
              <div className="rounded-3xl border border-slate-800 bg-navy-900/90 p-6 shadow-2xl shadow-blue-950/60">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                    <Cpu className="h-4 w-4 text-blue-400" />
                    Core Secret of Every LLM
                  </div>
                  <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs font-medium text-purple-300">
                    Next-Word Prediction
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-slate-800 bg-navy-950 p-4">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Prompt Given to Model
                    </p>
                    <p className="mt-2 font-mono text-base text-white sm:text-lg">
                      &quot;The cat sat on the{' '}
                      <span className="inline-block rounded-md border border-dashed border-blue-400 bg-blue-500/20 px-2 py-0.5 text-blue-300">
                        ?
                      </span>
                      &quot;
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Model&apos;s Guess Odds
                    </p>
                    {[
                      { word: 'mat', pct: 72, bar: 'w-[72%] bg-gradient-to-r from-blue-500 to-purple-500' },
                      { word: 'floor', pct: 12, bar: 'w-[12%] bg-blue-400/70' },
                      { word: 'roof', pct: 5, bar: 'w-[5%] bg-purple-400/70' },
                    ].map((item) => (
                      <div key={item.word} className="rounded-xl bg-navy-950/80 p-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-mono font-semibold text-white">{item.word}</span>
                          <span className="font-semibold text-blue-300">{item.pct}%</span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                          <div className={`h-full rounded-full ${item.bar}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {HERO_STATS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 100}>
              <div className="h-full rounded-2xl border border-slate-800/90 bg-navy-900/75 p-5 transition hover:border-blue-500/40">
                <div className="flex items-baseline gap-3">
                  <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-3xl font-extrabold text-transparent">
                    {stat.value}
                  </span>
                  <span className="text-base font-semibold text-white">{stat.label}</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{stat.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
