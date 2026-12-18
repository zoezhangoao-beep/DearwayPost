import { useState } from 'react';
import { SceneArtwork } from '../gallery/PostcardArtwork';

export default function HeroShowcase() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="dw-hero-stage">
      {/* Small background postcard 1 (Paris) */}
      <div className="dw-hero-mini dw-hero-mini-left" aria-hidden="true">
        <div className="dw-mini-photo">
          <SceneArtwork sceneId="paris-street" title="Parisian Street" />
        </div>
        <span className="dw-mini-caption">Paris, France</span>
      </div>

      {/* Small background postcard 2 (Mountain Lake) */}
      <div className="dw-hero-mini dw-hero-mini-right" aria-hidden="true">
        <div className="dw-mini-photo">
          <SceneArtwork sceneId="mountain-lake" title="Mountain Lake" />
        </div>
        <span className="dw-mini-caption">Banff, Canada</span>
      </div>

      {/* Main interactive postcard: hover on desktop, tap/click on mobile */}
      <button
        type="button"
        className={`dw-hero-main-btn ${flipped ? 'is-flipped' : ''}`}
        aria-pressed={flipped}
        aria-label={
          flipped
            ? 'Showing back of main postcard. Activate to flip to front.'
            : 'Showing front of main postcard. Activate to flip to handwritten back.'
        }
        onClick={() => setFlipped((prev) => !prev)}
      >
        <div className="dw-hero-card-3d">
          {/* Front Face */}
          <div className="dw-hero-face dw-hero-front">
            <div className="dw-hero-photo-wrap">
              <SceneArtwork sceneId="sunset-beach" title="Amalfi Coast Sunset" />
              <div className="dw-hero-stamp-pill" aria-hidden="true">
                <span>AIRMAIL</span>
              </div>
            </div>
            <div className="dw-hero-front-meta">
              <div>
                <div className="dw-hero-loc">Amalfi Coast, Italy</div>
                <div className="dw-hero-date">DEC 15, 2026</div>
              </div>
              <div className="dw-hero-postmark-ring" aria-hidden="true">
                <span>POST</span>
              </div>
            </div>
          </div>

          {/* Back Face */}
          <div className="dw-hero-face dw-hero-back">
            <div className="dw-hero-back-left">
              <span className="dw-hero-script-salutation">Dear Maya,</span>
              <p className="dw-hero-script-body">
                I watched the sun melt into the sea, and somehow, the world felt a little softer.
              </p>
              <span className="dw-hero-script-sign">With love, Claire</span>
            </div>
            <div className="dw-hero-back-divider" aria-hidden="true" />
            <div className="dw-hero-back-right" aria-hidden="true">
              <div className="dw-hero-back-stamp">
                <span>04</span>
                <small>POST</small>
              </div>
              <div className="dw-hero-back-lines">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </button>

      <p className="dw-hero-flip-hint">
        <span className="dw-hint-desktop">Hover or click card to flip</span>
        <span className="dw-hint-mobile">Tap card to flip</span>
      </p>
    </div>
  );
}
