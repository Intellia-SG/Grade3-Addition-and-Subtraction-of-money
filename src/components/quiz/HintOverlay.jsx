import React from 'react';
import { Lightbulb, Info, ArrowRight } from 'lucide-react';

export function HintOverlay({ attemptCount = 0, hint1 = '', hint2 = '', explanation = '' }) {
  if (attemptCount === 0) return null;

  return (
    <div className="hint-overlay-container">
      {attemptCount === 1 && hint1 && (
        <div className="hint-card level-1">
          <div className="hint-title">
            <Lightbulb color="#f59e0b" size={20} /> Hint 1
          </div>
          <div className="hint-body">{hint1}</div>
        </div>
      )}

      {attemptCount === 2 && (
        <div className="hint-card level-2">
          <div className="hint-title">
            <Info color="#3b82f6" size={20} /> Hint 2 Scaffolding
          </div>
          <div className="hint-body">{hint2 || hint1}</div>
        </div>
      )}

      {attemptCount >= 3 && (
        <div className="hint-card level-3">
          <div className="hint-title text-emerald-600">
            <ArrowRight color="#10b981" size={20} /> Full Explanation
          </div>
          <div className="hint-body">{explanation || hint2 || hint1}</div>
        </div>
      )}

      <style>{`
        .hint-overlay-container {
          margin-top: 16px;
        }
        .hint-card {
          border-radius: 16px;
          padding: 16px 20px;
          font-size: 18px;
          line-height: 1.55;
          animation: fadeIn 0.3s ease-out;
        }
        .hint-card.level-1 {
          background: #fffbeb;
          border: 1px solid #fcd34d;
          color: #92400e;
        }
        .hint-card.level-2 {
          background: #eff6ff;
          border: 1px solid #93c5fd;
          color: #1e40af;
        }
        .hint-card.level-3 {
          background: #ecfdf5;
          border: 1px solid #6ee7b7;
          color: #065f46;
        }
        .hint-title {
          font-family: var(--font-heading);
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default HintOverlay;
