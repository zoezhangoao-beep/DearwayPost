import type { GalleryPostcard, SceneId } from '../../data/gallery';

function StampMotif({ sceneId }: { sceneId: SceneId }) {
  switch (sceneId) {
    case 'sunset-beach':
      return (
        <g stroke="#F5F0E5" fill="none" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="24" cy="21" r="7" fill="#F5F0E5" stroke="none" opacity="0.9" />
          <path d="M9 32 Q16 28 24 32 T39 32" />
        </g>
      );
    case 'paris-street':
      return (
        <g fill="#F5F0E5">
          <path d="M24 10 L21 26 L16 36 H21 L24 30 L27 36 H32 L27 26 Z" />
        </g>
      );
    case 'santorini':
      return (
        <g fill="#F5F0E5">
          <path d="M14 26 A10 9 0 0 1 34 26 Z" />
          <rect x="13" y="26" width="22" height="9" rx="1" opacity="0.88" />
        </g>
      );
    case 'mountain-lake':
      return (
        <g fill="#F5F0E5">
          <path d="M10 33 L19 16 L26 26 L32 18 L39 33 Z" />
        </g>
      );
    case 'cozy-cafe':
      return (
        <g stroke="#F5F0E5" fill="none" strokeWidth="1.8" strokeLinecap="round">
          <path d="M15 20 H30 L28 32 H17 Z" fill="#F5F0E5" />
          <path d="M30 22 C35 22 35 28 29 28" />
          <path d="M20 15 Q19 12 21 10 M25 15 Q24 12 26 10" />
        </g>
      );
    case 'italian-countryside':
      return (
        <g stroke="#F5F0E5" fill="none" strokeWidth="1.7" strokeLinecap="round">
          <path d="M24 35 V15" />
          <ellipse cx="19" cy="24" rx="4" ry="2.2" transform="rotate(-25 19 24)" fill="#F5F0E5" stroke="none" />
          <ellipse cx="29" cy="20" rx="4" ry="2.2" transform="rotate(25 29 20)" fill="#F5F0E5" stroke="none" />
          <circle cx="24" cy="14" r="3" fill="#F5F0E5" stroke="none" />
        </g>
      );
    case 'tropical-island':
      return (
        <g stroke="#F5F0E5" fill="none" strokeWidth="1.8" strokeLinecap="round">
          <path d="M19 35 Q21 24 26 16" />
          <path d="M26 16 Q18 14 14 18 M26 16 Q23 10 19 11 M26 16 Q32 12 36 16 M26 16 Q33 19 35 23" />
        </g>
      );
    case 'swiss-alps':
      return (
        <g stroke="#F5F0E5" fill="none" strokeWidth="1.7" strokeLinecap="round">
          <line x1="24" y1="12" x2="24" y2="34" />
          <line x1="13" y1="23" x2="35" y2="23" />
          <line x1="16" y1="15" x2="32" y2="31" />
          <line x1="32" y1="15" x2="16" y2="31" />
        </g>
      );
  }
}

