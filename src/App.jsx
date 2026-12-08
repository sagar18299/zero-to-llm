import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { COURSE_PARTS, COURSE_STEPS } from './data/courseSteps';
import { Navbar } from './components/Navbar';
import { RoadmapHome } from './components/RoadmapHome';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { WhyNewIdeaSection } from './components/WhyNewIdeaSection';
import { TimelineSection } from './components/TimelineSection';
import { ModelFamiliesSection } from './components/ModelFamiliesSection';
import { ArchitectureExplorer } from './components/ArchitectureExplorer';
import { InteractivePlaygrounds } from './components/InteractivePlaygrounds';
import { TrainingPhasesSection } from './components/TrainingPhasesSection';
import { ComparisonSection } from './components/ComparisonSection';
import { GoingDeeperSection } from './components/GoingDeeperSection';
import { QuizSection } from './components/QuizSection';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'llm_explained_completed_steps_v2';

function renderLessonBody(stepNumber) {
  switch (stepNumber) {
    case 1:
      return <WhyNewIdeaSection />;
    case 2:
      return <TimelineSection />;
    case 3:
      return <ModelFamiliesSection />;
    case 4:
      return <ArchitectureExplorer />;
    case 5:
      return <InteractivePlaygrounds />;
    case 6:
      return <TrainingPhasesSection />;
    case 7:
      return <ComparisonSection />;
    case 8:
      return <GoingDeeperSection key="intermediate" level="Intermediate" />;
    case 9:
      return <GoingDeeperSection key="advanced" level="Advanced" />;
    case 10:
      return <QuizSection />;
    default:
      return <WhyNewIdeaSection />;
  }
}

