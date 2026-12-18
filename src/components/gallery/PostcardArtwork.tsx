import type { SceneId } from '../../data/gallery';

interface SceneArtworkProps {
  sceneId: SceneId;
  title: string;
}

export function SceneArtwork({ sceneId, title }: SceneArtworkProps) {
  switch (sceneId) {
    case 'sunset-beach':
      return (
        <svg viewBox="0 0 600 400" width="100%" height="100%" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="sky-sunset" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E4B89A" />
              <stop offset="55%" stopColor="#F2D4AE" />
              <stop offset="100%" stopColor="#F6E6CA" />
            </linearGradient>
            <linearGradient id="sea-sunset" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C48F73" />
              <stop offset="100%" stopColor="#7A8A83" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#sky-sunset)" />
          <circle cx="320" cy="195" r="56" fill="#FBE8C2" opacity="0.92" />
          <circle cx="320" cy="195" r="82" fill="#FBE8C2" opacity="0.22" />
          <path d="M0 220 Q160 205 320 218 T600 215 L600 400 L0 400 Z" fill="url(#sea-sunset)" />
          <path d="M250 242 H390 M270 260 H370 M285 278 H355" stroke="#F8E2C0" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          <path d="M0 315 Q190 285 410 330 T600 315 L600 400 L0 400 Z" fill="#D9B99B" />
          <path d="M0 335 Q160 318 350 350 T600 342 L600 400 L0 400 Z" fill="#B59378" opacity="0.65" />
          <path d="M120 120 Q132 108 144 120 M152 108 Q161 98 170 108" fill="none" stroke="#806B58" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'paris-street':
      return (
        <svg viewBox="0 0 400 560" width="100%" height="100%" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="560" fill="#EADCC7" />
          <path d="M0 0 H400 V310 H0 Z" fill="#EFE4D2" />
          <circle cx="315" cy="95" r="36" fill="#F7EFE0" opacity="0.85" />
          {/* Distant Eiffel Tower */}
          <path d="M200 95 L188 220 L165 300 H182 L200 260 L218 300 H235 L212 220 Z" fill="#9BAF9A" opacity="0.78" />
          <line x1="200" y1="78" x2="200" y2="95" stroke="#788C77" strokeWidth="3" />
          {/* Haussmann buildings */}
          <rect x="0" y="180" width="128" height="240" fill="#DDD0BC" />
          <rect x="272" y="165" width="128" height="255" fill="#D5C5AF" />
          <rect x="22" y="210" width="26" height="42" rx="13" fill="#806B58" opacity="0.45" />
          <rect x="68" y="210" width="26" height="42" rx="13" fill="#806B58" opacity="0.45" />
          <rect x="302" y="200" width="26" height="44" rx="13" fill="#806B58" opacity="0.45" />
          <rect x="350" y="200" width="26" height="44" rx="13" fill="#806B58" opacity="0.45" />
          {/* Cafe awning */}
          <path d="M12 315 H142 L134 345 H4 Z" fill="#A65E4E" />
          <path d="M0 400 H400 V560 H0 Z" fill="#C9B7A2" />
          <path d="M0 420 L165 340 H235 L400 420 V560 H0 Z" fill="#DFD1BE" />
          {/* Cafe table */}
          <circle cx="95" cy="455" r="24" fill="#F5F0E5" stroke="#806B58" strokeWidth="3" />
          <line x1="95" y1="479" x2="95" y2="520" stroke="#806B58" strokeWidth="4" />
        </svg>
      );

    case 'santorini':
      return (
        <svg viewBox="0 0 600 400" width="100%" height="100%" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="400" fill="#DDEAF0" />
          <path d="M0 190 H600 V400 H0 Z" fill="#709BB2" />
          <path d="M100 225 H220 M380 245 H490" stroke="#BDD6E2" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          {/* Cliffside white buildings */}
          <path d="M0 240 L195 160 L340 215 L360 400 L0 400 Z" fill="#F5F0E5" />
          <rect x="45" y="195" width="90" height="75" fill="#FBF8F1" stroke="#D9CEBC" strokeWidth="2" />
          <rect x="145" y="145" width="95" height="90" fill="#FBF8F1" stroke="#D9CEBC" strokeWidth="2" />
          {/* Blue dome */}
          <path d="M158 145 A 36 32 0 0 1 230 145 Z" fill="#3D7094" />
          <rect x="240" y="190" width="84" height="80" fill="#EFE7D8" />
          <path d="M254 190 A 26 24 0 0 1 306 190 Z" fill="#4A7E9E" />
          {/* Bougainvillea dots */}
          <circle cx="88" cy="272" r="14" fill="#C4747D" opacity="0.85" />
          <circle cx="105" cy="285" r="11" fill="#C4747D" opacity="0.78" />
          <circle cx="75" cy="286" r="10" fill="#D58A91" opacity="0.85" />
        </svg>
      );

    case 'mountain-lake':
      return (
        <svg viewBox="0 0 600 400" width="100%" height="100%" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="400" fill="#E6ECE4" />
          <path d="M0 230 L125 95 L235 190 L355 75 L485 185 L600 115 L600 245 L0 245 Z" fill="#8EA28D" />
          <path d="M355 75 L312 125 L342 118 L365 132 L396 112 Z" fill="#F5F0E5" />
          <path d="M125 95 L98 130 L124 125 L142 135 Z" fill="#F5F0E5" />
          <path d="M0 235 H600 V400 H0 Z" fill="#7D9895" />
          <path d="M120 270 H290 M220 305 H420 M160 335 H350" stroke="#DCE6E3" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          {/* Pine foreground */}
          <path d="M40 360 L65 265 L90 360 Z M85 375 L112 280 L138 375 Z M495 370 L525 250 L555 370 Z" fill="#3E4F41" />
          <path d="M0 355 Q200 330 400 360 T600 350 L600 400 L0 400 Z" fill="#5D705F" />
        </svg>
      );

    case 'cozy-cafe':
      return (
        <svg viewBox="0 0 400 560" width="100%" height="100%" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="560" fill="#EAE0D0" />
          {/* Warm window */}
          <rect x="70" y="65" width="260" height="240" rx="12" fill="#F6EFE2" stroke="#806B58" strokeWidth="6" />
          <line x1="200" y1="65" x2="200" y2="305" stroke="#806B58" strokeWidth="4" />
          <line x1="70" y1="185" x2="330" y2="185" stroke="#806B58" strokeWidth="4" />
          <circle cx="145" cy="135" r="24" fill="#9BAF9A" opacity="0.55" />
          <circle cx="265" cy="235" r="32" fill="#D5B895" opacity="0.55" />
          {/* Wooden table */}
          <path d="M0 355 H400 V560 H0 Z" fill="#B6987B" />
          <path d="M0 355 H400 V378 H0 Z" fill="#9C7F63" />
          {/* Coffee cup & saucer */}
          <ellipse cx="185" cy="445" rx="68" ry="16" fill="#F5F0E5" stroke="#806B58" strokeWidth="2.5" />
          <path d="M138 395 H232 L222 440 H148 Z" fill="#FBF8F1" stroke="#806B58" strokeWidth="2.5" />
          <path d="M232 405 C255 405, 255 430, 226 430" fill="none" stroke="#806B58" strokeWidth="4" />
          <path d="M172 378 Q165 362 175 348 M194 378 Q188 360 198 345" fill="none" stroke="#806B58" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
          {/* Book */}
          <rect x="245" y="455" width="120" height="58" rx="6" transform="rotate(-8 245 455)" fill="#788C77" />
        </svg>
      );

    case 'italian-countryside':
      return (
        <svg viewBox="0 0 600 400" width="100%" height="100%" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="400" fill="#F2E7CF" />
          <circle cx="485" cy="95" r="40" fill="#FBE5B2" />
          <path d="M0 245 Q150 175 310 225 T600 205 L600 400 L0 400 Z" fill="#B4BE9D" />
          <path d="M0 290 Q190 230 390 285 T600 265 L600 400 L0 400 Z" fill="#8FA382" />
          {/* Winding dirt path */}
          <path d="M265 400 Q295 310 345 255 Q365 235 385 225 L402 228 Q372 260 355 400 Z" fill="#DFC9A6" />
          {/* Cypress trees */}
          <ellipse cx="345" cy="185" rx="10" ry="38" fill="#53664E" />
          <ellipse cx="372" cy="195" rx="9" ry="34" fill="#53664E" />
          <ellipse cx="425" cy="182" rx="11" ry="42" fill="#465842" />
          {/* Stone villa */}
          <rect x="380" y="195" width="44" height="28" fill="#EDE0CA" />
          <path d="M375 195 L402 180 L429 195 Z" fill="#A8654C" />
          {/* Roadside wildflowers */}
          <circle cx="115" cy="340" r="5" fill="#F5F0E5" />
          <circle cx="145" cy="355" r="5" fill="#E3A57F" />
          <circle cx="195" cy="335" r="5" fill="#F5F0E5" />
        </svg>
      );

    case 'tropical-island':
      return (
        <svg viewBox="0 0 600 400" width="100%" height="100%" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="400" fill="#E7EFEA" />
          <circle cx="465" cy="98" r="36" fill="#F8E7BF" />
          <path d="M0 230 H600 V400 H0 Z" fill="#6EA8A6" />
          <path d="M0 285 Q180 255 370 295 T600 280 L600 400 L0 400 Z" fill="#EDE0C9" />
          {/* Minimal palm silhouette */}
          <path d="M125 360 Q145 245 195 165" fill="none" stroke="#806B58" strokeWidth="10" strokeLinecap="round" />
          <path d="M195 165 Q145 135 105 168 M195 165 Q165 110 135 115 M195 165 Q235 118 275 142 M195 165 Q245 165 268 198" fill="none" stroke="#6B8E73" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'swiss-alps':
      return (
        <svg viewBox="0 0 400 560" width="100%" height="100%" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="560" fill="#DCE5EC" />
          <path d="M0 295 L110 120 L215 245 L325 90 L400 195 V340 H0 Z" fill="#7D91A3" />
          <path d="M110 120 L78 175 L108 164 L136 180 Z M325 90 L282 162 L318 152 L352 168 Z" fill="#F5F0E5" />
          <path d="M0 325 Q180 295 400 335 V560 H0 Z" fill="#9BAF9A" />
          <path d="M0 400 Q200 370 400 420 V560 H0 Z" fill="#748A73" />
          {/* Alpine chalet */}
          <rect x="135" y="365" width="96" height="62" fill="#806B58" />
          <path d="M118 365 L183 320 L248 365 Z" fill="#5A483A" />
          <rect x="155" y="385" width="18" height="20" fill="#F5E4BA" />
          <rect x="192" y="385" width="18" height="20" fill="#F5E4BA" />
          {/* Pine trees */}
          <path d="M45 450 L70 365 L95 450 Z M305 470 L335 360 L365 470 Z" fill="#3E4F41" />
        </svg>
      );
  }
}
