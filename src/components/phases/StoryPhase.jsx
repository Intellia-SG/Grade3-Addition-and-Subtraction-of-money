import React, { useEffect } from 'react';
import { STORY_PANELS } from '../../data/storyContent';
import { getStoryNarration } from '../../utils/narration';
import { ArrowLeft, ArrowRight, Volume2, VolumeX } from 'lucide-react';

export function StoryPhase({
  storyPanel = 0,
  onNextPanel,
  onPrevPanel,
  onSelectPanel,
  onCompleteStory,
  narrate,
  audioEnabled,
}) {
  const panel = STORY_PANELS[storyPanel] || STORY_PANELS[0];
  const totalPanels = STORY_PANELS.length;
  const isLast = storyPanel === totalPanels - 1;

  useEffect(() => {
    if (audioEnabled && narrate) {
      narrate(getStoryNarration(storyPanel));
    }
  }, [storyPanel, audioEnabled, narrate]);

  const handleReplayAudio = () => {
    if (narrate) {
      narrate(getStoryNarration(storyPanel));
    }
  };

  return (
    <div className="story-phase-container">
      <div className="story-card-box">
        {/* Floating Audio Speaker Button */}
        <button
          onClick={handleReplayAudio}
          className="story-audio-btn"
          title="Replay Story Audio"
        >
          {audioEnabled ? <Volume2 size={22} /> : <VolumeX size={22} />}
        </button>

        {/* Hero Full-Width Header Image */}
        {panel.image && (
          <div className="story-hero-image-wrapper">
            <img
              src={panel.image}
              alt={panel.headline}
              className="story-hero-image"
            />
            {panel.badge && (
              <div className="story-hero-badge">
                {panel.flag} {panel.badge}
              </div>
            )}
          </div>
        )}

        {/* Content Body */}
        <div className="story-card-body">
          <h2 className="story-headline">{panel.headline}</h2>
          
          <p className="story-body-text">{panel.body}</p>

          {/* Highlight Pill Box */}
          {(panel.question || panel.explanation) && (
            <div className="story-pill-box">
              <span>💡</span>
              <span>{panel.question || panel.explanation}</span>
            </div>
          )}
        </div>

        {/* Card Footer Navigation */}
        <div className="story-card-footer">
          <button
            className="story-nav-btn prev"
            onClick={onPrevPanel}
            disabled={storyPanel === 0}
          >
            <ArrowLeft size={16} /> Prev
          </button>

          <div className="story-pagination">
            <div className="story-dots-list">
              {STORY_PANELS.map((_, idx) => (
                <button
                  key={idx}
                  className={`story-dot-item ${idx === storyPanel ? 'active' : ''}`}
                  onClick={() => onSelectPanel && onSelectPanel(idx)}
                  title={`Go to panel ${idx + 1}`}
                />
              ))}
            </div>
            <div className="story-counter-text">
              {storyPanel + 1} / {totalPanels}
            </div>
          </div>

          {isLast ? (
            <button className="story-nav-btn next-primary" onClick={onCompleteStory}>
              Complete Story 🚀
            </button>
          ) : (
            <button className="story-nav-btn next-primary" onClick={onNextPanel}>
              Next Panel <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default StoryPhase;
