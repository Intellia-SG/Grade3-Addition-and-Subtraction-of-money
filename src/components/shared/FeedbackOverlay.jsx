import React from 'react';
import { Sparkles, AlertCircle, Flame, ArrowRight } from 'lucide-react';

export function FeedbackOverlay({
  status = 'correct', // 'correct' | 'incorrect'
  xpEarned = 0,
  streak = 0,
  message = '',
  onNext,
}) {
  return (
    <div className="feedback-overlay-backdrop" role="dialog" aria-modal="true">
      <div className={`feedback-overlay-banner ${status}`}>
        <div className="feedback-content-box">
          <div className="feedback-icon-title font-display">
            {status === 'correct' ? (
              <>
                <Sparkles color="#ffc107" size={32} />
                <span className="feedback-title correct text-amber-300">Superb Job! 🎉</span>
              </>
            ) : (
              <>
                <AlertCircle color="#f43f5e" size={32} />
                <span className="feedback-title incorrect text-rose-300">Let's Try Again! 💪</span>
              </>
            )}
          </div>

          {message && <p className="feedback-subtext font-display">{message}</p>}

          {status === 'correct' && (
            <div className="rewards-row font-display">
              {xpEarned > 0 && <span className="reward-tag xp">+{xpEarned} XP</span>}
              {streak > 1 && (
                <span className="reward-tag streak">
                  <Flame size={16} /> {streak} Streak!
                </span>
              )}
            </div>
          )}

          {onNext && (
            <button className="btn btn-primary feedback-next-btn text-base px-6 py-2" onClick={onNext}>
              Continue <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>

      <style>{`
        .feedback-overlay-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(6, 6, 28, 0.72);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          z-index: 250;
          animation: fadeInBackdrop 0.2s ease-out;
        }
        .feedback-overlay-banner {
          width: 100%;
          max-width: 460px;
          padding: 24px;
          border-radius: 24px;
          box-shadow: 0 24px 48px rgba(0,0,0,0.65);
          animation: popInModal 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .feedback-overlay-banner.correct {
          background: rgba(6, 95, 70, 0.97);
          border: 2px solid #34d399;
          color: #ffffff;
        }
        .feedback-overlay-banner.incorrect {
          background: rgba(136, 19, 55, 0.97);
          border: 2px solid #fb7185;
          color: #ffffff;
        }
        .feedback-content-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          text-align: center;
        }
        .feedback-icon-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .feedback-title {
          font-size: 28px;
          font-weight: 800;
        }
        .feedback-subtext {
          font-size: 18px;
          opacity: 0.95;
        }
        .rewards-row {
          display: flex;
          gap: 10px;
        }
        .reward-tag {
          font-weight: 800;
          font-size: 17px;
          padding: 4px 12px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .reward-tag.xp {
          background: #ffc107;
          color: #111827;
        }
        .reward-tag.streak {
          background: #f97316;
          color: #ffffff;
        }
        .feedback-next-btn {
          margin-top: 6px;
        }
        @keyframes fadeInBackdrop {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popInModal {
          from { transform: scale(0.9) translateY(16px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default FeedbackOverlay;
