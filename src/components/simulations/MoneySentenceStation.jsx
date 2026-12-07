import React, { useState, useEffect, useCallback } from 'react';
import { MoneyNumberPad } from '../shared/MoneyNumberPad';
import { MoneyColumnDiagram } from '../shared/MoneyColumnDiagram';
import { formatCents } from '../../utils/money';
import { ask, cheer, encourage } from '../../utils/narration';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';

const SENTENCE_PROBLEMS = [
  { amountACents: 425, amountBCents: 150, totalCents: 575, operation: 'add', missingSlot: 'total' },
  { amountACents: 290, amountBCents: 530, totalCents: 820, operation: 'add', missingSlot: 'amountB' },
  { amountACents: 1000, amountBCents: 640, totalCents: 360, operation: 'subtract', missingSlot: 'total' },
];

export function MoneySentenceStation({ simRound = 0, onCompleteStation, narrate, audioEnabled }) {
  const prob = SENTENCE_PROBLEMS[simRound % SENTENCE_PROBLEMS.length];
  const [inputValue, setInputValue] = useState('');
  const [showDiagram, setShowDiagram] = useState(true);
  const [feedback, setFeedback] = useState('');
  const [shake, setShake] = useState(false);

  const getPromptSegments = useCallback(() => {
    const opWord = prob.operation === 'add' ? 'plus' : 'minus';
    if (prob.missingSlot === 'total') {
      return [
        ask(
          `Fill in the missing amount. ${formatCents(prob.amountACents)} ${opWord} ${formatCents(
            prob.amountBCents
          )} equals what?`
        ),
      ];
    }
    if (prob.missingSlot === 'amountB') {
      return [
        ask(
          `Fill in the missing amount. ${formatCents(prob.amountACents)} ${opWord} what equals ${formatCents(
            prob.totalCents
          )}?`
        ),
      ];
    }
    return [
      ask(
        `Fill in the missing amount. What ${opWord} ${formatCents(prob.amountBCents)} equals ${formatCents(
          prob.totalCents
        )}?`
      ),
    ];
  }, [prob]);

  useEffect(() => {
    if (audioEnabled && narrate) {
      narrate(getPromptSegments(), audioEnabled);
    }
  }, [audioEnabled, narrate, simRound, getPromptSegments]);

  const getTargetAnswerCents = () => {
    if (prob.missingSlot === 'total') return prob.totalCents;
    if (prob.missingSlot === 'amountB') return prob.amountBCents;
    return prob.amountACents;
  };

  const handleSubmit = () => {
    const inputCents = Math.round(parseFloat(inputValue || '0') * 100);
    const target = getTargetAnswerCents();

    if (inputCents === target) {
      setFeedback(`Correct! Equation solved! 🎉`);
      if (audioEnabled && narrate) {
        narrate([cheer('Correct! Equation solved!')], audioEnabled);
      }
      setTimeout(() => {
        onCompleteStation && onCompleteStation();
      }, 1200);
    } else {
      setShake(true);
      setFeedback(`Try again! Target is ${formatCents(target)}.`);
      if (audioEnabled && narrate) {
        narrate([encourage(`Try again! Target is ${formatCents(target)}.`)], audioEnabled);
      }
      setTimeout(() => setShake(false), 400);
    }
  };

  return (
    <div className="sentence-sandbox-container">
      {/* High-Contrast Gold Challenge Headline Pill */}
      <div className="sentence-challenge-pill font-display">
        <Sparkles size={18} className="text-amber-400 animate-pulse flex-shrink-0" />
        <div className="text-left flex-1">
          <span className="sentence-step-badge font-extrabold text-amber-400 uppercase text-[10px] tracking-wider block">
            Station C Challenge Equation
          </span>
          <div className="text-lg font-extrabold text-white flex items-center gap-2">
            <span>{prob.missingSlot === 'amountA' ? '?' : formatCents(prob.amountACents)}</span>
            <span className="text-purple-400">{prob.operation === 'add' ? '+' : '−'}</span>
            <span>{prob.missingSlot === 'amountB' ? '?' : formatCents(prob.amountBCents)}</span>
            <span>=</span>
            <span className="text-emerald-400 font-extrabold border-b-2 border-emerald-400 px-2">
              {prob.missingSlot === 'total' ? '?' : formatCents(prob.totalCents)}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-secondary text-xs py-1.5 px-2.5 flex-shrink-0"
          onClick={() => narrate && narrate(getPromptSegments(), true)}
          title="Listen to equation"
        >
          {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        <button
          className="btn btn-secondary text-xs py-1 px-3"
          onClick={() => setShowDiagram(!showDiagram)}
        >
          {showDiagram ? 'Hide Scaffold 🪙' : 'Scaffold 🪙'}
        </button>
      </div>

      {/* 3-Column Workspace */}
      <div className="sentence-workspace-grid">
        {/* Column 1: Equation Prompt Card */}
        <div className="sentence-prompt-card text-center">
          <div className="text-xs font-extrabold text-amber-300 uppercase tracking-wider mb-2">
            Equation Card
          </div>
          <div className="text-2xl font-extrabold font-display text-white my-3">
            {formatCents(prob.amountACents)} {prob.operation === 'add' ? '+' : '−'} {formatCents(prob.amountBCents)}
          </div>
          <div className="text-xs text-slate-300 font-semibold">
            Calculate the missing value to balance the sentence!
          </div>
        </div>

        {/* Column 2: Column Scaffold Diagram */}
        <div className="flex justify-center items-center">
          {showDiagram ? (
            <MoneyColumnDiagram
              amounts={[prob.amountACents, prob.amountBCents]}
              operation={prob.operation}
              missingSlot={prob.missingSlot}
            />
          ) : (
            <div className="text-xs text-slate-400 text-center p-4">Scaffold hidden</div>
          )}
        </div>

        {/* Column 3: Digital Cash Register Keypad */}
        <div className="flex justify-center items-center">
          <MoneyNumberPad value={inputValue} onChange={setInputValue} onSubmit={handleSubmit} />
        </div>
      </div>

      {feedback && (
        <div className="sentence-feedback-bar text-xs font-extrabold font-display bg-slate-900/90 border border-amber-400/50 text-amber-300">
          {feedback}
        </div>
      )}

      <style>{`
        .sentence-sandbox-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .sentence-challenge-pill {
          background: linear-gradient(135deg, rgba(255, 193, 7, 0.22), rgba(139, 92, 246, 0.22));
          border: 1.5px solid #ffc107;
          border-radius: 16px;
          padding: 8px 16px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 0 16px rgba(255, 193, 7, 0.3);
        }

        .sentence-workspace-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 12px;
          align-items: center;
        }

        .sentence-prompt-card {
          background: rgba(10, 10, 35, 0.95);
          border: 1.5px dashed rgba(255, 193, 7, 0.4);
          border-radius: 18px;
          padding: 16px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
        }

        .sentence-feedback-bar {
          padding: 8px 14px;
          border-radius: 14px;
          text-align: center;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 850px) {
          .sentence-workspace-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default MoneySentenceStation;
