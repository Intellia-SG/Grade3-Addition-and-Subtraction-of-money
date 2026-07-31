import { formatCents } from '../utils/money';
import { generateMoneyDistractors } from '../utils/scoring';

/**
 * Question Bank (100 Questions)
 * 
 * Distribution:
 * - 10 Worlds (Tokyo, Nairobi, Paris, Rio, London, Cairo, Sydney, New York, Mumbai, Reykjavik)
 * - 10 Questions per world (100 total)
 * - 10 Question types (Q1..Q10)
 */

const WORLDS = [
  { id: 0, city: "Tokyo", flag: "🇯🇵", name: "Tokyo Market" },
  { id: 1, city: "Nairobi", flag: "🇰🇪", name: "Nairobi Bazaar" },
  { id: 2, city: "Paris", flag: "🇫🇷", name: "Paris Café" },
  { id: 3, city: "Rio de Janeiro", flag: "🇧🇷", name: "Rio Carnival Stalls" },
  { id: 4, city: "London", flag: "🇬🇧", name: "London High Street" },
  { id: 5, city: "Cairo", flag: "🇪🇬", name: "Cairo Souk" },
  { id: 6, city: "Sydney", flag: "🇦🇺", name: "Sydney Harbour Shops" },
  { id: 7, city: "New York", flag: "🇺🇸", name: "New York Corner Store" },
  { id: 8, city: "Mumbai", flag: "🇮🇳", name: "Mumbai Street Market" },
  { id: 9, city: "Reykjavik", flag: "🇮🇸", name: "Reykjavik Gift Shop" },
];

const NAMES = ["John", "Mike", "Sarah", "Priya", "Aisha", "Yuki", "Carlos", "Liam", "Fatima", "Wei", "Noah", "Emma"];

