import { useReducer, useEffect } from 'react';
import { checkBadgeUnlocks } from '../utils/badgeEngine';
import { calcXP, calcCoinStars, calcTotalCoinStars } from '../utils/scoring';

export const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  PREV_STORY_PANEL: 'PREV_STORY_PANEL',
  SET_STORY_PANEL: 'SET_STORY_PANEL',
  SET_SIM_STATION: 'SET_SIM_STATION',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  NEXT_SIM_ROUND: 'NEXT_SIM_ROUND',
  LOAD_QUESTIONS: 'LOAD_QUESTIONS',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  NEXT_QUESTION: 'NEXT_QUESTION',
  SET_WORLD: 'SET_WORLD',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  TOGGLE_MUSIC: 'TOGGLE_MUSIC',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};

export const initialState = {
  // Navigation
  phase: 'intro', // 'intro' | 'wonder' | 'story' | 'simulate' | 'play' | 'reflect'
  storyPanel: 0, // 0..5
  currentSimStation: 0, // 0=PiggyBank, 1=ShopTill, 2=MoneySentence
  simStationsComplete: [false, false, false],
  simRound: 0, // 0..3

  // Play / Challenge phase
  questionSet: [], // 100 shuffled Question objects
  currentQuestion: 0, // 0..99
  currentWorld: 0, // 0..9
  worldScores: Array(10).fill(null), // null = locked/unplayed, number = 0..10 score
  hintsUsed: 0,
  attemptCount: 0, // 0..3

  // Gamification
  xp: 0,
  totalCoinStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [], // Array of badge IDs
  changeQuestionsCorrect: 0, // Count of Q6 correct

  // Session state
  phaseComplete: {
    wonder: false,
    story: false,
    simulate: false,
    play: false,
    reflect: false,
  },
  newlyUnlockedBadges: [],

  // Settings
  audioEnabled: true,
  musicEnabled: false,
};

