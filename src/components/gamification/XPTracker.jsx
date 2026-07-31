import React from 'react';
import { Zap } from 'lucide-react';

export function XPTracker({ xp = 0 }) {
  const level = Math.floor(xp / 100) + 1;
  const currentXP = xp % 100;

  return (
    <div className="xp-tracker-container">
      <div className="xp-header flex justify-between items-center text-xs font-bold mb-1">
        <span className="level-badge text-amber-400 flex items-center gap-1">
          <Zap size={14} fill="#fbbf24" /> Level {level}
        </span>
        <span className="xp-text text-slate-300">{xp} XP Total</span>
      </div>
      <div className="xp-bar-bg w-full h-3 bg-slate-700 rounded-full overflow-hidden border border-slate-600">
        <div
          className="xp-bar-fill h-full bg-gradient-to-r from-amber-400 to-yellow-300 transition-all duration-500 rounded-full"
          style={{ width: `${currentXP}%` }}
        />
      </div>
    </div>
  );
}

export default XPTracker;
