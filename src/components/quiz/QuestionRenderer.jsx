import React, { useState } from 'react';
import { MoneyColumnDiagram } from '../shared/MoneyColumnDiagram';
import { HintOverlay } from './HintOverlay';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';

export function QuestionRenderer({
  question,
  attemptCount = 0,
  onAnswer,
  audioEnabled = true,
  onReplayAudio,
}) {
  const [selectedOption, setSelectedOption] = useState(null);

  if (!question) return null;

  const handleSelect = (opt) => {
    setSelectedOption(opt);
    onAnswer(opt);
  };

  const amountsList = [
    question.amountACents,
    question.amountBCents,
    question.amountCCents,
  ].filter((val) => typeof val === 'number');

  // Format Q4_W0 -> Question 4
  const formattedQNum = String(question.id || '').replace(/^Q/, '').replace(/_.*$/, '');

  return (
    <div className="glass-card max-w-2xl mx-auto my-auto p-6 md:p-8">
      {/* Question Header Pill */}
      <div className="flex justify-between items-center mb-4">
        <span className="topic-badge mb-0 text-sm px-4 py-1 font-display font-extrabold">
          Question {formattedQNum || question.id}
        </span>
        <span className="text-xs font-extrabold text-amber-300 bg-purple-950/90 px-4 py-1.5 rounded-full border border-amber-400/50 font-display shadow-md">
          Difficulty Level {question.difficulty}
        </span>
      </div>

      {/* Prominent Hero Question Box */}
      <div className="practice-hero-q-box my-5">
        <Sparkles size={26} className="text-amber-400 animate-pulse flex-shrink-0" />
        <h3 className="practice-hero-q-text font-display flex-1">
          {question.questionText}
        </h3>
        {onReplayAudio && (
          <button
            type="button"
            className="btn btn-secondary text-xs py-2 px-3 flex-shrink-0"
            onClick={onReplayAudio}
            title="Listen to question"
          >
            {audioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        )}
      </div>

      {/* Column Diagram Visual Scaffold */}
      {question.visual === 'columnDiagram' && (
        <div className="my-5">
          <MoneyColumnDiagram
            amounts={amountsList}
            operation={question.operation === 'subtract' ? 'subtract' : 'add'}
            missingSlot={question.missingSlot}
          />
        </div>
      )}

      {/* Large Glowing Option Buttons */}
      {question.options && (
        <div className="options-grid mt-6">
          {question.options.map((opt, idx) => (
            <button
              key={idx}
              className={`option-btn large-option ${selectedOption === opt ? 'selected' : ''}`}
              onClick={() => handleSelect(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      <HintOverlay
        attemptCount={attemptCount}
        hint1={question.hint1}
        hint2={question.hint2}
        explanation={question.explanation}
      />

      <style>{`
        .practice-hero-q-box {
          background: linear-gradient(135deg, rgba(255, 193, 7, 0.22), rgba(139, 92, 246, 0.25));
          border: 2px solid #ffc107;
          border-radius: 20px;
          padding: 18px 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          box-shadow: 0 0 25px rgba(255, 193, 7, 0.35);
          text-align: center;
        }

        .practice-hero-q-text {
          font-size: clamp(1.6rem, 3.5vw, 2.4rem);
          font-weight: 800;
          color: #ffc107;
          text-shadow: 0 0 16px rgba(255, 193, 7, 0.4);
          line-height: 1.25;
          margin: 0;
        }

        .option-btn.large-option {
          font-size: 1.45rem;
          font-weight: 800;
          padding: 16px 20px;
          border-radius: 18px;
        }
      `}</style>
    </div>
  );
}

export default QuestionRenderer;