export function gameReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_PHASE: {
      const nextPhase = action.payload;
      return {
        ...state,
        phase: nextPhase,
      };
    }

    case ACTIONS.NEXT_STORY_PANEL: {
      const nextPanel = Math.min(5, state.storyPanel + 1);
      const isStoryComplete = nextPanel === 5;
      const newPhaseComplete = {
        ...state.phaseComplete,
        story: state.phaseComplete.story || isStoryComplete,
      };

      const newState = {
        ...state,
        storyPanel: nextPanel,
        phaseComplete: newPhaseComplete,
      };

      const newBadges = checkBadgeUnlocks(newState);
      return {
        ...newState,
        badges: [...new Set([...newState.badges, ...newBadges])],
        newlyUnlockedBadges: newBadges,
      };
    }

    case ACTIONS.PREV_STORY_PANEL: {
      return {
        ...state,
        storyPanel: Math.max(0, state.storyPanel - 1),
      };
    }

    case ACTIONS.SET_STORY_PANEL: {
      const targetPanel = Math.max(0, Math.min(5, action.payload));
      const isStoryComplete = targetPanel === 5;
      const newPhaseComplete = {
        ...state.phaseComplete,
        story: state.phaseComplete.story || isStoryComplete,
      };

      const newState = {
        ...state,
        storyPanel: targetPanel,
        phaseComplete: newPhaseComplete,
      };

      const newBadges = checkBadgeUnlocks(newState);
      return {
        ...newState,
        badges: [...new Set([...newState.badges, ...newBadges])],
        newlyUnlockedBadges: newBadges,
      };
    }

    case ACTIONS.SET_SIM_STATION: {
      return {
        ...state,
        currentSimStation: action.payload,
        simRound: 0,
      };
    }

    case ACTIONS.COMPLETE_SIM_STATION: {
      const stationIndex = action.payload ?? state.currentSimStation;
      const updatedStations = [...state.simStationsComplete];
      updatedStations[stationIndex] = true;

      const allSimComplete = updatedStations.every(Boolean);
      const newPhaseComplete = {
        ...state.phaseComplete,
        simulate: state.phaseComplete.simulate || allSimComplete,
      };

      const newState = {
        ...state,
        simStationsComplete: updatedStations,
        phaseComplete: newPhaseComplete,
      };

      const newBadges = checkBadgeUnlocks(newState);
      return {
        ...newState,
        badges: [...new Set([...newState.badges, ...newBadges])],
        newlyUnlockedBadges: newBadges,
      };
    }

    case ACTIONS.NEXT_SIM_ROUND: {
      return {
        ...state,
        simRound: state.simRound + 1,
      };
    }

    case ACTIONS.LOAD_QUESTIONS: {
      return {
        ...state,
        questionSet: action.payload,
        worldScores: state.worldScores.map((s, idx) => (idx === 0 && s === null ? 0 : s)),
      };
    }

    case ACTIONS.SET_WORLD: {
      const targetWorld = action.payload;
      const currentScore = state.worldScores[targetWorld];
      const updatedScores = [...state.worldScores];
      if (currentScore === null) {
        updatedScores[targetWorld] = 0;
      }
      return {
        ...state,
        currentWorld: targetWorld,
        currentQuestion: targetWorld * 10,
        worldScores: updatedScores,
        hintsUsed: 0,
        attemptCount: 0,
      };
    }

    case ACTIONS.USE_HINT: {
      return {
        ...state,
        hintsUsed: state.hintsUsed + 1,
      };
    }

    case ACTIONS.ANSWER_CORRECT: {
      const xpEarned = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
      const newStreak = state.streak + 1;
      const worldIndex = Math.floor(state.currentQuestion / 10);
      const newWorldScore = (state.worldScores[worldIndex] ?? 0) + 1;
      const updatedWorldScores = [...state.worldScores];
      updatedWorldScores[worldIndex] = newWorldScore;

      // Unlock next world if world score >= 6
      if (newWorldScore >= 6 && worldIndex + 1 < 10 && updatedWorldScores[worldIndex + 1] === null) {
        updatedWorldScores[worldIndex + 1] = 0;
      }

      const currentQ = state.questionSet[state.currentQuestion];
      const isChangeQ = currentQ?.type === 'change';

      const newState = {
        ...state,
        xp: state.xp + xpEarned,
        streak: newStreak,
        maxStreak: Math.max(state.maxStreak, newStreak),
        worldScores: updatedWorldScores,
        totalCoinStars: calcTotalCoinStars(updatedWorldScores),
        changeQuestionsCorrect: isChangeQ
          ? state.changeQuestionsCorrect + 1
          : state.changeQuestionsCorrect,
        hintsUsed: 0,
        attemptCount: 0,
      };

      const newBadges = checkBadgeUnlocks(newState);
      return {
        ...newState,
        badges: [...new Set([...newState.badges, ...newBadges])],
        newlyUnlockedBadges: newBadges,
      };
    }

    case ACTIONS.ANSWER_INCORRECT: {
      return {
        ...state,
        streak: 0,
        attemptCount: state.attemptCount + 1,
      };
    }

    case ACTIONS.NEXT_QUESTION: {
      const nextQ = state.currentQuestion + 1;
      const nextWorld = Math.floor(nextQ / 10);
      const updatedWorldScores = [...state.worldScores];

      if (nextWorld < 10 && updatedWorldScores[nextWorld] === null) {
        updatedWorldScores[nextWorld] = 0;
      }

      const isPlayComplete = nextQ >= 100;
      const newPhaseComplete = {
        ...state.phaseComplete,
        play: state.phaseComplete.play || isPlayComplete,
      };

      return {
        ...state,
        currentQuestion: Math.min(99, nextQ),
        currentWorld: Math.min(9, nextWorld),
        worldScores: updatedWorldScores,
        hintsUsed: 0,
        attemptCount: 0,
        phaseComplete: newPhaseComplete,
      };
    }

    case ACTIONS.COMPLETE_PHASE: {
      const targetPhase = action.payload;
      const newPhaseComplete = {
        ...state.phaseComplete,
        [targetPhase]: true,
      };

      const newState = {
        ...state,
        phaseComplete: newPhaseComplete,
      };

      const newBadges = checkBadgeUnlocks(newState);
      return {
        ...newState,
        badges: [...new Set([...newState.badges, ...newBadges])],
        newlyUnlockedBadges: newBadges,
      };
    }

    case ACTIONS.TOGGLE_AUDIO: {
      return { ...state, audioEnabled: !state.audioEnabled };
    }

    case ACTIONS.TOGGLE_MUSIC: {
      return { ...state, musicEnabled: !state.musicEnabled };
    }

    case ACTIONS.RESTORE_SESSION: {
      return {
        ...state,
        ...action.payload,
      };
    }

    case ACTIONS.RESET_SESSION: {
      return {
        ...initialState,
        questionSet: state.questionSet,
      };
    }

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return { state, dispatch };
}

export default useGameState;
