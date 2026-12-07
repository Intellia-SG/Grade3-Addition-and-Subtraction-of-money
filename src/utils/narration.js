/**
 * Narration Scripts Module
 * Contains speech segment definitions for each phase.
 * 
 * STRICT PARITY RULE:
 * Every text string passed to segment helpers MUST match on-screen text 1:1.
 * Titles, headings, and section labels are NEVER narrated.
 */

export function say(text) {
  return { text, style: 'statement' };
}

export function ask(text) {
  return { text, style: 'question' };
}

export function cheer(text) {
  return { text, style: 'celebration' };
}

export function emphasize(text) {
  return { text, style: 'emphasis' };
}

export function think(text) {
  return { text, style: 'thinking' };
}

export function instruct(text) {
  return { text, style: 'instruction' };
}

export function encourage(text) {
  return { text, style: 'encouragement' };
}

export function wonderNarration() {
  return [
    think("Sarah has five dollars and forty cents. She wants to buy a book for three dollars and seventy-five cents."),
    ask("Will she have enough money left over for a one dollar juice box?"),
    encourage("Let's find out how to add and subtract money like a pro!"),
  ];
}

export function getStoryNarration(panelIndex) {
  switch (panelIndex) {
    case 0:
      return [
        say("John lands in Tokyo and buys a rice bowl for four dollars and twenty-five cents, and a juice for one dollar and fifty cents."),
        ask("How much did John spend altogether?"),
      ];
    case 1:
      return [
        emphasize("Line up the decimals — cents under cents, dollars under dollars. Four dollars twenty-five cents plus one dollar fifty cents equals five dollars seventy-five cents."),
      ];
    case 2:
      return [
        say("Mike is in Nairobi with ten dollars. He buys a mango snack for six dollars and forty cents."),
        ask("How much change does Mike get back?"),
      ];
    case 3:
      return [
        emphasize("Ten dollars minus six dollars forty cents equals three dollars sixty cents. We borrow from the dollars to subtract the cents."),
      ];
    case 4:
      return [
        say("Priya in Paris has eight dollars and twenty cents in one pocket, and two dollars and ninety cents in another."),
      ];
    case 5:
      return [
        emphasize("When cents add past 100, we carry a whole dollar over — just like carrying tens becomes a hundred! Eight dollars twenty cents plus two dollars ninety cents equals eleven dollars and ten cents."),
      ];
    default:
      return [];
  }
}

export function simulateStationAIntro() {
  return [
    instruct("Drag the coins and notes into the piggy bank. Fill it up to three dollars and sixty-five cents!"),
  ];
}

export function simulateStationASecondTarget() {
  return [
    ask("Now add one dollar and twenty cents more. What is your new total?"),
  ];
}

export function simulateStationBIntro() {
  return [
    instruct("Drag each price into the columns. Line up the dollars and the cents!"),
  ];
}

export function simulateStationCIntro() {
  return [
    ask("Now fill in the missing amount. Four dollars twenty-five cents plus one dollar fifty cents equals what?"),
  ];
}

export function correctNarration() {
  return [
    cheer("Amazing! You counted every cent! You are a Money Master!"),
  ];
}

export function hint1Narration() {
  return [
    encourage("Not quite! Let's line up the decimals again."),
  ];
}

export function hint2Narration() {
  return [
    think("Watch me add it up! Can you follow along?"),
  ];
}

export function reflectQuestionNarration() {
  return [
    think("What a journey around the world today! What would you buy with twenty dollars, and how much change would you get back?"),
  ];
}

export function reflectCompleteNarration() {
  return [
    cheer("Lesson complete! You are a Global Money Tour Champion!"),
  ];
}

/**
 * Formats math/money strings so TTS pronounces operators and symbols naturally.
 */
export function formatSpeechText(text) {
  if (!text) return '';
  return text
    .replace(/\s*\+\s*/g, ' plus ')
    .replace(/\s*[−-]\s*/g, ' minus ')
    .replace(/\s*=\s*/g, ' equals ')
    .replace(/(\d+)\s*¢/g, '$1 cents')
    .replace(/\s+/g, ' ')
    .trim();
}
