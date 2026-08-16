import React, { useState, useEffect } from 'react';
import { Mascot } from '../shared/Mascot';
import { wonderNarration } from '../../utils/narration';
import { HelpCircle, ArrowRight } from 'lucide-react';

export function WonderPhase({ onNext, narrate, audioEnabled }) {
  const [selectedBox, setSelectedBox] = useState(null);

  useEffect(() => {
    if (audioEnabled && narrate) {
      narrate(wonderNarration());
    }
  }, [audioEnabled, narrate]);

  const handleSelect = (box) => {
    setSelectedBox(box);
  };

  return (
    <div className="wonder-container">
      <div className="wonder-card">
        {/* Top Pill Badge */}
        <div className="wonder-badge-row">
          <div className="wonder-top-badge">
            <HelpCircle size={14} /> Phase 1: Wonder
          </div>
        </div>

        {/* Question Title & Subtitle */}
        <h2 className="wonder-main-title">
          Sarah's Purse Mystery: Can She Buy Both?
        </h2>
        <p className="wonder-description">
          Sarah has <strong>$5.40</strong> in her purse. She wants a book (<strong>$3.75</strong>) and a juice (<strong>$1.00</strong>). Tap a box to compare!
        </p>

        {/* 2 Equal Side-by-Side Cards */}
        <div className="wonder-grid">
          {/* Box A - Purse Cash */}
          <div 
            className={`wonder-option-box ${selectedBox === 'A' ? 'selected' : ''}`}
            onClick={() => handleSelect('A')}
          >
            <h3 className="box-title-a">Purse Cash (Sarah's Money)</h3>

            <div className="box-illustration">
              <span className="text-5xl animate-bounce">👛</span>
              <div className="flex flex-col gap-1.5 text-sm font-extrabold text-white mt-2">
                <span className="bg-purple-900/80 border border-purple-400/50 px-3.5 py-1.5 rounded-lg shadow">💵 $5.00 Bill</span>
                <span className="bg-purple-900/80 border border-purple-400/50 px-3.5 py-1.5 rounded-lg shadow">🪙 $0.40 Cents</span>
              </div>
            </div>

            <div className="box-result-yellow">
              Total = $5.40 Cash
            </div>
          </div>

          {/* Box B - Shopping Items */}
          <div 
            className={`wonder-option-box ${selectedBox === 'B' ? 'selected' : ''}`}
            onClick={() => handleSelect('B')}
          >
            <h3 className="box-title-b">Shopping Items (Book + Juice)</h3>

            <div className="box-illustration">
              <div className="flex gap-3 text-3xl my-1">
                <span>📖</span>
                <span className="text-xl text-slate-400 flex items-center">+</span>
                <span>🧃</span>
              </div>
              <div className="flex flex-col gap-1.5 text-sm font-extrabold text-white mt-2">
                <span className="bg-amber-900/80 border border-amber-400/50 px-3.5 py-1.5 rounded-lg shadow">Book: $3.75</span>
                <span className="bg-cyan-900/80 border border-cyan-400/50 px-3.5 py-1.5 rounded-lg shadow">Juice: $1.00</span>
              </div>
            </div>

            <div className="box-result-yellow">
              Cost = $3.75 + $1.00 = $4.75
            </div>
          </div>
        </div>

        {/* Bottom Mascot Prompt Box */}
        <div className="wonder-mascot-bar">
          <div className="mascot-avatar-circle">
            <Mascot mood={selectedBox ? "celebrating" : "thinking"} size="small" />
          </div>
          <div className="mascot-bar-text">
            <div className="mascot-name">MONEY HELPER</div>
            <div className="mascot-prompt">
              {selectedBox === 'A' && "Sarah has $5.40 total. Tap Box B to see if $5.40 is enough to pay for both items!"}
              {selectedBox === 'B' && "YES! $3.75 + $1.00 = $4.75. Since $5.40 is greater than $4.75, Sarah buys both and keeps 65¢ change!"}
              {!selectedBox && "Tap a box above to compare Sarah's cash ($5.40) against the shopping cost ($4.75)!"}
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="wonder-action-row">
          <button className="btn btn-primary text-base font-extrabold px-8 py-3 shadow-lg flex items-center gap-2" onClick={onNext}>
            Continue to Story <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default WonderPhase;