// Helper builder to create deterministic 100 questions array
function createQuestionBank() {
  const bank = [];

  for (let w = 0; w < 10; w++) {
    const worldInfo = WORLDS[w];
    const difficulty = w < 3 ? 1 : w < 7 ? 2 : 3;

    // Q1: Add two money amounts (no regrouping)
    const q1A = (w + 1) * 100 + 20;
    const q1B = 150 + (w * 10);
    const q1Total = q1A + q1B;
    bank.push({
      id: `Q1_W${w}`,
      type: 'add_no_regroup',
      world: w,
      difficulty,
      amountACents: q1A,
      amountBCents: q1B,
      totalCents: q1Total,
      correctAnswerCents: q1Total,
      operation: 'add',
      missingSlot: 'total',
      questionText: `What is ${formatCents(q1A)} + ${formatCents(q1B)}?`,
      visual: 'columnDiagram',
      hint1: 'Line up the dollars and cents. Add the cents first, then the dollars.',
      hint2: `${q1A % 100}¢ + ${q1B % 100}¢ = ${q1Total % 100}¢. Now add the dollar amounts!`,
      explanation: `${formatCents(q1A)} + ${formatCents(q1B)} = ${formatCents(q1Total)}.`,
      options: generateMoneyDistractors(q1Total),
    });

    // Q2: Add two money amounts (with regrouping)
    const q2A = (w + 2) * 100 + 75;
    const q2B = 180 + (w * 15);
    const q2Total = q2A + q2B;
    bank.push({
      id: `Q2_W${w}`,
      type: 'add_regroup',
      world: w,
      difficulty,
      amountACents: q2A,
      amountBCents: q2B,
      totalCents: q2Total,
      correctAnswerCents: q2Total,
      operation: 'add',
      missingSlot: 'total',
      questionText: `Calculate ${formatCents(q2A)} + ${formatCents(q2B)}.`,
      visual: 'columnDiagram',
      hint1: 'The cents sum to more than 100¢! Carry 1 dollar over.',
      hint2: `${q2A % 100}¢ + ${q2B % 100}¢ = ${(q2A % 100) + (q2B % 100)}¢. Carry $1 to dollars.`,
      explanation: `${formatCents(q2A)} + ${formatCents(q2B)} = ${formatCents(q2Total)} (with $1 carried).`,
      options: generateMoneyDistractors(q2Total),
    });

    // Q3: Add three money amounts
    const q3A = 120 + w * 10;
    const q3B = 230 + w * 20;
    const q3C = 340 + w * 15;
    const q3Total = q3A + q3B + q3C;
    bank.push({
      id: `Q3_W${w}`,
      type: 'add_three',
      world: w,
      difficulty,
      amountACents: q3A,
      amountBCents: q3B,
      amountCCents: q3C,
      totalCents: q3Total,
      correctAnswerCents: q3Total,
      operation: 'add',
      missingSlot: 'total',
      questionText: `Find the total of ${formatCents(q3A)}, ${formatCents(q3B)}, and ${formatCents(q3C)}.`,
      visual: 'receipt',
      hint1: 'Add the first two amounts together, then add the third amount.',
      hint2: `${formatCents(q3A)} + ${formatCents(q3B)} = ${formatCents(q3A + q3B)}. Now add ${formatCents(q3C)}.`,
      explanation: `${formatCents(q3A)} + ${formatCents(q3B)} + ${formatCents(q3C)} = ${formatCents(q3Total)}.`,
      options: generateMoneyDistractors(q3Total),
    });

    // Q4: Subtract money amounts (no regrouping)
    const q4A = (w + 5) * 100 + 90;
    const q4B = 230 + w * 10;
    const q4Diff = q4A - q4B;
    bank.push({
      id: `Q4_W${w}`,
      type: 'sub_no_regroup',
      world: w,
      difficulty,
      amountACents: q4A,
      amountBCents: q4B,
      totalCents: q4Diff,
      correctAnswerCents: q4Diff,
      operation: 'subtract',
      missingSlot: 'total',
      questionText: `What is ${formatCents(q4A)} − ${formatCents(q4B)}?`,
      visual: 'columnDiagram',
      hint1: 'Subtract cents from cents, and dollars from dollars.',
      hint2: `${q4A % 100}¢ − ${q4B % 100}¢ = ${q4Diff % 100}¢. Now subtract dollars.`,
      explanation: `${formatCents(q4A)} − ${formatCents(q4B)} = ${formatCents(q4Diff)}.`,
      options: generateMoneyDistractors(q4Diff),
    });

    // Q5: Subtract money amounts (with regrouping)
    const q5A = (w + 6) * 100;
    const q5B = 340 + w * 25;
    const q5Diff = q5A - q5B;
    bank.push({
      id: `Q5_W${w}`,
      type: 'sub_regroup',
      world: w,
      difficulty,
      amountACents: q5A,
      amountBCents: q5B,
      totalCents: q5Diff,
      correctAnswerCents: q5Diff,
      operation: 'subtract',
      missingSlot: 'total',
      questionText: `Calculate ${formatCents(q5A)} − ${formatCents(q5B)}.`,
      visual: 'columnDiagram',
      hint1: 'Borrow 1 dollar (100 cents) from the dollars column to subtract the cents.',
      hint2: `00¢ cannot subtract ${q5B % 100}¢! Borrow 1 dollar to make 100¢. 100¢ − ${q5B % 100}¢ = ${q5Diff % 100}¢.`,
      explanation: `${formatCents(q5A)} − ${formatCents(q5B)} = ${formatCents(q5Diff)}.`,
      options: generateMoneyDistractors(q5Diff),
    });

    // Q6: Calculate change from a purchase
    const name6 = NAMES[w % NAMES.length];
    const note6 = (w + 2) * 1000; // $20.00, $30.00 etc.
    const price6 = note6 - (450 + w * 35);
    const change6 = note6 - price6;
    bank.push({
      id: `Q6_W${w}`,
      type: 'change',
      world: w,
      difficulty,
      amountACents: note6,
      amountBCents: price6,
      totalCents: change6,
      correctAnswerCents: change6,
      operation: 'subtract',
      missingSlot: 'change',
      characterName: name6,
      city: worldInfo.city,
      questionText: `${name6} pays ${formatCents(note6)} for a souvenir that costs ${formatCents(price6)}. How much change does ${name6} get back?`,
      visual: 'receipt',
      hint1: 'Subtract the item cost from the bill paid.',
      hint2: `${formatCents(note6)} − ${formatCents(price6)} = ${formatCents(change6)}.`,
      explanation: `${name6} gets ${formatCents(change6)} change back.`,
      options: generateMoneyDistractors(change6),
    });

    // Q7: Word problem — combined total (global context)
    const name7 = NAMES[(w + 1) % NAMES.length];
    const price7A = 325 + w * 20;
    const price7B = 250 + w * 15;
    const total7 = price7A + price7B;
    bank.push({
      id: `Q7_W${w}`,
      type: 'word_problem_total',
      world: w,
      difficulty,
      amountACents: price7A,
      amountBCents: price7B,
      totalCents: total7,
      correctAnswerCents: total7,
      operation: 'add',
      missingSlot: 'total',
      characterName: name7,
      city: worldInfo.city,
      itemNames: ['snack bowl', 'fresh juice'],
      questionText: `${name7} buys a snack bowl for ${formatCents(price7A)} and a fresh juice for ${formatCents(price7B)} in ${worldInfo.city}. How much did ${name7} spend altogether?`,
      visual: 'sentence',
      hint1: 'Add both item prices to find the combined total.',
      hint2: `${formatCents(price7A)} + ${formatCents(price7B)} = ${formatCents(total7)}.`,
      explanation: `${name7} spent ${formatCents(total7)} altogether.`,
      options: generateMoneyDistractors(total7),
    });

    // Q8: Word problem — comparison ("how much more/less")
    const name8A = NAMES[(w + 2) % NAMES.length];
    const name8B = NAMES[(w + 3) % NAMES.length];
    const amount8A = (w + 4) * 100 + 40;
    const amount8B = (w + 2) * 100 + 80;
    const diff8 = amount8A - amount8B;
    bank.push({
      id: `Q8_W${w}`,
      type: 'word_problem_compare',
      world: w,
      difficulty,
      amountACents: amount8A,
      amountBCents: amount8B,
      totalCents: diff8,
      correctAnswerCents: diff8,
      operation: 'compare',
      missingSlot: 'total',
      characterName: name8A,
      city: worldInfo.city,
      questionText: `${name8A} has ${formatCents(amount8A)} and ${name8B} has ${formatCents(amount8B)}. How much more money does ${name8A} have than ${name8B}?`,
      visual: 'sentence',
      hint1: 'To find "how much more", subtract the smaller amount from the larger amount.',
      hint2: `${formatCents(amount8A)} − ${formatCents(amount8B)} = ${formatCents(diff8)}.`,
      explanation: `${name8A} has ${formatCents(diff8)} more than ${name8B}.`,
      options: generateMoneyDistractors(diff8),
    });

    // Q9: Two-step word problem (buy two items then calculate remaining budget)
    const name9 = NAMES[(w + 4) % NAMES.length];
    const budget9 = (w + 5) * 1000; // $50.00, $60.00
    const item9A = 1250 + w * 50;
    const item9B = 630 + w * 20;
    const left9 = budget9 - (item9A + item9B);
    bank.push({
      id: `Q9_W${w}`,
      type: 'word_problem_two_step',
      world: w,
      difficulty,
      amountACents: budget9,
      amountBCents: item9A,
      amountCCents: item9B,
      totalCents: left9,
      correctAnswerCents: left9,
      operation: 'subtract',
      missingSlot: 'total',
      characterName: name9,
      city: worldInfo.city,
      itemNames: ['tourist hat', 'guidebook'],
      questionText: `${name9} has ${formatCents(budget9)}. ${name9} buys a tourist hat for ${formatCents(item9A)} and a guidebook for ${formatCents(item9B)}. How much money is left over?`,
      visual: 'columnDiagram',
      hint1: 'First add the prices of the two items: ${formatCents(item9A)} + ${formatCents(item9B)}.',
      hint2: `Total items = ${formatCents(item9A + item9B)}. Now subtract from budget ${formatCents(budget9)}.`,
      explanation: `Spent: ${formatCents(item9A + item9B)}. Money left: ${formatCents(budget9)} − ${formatCents(item9A + item9B)} = ${formatCents(left9)}.`,
      options: generateMoneyDistractors(left9),
    });

    // Q10: Estimate then check (round to nearest dollar)
    const estA = 685 + w * 20;
    const estB = 320 + w * 10;
    const exactSum = estA + estB;
    const roundedSumDollar = Math.round(exactSum / 100);
    const estAnswerCents = roundedSumDollar * 100;
    bank.push({
      id: `Q10_W${w}`,
      type: 'estimate',
      world: w,
      difficulty,
      amountACents: estA,
      amountBCents: estB,
      totalCents: exactSum,
      correctAnswerCents: estAnswerCents,
      operation: 'estimate',
      missingSlot: 'total',
      questionText: `Estimate: ${formatCents(estA)} + ${formatCents(estB)} is closest to which dollar amount?`,
      visual: 'sentence',
      hint1: `Round ${formatCents(estA)} to nearest dollar ($${Math.round(estA / 100)}), and ${formatCents(estB)} to nearest dollar ($${Math.round(estB / 100)}).`,
      hint2: `$${Math.round(estA / 100)} + $${Math.round(estB / 100)} = $${roundedSumDollar}.`,
      explanation: `${formatCents(estA)} is ~$${Math.round(estA / 100)}, and ${formatCents(estB)} is ~$${Math.round(estB / 100)}. Estimated sum = $${roundedSumDollar}.00.`,
      options: [
        `$${roundedSumDollar - 2}.00`,
        `$${roundedSumDollar - 1}.00`,
        `$${roundedSumDollar}.00`,
        `$${roundedSumDollar + 1}.00`,
      ],
    });
  }

  return bank;
}

export const questionBank = createQuestionBank();
export default questionBank;
