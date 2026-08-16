import React from 'react';
import { Bot, Sparkles, Heart, HelpCircle, Trophy } from 'lucide-react';

export function Mascot({ mood = 'idle', speech = '', size = 'medium' }) {
  const sizeMap = {
    small: { width: 60, height: 60, fontSize: '20px' },
    medium: { width: 90, height: 90, fontSize: '32px' },
    large: { width: 130, height: 130, fontSize: '48px' },
  };

  const currentSize = sizeMap[size] || sizeMap.medium;

  const renderMoodIcon = () => {
    switch (mood) {
      case 'happy':
        return <Sparkles className="mood-icon" color="#fbbf24" size={20} />;
      case 'celebrating':
        return <Trophy className="mood-icon" color="#10b981" size={24} />;
      case 'thinking':
      case 'curious':
        return <HelpCircle className="mood-icon" color="#3b82f6" size={20} />;
      case 'encouraging':
        return <Heart className="mood-icon" color="#ec4899" size={20} />;
      default:
        return null;
    }
  };

  return (
    <div className={`mascot-container mood-${mood}`}>
      {speech && (
        <div className="speech-bubble">
          <p>{speech}</p>
        </div>
      )}
      <div
        className="mascot-robot-body"
        style={{
          width: `${currentSize.width}px`,
          height: `${currentSize.height}px`,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 25px rgba(59, 130, 246, 0.4)',
          position: 'relative',
        }}
      >
        <Bot color="#ffffff" size={currentSize.width * 0.6} />
        {renderMoodIcon()}
      </div>

      <style>{`
        .mascot-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          position: relative;
        }
        .speech-bubble {
          background: #ffffff;
          color: #0f172a;
          padding: 12px 18px;
          border-radius: 18px;
          box-shadow: 0 10px 20px rgba(0,0,0,0.15);
          font-weight: 700;
          font-size: 18px;
          max-width: 320px;
          text-align: center;
          position: relative;
          border: 2px solid #e2e8f0;
          animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .speech-bubble::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          border-width: 10px 10px 0;
          border-style: solid;
          border-color: #ffffff transparent;
          display: block;
          width: 0;
        }
        .mood-icon {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #ffffff;
          border-radius: 50%;
          padding: 3px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.15);
        }
        .mood-happy .mascot-robot-body {
          animation: bounce 0.6s ease infinite alternate;
        }
        .mood-celebrating .mascot-robot-body {
          animation: pulse 0.5s ease infinite alternate;
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

export default Mascot;
