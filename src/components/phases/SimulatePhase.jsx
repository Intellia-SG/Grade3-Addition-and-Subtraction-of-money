import React from 'react';
import { PiggyBankStation } from '../simulations/PiggyBankStation';
import { ShopTillStation } from '../simulations/ShopTillStation';
import { MoneySentenceStation } from '../simulations/MoneySentenceStation';
import { Sliders, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

const STATIONS = [
  { id: 0, title: 'Station A', name: 'Piggy Bank', type: 'Concrete', icon: '🐷', activeColor: '#ffc107' },
  { id: 1, title: 'Station B', name: 'Shop Till', type: 'Pictorial', icon: '🧾', activeColor: '#06b6d4' },
  { id: 2, title: 'Station C', name: 'Equation', type: 'Abstract', icon: '🧮', activeColor: '#10b981' },
];

export function SimulatePhase({
  currentSimStation = 0,
  simStationsComplete = [false, false, false],
  simRound = 0,
  onSelectStation,
  onCompleteStation,
  onNextPhase,
  narrate,
  audioEnabled,
}) {
  const handleNextStation = () => {
    if (currentSimStation < 2) {
      onSelectStation(currentSimStation + 1);
    } else {
      onNextPhase();
    }
  };

  const handlePrevStation = () => {
    if (currentSimStation > 0) {
      onSelectStation(currentSimStation - 1);
    }
  };

  const renderStation = () => {
    switch (currentSimStation) {
      case 0:
        return (
          <PiggyBankStation
            simRound={simRound}
            onCompleteStation={() => onCompleteStation(0)}
            narrate={narrate}
            audioEnabled={audioEnabled}
          />
        );
      case 1:
        return (
          <ShopTillStation
            simRound={simRound}
            onCompleteStation={() => onCompleteStation(1)}
            narrate={narrate}
            audioEnabled={audioEnabled}
          />
        );
      case 2:
        return (
          <MoneySentenceStation
            simRound={simRound}
            onCompleteStation={() => onCompleteStation(2)}
            narrate={narrate}
            audioEnabled={audioEnabled}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="sandbox-arena-card max-w-4xl mx-auto my-auto">
      {/* Station Selector Header */}
      <div className="sandbox-top-header">
        <div className="topic-badge mb-0">
          <Sliders size={14} /> PHASE 3 — SIMULATION SANDBOX
        </div>

        <div className="station-pills-row">
          {STATIONS.map((tab) => {
            const isActive = currentSimStation === tab.id;
            const isDone = simStationsComplete[tab.id];

            return (
              <button
                key={tab.id}
                className={`station-pill-btn ${isActive ? 'active' : ''}`}
                style={{ '--glow-color': tab.activeColor }}
                onClick={() => onSelectStation(tab.id)}
              >
                <span className="text-lg">{tab.icon}</span>
                <span className="font-display font-extrabold text-xs">{tab.name}</span>
                {isDone && <CheckCircle2 size={14} className={isActive ? 'text-slate-950' : 'text-emerald-400'} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Station Workspace */}
      <div className="my-2">
        {renderStation()}
      </div>

      {/* Bottom Navigation Control Bar */}
      <div className="sandbox-bottom-nav">
        <button
          className="btn btn-secondary text-xs py-1.5 px-4"
          onClick={handlePrevStation}
          disabled={currentSimStation === 0}
          style={{ opacity: currentSimStation === 0 ? 0.4 : 1 }}
        >
          <ArrowLeft size={14} /> Previous Station
        </button>

        <button className="btn btn-primary text-xs py-1.5 px-6 shadow-xl" onClick={handleNextStation}>
          {currentSimStation < 2 ? (
            <>Next Station <ArrowRight size={14} /></>
          ) : (
            <>Complete Simulations 🚀 <ArrowRight size={14} /></>
          )}
        </button>
      </div>

      <style>{`
        .sandbox-arena-card {
          background: rgba(16, 16, 52, 0.9);
          border: 1px solid rgba(124, 92, 191, 0.35);
          border-radius: 28px;
          padding: 20px;
          backdrop-filter: blur(16px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
          color: #ffffff;
        }

        .sandbox-top-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 12px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(124, 92, 191, 0.25);
        }

        .station-pills-row {
          display: flex;
          gap: 8px;
        }

        .station-pill-btn {
          background: rgba(22, 22, 75, 0.85);
          border: 1px solid rgba(124, 92, 191, 0.3);
          border-radius: 9999px;
          padding: 6px 16px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: all 0.22s ease;
          color: #ffffff;
        }

        .station-pill-btn:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 193, 7, 0.6);
        }

        .station-pill-btn.active {
          background: linear-gradient(135deg, var(--glow-color), #ff9800);
          color: #0f172a;
          border-color: var(--glow-color);
          box-shadow: 0 0 18px var(--glow-color);
          transform: scale(1.04);
        }

        .sandbox-bottom-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 10px;
          border-top: 1px solid rgba(124, 92, 191, 0.25);
        }
      `}</style>
    </div>
  );
}

export default SimulatePhase;
