import React from 'react';
import { Delete, Check } from 'lucide-react';

export function MoneyNumberPad({ value = '', onChange, onSubmit }) {
  const handleDigit = (digit) => {
    if (value.length > 8) return;
    if (digit === '.' && value.includes('.')) return;
    onChange(value + digit);
  };

  const handleBackspace = () => {
    onChange(value.slice(0, -1));
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="numpad-outer-card">
      <div className="numpad-header-label font-display">ENTER AMOUNT BELOW</div>

      {/* Large Formatted Display Box */}
      <div className="numpad-display-box">
        <span className="numpad-dollar-sign font-display">$</span>
        <span className="numpad-formatted-value font-display">{value || '0.00'}</span>
      </div>

      {/* 3-Column Keypad */}
      <div className="number-pad">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0'].map((btn) => (
          <button key={btn} className="num-key" onClick={() => handleDigit(btn)}>
            {btn}
          </button>
        ))}

        <button className="num-key delete" onClick={handleBackspace} title="Delete digit">
          <Delete size={20} />
        </button>
      </div>

      {/* Action Buttons Row */}
      <div className="flex gap-2 mt-4">
        <button className="btn btn-secondary flex-1 text-xs py-2" onClick={handleClear}>
          Clear Input
        </button>
        {onSubmit && (
          <button className="btn btn-primary flex-2 text-sm py-2 shadow-lg" onClick={onSubmit}>
            Submit Answer <Check size={18} />
          </button>
        )}
      </div>

      <style>{`
        .numpad-outer-card {
          background: rgba(10, 10, 35, 0.95);
          border: 2px solid rgba(124, 92, 191, 0.35);
          border-radius: 24px;
          padding: 20px;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.55);
          backdrop-filter: blur(16px);
          max-width: 320px;
          width: 100%;
          margin: 0 auto;
        }

        .numpad-header-label {
          font-size: 11px;
          font-weight: 800;
          color: #a78bfa;
          letter-spacing: 0.08em;
          text-align: center;
          margin-bottom: 10px;
        }

        .numpad-display-box {
          background: rgba(15, 15, 55, 0.95);
          border: 2px solid rgba(255, 193, 7, 0.5);
          border-radius: 18px;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.6);
        }

        .numpad-dollar-sign {
          font-size: 28px;
          font-weight: 800;
          color: #a78bfa;
        }

        .numpad-formatted-value {
          font-size: 32px;
          font-weight: 800;
          color: #ffc107;
          text-shadow: 0 0 15px rgba(255, 193, 7, 0.4);
          letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  );
}

export default MoneyNumberPad;
