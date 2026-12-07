import React, { useState, useEffect } from 'react';
import { Mascot } from '../shared/Mascot';
import { reflectQuestionNarration, reflectCompleteNarration } from '../../utils/narration';
import { MessageSquare, Trophy, Share2, CheckCircle } from 'lucide-react';

export function ReflectPhase({
  xp = 0,
  badges = [],
  narrate,
  audioEnabled,
  onFinishLesson,
}) {
  const [journalEntry, setJournalEntry] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (audioEnabled && narrate) {
      narrate(reflectQuestionNarration());
    }
  }, [audioEnabled, narrate]);

  const handleSubmitJournal = () => {
    if (!journalEntry.trim()) return;
    setSubmitted(true);
    if (audioEnabled && narrate) {
      narrate(reflectCompleteNarration());
    }
  };

  return (
    <div className="glass-card reflect-card">
      <div className="topic-badge">
        <MessageSquare size={14} /> PHASE 5 — REFLECT & LEARNFLOW AI
      </div>

      <h2 className="reflect-title font-display">
        Global Explorer Journal 📓
      </h2>

      <div className="reflect-grid">
        <div className="reflect-journal-pane">
          <Mascot
            mood="thinking"
            speech="If you had $20.00, what would you buy on your own money tour — and how much change would you get back?"
          />

          {!submitted ? (
            <div className="reflect-input-box">
              <textarea
                className="reflect-textarea"
                rows={4}
                placeholder="Write your answer here... (e.g. I would buy a book for $12.50 and get $7.50 change!)"
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
              />
              <button className="btn btn-primary reflect-submit-btn" onClick={handleSubmitJournal}>
                Submit Reflection <CheckCircle size={18} />
              </button>
            </div>
          ) : (
            <div className="reflect-submitted-box font-display">
              🎉 LearnFlow AI says: "Fantastic reflection! You calculated your change perfectly!"
            </div>
          )}
        </div>

        <div className="reflect-rewards-pane">
          <div className="reflect-trophy-card">
            <Trophy size={40} color="#ffc107" className="reflect-trophy-icon" />
            <h3 className="reflect-trophy-title font-display">Lesson Completed!</h3>
            <p className="reflect-trophy-xp">
              Total XP Earned: <span className="reflect-xp-value">{xp} XP</span>
            </p>
          </div>
        </div>
      </div>

      <div className="reflect-actions-row">
        <button className="btn btn-secondary reflect-share-btn" onClick={() => alert('Certificate exported!')}>
          Share Certificate <Share2 size={16} />
        </button>
        <button className="btn btn-primary reflect-finish-btn" onClick={onFinishLesson}>
          Return to Course Dashboard 🎓
        </button>
      </div>

      <style>{`
        .reflect-card {
          width: 100%;
          max-width: 920px;
          margin: auto;
        }
        .reflect-title {
          font-size: 1.875rem;
          font-weight: 800;
          color: #ffc107;
          margin: 8px 0 16px;
        }
        .reflect-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 20px;
          align-items: start;
          margin: 16px 0;
        }
        @media (max-width: 768px) {
          .reflect-grid {
            grid-template-columns: 1fr;
          }
        }
        .reflect-journal-pane {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .reflect-input-box {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .reflect-textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 14px 16px;
          background: rgba(8, 10, 36, 0.92);
          border: 1.5px solid rgba(168, 85, 247, 0.45);
          border-radius: 16px;
          color: #ffffff;
          font-family: inherit;
          font-size: 0.95rem;
          line-height: 1.5;
          resize: vertical;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .reflect-textarea::placeholder {
          color: #94a3b8;
        }
        .reflect-textarea:focus {
          border-color: #ffc107;
          box-shadow: 0 0 0 3px rgba(255, 193, 7, 0.2);
        }
        .reflect-submit-btn {
          width: 100%;
          justify-content: center;
        }
        .reflect-submitted-box {
          padding: 16px;
          background: rgba(6, 78, 59, 0.85);
          border: 1.5px solid rgba(52, 211, 153, 0.55);
          border-radius: 16px;
          color: #6ee7b7;
          font-weight: 800;
          line-height: 1.5;
        }
        .reflect-rewards-pane {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .reflect-trophy-card {
          padding: 28px 20px;
          background: rgba(8, 10, 36, 0.9);
          border: 1.5px solid rgba(255, 193, 7, 0.45);
          border-radius: 20px;
          text-align: center;
          color: #ffffff;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.4);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .reflect-trophy-icon {
          margin-bottom: 4px;
        }
        .reflect-trophy-title {
          font-size: 1.5rem;
          font-weight: 800;
          margin: 0;
        }
        .reflect-trophy-xp {
          color: #cbd5e1;
          margin: 0;
          font-size: 1rem;
        }
        .reflect-xp-value {
          color: #ffc107;
          font-weight: 800;
        }
        .reflect-actions-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          margin-top: 24px;
        }
        .reflect-share-btn {
          font-size: 0.9rem;
        }
        .reflect-finish-btn {
          font-size: 1rem;
        }
      `}</style>
    </div>
  );
}

export default ReflectPhase;
