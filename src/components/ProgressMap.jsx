import React from 'react';
import { HelpCircle, BookOpen, Sliders, Gamepad2, MessageSquare } from 'lucide-react';

const STEPS = [
  { id: 'wonder', label: 'WONDER', icon: HelpCircle },
  { id: 'story', label: 'STORY', icon: BookOpen },
  { id: 'simulate', label: 'SIMULATE', icon: Sliders },
  { id: 'play', label: 'PRACTICE', icon: Gamepad2 },
  { id: 'reflect', label: 'REFLECT', icon: MessageSquare },
];

export function ProgressMap({ currentPhase = 'intro', phaseComplete = {}, onSelectPhase }) {
  return (
    <nav className="journey-bar" aria-label="Lesson Journey Navigation">
      {STEPS.map((s, idx) => {
        const IconComponent = s.icon;
        const isActive = currentPhase === s.id;
        const isDone = phaseComplete[s.id];

        return (
          <React.Fragment key={s.id}>
            <button
              className={`journey-step ${isActive ? 'active' : ''}`}
              onClick={() => onSelectPhase(s.id)}
              title={`${s.label} Phase`}
            >
              <div className="journey-step-icon">
                <IconComponent size={18} color={isActive ? '#ffc107' : isDone ? '#10b981' : '#a78bfa'} />
              </div>
              <span className="journey-step-label">{s.label}</span>
            </button>
            {idx < STEPS.length - 1 && <div className="journey-connector" />}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export default ProgressMap;
