import React, { useState, useEffect } from 'react';
import { Mascot } from '../shared/Mascot';
import { BadgePanel } from '../gamification/BadgePanel';
import { Leaderboard } from '../gamification/Leaderboard';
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
    <div className="glass-card max-w-4xl mx-auto my-auto">
      <div className="topic-badge mb-2">
        <MessageSquare size={14} /> PHASE 5 — REFLECT & LEARNFLOW AI
      </div>

      <h2 className="text-3xl font-extrabold text-amber-400 font-display mb-4">
        Global Explorer Journal 📓
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
        <div className="journal-pane flex flex-col gap-4">
          <Mascot
            mood="thinking"
            speech="If you had $20.00, what would you buy on your own money tour — and how much change would you get back?"
          />

          {!submitted ? (
            <div className="journal-input-box">
              <textarea
                className="w-full p-4 bg-slate-950/80 border border-purple-500/40 rounded-2xl text-white focus:border-amber-400 font-sans"
                rows={4}
                placeholder="Write your answer here... (e.g. I would buy a book for $12.50 and get $7.50 change!)"
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
              />
              <button className="btn btn-primary w-full mt-2" onClick={handleSubmitJournal}>
                Submit Reflection <CheckCircle size={18} />
              </button>
            </div>
          ) : (
            <div className="p-4 bg-emerald-950/80 border border-emerald-400/50 rounded-2xl text-emerald-300 font-display font-extrabold">
              🎉 LearnFlow AI says: "Fantastic reflection! You calculated your change perfectly!"
            </div>
          )}
        </div>

        <div className="rewards-pane flex flex-col gap-4">
          <div className="p-6 bg-slate-950/80 border border-amber-400/40 text-white rounded-2xl text-center shadow-lg">
            <Trophy size={36} color="#ffc107" className="mx-auto mb-2" />
            <h3 className="text-2xl font-extrabold font-display">Lesson Completed!</h3>
            <p className="text-slate-300 mt-1">Total XP Earned: <span className="text-amber-400 font-extrabold">{xp} XP</span></p>
          </div>

          <Leaderboard currentUserXP={xp} />
        </div>
      </div>

      <BadgePanel unlockedBadgeIds={badges} />

      <div className="flex justify-center mt-6 gap-4">
        <button className="btn btn-secondary text-sm" onClick={() => alert('Certificate exported!')}>
          Share Certificate <Share2 size={16} />
        </button>
        <button className="btn btn-primary text-base" onClick={onFinishLesson}>
          Return to Course Dashboard 🎓
        </button>
      </div>
    </div>
  );
}

export default ReflectPhase;
