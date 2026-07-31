import React from 'react';
import { Trophy } from 'lucide-react';

const MOCK_LEADERBOARD = [
  { rank: 1, name: "Sarah K.", country: "Singapore", flag: "🇸🇬", xp: 450 },
  { rank: 2, name: "Kenji T.", country: "Japan", flag: "🇯🇵", xp: 420 },
  { rank: 3, name: "Lucas M.", country: "France", flag: "🇫🇷", xp: 390 },
  { rank: 4, name: "Aisha N.", country: "Kenya", flag: "🇰🇪", xp: 360 },
  { rank: 5, name: "Mateo R.", country: "Brazil", flag: "🇧🇷", xp: 340 },
  { rank: 6, name: "Emma B.", country: "UK", flag: "🇬🇧", xp: 310 },
];

export function Leaderboard({ currentUserXP = 0 }) {
  const allScores = [
    ...MOCK_LEADERBOARD,
    { rank: 0, name: "You (Explorer)", country: "Global", flag: "🌟", xp: currentUserXP, isUser: true },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="leaderboard-card">
      <div className="lb-header">
        <Trophy color="#fbbf24" size={24} />
        <h3>Global Explorers Leaderboard</h3>
      </div>

      <div className="lb-list">
        {allScores.slice(0, 6).map((item, idx) => (
          <div key={idx} className={`lb-row ${item.isUser ? 'user-row' : ''}`}>
            <span className="rank-num">#{idx + 1}</span>
            <span className="user-flag">{item.flag}</span>
            <span className="user-name">{item.name}</span>
            <span className="user-xp">{item.xp} XP</span>
          </div>
        ))}
      </div>

      <style>{`
        .leaderboard-card {
          background: rgba(30, 41, 59, 0.9);
          border-radius: 20px;
          padding: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
        .lb-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .lb-header h3 {
          font-size: 18px;
          font-weight: 700;
        }
        .lb-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .lb-row {
          display: grid;
          grid-template-columns: 36px 36px 1fr 80px;
          align-items: center;
          padding: 10px 14px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          font-size: 14px;
        }
        .lb-row.user-row {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3));
          border: 1px solid #3b82f6;
          font-weight: 800;
        }
        .rank-num {
          font-weight: 800;
          color: #fbbf24;
        }
        .user-flag {
          font-size: 20px;
        }
        .user-name {
          font-weight: 700;
        }
        .user-xp {
          text-align: right;
          font-weight: 800;
          color: #38bdf8;
        }
      `}</style>
    </div>
  );
}

export default Leaderboard;
