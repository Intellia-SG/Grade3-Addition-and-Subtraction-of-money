import React, { useEffect } from 'react';
import { useGameState, ACTIONS } from './hooks/useGameState';
import { useAudio } from './hooks/useAudio';
import { useLocalStorage } from './hooks/useLocalStorage';
import { questionBank } from './data/questionBank';
import { generateSessionQuestions } from './utils/shuffle';

import { ProgressMap } from './components/ProgressMap';
import { IntroScreen } from './components/IntroScreen';
import { WonderPhase } from './components/phases/WonderPhase';
import { StoryPhase } from './components/phases/StoryPhase';
import { SimulatePhase } from './components/phases/SimulatePhase';
import { PlayPhase } from './components/phases/PlayPhase';
import { ReflectPhase } from './components/phases/ReflectPhase';

import { Home, Volume2, VolumeX, Zap, Flame, Star } from 'lucide-react';
import './App.css';

export function App() {
  const { state, dispatch } = useGameState();
  const { narrate, stopNarration } = useAudio();

  // Persist session state in localStorage (24hr resume)
  useLocalStorage(state, dispatch);

  // Initialize questions on mount
  useEffect(() => {
    if (!state.questionSet || state.questionSet.length === 0) {
      const sessionQs = generateSessionQuestions(questionBank);
      dispatch({ type: ACTIONS.LOAD_QUESTIONS, payload: sessionQs });
    }
  }, [dispatch, state.questionSet]);

  const handleSetPhase = (phaseId) => {
    stopNarration();
    dispatch({ type: ACTIONS.SET_PHASE, payload: phaseId });
  };

  const handleToggleAudio = () => {
    if (state.audioEnabled) {
      stopNarration();
    }
    dispatch({ type: ACTIONS.TOGGLE_AUDIO });
  };

  const renderCurrentPhase = () => {
    switch (state.phase) {
      case 'intro':
        return (
          <IntroScreen
            onStart={() => handleSetPhase('wonder')}
            onSelectPhase={(phaseId) => handleSetPhase(phaseId)}
          />
        );
      case 'wonder':
        return (
          <WonderPhase
            onNext={() => {
              dispatch({ type: ACTIONS.COMPLETE_PHASE, payload: 'wonder' });
              handleSetPhase('story');
            }}
            narrate={narrate}
            audioEnabled={state.audioEnabled}
          />
        );
      case 'story':
        return (
          <StoryPhase
            storyPanel={state.storyPanel}
            onNextPanel={() => dispatch({ type: ACTIONS.NEXT_STORY_PANEL })}
            onPrevPanel={() => dispatch({ type: ACTIONS.PREV_STORY_PANEL })}
            onSelectPanel={(panelIdx) => dispatch({ type: ACTIONS.SET_STORY_PANEL, payload: panelIdx })}
            onCompleteStory={() => {
              dispatch({ type: ACTIONS.COMPLETE_PHASE, payload: 'story' });
              handleSetPhase('simulate');
            }}
            narrate={narrate}
            audioEnabled={state.audioEnabled}
          />
        );
      case 'simulate':
        return (
          <SimulatePhase
            currentSimStation={state.currentSimStation}
            simStationsComplete={state.simStationsComplete}
            simRound={state.simRound}
            onSelectStation={(idx) => dispatch({ type: ACTIONS.SET_SIM_STATION, payload: idx })}
            onCompleteStation={(idx) => dispatch({ type: ACTIONS.COMPLETE_SIM_STATION, payload: idx })}
            onNextPhase={() => {
              dispatch({ type: ACTIONS.COMPLETE_PHASE, payload: 'simulate' });
              handleSetPhase('play');
            }}
            narrate={narrate}
            audioEnabled={state.audioEnabled}
          />
        );
      case 'play':
        return (
          <PlayPhase
            questionSet={state.questionSet}
            currentQuestion={state.currentQuestion}
            currentWorld={state.currentWorld}
            worldScores={state.worldScores}
            attemptCount={state.attemptCount}
            xp={state.xp}
            streak={state.streak}
            onAnswerSubmit={(isCorrect) => {
              if (isCorrect) {
                dispatch({ type: ACTIONS.ANSWER_CORRECT });
              } else {
                dispatch({ type: ACTIONS.ANSWER_INCORRECT });
              }
            }}
            onNextQuestion={() => dispatch({ type: ACTIONS.NEXT_QUESTION })}
            onSelectWorld={(wIdx) => dispatch({ type: ACTIONS.SET_WORLD, payload: wIdx })}
            onNextPhase={() => {
              dispatch({ type: ACTIONS.COMPLETE_PHASE, payload: 'play' });
              handleSetPhase('reflect');
            }}
            narrate={narrate}
            audioEnabled={state.audioEnabled}
          />
        );
      case 'reflect':
        return (
          <ReflectPhase
            xp={state.xp}
            badges={state.badges}
            narrate={narrate}
            audioEnabled={state.audioEnabled}
            onFinishLesson={() => handleSetPhase('intro')}
          />
        );
      default:
        return <IntroScreen onStart={() => handleSetPhase('wonder')} />;
    }
  };

  return (
    <div className="app-container">
      {/* Animated Floating Background Symbols */}
      <div className="floating-numbers">
        {['$5.00', '25¢', '$10.50', '$1.00', '50¢', '$20.00', '$3.75', '10¢', '$100'].map((num, i) => (
          <span
            key={i}
            className="floating-number"
            style={{
              left: `${(i * 11) % 95}%`,
              animationDelay: `${i * 2.5}s`,
              animationDuration: `${18 + (i % 5) * 4}s`,
            }}
          >
            {num}
          </span>
        ))}
      </div>

      {/* Top Left Floating Home Button */}
      <button
        className="home-btn"
        onClick={() => handleSetPhase('intro')}
        title="Return to Main Menu"
      >
        <Home size={20} />
      </button>

      {/* Top Center Journey Bar */}
      {state.phase !== 'intro' && (
        <ProgressMap
          currentPhase={state.phase}
          phaseComplete={state.phaseComplete}
          onSelectPhase={handleSetPhase}
        />
      )}

      {/* Top Right Floating Audio Toggle */}
      <button
        className="audio-toggle-btn inner-box-audio"
        onClick={handleToggleAudio}
        title="Toggle ElevenLabs Voice Narration"
      >
        {state.audioEnabled ? <Volume2 size={20} color="#ffc107" /> : <VolumeX size={20} color="#f43f5e" />}
      </button>

      {/* Main Scrollable Viewport */}
      <div className="phase-viewport">{renderCurrentPhase()}</div>

      {/* Bottom Floating Status HUD Bar */}
      <div className="hud-container">
        <div className="hud">
          <div className="hud-item">
            <Zap size={16} color="#ffc107" fill="#ffc107" />
            <span>{state.xp} XP</span>
          </div>

          <div className="hud-item">
            <Flame size={16} color="#f97316" fill="#f97316" />
            <span>{state.streak} Streak</span>
          </div>

          <div className="hud-item">
            <Star size={16} color="#38bdf8" fill="#38bdf8" />
            <span>{state.totalCoinStars} Stars</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
