export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateSessionQuestions(bank) {
  if (!bank || !Array.isArray(bank) || bank.length === 0) return [];
  
  // Group by world/city or type
  const byWorld = {};
  bank.forEach(q => {
    const w = q.world ?? 0;
    if (!byWorld[w]) byWorld[w] = [];
    byWorld[w].push(q);
  });

  const selected = [];
  // Sort worlds 0..9 and pick 10 questions per world
  for (let w = 0; w < 10; w++) {
    const worldQs = byWorld[w] || [];
    const shuffledWorldQs = shuffleArray(worldQs);
    selected.push(...shuffledWorldQs.slice(0, 10));
  }

  return selected;
}
