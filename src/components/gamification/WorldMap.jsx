import React from 'react';
import { CoinStarRating } from './CoinStarRating';
import { Lock, MapPin, Play } from 'lucide-react';

const CITIES = [
  { id: 0, name: "Tokyo Market", flag: "🇯🇵", city: "Tokyo", desc: "Easy, No Regrouping" },
  { id: 1, name: "Nairobi Bazaar", flag: "🇰🇪", city: "Nairobi", desc: "Light Regrouping" },
  { id: 2, name: "Paris Café", flag: "🇫🇷", city: "Paris", desc: "Medium Addition" },
  { id: 3, name: "Rio Stalls", flag: "🇧🇷", city: "Rio", desc: "Change Calculations" },
  { id: 4, name: "London High St", flag: "🇬🇧", city: "London", desc: "Comparisons" },
  { id: 5, name: "Cairo Souk", flag: "🇪🇬", city: "Cairo", desc: "Two-Step Problems" },
  { id: 6, name: "Sydney Shops", flag: "🇦🇺", city: "Sydney", desc: "Mixed Regrouping" },
  { id: 7, name: "NYC Corner Store", flag: "🇺🇸", city: "New York", desc: "Multi-Step Money" },
  { id: 8, name: "Mumbai Market", flag: "🇮🇳", city: "Mumbai", desc: "Estimation & Exact" },
  { id: 9, name: "Reykjavik Shop", flag: "🇮🇸", city: "Reykjavik", desc: "Master Challenge" },
];

export function WorldMap({
  currentWorld = 0,
  worldScores = [],
  onSelectWorld,
}) {
  return (
    <div className="world-map-wrapper">
      <div className="map-header">
        <h2>🌍 Global Money Tour Map</h2>
        <p>Travel through 10 cities around the world to practice adding and subtracting money!</p>
      </div>

      <div className="city-grid">
        {CITIES.map((c) => {
          const score = worldScores[c.id];
          const isUnlocked = score !== null;
          const isCurrent = currentWorld === c.id;

          return (
            <div
              key={c.id}
              className={`city-card ${isUnlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'active' : ''}`}
              onClick={() => isUnlocked && onSelectWorld(c.id)}
            >
              <div className="city-flag-badge">
                <span className="flag">{c.flag}</span>
                <span className="city-num">World {c.id + 1}</span>
              </div>

              <div className="city-details">
                <div className="city-name">{c.name}</div>
                <div className="city-desc">{c.desc}</div>
              </div>

              <div className="city-footer">
                {isUnlocked ? (
                  <>
                    <CoinStarRating count={score ? Math.min(3, Math.floor(score / 3)) : 0} size={16} />
                    <button className="play-city-btn">
                      {isCurrent ? 'Current' : 'Play'} <Play size={12} fill="white" />
                    </button>
                  </>
                ) : (
                  <div className="locked-indicator">
                    <Lock size={14} /> Locked (Score ≥6 in World {c.id})
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .world-map-wrapper {
          padding: 12px;
        }
        .map-header {
          text-align: center;
          margin-bottom: 24px;
        }
        .map-header h2 {
          font-size: 30px;
          color: #f8fafc;
        }
        .map-header p {
          color: #94a3b8;
          font-size: 18px;
        }
        .city-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 16px;
        }
        .city-card {
          background: rgba(30, 41, 59, 0.9);
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: all 0.3s ease;
          position: relative;
        }
        .city-card.unlocked {
          cursor: pointer;
        }
        .city-card.unlocked:hover {
          transform: translateY(-4px);
          border-color: #3b82f6;
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
        }
        .city-card.active {
          border-color: #f59e0b;
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.4);
        }
        .city-card.locked {
          opacity: 0.55;
          filter: grayscale(0.5);
        }
        .city-flag-badge {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .flag {
          font-size: 32px;
        }
        .city-num {
          font-size: 13px;
          font-weight: 800;
          color: #38bdf8;
          text-transform: uppercase;
          background: rgba(56, 189, 248, 0.15);
          padding: 3px 8px;
          border-radius: 10px;
        }
        .city-name {
          font-family: var(--font-heading);
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
        }
        .city-desc {
          font-size: 15px;
          color: #94a3b8;
        }
        .city-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 8px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .play-city-btn {
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 10px;
          padding: 6px 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .locked-indicator {
          font-size: 13px;
          color: #94a3b8;
          display: flex;
          align-items: center;
          gap: 4px;
        }
      `}</style>
    </div>
  );
}

export default WorldMap;
