import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY;
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const MODEL_ID = 'eleven_multilingual_v2';

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_FILE = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

const phrases = [
  // Wonder phase
  { text: "Sarah has five dollars and forty cents. She wants to buy a book for three dollars and seventy-five cents.", style: 'thinking' },
  { text: "Will she have enough money left over for a one dollar juice box?", style: 'question' },
  { text: "Let's find out how to add and subtract money like a pro!", style: 'encouragement' },

  // Story phase
  { text: "John lands in Tokyo and buys a rice bowl for four dollars and twenty-five cents, and a juice for one dollar and fifty cents.", style: 'statement' },
  { text: "How much did John spend altogether?", style: 'question' },
  { text: "Line up the decimals — cents under cents, dollars under dollars. Four dollars twenty-five cents plus one dollar fifty cents equals five dollars seventy-five cents.", style: 'emphasis' },
  { text: "Mike is in Nairobi with ten dollars. He buys a mango snack for six dollars and forty cents.", style: 'statement' },
  { text: "How much change does Mike get back?", style: 'question' },
  { text: "Ten dollars minus six dollars forty cents equals three dollars sixty cents. We borrow from the dollars to subtract the cents.", style: 'emphasis' },
  { text: "Priya in Paris has eight dollars and twenty cents in one pocket, and two dollars and ninety cents in another.", style: 'statement' },
  { text: "When cents add past 100, we carry a whole dollar over — just like carrying tens becomes a hundred! Eight dollars twenty cents plus two dollars ninety cents equals eleven dollars and ten cents.", style: 'emphasis' },

  // Simulate phase
  { text: "Drag the coins and notes into the piggy bank. Fill it up to three dollars and sixty-five cents!", style: 'instruction' },
  { text: "Now add one dollar and twenty cents more. What is your new total?", style: 'question' },
  { text: "Drag each price into the columns. Line up the dollars and the cents!", style: 'instruction' },
  { text: "Now fill in the missing amount. Four dollars twenty-five cents plus one dollar fifty cents equals what?", style: 'question' },

  // Feedback
  { text: "Amazing! You counted every cent! You are a Money Master!", style: 'celebration' },
  { text: "Not quite! Let's line up the decimals again.", style: 'encouragement' },
  { text: "Watch me add it up! Can you follow along?", style: 'thinking' },

  // Reflect phase
  { text: "What a journey around the world today! What would you buy with twenty dollars, and how much change would you get back?", style: 'thinking' },
  { text: "Lesson complete! You are a Global Money Tour Champion!", style: 'celebration' },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/(^_+|_+$)/g, '')
    .slice(0, 40);
}

async function main() {
  console.log('Starting ElevenLabs offline audio pre-generation...');
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const map = {};

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename = `audio_${slugify(text)}_${i}.mp3`;
    const filepath = path.join(OUTPUT_DIR, filename);
    const relativeUrl = `/assets/audio/${filename}`;

    map[text] = relativeUrl;

    if (fs.existsSync(filepath)) {
      console.log(`[SKIP] Exists: ${filename}`);
      continue;
    }

    if (!API_KEY) {
      console.warn(`[WARN] Skipping API call for "${text}" (No ELEVENLABS_API_KEY provided)`);
      continue;
    }

    console.log(`[GENERATE] (${i + 1}/${phrases.length}) "${text}" [style: ${style}]`);
    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'xi-api-key': API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID,
          voice_settings: STYLE_SETTINGS[style] || STYLE_SETTINGS.statement,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${await response.text()}`);
      }

      const buffer = await response.arrayBuffer();
      fs.writeFileSync(filepath, Buffer.from(buffer));
      console.log(`[SAVED] ${filename}`);

      // Rate limit sleep
      await new Promise(r => setTimeout(r, 500));
    } catch (err) {
      console.error(`[ERROR] Failed generating "${text}":`, err.message);
    }
  }

  // Update audioMap.js
  const mapContent = `/**
 * AUTO-GENERATED Audio Map
 * Maps exact narration strings to pre-generated static .mp3 paths in public/assets/audio/
 */

export const audioMap = ${JSON.stringify(map, null, 2)};

export default audioMap;
`;

  fs.writeFileSync(MAP_FILE, mapContent, 'utf-8');
  console.log(`[UPDATED] ${MAP_FILE}`);
}

main().catch(console.error);