function CornerDoodle({ sceneId, color }: { sceneId: SceneId; color: string }) {
  switch (sceneId) {
    case 'sunset-beach':
      return (
        <svg viewBox="0 0 64 40" width="54" height="34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.48">
          <circle cx="18" cy="18" r="7" fill={color} fillOpacity="0.16" />
          <path d="M8 31 Q18 26 28 31 T48 31" />
        </svg>
      );
    case 'paris-street':
      return (
        <svg viewBox="0 0 64 40" width="54" height="34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.48">
          <path d="M26 35 L29 18 L32 8 L35 18 L38 35" />
          <path d="M12 14 L14 10 L16 14 L20 15 L16 17 L14 21 L12 17 L8 15 Z" fill={color} fillOpacity="0.18" />
        </svg>
      );
    case 'santorini':
      return (
        <svg viewBox="0 0 64 40" width="54" height="34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.48">
          <circle cx="18" cy="16" r="6" fill={color} fillOpacity="0.15" />
          <path d="M8 31 Q20 26 32 31 T54 31" />
        </svg>
      );
    case 'mountain-lake':
      return (
        <svg viewBox="0 0 64 40" width="54" height="34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.48">
          <path d="M6 34 L18 14 L28 28 L38 11 L52 34 Z" fill={color} fillOpacity="0.14" />
        </svg>
      );
    case 'cozy-cafe':
      return (
        <svg viewBox="0 0 64 40" width="54" height="34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.48">
          <path d="M12 18 H28 L25 32 H15 Z" fill={color} fillOpacity="0.16" />
          <path d="M28 20 C33 20 33 27 27 27" />
          <path d="M44 17 C44 14 40 13 38 16 C36 13 32 14 32 17 C32 21 38 25 38 25 C38 25 44 21 44 17 Z" fill={color} fillOpacity="0.18" />
        </svg>
      );
    case 'italian-countryside':
      return (
        <svg viewBox="0 0 64 40" width="54" height="34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.5">
          <path d="M12 34 Q24 22 42 12" />
          <ellipse cx="24" cy="22" rx="5" ry="2.5" transform="rotate(-30 24 22)" fill={color} fillOpacity="0.2" />
          <ellipse cx="34" cy="19" rx="5" ry="2.5" transform="rotate(20 34 19)" fill={color} fillOpacity="0.2" />
        </svg>
      );
    case 'tropical-island':
      return (
        <svg viewBox="0 0 64 40" width="54" height="34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.48">
          <path d="M14 32 C14 21 28 21 28 32 Z" fill={color} fillOpacity="0.16" />
          <path d="M21 21 V32 M17 24 L21 32 M25 24 L21 32" />
        </svg>
      );
    case 'swiss-alps':
      return (
        <svg viewBox="0 0 64 40" width="54" height="34" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.48">
          <line x1="20" y1="10" x2="20" y2="28" />
          <line x1="11" y1="19" x2="29" y2="19" />
          <path d="M34 32 L44 14 L54 32 Z" fill={color} fillOpacity="0.14" />
        </svg>
      );
  }
}

export function PostcardBack({ card }: { card: GalleryPostcard }) {
  return (
    <div className="dw-back-paper">
      <div className="dw-back-left">
        <div>
          <p className="dw-back-salutation">{card.salutation}</p>
          <p className="dw-back-message">{card.message}</p>
        </div>

        <div className="dw-back-footer">
          <div className="dw-back-signoff">
            <span className="dw-back-closing">{card.closing}</span>
            <strong className="dw-back-signature">{card.signature}</strong>
          </div>
          <div className="dw-back-doodle" aria-hidden="true">
            <CornerDoodle sceneId={card.sceneId} color={card.postmarkColor} />
          </div>
        </div>
      </div>

      <div className="dw-back-divider" aria-hidden="true" />

      <div className="dw-back-right">
        <div className="dw-back-postal-top">
          {/* Vintage perforated stamp (decorative non-sovereign issue) */}
          <div
            className="dw-back-stamp"
            style={{ backgroundColor: card.postmarkColor }}
            aria-label={`Vintage travel stamp: ${card.stampSubtext}`}
          >
            <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
              <StampMotif sceneId={card.sceneId} />
            </svg>
            <span className="dw-stamp-val">{card.stampFaceValue}</span>
            <span className="dw-stamp-sub">{card.stampSubtext}</span>
          </div>

          {/* Travel commemorative postmark */}
          <div
            className="dw-back-postmark"
            style={{ borderColor: card.postmarkColor, color: card.postmarkColor }}
            aria-label={`Postmark ${card.location} ${card.dateLabel}`}
          >
            <span className="dw-pm-top">{card.postmarkCode}</span>
            <span className="dw-pm-mid">{card.dateLabel}</span>
            <span className="dw-pm-bot">{card.location}</span>
          </div>
        </div>

        <div className="dw-back-address-lines" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
