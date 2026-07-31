import { useState, useCallback, useRef } from 'react';
import { audioMap } from '../utils/audioMap';

const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

const elevenLabsCache = new Map();
let currentQueueId = null;
let currentAudioElement = null;

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(-1);
  const apiKeyRef = useRef(import.meta.env.VITE_ELEVENLABS_API_KEY || '');

  const getAudioUrl = useCallback(async (text, style = 'statement') => {
    // 1. Check static audio map
    if (audioMap[text]) {
      return audioMap[text];
    }

    // 2. Memory cache check
    const cacheKey = `${text}::${style}`;
    if (elevenLabsCache.has(cacheKey)) {
      return elevenLabsCache.get(cacheKey);
    }

    // 3. Dynamic generation
    const apiKey = apiKeyRef.current;
    if (!apiKey) return null;

    try {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/Xb7hH8MSUJpSbSDYk0k2`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': apiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text,
            model_id: 'eleven_multilingual_v2',
            voice_settings: STYLE_SETTINGS[style] || STYLE_SETTINGS.statement,
          }),
        }
      );

      if (!response.ok) return null;

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      elevenLabsCache.set(cacheKey, url);
      return url;
    } catch {
      return null;
    }
  }, []);

  const stopNarration = useCallback(() => {
    currentQueueId = null;
    if (currentAudioElement) {
      currentAudioElement.pause();
      currentAudioElement = null;
    }
    setIsPlaying(false);
    setCurrentSegmentIndex(-1);
  }, []);

  const playAudioFile = useCallback((url) => {
    return new Promise((resolve) => {
      if (currentAudioElement) {
        currentAudioElement.pause();
      }
      const audio = new Audio(url);
      currentAudioElement = audio;

      audio.onended = () => {
        currentAudioElement = null;
        resolve(true);
      };
      audio.onerror = () => {
        currentAudioElement = null;
        resolve(false);
      };

      audio.play().catch(() => {
        currentAudioElement = null;
        resolve(false);
      });
    });
  }, []);

  const narrate = useCallback(
    async (segments, audioEnabled = true) => {
      if (!audioEnabled || !segments || segments.length === 0) return;

      stopNarration();

      const queueId = Symbol('queue');
      currentQueueId = queueId;
      setIsPlaying(true);

      for (let i = 0; i < segments.length; i++) {
        if (currentQueueId !== queueId) break;

        const { text, style } = segments[i];
        setCurrentSegmentIndex(i);

        const url = await getAudioUrl(text, style);

        // Preload next segment
        if (i + 1 < segments.length) {
          getAudioUrl(segments[i + 1].text, segments[i + 1].style);
        }

        if (currentQueueId !== queueId) break;

        if (url) {
          await playAudioFile(url);
        } else {
          // If audio unavailable, pause briefly to match reading cadence
          await new Promise((r) => setTimeout(r, 1200));
        }
      }

      if (currentQueueId === queueId) {
        setIsPlaying(false);
        setCurrentSegmentIndex(-1);
      }
    },
    [getAudioUrl, playAudioFile, stopNarration]
  );

  return {
    narrate,
    stopNarration,
    isPlaying,
    currentSegmentIndex,
  };
}

export default useAudio;
