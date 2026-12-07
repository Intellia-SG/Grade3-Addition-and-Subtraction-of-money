import React, { useState, useEffect, useCallback } from 'react';
import { PiggyBank } from '../shared/PiggyBank';
import { CoinNoteTray } from '../shared/CoinNoteTray';
import { formatCents } from '../../utils/money';
import { instruct, ask, cheer, encourage } from '../../utils/narration';
import { Check, Sparkles, Volume2, VolumeX } from 'lucide-react';

const ROUNDS = [
  { targetCents: 250, secondTargetCents: 125, label: 'Build $2.50 then add $1.25' },
  { targetCents: 475, secondTargetCents: 260, label: 'Build $4.75 then add $2.60' },
  { targetCents: 890, secondTargetCents: -500, label: 'Build $8.90 then remove $5.00' },
];

export function PiggyBankStation({ simRound = 0, onCompleteStation, narrate, audioEnabled }) {
  const roundData = ROUNDS[simRound % ROUNDS.length];
  const [runningTotalCents, setRunningTotalCents] = useState(0);
  const [stage, setStage] = useState('build'); // 'build' | 'addMore' | 'done'
  const [recentCoins, setRecentCoins] = useState([]);
  const [shake, setShake] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const currentGoal =
    stage === 'build'
      ? roundData.targetCents
      : roundData.targetCents + roundData.secondTargetCents;

  const getPromptSegments = useCallback(
    (targetStage = stage) => {
      if (targetStage === 'build') {
        return [instruct(`Fill purse with exactly ${formatCents(roundData.targetCents)}!`)];
      }
      return [
        ask(
          `Now add ${formatCents(Math.abs(roundData.secondTargetCents))} more to reach ${formatCents(
            roundData.targetCents + roundData.secondTargetCents
          )}!`
        ),
      ];
    },
    [roundData.targetCents, roundData.secondTargetCents, stage]
  );

  useEffect(() => {
    if (audioEnabled && narrate && stage === 'build') {
      narrate(getPromptSegments('build'), audioEnabled);
    }
  }, [audioEnabled, narrate, simRound, stage, getPromptSegments]);

  const handleSelectCoinNote = (item) => {
    setRunningTotalCents((prev) => Math.max(0, prev + item.valueCents));
    setRecentCoins((prev) => [...prev, item]);
  };

  const handleReset = () => {
    setRunningTotalCents(0);
    setRecentCoins([]);
  };

  const handleCheckAnswer = () => {
    if (runningTotalCents === currentGoal) {
      if (stage === 'build') {
        setStage('addMore');
        setFeedbackMsg(`Stage 1 Complete! 🎉 Now add ${formatCents(Math.abs(roundData.secondTargetCents))} more!`);
        if (audioEnabled && narrate) {
          narrate(
            [
              cheer('Stage 1 complete!'),
              ask(
                `Now add ${formatCents(Math.abs(roundData.secondTargetCents))} more to reach ${formatCents(
                  roundData.targetCents + roundData.secondTargetCents
                )}!`
              ),
            ],
            audioEnabled
          );
        }
      } else {
        setStage('done');
        setFeedbackMsg(`Awesome! Target ${formatCents(currentGoal)} reached! 🪙✨`);
        if (audioEnabled && narrate) {
          narrate([cheer(`Awesome! Target ${formatCents(currentGoal)} reached!`)], audioEnabled);
        }
        setTimeout(() => {
          onCompleteStation && onCompleteStation();
        }, 1200);
      }
    } else {
      setShake(true);
      setFeedbackMsg(`Try again! Target is ${formatCents(currentGoal)}. You have ${formatCents(runningTotalCents)}.`);
      if (audioEnabled && narrate) {
        narrate(
          [encourage(`Try again! Target is ${formatCents(currentGoal)}. You have ${formatCents(runningTotalCents)}.`)],
          audioEnabled
        );
      }
      setTimeout(() => setShake(false), 400);
    }
  };

  return (
    <div className="piggy-sandbox-container">
      {/* High-Contrast Gold Challenge Headline Pill */}
      <div className="piggy-challenge-pill font-display">
        <Sparkles size={18} className="text-amber-400 animate-pulse flex-shrink-0" />
        <div className="text-left flex-1">
          <span className="piggy-step-badge font-extrabold text-amber-400 uppercase text-[10px] tracking-wider block">
            {stage === 'build' ? 'Stage 1 Challenge' : 'Stage 2 Challenge'}
          </span>
          <span className="piggy-challenge-text text-white font-extrabold text-sm leading-tight">
            {stage === 'build'
              ? `Fill purse with EXACTLY ${formatCents(roundData.targetCents)}!`
              : `Now add ${formatCents(Math.abs(roundData.secondTargetCents))} more to reach ${formatCents(currentGoal)}!`}
          </span>
        </div>
        <button
          type="button"
          className="btn btn-secondary text-xs py-1.5 px-2.5 flex-shrink-0"
          onClick={() => narrate && narrate(getPromptSegments(), true)}
          title="Listen to challenge"
        >
          {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>

      {/* 3-Column Workspace */}
      <div className="piggy-workspace-grid">
        {/* Column 1: Piggy Bank Graphic & Progress Meter */}
        <div className="flex justify-center items-center">
          <PiggyBank
            currentCents={runningTotalCents}
            targetCents={currentGoal}
            recentCoins={recentCoins}
            onReset={handleReset}
          />
        </div>

        {/* Column 2: Money Denomination Tray */}
        <div className="flex justify-center items-center">
          <CoinNoteTray onSelectCoinNote={handleSelectCoinNote} />
        </div>

        {/* Column 3: Verification & Feedback */}
        <div className="flex flex-col justify-center items-center gap-3">
          <button
            className={`btn btn-primary text-base py-3 shadow-xl w-full ${shake ? 'shake' : ''}`}
            onClick={handleCheckAnswer}
          >
            Check Money Count <Check size={18} />
          </button>

          {feedbackMsg && (
            <div className={`w-full p-3 rounded-xl text-center text-xs font-bold font-display border ${
              stage === 'done'
                ? 'bg-emerald-950/90 border-emerald-400 text-emerald-300'
                : 'bg-slate-900/90 border-amber-400/50 text-amber-300'
            }`}>
              {feedbackMsg}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .piggy-sandbox-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .piggy-challenge-pill {
          background: linear-gradient(135deg, rgba(255, 193, 7, 0.22), rgba(139, 92, 246, 0.22));
          border: 1.5px solid #ffc107;
          border-radius: 16px;
          padding: 8px 16px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 0 16px rgba(255, 193, 7, 0.3);
        }

        .piggy-workspace-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr 1fr;
          gap: 12px;
          align-items: center;
        }

        @media (max-width: 850px) {
          .piggy-workspace-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default PiggyBankStation;
