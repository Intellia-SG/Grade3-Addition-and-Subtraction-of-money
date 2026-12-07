import React, { useState, useEffect, useCallback } from 'react';
import { MoneyColumnDiagram } from '../shared/MoneyColumnDiagram';
import { MoneyNumberPad } from '../shared/MoneyNumberPad';
import { formatCents } from '../../utils/money';
import { instruct, ask, cheer, encourage } from '../../utils/narration';
import { ShoppingBag, Sparkles, Volume2, VolumeX } from 'lucide-react';

const RECEIPT_ROUNDS = [
  {
    shop: "Tokyo Market 🍱",
    flag: "🇯🇵",
    items: [
      { name: "Rice Bowl 🍚", priceCents: 425 },
      { name: "Green Tea 🍵", priceCents: 150 },
    ],
    totalCents: 575,
    notePaidCents: 1000,
    changeCents: 425,
  },
  {
    shop: "Nairobi Bazaar 🥭",
    flag: "🇰🇪",
    items: [
      { name: "Mango Snack 🥭", priceCents: 640 },
      { name: "Fresh Juice 🥤", priceCents: 160 },
    ],
    totalCents: 800,
    notePaidCents: 1000,
    changeCents: 200,
  },
];

export function ShopTillStation({ simRound = 0, onCompleteStation, narrate, audioEnabled }) {
  const data = RECEIPT_ROUNDS[simRound % RECEIPT_ROUNDS.length];
  const [stage, setStage] = useState('total'); // 'total' | 'change' | 'done'
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState('');
  const [shake, setShake] = useState(false);

  const getPromptSegments = useCallback(
    (targetStage = stage) => {
      if (targetStage === 'total') {
        return [
          instruct(
            `Find total cost: ${formatCents(data.items[0].priceCents)} plus ${formatCents(data.items[1].priceCents)}.`
          ),
        ];
      }
      return [
        ask(
          `Customer paid ${formatCents(data.notePaidCents)}. Subtract total ${formatCents(
            data.totalCents
          )} to find change!`
        ),
      ];
    },
    [data, stage]
  );

  useEffect(() => {
    if (audioEnabled && narrate && stage === 'total') {
      narrate(getPromptSegments('total'), audioEnabled);
    }
  }, [audioEnabled, narrate, simRound, stage, getPromptSegments]);

  const handleSubmit = () => {
    const inputCents = Math.round(parseFloat(inputValue || '0') * 100);

    if (stage === 'total') {
      if (inputCents === data.totalCents) {
        setStage('change');
        setInputValue('');
        setFeedback(`Cha-Ching! Total cost is ${formatCents(data.totalCents)}. Customer paid ${formatCents(data.notePaidCents)}. What is the change?`);
        if (audioEnabled && narrate) {
          narrate(
            [
              cheer(`Cha-ching! Total cost is ${formatCents(data.totalCents)}.`),
              ask(`Customer paid ${formatCents(data.notePaidCents)}. What is the change?`),
            ],
            audioEnabled
          );
        }
      } else {
        setShake(true);
        setFeedback(`Not quite! Add ${formatCents(data.items[0].priceCents)} + ${formatCents(data.items[1].priceCents)}.`);
        if (audioEnabled && narrate) {
          narrate(
            [encourage(`Not quite! Add ${formatCents(data.items[0].priceCents)} plus ${formatCents(data.items[1].priceCents)}.`)],
            audioEnabled
          );
        }
        setTimeout(() => setShake(false), 400);
      }
    } else if (stage === 'change') {
      if (inputCents === data.changeCents) {
        setStage('done');
        setFeedback(`Perfect! Change is ${formatCents(data.changeCents)}! 🎉`);
        if (audioEnabled && narrate) {
          narrate([cheer(`Perfect! Change is ${formatCents(data.changeCents)}!`)], audioEnabled);
        }
        setTimeout(() => {
          onCompleteStation && onCompleteStation();
        }, 1200);
      } else {
        setShake(true);
        setFeedback(`Check your subtraction! ${formatCents(data.notePaidCents)} − ${formatCents(data.totalCents)}.`);
        if (audioEnabled && narrate) {
          narrate(
            [encourage(`Check your subtraction! ${formatCents(data.notePaidCents)} minus ${formatCents(data.totalCents)}.`)],
            audioEnabled
          );
        }
        setTimeout(() => setShake(false), 400);
      }
    }
  };

  return (
    <div className="till-sandbox-container">
      {/* High-Contrast Gold Challenge Headline Pill */}
      <div className="till-challenge-pill font-display">
        <Sparkles size={18} className="text-amber-400 animate-pulse flex-shrink-0" />
        <div className="text-left flex-1">
          <span className="till-step-badge font-extrabold text-amber-400 uppercase text-[10px] tracking-wider block">
            {stage === 'total' ? 'Step 1 of 2: Calculate Item Total' : 'Step 2 of 2: Calculate Change Back'}
          </span>
          <span className="till-challenge-text text-white font-extrabold text-sm leading-tight">
            {stage === 'total'
              ? `Find TOTAL COST: ${formatCents(data.items[0].priceCents)} + ${formatCents(data.items[1].priceCents)}`
              : `Customer paid ${formatCents(data.notePaidCents)}. Subtract total ${formatCents(data.totalCents)} to find CHANGE!`}
          </span>
        </div>
        <button
          type="button"
          className="btn btn-secondary text-xs py-1.5 px-2.5 flex-shrink-0"
          onClick={() => narrate && narrate(getPromptSegments(), true)}
          title="Listen to challenge"
        >
          {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>

      {/* 3-Column Cash Register Workspace */}
      <div className="till-workspace-grid">
        {/* Column 1: Store Receipt */}
        <div className="receipt-glass-card">
          <div className="flex items-center justify-center gap-2 text-amber-400 font-display font-extrabold text-sm mb-1">
            <ShoppingBag size={18} /> {data.shop}
          </div>
          <div className="text-[11px] text-slate-400 text-center font-semibold mb-2">Store Receipt</div>

          <div className="receipt-dash-line" />

          <div className="my-2 flex flex-col gap-1 text-xs font-display">
            {data.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-slate-200">
                <span>{item.name}</span>
                <span className="font-extrabold text-amber-300">{formatCents(item.priceCents)}</span>
              </div>
            ))}
          </div>

          <div className="receipt-dash-line" />

          <div className="flex justify-between font-display text-sm font-extrabold text-emerald-400 pt-1">
            <span>{stage === 'change' ? `Paid (${formatCents(data.notePaidCents)})` : 'Total:'}</span>
            <span>{stage === 'change' ? formatCents(data.notePaidCents) : '?'}</span>
          </div>
        </div>

        {/* Column 2: Scaffolding Column Diagram */}
        <div className="flex justify-center items-center">
          <MoneyColumnDiagram
            amounts={stage === 'total' ? data.items.map((i) => i.priceCents) : [data.notePaidCents, data.totalCents]}
            operation={stage === 'total' ? 'add' : 'subtract'}
            missingSlot="total"
            shake={shake}
          />
        </div>

        {/* Column 3: Digital Cash Register Number Pad */}
        <div className="flex justify-center items-center">
          <MoneyNumberPad
            value={inputValue}
            onChange={setInputValue}
            onSubmit={handleSubmit}
          />
        </div>
      </div>

      {feedback && (
        <div className={`till-feedback-bar text-xs font-extrabold font-display border ${
          stage === 'done'
            ? 'bg-emerald-950/90 border-emerald-400 text-emerald-300'
            : 'bg-slate-900/90 border-cyan-400/50 text-cyan-300'
        }`}>
          {feedback}
        </div>
      )}

      <style>{`
        .till-sandbox-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .till-challenge-pill {
          background: linear-gradient(135deg, rgba(255, 193, 7, 0.22), rgba(139, 92, 246, 0.22));
          border: 1.5px solid #ffc107;
          border-radius: 16px;
          padding: 8px 16px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 0 16px rgba(255, 193, 7, 0.3);
        }

        .till-workspace-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 12px;
          align-items: center;
        }

        .receipt-glass-card {
          background: rgba(10, 10, 35, 0.95);
          border: 1.5px dashed rgba(255, 193, 7, 0.4);
          border-radius: 18px;
          padding: 14px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
        }

        .receipt-dash-line {
          border-bottom: 1.5px dashed rgba(167, 139, 250, 0.35);
        }

        .till-feedback-bar {
          padding: 8px 14px;
          border-radius: 14px;
          text-align: center;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 850px) {
          .till-workspace-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default ShopTillStation;
