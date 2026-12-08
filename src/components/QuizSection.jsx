import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/llmContent';

export function QuizSection() {
  const [answers, setAnswers] = useState({});

  const answeredCount = Object.keys(answers).length;
  const score = QUIZ_QUESTIONS.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const selectOption = (questionId, optionIdx) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-outline-variant bg-white px-5 py-4">
        <p className="text-sm text-on-surface-variant">
          Answer all 5 questions below to check your understanding.
        </p>
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-primary px-3.5 py-1.5 text-xs font-bold text-white">
            Score: {score} / {QUIZ_QUESTIONS.length}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1 rounded-xl border border-outline-variant bg-surface px-3 py-1.5 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake
            </button>
          )}
        </div>
      </div>

      {QUIZ_QUESTIONS.map((q) => {
        const chosen = answers[q.id];
        const hasAnswered = chosen !== undefined;
        const isCorrect = chosen === q.correctIndex;

        return (
          <div key={q.id} className="rounded-2xl border border-outline-variant bg-white p-6">
            <h3 className="text-base font-bold text-on-surface sm:text-lg">{q.question}</h3>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, optIdx) => {
                const isThisSelected = chosen === optIdx;
                const isThisCorrect = optIdx === q.correctIndex;

                let btnStyle =
                  'border-outline-variant bg-surface text-on-surface hover:border-primary hover:bg-primary-container/50';
                if (hasAnswered) {
                  if (isThisCorrect) {
                    btnStyle = 'border-emerald-complete bg-secondary-container text-on-secondary-container font-semibold';
                  } else if (isThisSelected) {
                    btnStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                  } else {
                    btnStyle = 'border-outline-variant bg-surface text-outline opacity-60';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectOption(q.id, optIdx)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm transition ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {hasAnswered && isThisCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
                    )}
                    {hasAnswered && isThisSelected && !isThisCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div
                className={`mt-3 rounded-xl border p-3.5 text-xs sm:text-sm ${
                  isCorrect
                    ? 'border-emerald-complete bg-secondary-container text-on-secondary-container'
                    : 'border-amber-border bg-amber-note text-amber-ink'
                }`}
              >
                <strong>{isCorrect ? 'Correct! ' : 'Not quite — '}</strong>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}

      {answeredCount === QUIZ_QUESTIONS.length && (
        <div className="flex items-center gap-4 rounded-2xl border border-primary/30 bg-primary-container p-5 text-on-primary-container">
          <Trophy className="h-7 w-7 shrink-0 text-primary" />
          <div>
            <p className="font-bold">
              Quiz Complete — {score} out of {QUIZ_QUESTIONS.length}!
            </p>
            <p className="text-sm text-on-surface-variant">
              Click the Finish button below to mark Step 10 complete on your roadmap.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
