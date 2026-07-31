export const BADGES = [
  {
    id: 'world_traveler',
    name: 'World Traveler',
    icon: '🏅',
    description: 'Complete Wonder + Story phases',
  },
  {
    id: 'money_builder',
    name: 'Money Builder',
    icon: '🥈',
    description: 'Complete all 3 Simulation stations',
  },
  {
    id: 'money_master',
    name: 'Money Master',
    icon: '🥇',
    description: 'Score ≥80% overall on Play phase',
  },
  {
    id: 'perfect_purse',
    name: 'Perfect Purse',
    icon: '💎',
    description: 'Score 10/10 in any world',
  },
  {
    id: 'streak_star',
    name: 'Streak Star',
    icon: '🔥',
    description: 'Achieve a streak of 10 consecutive correct answers',
  },
  {
    id: 'full_journey',
    name: 'Full Journey',
    icon: '🌟',
    description: 'Complete all 6 phases of the lesson',
  },
  {
    id: 'change_champion',
    name: 'Change Champion',
    icon: '🧮',
    description: 'Answer 5 change-making questions correctly',
  },
  {
    id: 'global_explorer',
    name: 'Global Explorer',
    icon: '🌍',
    description: 'Unlock and play in all 10 world cities',
  },
];

export function checkBadgeUnlocks(state) {
  const newlyUnlocked = [];
  const currentBadgeIds = new Set(state.badges || []);

  const unlock = (badgeId) => {
    if (!currentBadgeIds.has(badgeId)) {
      newlyUnlocked.push(badgeId);
    }
  };

  // 1. World Traveler
  if (state.phaseComplete?.wonder && state.phaseComplete?.story) {
    unlock('world_traveler');
  }

  // 2. Money Builder
  if (state.simStationsComplete && state.simStationsComplete.every(Boolean)) {
    unlock('money_builder');
  }

  // 3. Money Master
  const totalPlayAnswered = (state.worldScores || []).reduce((a, b) => a + (b || 0), 0);
  if (totalPlayAnswered >= 80) {
    unlock('money_master');
  }

  // 4. Perfect Purse
  if ((state.worldScores || []).some(score => score === 10)) {
    unlock('perfect_purse');
  }

  // 5. Streak Star
  if ((state.maxStreak || 0) >= 10) {
    unlock('streak_star');
  }

  // 6. Full Journey
  if (
    state.phaseComplete?.wonder &&
    state.phaseComplete?.story &&
    state.phaseComplete?.simulate &&
    state.phaseComplete?.play &&
    state.phaseComplete?.reflect
  ) {
    unlock('full_journey');
  }

  // 7. Change Champion
  if ((state.changeQuestionsCorrect || 0) >= 5) {
    unlock('change_champion');
  }

  // 8. Global Explorer
  const unlockedWorldsCount = (state.worldScores || []).filter(s => s !== null).length;
  if (unlockedWorldsCount >= 10) {
    unlock('global_explorer');
  }

  return newlyUnlocked;
}
