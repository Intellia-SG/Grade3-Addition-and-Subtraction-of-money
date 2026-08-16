import React from 'react';
import { Flame } from 'lucide-react';

export function StreakCounter({ streak = 0 }) {
  return (
    <div className={`streak-badge ${streak > 0 ? 'active' : ''}`}>
      <Flame size={18} className={streak > 0 ? 'animate-bounce' : ''} />
      <span>{streak} Streak</span>
      <style>{`
        .streak-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.1);
          color: #94a3b8;
          font-weight: 800;
          font-size: 17px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .streak-badge.active {
          background: linear-gradient(135deg, #ff6b00, #ff9100);
          color: #ffffff;
          border-color: #ffaa00;
          box-shadow: 0 4px 12px rgba(255, 107, 0, 0.4);
        }
      `}</style>
    </div>
  );
}

export default StreakCounter;
