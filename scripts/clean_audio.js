import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { audioMap } from '../src/utils/audioMap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');

function main() {
  if (!fs.existsSync(AUDIO_DIR)) {
    console.log('Audio directory does not exist yet.');
    return;
  }

  const validPaths = new Set(Object.values(audioMap).map(p => path.basename(p)));
  const files = fs.readdirSync(AUDIO_DIR);

  let deletedCount = 0;
  for (const file of files) {
    if (file.endsWith('.mp3') && !validPaths.has(file)) {
      const fullPath = path.join(AUDIO_DIR, file);
      fs.unlinkSync(fullPath);
      console.log(`[DELETED ORPHANED AUDIO] ${file}`);
      deletedCount++;
    }
  }

  console.log(`Clean completed. ${deletedCount} orphaned audio files removed.`);
}

main();
