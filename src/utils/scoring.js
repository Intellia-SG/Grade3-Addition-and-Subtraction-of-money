import { formatCents } from './money';

export function calcXP(attemptCount, hintsUsed, streak) {
  let base = 10;
  if (attemptCount === 2) base = 7;
  if (attemptCount >= 3) base = 5;
  if (hintsUsed > 0) base = Math.max(3, base - 2);

  let streakBonus = 0;
  if (streak >= 5) streakBonus = 5;
  else if (streak >= 3) streakBonus = 2;

  return base + streakBonus;
}

export function calcCoinStars(worldScore, totalQuestions = 10) {
  const percentage = (worldScore / totalQuestions) * 100;
  if (percentage >= 90) return 3;
  if (percentage >= 70) return 2;
  if (percentage >= 60) return 1;
  return 0;
}

export function calcTotalCoinStars(worldScores) {
  return worldScores.reduce((sum, score) => {
    if (score === null) return sum;
    return sum + calcCoinStars(score);
  }, 0);
}

export function generateMoneyDistractors(correctCents, count = 3) {
  const distractors = new Set();
  const offsets = [-100, -10, 10, 100, -50, 50, -5, 5, -1, 1];
  
  // Shuffle offsets
  const shuffledOffsets = [...offsets].sort(() => Math.random() - 0.5);

  for (const offset of shuffledOffsets) {
    const d = correctCents + offset;
    if (d > 0 && d !== correctCents && !distractors.has(d)) {
      distractors.add(d);
      if (distractors.size >= count) break;
    }
  }

  // Fallback if needed
  let multiplier = 1;
  while (distractors.size < count) {
    const d = correctCents + (multiplier * 25);
    if (d > 0 && d !== correctCents && !distractors.has(d)) {
      distractors.add(d);
    }
    multiplier++;
  }

  const allCents = [correctCents, ...Array.from(distractors)];
  const shuffledCents = allCents.sort(() => Math.random() - 0.5);
  return shuffledCents.map(formatCents);
}
