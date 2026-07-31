import React, { useState } from 'react';
import { WorldMap } from '../gamification/WorldMap';
import { QuestionRenderer } from '../quiz/QuestionRenderer';
import { FeedbackOverlay } from '../shared/FeedbackOverlay';
import { Gamepad2, Map, ArrowRight } from 'lucide-react';

export function PlayPhase({
  questionSet = [],
  currentQuestion = 0,
  currentWorld = 0,
  worldScores = [],
  attemptCount = 0,
  xp = 0,
  streak = 0,
  onAnswerSubmit,
  onNextQuestion,
  onSelectWorld,
  onNextPhase,
}) {
  const [viewMode, setViewMode] = useState('map'); // 'map' | 'quiz'
  const [feedback, setFeedback] = useState(null); // { status, xpEarned, message }

  const question = questionSet[currentQuestion];

  const handleSelectWorldFromMap = (wIndex) => {
    onSelectWorld(wIndex);
    setViewMode('quiz');
  };

  const handleAnswer = (selectedOpt) => {
    if (!question) return;

    const isCorrect =
      selectedOpt === question.options?.find((o) => o.includes(question.correctAnswerCents / 100)) ||
      selectedOpt.includes(String(question.correctAnswerCents / 100)) ||
      selectedOpt === question.explanation;

    onAnswerSubmit(isCorrect);

    if (isCorrect) {
      setFeedback({
        status: 'correct',
        xpEarned: 10,
        message: 'Amazing! You counted every cent!',
      });
    } else {
      setFeedback({
        status: 'incorrect',
        xpEarned: 0,
        message: 'Not quite! Let\'s line up the decimals again.',
      });
    }
  };

  const handleContinueAfterFeedback = () => {
    setFeedback(null);
    onNextQuestion();
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-auto">
      <div className="flex justify-between items-center mb-4">
        <div className="topic-badge mb-0">
          <Gamepad2 size={14} /> PHASE 4 — PRACTICE CHALLENGE
        </div>

        <div className="flex gap-2">
          <button
            className={`btn btn-secondary text-xs py-1 px-3 ${viewMode === 'map' ? 'bg-amber-400/20 text-amber-300 border-amber-400' : ''}`}
            onClick={() => setViewMode('map')}
          >
            <Map size={14} /> World Map
          </button>
          <button
            className={`btn btn-secondary text-xs py-1 px-3 ${viewMode === 'quiz' ? 'bg-amber-400/20 text-amber-300 border-amber-400' : ''}`}
            onClick={() => setViewMode('quiz')}
          >
            Quiz (Q{currentQuestion + 1}/100)
          </button>
        </div>
      </div>

      {viewMode === 'map' ? (
        <WorldMap
          currentWorld={currentWorld}
          worldScores={worldScores}
          onSelectWorld={handleSelectWorldFromMap}
        />
      ) : (
        <div className="quiz-view">
          {question ? (
            <QuestionRenderer
              question={question}
              attemptCount={attemptCount}
              onAnswer={handleAnswer}
            />
          ) : (
            <div className="text-center p-8 text-slate-300 font-display">No question loaded.</div>
          )}
        </div>
      )}

      {feedback && (
        <FeedbackOverlay
          status={feedback.status}
          xpEarned={feedback.xpEarned}
          streak={streak}
          message={feedback.message}
          onNext={handleContinueAfterFeedback}
        />
      )}

      <div className="flex justify-end mt-6">
        <button className="btn btn-primary text-base px-6 py-2" onClick={onNextPhase}>
          Complete Practice & Enter Reflection <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default PlayPhase;
