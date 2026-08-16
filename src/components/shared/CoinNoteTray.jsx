import React from 'react';

const DENOMINATIONS = [
  { label: '1¢', valueCents: 1, type: 'coin', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)' },
  { label: '5¢', valueCents: 5, type: 'coin', color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.15)' },
  { label: '10¢', valueCents: 10, type: 'coin', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.15)' },
  { label: '25¢', valueCents: 25, type: 'coin', color: '#ffc107', bg: 'rgba(255, 193, 7, 0.18)' },
  { label: '$1', valueCents: 100, type: 'note', color: '#34d399', bg: 'rgba(52, 211, 153, 0.15)' },
  { label: '$5', valueCents: 500, type: 'note', color: '#34d399', bg: 'rgba(52, 211, 153, 0.15)' },
  { label: '$10', valueCents: 1000, type: 'note', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.15)' },
  { label: '$20', valueCents: 2000, type: 'note', color: '#c084fc', bg: 'rgba(192, 132, 252, 0.15)' },
];

export function CoinNoteTray({ onSelectCoinNote, selectedValue = null }) {
  return (
    <div className="money-tray-container">
      <div className="tray-label font-display">Tap or Drag Money into Purse 💰</div>
      <div className="tray-items-grid">
        {DENOMINATIONS.map((item) => {
          const isSelected = selectedValue === item.valueCents;
          return (
            <button
              key={item.label}
              className={`money-chip ${item.type} ${isSelected ? 'selected' : ''}`}
              style={{ borderColor: item.color, background: item.bg }}
              onClick={() => onSelectCoinNote && onSelectCoinNote(item)}
            >
              <span className="chip-icon">{item.type === 'coin' ? '🪙' : '💵'}</span>
              <span className="chip-label font-display" style={{ color: item.color }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <style>{`
        .money-tray-container {
          background: rgba(10, 10, 35, 0.9);
          border-radius: 20px;
          padding: 16px;
          border: 1.5px solid rgba(124, 92, 191, 0.3);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(14px);
        }
        .tray-label {
          font-size: 15px;
          font-weight: 800;
          color: #a78bfa;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 12px;
          text-align: center;
        }
        .tray-items-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }
        .money-chip {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 10px 6px;
          border-radius: 14px;
          border: 1.5px solid;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        .money-chip:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);
        }
        .money-chip.selected {
          transform: scale(1.1);
          box-shadow: 0 0 0 3px #ffc107;
        }
        .chip-icon {
          font-size: 24px;
        }
        .chip-label {
          font-size: 17px;
          font-weight: 800;
          margin-top: 2px;
        }
      `}</style>
    </div>
  );
}

export default CoinNoteTray;
