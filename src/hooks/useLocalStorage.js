import { useEffect } from 'react';
import { ACTIONS } from './useGameState';

const SESSION_KEY = 'intellia_money_addsub_v1';
const EXPIRATION_MS = 24 * 60 * 60 * 1000; // 24 hours

export function useLocalStorage(state, dispatch) {
  // On Mount: restore session if valid within 24h
  useEffect(() => {
    try {
      const savedRaw = localStorage.getItem(SESSION_KEY);
      if (savedRaw) {
        const saved = JSON.parse(savedRaw);
        if (saved && saved.timestamp && Date.now() - saved.timestamp < EXPIRATION_MS) {
          dispatch({
            type: ACTIONS.RESTORE_SESSION,
            payload: {
              phase: saved.phase || 'intro',
              storyPanel: saved.storyPanel || 0,
              currentSimStation: saved.currentSimStation || 0,
              simStationsComplete: saved.simStationsComplete || [false, false, false],
              currentQuestion: saved.currentQuestion || 0,
              currentWorld: saved.currentWorld || 0,
              worldScores: saved.worldScores || Array(10).fill(null),
              xp: saved.xp || 0,
              totalCoinStars: saved.totalCoinStars || 0,
              streak: saved.streak || 0,
              maxStreak: saved.maxStreak || 0,
              badges: saved.badges || [],
              changeQuestionsCorrect: saved.changeQuestionsCorrect || 0,
              phaseComplete: saved.phaseComplete || {
                wonder: false,
                story: false,
                simulate: false,
                play: false,
                reflect: false,
              },
              audioEnabled: saved.audioEnabled ?? true,
            },
          });
        }
      }
    } catch (e) {
      console.warn('Failed to restore localStorage session:', e);
    }
  }, [dispatch]);

  // On State Change: persist
  useEffect(() => {
    try {
      const dataToSave = {
        timestamp: Date.now(),
        phase: state.phase,
        storyPanel: state.storyPanel,
        currentSimStation: state.currentSimStation,
        simStationsComplete: state.simStationsComplete,
        currentQuestion: state.currentQuestion,
        currentWorld: state.currentWorld,
        worldScores: state.worldScores,
        xp: state.xp,
        totalCoinStars: state.totalCoinStars,
        streak: state.streak,
        maxStreak: state.maxStreak,
        badges: state.badges,
        changeQuestionsCorrect: state.changeQuestionsCorrect,
        phaseComplete: state.phaseComplete,
        audioEnabled: state.audioEnabled,
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.warn('Failed to persist localStorage session:', e);
    }
  }, [state]);
}

export default useLocalStorage;
