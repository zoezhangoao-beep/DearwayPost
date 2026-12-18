import { useEffect, useMemo, useRef, useState } from 'react';
import {
  GALLERY_FILTERS,
  GALLERY_POSTCARDS,
  type GalleryPostcard,
  type PostcardStyle,
} from '../../data/gallery';
import { SceneArtwork } from './PostcardArtwork';
import { PostcardBack } from './PostcardBack';

export default function PostcardGallery() {
  const [activeFilter, setActiveFilter] = useState<'All' | PostcardStyle>('All');
  const [selectedCard, setSelectedCard] = useState<GalleryPostcard | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const dragOrigin = useRef<{ x: number; y: number } | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobileGridRef = useRef<HTMLDivElement | null>(null);

  const visibleCards = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_POSTCARDS;
    return GALLERY_POSTCARDS.filter((card) => card.style === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const grid = mobileGridRef.current;
    if (!grid) return;

    const ROW_UNIT = 8;
    const ROW_GAP = 12;

    const updateMasonrySpans = () => {
      const cards = grid.querySelectorAll<HTMLButtonElement>('.dw-mobile-card');
      cards.forEach((el) => {
        const h = el.offsetHeight;
        if (h > 0) {
          el.style.gridRowEnd = `span ${Math.ceil((h + ROW_GAP) / ROW_UNIT)}`;
        }
      });
    };

    updateMasonrySpans();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      updateMasonrySpans();
    });
    observer.observe(grid);
    grid.querySelectorAll('.dw-mobile-card').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [visibleCards]);

  useEffect(() => {
    if (!selectedCard) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCard(null);
      } else if (e.key === 'f' || e.key === 'F') {
        setFlipped((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCard]);

  const openModal = (card: GalleryPostcard) => {
    setSelectedCard(card);
    setFlipped(false);
    setZoom(1);
    setTilt({ x: 0, y: 0 });
  };

  const resetView = () => {
    setZoom(1);
    setTilt({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragOrigin.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return;
    const dx = e.clientX - dragOrigin.current.x;
    const dy = e.clientY - dragOrigin.current.y;
    setTilt({
      x: Math.max(-18, Math.min(18, -dy * 0.12)),
      y: Math.max(-24, Math.min(24, dx * 0.14)),
    });
  };

  const handlePointerUp = () => {
    dragOrigin.current = null;
  };

  return (
    <div className="dw-gallery-wrap">
      {/* Filter Controls: Desktop tabs, Mobile dropdown (Homepage V1.0 §3.6) */}
      <div className="dw-gallery-toolbar">
        <div className="dw-gallery-pills" role="tablist" aria-label="Filter postcards by style">
          {GALLERY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`dw-filter-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="dw-gallery-select-wrap">
          <label htmlFor="dw-gallery-mobile-filter" className="sr-only">
            Filter postcards by style
          </label>
          <select
            id="dw-gallery-mobile-filter"
            className="dw-gallery-select"
            value={activeFilter}
            onChange={(e) => setActiveFilter(e.target.value as 'All' | PostcardStyle)}
          >
            {GALLERY_FILTERS.map((filter) => (
              <option key={filter} value={filter}>
                Style: {filter}
              </option>
            ))}
          </select>
        </div>

        <p className="dw-gallery-count" aria-live="polite">
          Showing {visibleCards.length} {visibleCards.length === 1 ? 'Postcard' : 'Postcards'}
        </p>
      </div>

      {/* Desktop Scattered Tabletop Canvas (fixed positions when All; balanced row when filtered) */}
      <div
        className={`dw-tabletop-desktop ${
          activeFilter === 'All' ? 'is-all-collage' : 'is-filtered-collage'
        }`}
      >
        {visibleCards.map((card) => {
          const isLandscape = card.orientation === 'landscape';
          const collageStyle =
            activeFilter === 'All'
              ? ({
                  left: `${card.desktopPos.left}%`,
                  top: `${card.desktopPos.top}%`,
                  width: `${card.desktopPos.width}%`,
                  zIndex: card.desktopPos.zIndex,
                  '--card-rot': `${card.desktopPos.rotate}deg`,
                } as React.CSSProperties)
              : ({
                  '--card-rot': `${card.desktopPos.rotate * 0.7}deg`,
                } as React.CSSProperties);

          return (
            <button
              key={card.id}
              type="button"
              style={collageStyle}
              className={`dw-gallery-card ${isLandscape ? 'is-landscape' : 'is-portrait'}`}
              onClick={() => openModal(card)}
              aria-label={`Open 3D preview for ${card.title} (${card.location})`}
            >
              <div className="dw-gc-photo">
                <SceneArtwork sceneId={card.sceneId} title={card.title} />
              </div>
              <div className="dw-gc-meta">
                <div>
                  <span className="dw-gc-title">{card.title}</span>
                  <span className="dw-gc-loc">{card.location}</span>
                </div>
                <span className="dw-gc-style">{card.style}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile 2-Column Compact Masonry (Plan A: preserves 1->8 DOM/Tab/visual order) */}
      <div className="dw-tabletop-mobile" ref={mobileGridRef}>
        {visibleCards.map((card) => (
          <button
            key={card.id}
            type="button"
            style={
              {
                '--mobile-rot': `${card.mobileTilt * 0.85}deg`,
              } as React.CSSProperties
            }
            className={`dw-mobile-card ${
              card.orientation === 'landscape' ? 'is-landscape' : 'is-portrait'
            }`}
            onClick={() => openModal(card)}
            aria-label={`Open 3D preview for ${card.title} (${card.location})`}
          >
            <div className="dw-gc-photo">
              <SceneArtwork sceneId={card.sceneId} title={card.title} />
            </div>
            <div className="dw-gc-meta dw-gc-meta-mobile">
              <span className="dw-gc-title">{card.title}</span>
              <span className="dw-gc-loc">{card.location}</span>
              <div className="dw-mobile-card-foot">
                <span className="dw-gc-date">{card.dateLabel}</span>
                <span className="dw-gc-style">{card.style}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen 3D Postcard Preview Modal */}
      {selectedCard && (
        <div
          className="dw-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`3D Postcard Preview: ${selectedCard.title}`}
          onClick={() => setSelectedCard(null)}
        >
          <div className="dw-modal-shell" onClick={(e) => e.stopPropagation()}>
            <div className="dw-modal-topbar">
              <div className="dw-modal-heading">
                <strong>{selectedCard.title}</strong>
                <span>
                  {selectedCard.location} · {selectedCard.dateLabel} · {selectedCard.style}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="dw-modal-close"
                aria-label="Close 3D preview"
                onClick={() => setSelectedCard(null)}
              >
                Close ✕
              </button>
            </div>

            <div
              className="dw-modal-stage"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            >
              <div
                className={`dw-modal-card-3d ${
                  selectedCard.orientation === 'landscape' ? 'is-landscape' : 'is-portrait'
                }`}
                style={{
                  transform: `scale(${zoom}) rotateX(${tilt.x}deg) rotateY(${
                    (flipped ? 180 : 0) + tilt.y
                  }deg)`,
                }}
              >
                {/* Front Face */}
                <div className="dw-modal-face dw-modal-front">
                  <div className="dw-modal-front-photo">
                    <SceneArtwork sceneId={selectedCard.sceneId} title={selectedCard.title} />
                  </div>
                  <div className="dw-modal-front-caption">
                    <div>
                      <div className="dw-mfc-title">{selectedCard.location}</div>
                      <div className="dw-mfc-date">{selectedCard.dateLabel}</div>
                    </div>
                    <span className="dw-mfc-style">{selectedCard.style}</span>
                  </div>
                </div>

                {/* Back Face */}
                <div className="dw-modal-face dw-modal-back">
                  <PostcardBack card={selectedCard} />
                </div>
              </div>
            </div>

            <div className="dw-modal-controls">
              <button
                type="button"
                className="dw-ctrl-btn is-primary"
                onClick={() => setFlipped((v) => !v)}
              >
                {flipped ? 'View Front' : 'Flip to Back'}
              </button>
              <button
                type="button"
                className="dw-ctrl-btn"
                onClick={() => setTilt((t) => ({ ...t, y: Math.max(-24, t.y - 10) }))}
                aria-label="Rotate left"
              >
                ↺ Tilt Left
              </button>
              <button
                type="button"
                className="dw-ctrl-btn"
                onClick={() => setTilt((t) => ({ ...t, y: Math.min(24, t.y + 10) }))}
                aria-label="Rotate right"
              >
                ↻ Tilt Right
              </button>
              <button
                type="button"
                className="dw-ctrl-btn"
                onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in"
              >
                + Zoom In
              </button>
              <button
                type="button"
                className="dw-ctrl-btn"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out"
              >
                − Zoom Out
              </button>
              <button type="button" className="dw-ctrl-btn" onClick={resetView}>
                Reset View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
