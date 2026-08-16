import React from 'react';
import { formatCents } from '../../utils/money';

export function PiggyBank({
  currentCents = 0,
  targetCents = null,
  recentCoins = [],
  onDropCoinNote,
  onReset,
}) {
  const percentage = targetCents && targetCents > 0
    ? Math.min(100, Math.round((currentCents / targetCents) * 100))
    : 0;

  return (
    <div className="piggy-bank-wrapper" onClick={onDropCoinNote}>
      <div className="running-total-badge">
        <span className="total-label font-display">Purse Total</span>
        <span className="total-value font-display">{formatCents(currentCents)}</span>
        {targetCents !== null && (
          <span className="target-label">
            Target Goal: <span className="font-extrabold">{formatCents(targetCents)}</span>
          </span>
        )}
      </div>

      {/* Progress Meter Bar */}
      {targetCents !== null && (
        <div className="w-full max-w-xs mt-2">
          <div className="flex justify-between text-xs font-extrabold text-pink-300 mb-1">
            <span>Progress</span>
            <span>{percentage}%</span>
          </div>
          <div className="w-full h-3 bg-purple-950/80 rounded-full border border-pink-400/40 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 via-amber-400 to-emerald-400 transition-all duration-500 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      )}

      {/* Piggy Belly Graphic */}
      <div className="piggy-graphic my-3">
        <div className="piggy-icon">🐷</div>
        <div className="coins-inside-counter">
          {currentCents > 0 ? `${currentCents}¢ dropped in` : 'Purse is empty'}
        </div>
      </div>

      {/* Recent Dropped Coins Badges */}
      {recentCoins && recentCoins.length > 0 && (
        <div className="flex gap-2 flex-wrap justify-center my-1">
          {recentCoins.slice(-4).map((c, idx) => (
            <span key={idx} className="bg-amber-400/20 border border-amber-400/50 text-amber-300 text-xs px-2 py-1 rounded-lg font-bold animate-bounce">
              +{c.label}
            </span>
          ))}
        </div>
      )}

      {onReset && currentCents > 0 && (
        <button
          className="reset-btn mt-2"
          onClick={(e) => {
            e.stopPropagation();
            onReset();
          }}
        >
          Clear Purse 🔄
        </button>
      )}

      <style>{`
        .piggy-bank-wrapper {
          background: linear-gradient(135deg, rgba(244, 114, 182, 0.15), rgba(168, 85, 247, 0.2));
          border: 2.5px dashed #f472b6;
          border-radius: 24px;
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 28px rgba(244, 114, 182, 0.15);
          width: 100%;
        }
        .piggy-bank-wrapper:hover {
          transform: scale(1.02);
          border-color: #ec4899;
          box-shadow: 0 14px 34px rgba(244, 114, 182, 0.25);
        }
        .running-total-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }
        .total-label {
          font-size: 15px;
          font-weight: 800;
          color: #f472b6;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .total-value {
          font-size: 46px;
          font-weight: 800;
          color: #ffc107;
          text-shadow: 0 0 15px rgba(255, 193, 7, 0.4);
        }
        .target-label {
          font-size: 16px;
          color: #34d399;
          background: rgba(16, 185, 129, 0.15);
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 4px 14px;
          border-radius: 12px;
        }
        .piggy-graphic {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .piggy-icon {
          font-size: 70px;
          animation: float 2.5s infinite ease-in-out alternate;
        }
        .coins-inside-counter {
          font-size: 15px;
          font-weight: 700;
          color: #fbcfe8;
          margin-top: 2px;
        }
        .reset-btn {
          background: rgba(244, 114, 182, 0.2);
          color: #fbcfe8;
          border: 1px solid #f472b6;
          padding: 6px 16px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .reset-btn:hover {
          background: rgba(244, 114, 182, 0.4);
          color: #ffffff;
        }
        @keyframes float {
          from { transform: translateY(0); }
          to { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}

export default PiggyBank;
