import React from 'react';
import { requiresRegroup, splitCents } from '../../utils/money';

export function MoneyColumnDiagram({
  amounts = [],
  operation = 'add',
  missingSlot = null,
  animated = true,
  resultOverride = null,
  shake = false,
}) {
  if (!amounts || amounts.length === 0) return null;

  const lastIndex = amounts.length - 1;
  const centsA = amounts[0] || 0;
  const centsB = amounts[1] || 0;

  const isRegrouping = requiresRegroup(centsA, centsB, operation);

  const calculatedResult =
    operation === 'add'
      ? amounts.reduce((a, b) => a + b, 0)
      : amounts[0] - (amounts[1] || 0);

  const finalResultCents = resultOverride !== null ? resultOverride : calculatedResult;

  return (
    <div className={`column-diagram-card ${shake ? 'shake' : ''}`}>
      {/* Table Headers */}
      <div className="diagram-header-grid font-display">
        <div className="header-cell"></div>
        <div className="header-badge dollars">💵 DOLLARS</div>
        <div className="header-cell dot">.</div>
        <div className="header-badge cents">🪙 CENTS</div>
      </div>

      {/* Regroup / Carry indicator */}
      {isRegrouping && animated && (
        <div className="diagram-carry-row">
          <div></div>
          <div className="carry-badge-box">
            <span className="carry-chip">{operation === 'add' ? '+1' : '-1'}</span>
          </div>
          <div></div>
          <div className="borrow-hint-box">
            <span className="borrow-hint-text">
              {operation === 'add' ? '100¢ → $1' : 'Borrow $1'}
            </span>
          </div>
        </div>
      )}

      {/* Operand rows */}
      {amounts.map((amount, idx) => {
        const { dollars, cents } = splitCents(amount);
        const isLastOperand = idx === lastIndex;
        const symbol = isLastOperand ? (operation === 'add' ? '+' : '−') : '';

        return (
          <div className="diagram-row" key={idx}>
            <div className="op-symbol font-display">{symbol}</div>
            <div className="dollar-cell font-display">${dollars}</div>
            <div className="dot-cell font-display">.</div>
            <div className="cent-cell font-display">{cents.toString().padStart(2, '0')}</div>
          </div>
        );
      })}

      <div className="diagram-divider-line"></div>

      {/* Result Row */}
      <div className="diagram-row result-row">
        <div className="op-symbol font-display">=</div>
        {missingSlot === 'total' && resultOverride === null ? (
          <>
            <div className="missing-question-box font-display">?</div>
            <div className="dot-cell font-display">.</div>
            <div className="missing-question-box font-display">?</div>
          </>
        ) : (
          <>
            <div className="dollar-cell result font-display">${splitCents(finalResultCents).dollars}</div>
            <div className="dot-cell result font-display">.</div>
            <div className="cent-cell result font-display">{splitCents(finalResultCents).cents.toString().padStart(2, '0')}</div>
          </>
        )}
      </div>

      <style>{`
        .column-diagram-card {
          background: rgba(10, 10, 35, 0.95);
          border: 2px solid rgba(124, 92, 191, 0.4);
          border-radius: 24px;
          padding: 20px 24px;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(16px);
          max-width: 320px;
          margin: 0 auto;
        }

        .diagram-header-grid {
          display: grid;
          grid-template-columns: 32px 100px 16px 100px;
          align-items: center;
          gap: 4px;
          margin-bottom: 10px;
        }

        .header-badge {
          font-size: 11px;
          font-weight: 800;
          padding: 4px 8px;
          border-radius: 12px;
          text-align: center;
          letter-spacing: 0.05em;
        }

        .header-badge.dollars {
          background: rgba(139, 92, 246, 0.25);
          border: 1px solid rgba(167, 139, 250, 0.4);
          color: #a78bfa;
        }

        .header-badge.cents {
          background: rgba(255, 193, 7, 0.2);
          border: 1px solid rgba(255, 193, 7, 0.4);
          color: #ffc107;
        }

        .header-cell.dot {
          text-align: center;
          color: #94a3b8;
          font-weight: 800;
        }

        .diagram-carry-row {
          display: grid;
          grid-template-columns: 32px 100px 16px 100px;
          align-items: center;
          gap: 4px;
          height: 28px;
          margin-bottom: 4px;
        }

        .carry-badge-box {
          text-align: center;
        }

        .carry-chip {
          background: #ffc107;
          color: #111827;
          font-family: var(--font-display);
          font-size: 12px;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: 10px;
          box-shadow: 0 0 12px rgba(255, 193, 7, 0.6);
        }

        .borrow-hint-box {
          text-align: center;
        }

        .borrow-hint-text {
          font-size: 10px;
          font-weight: 800;
          color: #f43f5e;
        }

        .diagram-row {
          display: grid;
          grid-template-columns: 32px 100px 16px 100px;
          align-items: center;
          gap: 4px;
          padding: 6px 0;
        }

        .op-symbol {
          color: #a78bfa;
          font-size: 24px;
          font-weight: 800;
          text-align: center;
        }

        .dollar-cell, .cent-cell {
          font-size: 26px;
          font-weight: 800;
          color: #ffffff;
          text-align: center;
        }

        .dot-cell {
          font-size: 26px;
          font-weight: 800;
          color: #a78bfa;
          text-align: center;
        }

        .diagram-divider-line {
          border-bottom: 2px dashed rgba(167, 139, 250, 0.4);
          margin: 8px 0;
        }

        .diagram-row.result-row {
          padding-top: 4px;
        }

        .dollar-cell.result, .cent-cell.result {
          color: #ffc107;
          text-shadow: 0 0 14px rgba(255, 193, 7, 0.4);
          font-size: 28px;
        }

        .dot-cell.result {
          color: #ffc107;
          font-size: 28px;
        }

        .missing-question-box {
          background: rgba(255, 193, 7, 0.2);
          border: 2px dashed #ffc107;
          border-radius: 12px;
          color: #ffc107;
          font-size: 24px;
          font-weight: 800;
          text-align: center;
          padding: 2px;
          animation: pulse 1.8s infinite;
        }
      `}</style>
    </div>
  );
}

export default MoneyColumnDiagram;
