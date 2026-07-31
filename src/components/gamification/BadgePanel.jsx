import React from 'react';
import { BADGES } from '../../utils/badgeEngine';
import { Award, Lock } from 'lucide-react';

export function BadgePanel({ unlockedBadgeIds = [] }) {
  const unlockedSet = new Set(unlockedBadgeIds);

  return (
    <div className="badge-panel-container">
      <h3 className="badge-panel-title font-display">
        <Award className="inline mr-2" size={22} color="#ffc107" />
        Lesson Badges ({unlockedSet.size}/{BADGES.length})
      </h3>

      <div className="badge-grid">
        {BADGES.map((b) => {
          const isUnlocked = unlockedSet.has(b.id);
          return (
            <div key={b.id} className={`badge-card ${isUnlocked ? 'unlocked' : 'locked'}`}>
              <div className="badge-icon-box">
                {isUnlocked ? (
                  <span className="badge-emoji">{b.icon}</span>
                ) : (
                  <Lock size={20} color="#94a3b8" />
                )}
              </div>
              <div className="badge-info">
                <div className="badge-name font-display">{b.name}</div>
                <div className="badge-desc">{b.description}</div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .badge-panel-container {
          background: rgba(10, 10, 35, 0.92);
          border-radius: 24px;
          padding: 24px;
          border: 1.5px solid rgba(124, 92, 191, 0.3);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
          margin-top: 20px;
          backdrop-filter: blur(14px);
        }
        .badge-panel-title {
          font-size: 20px;
          color: #ffc107;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
        }
        .badge-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 12px;
        }
        .badge-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: 16px;
          border: 1.5px solid;
          transition: all 0.2s ease;
        }
        .badge-card.unlocked {
          background: rgba(255, 193, 7, 0.12);
          border-color: rgba(255, 193, 7, 0.45);
        }
        .badge-card.locked {
          background: rgba(15, 15, 45, 0.6);
          border-color: rgba(124, 92, 191, 0.2);
          opacity: 0.55;
        }
        .badge-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(10, 10, 35, 0.9);
          border: 1px solid rgba(124, 92, 191, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .badge-emoji {
          font-size: 24px;
        }
        .badge-info {
          display: flex;
          flex-direction: column;
        }
        .badge-name {
          font-size: 15px;
          font-weight: 800;
          color: #ffffff;
        }
        .badge-desc {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.7);
        }
      `}</style>
    </div>
  );
}

export default BadgePanel;
