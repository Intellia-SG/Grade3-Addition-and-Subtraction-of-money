import React from 'react';
import { Sparkles, Rocket } from 'lucide-react';

export function IntroScreen({ onStart, onSelectPhase }) {
  return (
    <div className="home-screen-container">
      {/* Top Grade Pill */}
      <div className="home-grade-badge">
        <Sparkles size={14} /> Grade 3 Math
      </div>

      {/* Main Title & Subtitle */}
      <h1 className="home-main-title">
        Addition & Subtraction of Money
      </h1>
      <h2 className="home-sub-title">
        Dollars, Cents, Regrouping & Change!
      </h2>

      {/* Description Box */}
      <div className="home-description-box">
        Let's master adding & subtracting money, regrouping across decimal points, and calculating change! 💰
      </div>

      {/* 5 Phase Cards Row */}
      <div className="home-phase-cards-row">
        <div
          className="home-phase-card"
          onClick={() => onSelectPhase ? onSelectPhase('wonder') : onStart()}
        >
          <div className="phase-card-emoji">🤔</div>
          <div className="phase-card-title">Wonder</div>
          <div className="phase-card-sub">A money mystery!</div>
        </div>

        <div
          className="home-phase-card"
          onClick={() => onSelectPhase ? onSelectPhase('story') : onStart()}
        >
          <div className="phase-card-emoji">📖</div>
          <div className="phase-card-title">Story</div>
          <div className="phase-card-sub">Global market tour</div>
        </div>

        <div
          className="home-phase-card"
          onClick={() => onSelectPhase ? onSelectPhase('simulate') : onStart()}
        >
          <div className="phase-card-emoji">🧪</div>
          <div className="phase-card-title">Simulate</div>
          <div className="phase-card-sub">3 Station Sandbox</div>
        </div>

        <div
          className="home-phase-card"
          onClick={() => onSelectPhase ? onSelectPhase('play') : onStart()}
        >
          <div className="phase-card-emoji">🎮</div>
          <div className="phase-card-title">Practice</div>
          <div className="phase-card-sub">100 challenges</div>
        </div>

        <div
          className="home-phase-card"
          onClick={() => onSelectPhase ? onSelectPhase('reflect') : onStart()}
        >
          <div className="phase-card-emoji">📓</div>
          <div className="phase-card-title">Reflect</div>
          <div className="phase-card-sub">Journal & review</div>
        </div>
      </div>

      {/* Big Action Button */}
      <button className="home-begin-btn" onClick={onStart}>
        <Rocket size={24} fill="#111827" /> Begin Your Journey!
      </button>

      {/* Bottom Feature Badges */}
      <div className="home-features-row">
        <div className="home-feature-badge">
          🎯 100 Questions
        </div>
        <div className="home-feature-badge">
          💲 Dollars & Cents
        </div>
        <div className="home-feature-badge">
          🏆 Badges & XP
        </div>
      </div>

      <style>{`
        .home-screen-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
          padding: 20px 16px;
          min-height: calc(100vh - 120px);
          position: relative;
          z-index: 10;
        }

        .home-grade-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(139, 92, 246, 0.25);
          border: 1px solid rgba(167, 139, 250, 0.4);
          color: #a78bfa;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 0.85rem;
          padding: 5px 16px;
          border-radius: 9999px;
          margin-bottom: 14px;
        }

        .home-main-title {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 5vw, 3.8rem);
          font-weight: 800;
          color: #ffc107;
          text-shadow: 0 0 25px rgba(255, 193, 7, 0.4);
          line-height: 1.1;
          margin-bottom: 6px;
        }

        .home-sub-title {
          font-family: var(--font-display);
          font-size: clamp(1.1rem, 2.5vw, 1.6rem);
          font-weight: 700;
          color: #f43f5e;
          text-shadow: 0 0 15px rgba(244, 63, 94, 0.3);
          margin-bottom: 24px;
        }

        .home-description-box {
          background: rgba(18, 18, 62, 0.85);
          border: 1px solid rgba(124, 92, 191, 0.3);
          border-radius: 20px;
          padding: 14px 28px;
          color: #ffffff;
          font-family: var(--font-display);
          font-size: 1.05rem;
          font-weight: 700;
          max-width: 620px;
          margin-bottom: 32px;
          backdrop-filter: blur(14px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
        }

        .home-phase-cards-row {
          display: flex;
          justify-content: center;
          gap: 14px;
          width: 100%;
          margin-bottom: 36px;
          flex-wrap: wrap;
        }

        .home-phase-card {
          background: rgba(22, 22, 75, 0.8);
          border: 1px solid rgba(124, 92, 191, 0.25);
          border-radius: 20px;
          padding: 20px 14px;
          width: 135px;
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: all 0.22s ease;
          backdrop-filter: blur(14px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
        }

        .home-phase-card:hover {
          transform: translateY(-6px) scale(1.04);
          background: rgba(30, 30, 95, 0.95);
          border-color: #ffc107;
          box-shadow: 0 10px 30px rgba(255, 193, 7, 0.3);
        }

        .phase-card-emoji {
          font-size: 2.2rem;
          margin-bottom: 8px;
        }

        .phase-card-title {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 2px;
        }

        .phase-card-sub {
          font-size: 0.72rem;
          color: rgba(255, 255, 255, 0.65);
          font-weight: 600;
        }

        .home-begin-btn {
          background: linear-gradient(135deg, #ffc107, #ff9800);
          color: #111827;
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 800;
          padding: 14px 44px;
          border-radius: 9999px;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 0 30px rgba(255, 193, 7, 0.55);
          transition: all 0.22s ease;
          margin-bottom: 28px;
        }

        .home-begin-btn:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 8px 36px rgba(255, 193, 7, 0.75);
        }

        .home-begin-btn:active {
          transform: translateY(0) scale(0.98);
        }

        .home-features-row {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .home-feature-badge {
          background: rgba(15, 15, 55, 0.85);
          border: 1px solid rgba(124, 92, 191, 0.3);
          border-radius: 9999px;
          padding: 6px 18px;
          font-family: var(--font-display);
          font-size: 0.88rem;
          font-weight: 700;
          color: #ffffff;
          backdrop-filter: blur(12px);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}

export default IntroScreen;
