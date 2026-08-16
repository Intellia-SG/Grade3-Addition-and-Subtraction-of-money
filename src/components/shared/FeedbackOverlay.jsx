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

      <style>{`
        .feedback-overlay-banner {
          position: fixed;
          bottom: 80px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: 480px;
          padding: 20px;
          border-radius: 24px;
          z-index: 200;
          box-shadow: 0 20px 40px rgba(0,0,0,0.6);
          backdrop-filter: blur(16px);
          animation: slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .feedback-overlay-banner.correct {
          background: rgba(6, 95, 70, 0.95);
          border: 2px solid #34d399;
          color: #ffffff;
        }
        .feedback-overlay-banner.incorrect {
          background: rgba(136, 19, 55, 0.95);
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
          opacity: 0.9;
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
        @keyframes slideUp {
          from { transform: translate(-50%, 100px); opacity: 0; }
          to { transform: translate(-50%, 0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default FeedbackOverlay;