export function App() {
  const [view, setView] = useState('roadmap');
  const [activeStep, setActiveStep] = useState(1);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [completedSteps, setCompletedSteps] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedSteps));
    } catch {
      // ignore storage errors
    }
  }, [completedSteps]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openStep = (stepNum) => {
    setActiveStep(stepNum);
    setView('lesson');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const toggleStepDone = (stepNum) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNum) ? prev.filter((s) => s !== stepNum) : [...prev, stepNum]
    );
  };

  const completeAndAdvance = () => {
    setCompletedSteps((prev) => (prev.includes(activeStep) ? prev : [...prev, activeStep]));
    if (activeStep < COURSE_STEPS.length) {
      setActiveStep(activeStep + 1);
      scrollToTop();
    } else {
      setView('roadmap');
      scrollToTop();
    }
  };

  const currentLesson = COURSE_STEPS.find((s) => s.step === activeStep) || COURSE_STEPS[0];
  const currentPart = COURSE_PARTS.find((p) => p.id === currentLesson.partId) || COURSE_PARTS[0];
  const nextLesson = COURSE_STEPS.find((s) => s.step === activeStep + 1) || null;

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <Navbar
        view={view}
        onShowRoadmap={() => {
          setView('roadmap');
          scrollToTop();
        }}
        onOpenGlossary={() => setGlossaryOpen(true)}
        completedSteps={completedSteps}
      />

      <main className="flex-1">
        {view === 'roadmap' ? (
          <RoadmapHome
            completedSteps={completedSteps}
            onStartStep={openStep}
            onToggleStep={toggleStepDone}
            onResetProgress={() => setCompletedSteps([])}
          />
        ) : (
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-12 lg:gap-10">
            {/* Mobile Course Outline Dropdown */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                className="flex w-full items-center justify-between rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-left text-sm font-bold text-on-surface"
              >
                <span>
                  Step {currentLesson.step} of {COURSE_STEPS.length}: {currentLesson.title}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-outline transition ${
                    mobileMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileMenuOpen && (
                <div className="mt-2 flex flex-col gap-1 rounded-xl border border-outline-variant bg-surface-container-lowest p-3 shadow-md">
                  {COURSE_STEPS.map((s) => {
                    const done = completedSteps.includes(s.step);
                    const active = s.step === activeStep;
                    return (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => openStep(s.step)}
                        className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm ${
                          active
                            ? 'bg-primary-container font-bold text-on-primary-container'
                            : 'text-on-surface-variant hover:bg-surface-container-low'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-complete" />
                        ) : (
                          <span
                            className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                              active
                                ? 'bg-primary text-on-primary'
                                : 'border border-outline-variant text-on-surface-variant'
                            }`}
                          >
                            {s.step}
                          </span>
                        )}
                        <span className="truncate">
                          {s.step}. {s.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Left Sticky Compact 10-Step Course Outline Rail (Stitch Desktop) */}
            <aside className="sticky top-24 hidden lg:col-span-3 lg:block" aria-label="Course outline">
              <div className="flex flex-col gap-3 rounded-2xl border border-outline-variant bg-surface-container-lowest p-4">
                <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                  <span className="text-[13px] font-bold text-on-surface">Course Outline</span>
                  <span className="text-xs font-bold tabular-nums text-on-surface-variant">
                    {activeStep} / {COURSE_STEPS.length}
                  </span>
                </div>

                <ol className="flex flex-col gap-1">
                  {COURSE_STEPS.map((s) => {
                    const isCurrent = s.step === activeStep;
                    const isDone = completedSteps.includes(s.step);
                    return (
                      <li key={s.step}>
                        <button
                          type="button"
                          onClick={() => openStep(s.step)}
                          className={`flex w-full items-center gap-2.5 rounded-md px-2.5 text-left transition ${
                            isCurrent
                              ? 'bg-primary-container py-2 text-[13px] font-bold text-on-primary-container'
                              : 'py-1.5 text-sm text-on-surface-variant hover:bg-surface-container-low'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-complete" />
                          ) : (
                            <span
                              className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                                isCurrent
                                  ? 'bg-primary text-on-primary'
                                  : 'border border-outline-variant text-on-surface-variant'
                              }`}
                            >
                              {s.step}
                            </span>
                          )}
                          <span className="truncate">
                            {s.step}. {s.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </aside>

            {/* Right Centered Book-Width Reading Column (Stitch Desktop) */}
            <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 lg:col-span-9">
              <header className="flex flex-col gap-3 border-b border-outline-variant pb-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${currentPart.badgeClass}`}
                  >
                    {currentPart.partLabel}
                  </span>
                  <span className="text-[13px] font-bold tabular-nums text-on-surface-variant">
                    Step {currentLesson.step} of {COURSE_STEPS.length} · {currentLesson.duration} read
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h1 className="text-[26px] font-extrabold leading-[34px] text-on-surface sm:text-[32px] sm:leading-[40px]">
                    {currentLesson.title}
                  </h1>
                  <div className="mt-2 h-1 w-16 rounded-full bg-primary" aria-hidden="true" />
                </div>

                <p className="text-[17px] leading-[27px] text-on-surface-variant">
                  {currentLesson.goal}
                </p>
              </header>

              {renderLessonBody(activeStep)}

              {/* Bottom Navigation Footer (Stitch) */}
              <footer className="flex flex-col-reverse items-stretch justify-between gap-4 border-t border-outline-variant pt-6 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (activeStep > 1) {
                      openStep(activeStep - 1);
                    } else {
                      setView('roadmap');
                      scrollToTop();
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-5 py-3 text-[15px] font-bold text-on-surface transition hover:bg-surface-container-low"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {activeStep > 1 ? 'Previous Step' : 'Back to Roadmap'}
                </button>

                <button
                  type="button"
                  onClick={completeAndAdvance}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-on-primary-container"
                >
                  {nextLesson
                    ? `Complete & Continue to Step ${nextLesson.step}`
                    : 'Finish Course & View Roadmap'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </footer>
            </article>
          </div>
        )}
      </main>

      <Footer />
      <GlossaryDrawer open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
}

export default App;
