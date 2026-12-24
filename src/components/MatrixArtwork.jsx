

/** Circular Matrix Club metallic badge emblem with segmented outer ring and bold bronze M */
export function MatrixLogoEmblem({ className = 'w-16 h-16 md:w-[76px] md:h-[76px]' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`matrix-emblem-shadow shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mGoldGrad" x1="20" y1="20" x2="80" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f0c88a" />
          <stop offset="50%" stopColor="#dfb070" />
          <stop offset="100%" stopColor="#b8844c" />
        </linearGradient>
        <linearGradient id="mRingGrad" x1="12" y1="10" x2="88" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8b9699" />
          <stop offset="48%" stopColor="#667176" />
          <stop offset="100%" stopColor="#465056" />
        </linearGradient>
        <radialGradient id="mBaseGrad" cx="45" cy="38" r="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#39444e" />
          <stop offset="72%" stopColor="#273139" />
          <stop offset="100%" stopColor="#1b2228" />
        </radialGradient>
      </defs>

      {/* Outer dark bevel disc */}
      <circle cx="50" cy="50" r="47" fill="#171d22" />
      <circle cx="50" cy="50" r="45.5" fill="url(#mBaseGrad)" stroke="#5b656a" strokeWidth="1.2" />

      {/* Segmented outer ring arcs (notched tech emblem feel) */}
      <path
        d="M50 10 A40 40 0 0 1 85.5 31.2"
        stroke="url(#mRingGrad)"
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      <path
        d="M88.2 40.5 A40 40 0 0 1 65 87"
        stroke="url(#mRingGrad)"
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      <path
        d="M55 89.6 A40 40 0 0 1 13.5 67"
        stroke="url(#mRingGrad)"
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      <path
        d="M11 56 A40 40 0 0 1 40 11.2"
        stroke="url(#mRingGrad)"
        strokeWidth="6.5"
        strokeLinecap="butt"
      />

      {/* Crisp inner hairline ring */}
      <circle cx="50" cy="50" r="35" stroke="#181f24" strokeWidth="2.2" />
      <circle cx="50" cy="50" r="32.5" stroke="#4c565d" strokeWidth="1" opacity="0.7" />

      {/* Thick stylized M with curved inner outer arms */}
      <path
        d="M27.5 68.5 C23 60 22.8 41.5 27.5 33 C29.2 29.8 33 29.5 35.8 32.2 L50 47.4 L64.2 32.2 C67 29.5 70.8 29.8 72.5 33 C77.2 41.5 77 60 72.5 68.5 C71 71.2 66.2 71 65.5 67.8 L64.8 47 L52.2 60.4 C51 61.6 49 61.6 47.8 60.4 L35.2 47 L34.5 67.8 C33.8 71 29 71.2 27.5 68.5 Z"
        fill="url(#mGoldGrad)"
        stroke="#1a2026"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Highlight edge on M */}
      <path
        d="M32.5 34.5 L50 52.8 L67.5 34.5"
        stroke="#f5d9aa"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Bottom notch accent inside ring */}
      <path d="M40 73 L50 64.5 L60 73" stroke="#858f93" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
    </svg>
  );
}

/** Background PCB circuit traces & scattered retro pixel clusters */
export function CircuitBackdrop() {
  return (
    <svg
      viewBox="0 0 1120 356"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
      aria-hidden="true"
    >
      {/* --- Fine Circuit Board Traces --- */}
      <g stroke="#5e686c" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" opacity="0.78">
        {/* Left side vertical traces */}
        <path d="M18 356 V258 L28 248 V192" />
        <circle cx="28" cy="189" r="3" fill="#26313a" />
        <path d="M32 356 V278 L42 268 V210 L35 203" />
        <circle cx="33" cy="201" r="2.8" fill="#26313a" />
        <path d="M46 356 V296 L58 284 V235" />
        <circle cx="58" cy="232" r="2.8" fill="#26313a" />
        <path d="M62 356 V318 L72 308 V266" />
        <circle cx="72" cy="263" r="2.6" fill="#26313a" />
        <path d="M11 356 V232" />
        <circle cx="11" cy="229" r="2.5" fill="#26313a" />

        {/* Top center descending traces */}
        <path d="M562 0 V58 L544 76 V118" />
        <circle cx="544" cy="121" r="3" fill="#26313a" />
        <path d="M578 0 V94 L596 112 V146" />
        <circle cx="596" cy="149" r="3" fill="#26313a" />
        <path d="M594 0 V42 L610 58 V96 L628 114 V134" />
        <circle cx="628" cy="137" r="2.8" fill="#26313a" />
        <path d="M608 0 V74 L634 100 V156 L624 166" />
        <circle cx="622" cy="168" r="2.8" fill="#26313a" />
        <path d="M628 0 V48 L658 78 V124" />
        <circle cx="658" cy="127" r="3" fill="#26313a" />
        <path d="M645 0 V32 L674 61 V90" />
        <circle cx="674" cy="93" r="2.6" fill="#26313a" />
        <path d="M664 0 V24 L692 52 V108" />
        <circle cx="692" cy="111" r="2.8" fill="#26313a" />
        <path d="M546 0 V38 L528 56 V84" />
        <circle cx="528" cy="87" r="2.6" fill="#26313a" />
        <path d="M528 0 V68 L552 92 V136 L544 144" />
        <circle cx="542" cy="146" r="2.4" fill="#26313a" />

        {/* Subtle mid-top right trace connecting near device cluster */}
        <path d="M776 0 V18 L814 56 H852" opacity="0.65" />
        <circle cx="855" cy="56" r="2.8" fill="#26313a" opacity="0.65" />
        <path d="M812 0 V12 L842 42 H874" opacity="0.55" />

        {/* Far right edge horizontal & diagonal traces */}
        <path d="M1120 42 H1084 L1068 58 H1022" />
        <circle cx="1019" cy="58" r="2.8" fill="#26313a" />
        <path d="M1120 58 H1096 L1076 78 H1042 L1022 98" />
        <circle cx="1020" cy="100" r="2.8" fill="#26313a" />
        <path d="M1120 76 H1088 L1062 102 H1036" />
        <circle cx="1033" cy="102" r="2.6" fill="#26313a" />
        <path d="M1120 96 H1080 L1056 120 H1004 L988 136" />
        <circle cx="985" cy="138" r="2.6" fill="#26313a" />
        <path d="M1120 116 H1096 L1072 140 H1048" />
        <circle cx="1045" cy="140" r="2.6" fill="#26313a" />

        {/* Bottom center-right rising traces */}
        <path d="M768 356 V322 L758 312 V284" />
        <circle cx="758" cy="281" r="2.8" fill="#26313a" />
        <path d="M782 356 V304 L794 292 V264" />
        <circle cx="794" cy="261" r="2.8" fill="#26313a" />
        <path d="M796 356 V326 L810 312 V288" />
        <circle cx="810" cy="285" r="2.6" fill="#26313a" />
        <path d="M812 356 V336 L824 324 V308" />
        <circle cx="824" cy="305" r="2.6" fill="#26313a" />
        <path d="M828 356 V318 L842 304 V290" />
        <circle cx="842" cy="287" r="2.6" fill="#26313a" />
        <path d="M846 356 V332 L858 320" />
        <circle cx="860" cy="318" r="2.4" fill="#26313a" />
        <path d="M900 356 V316 L888 304 V276" />
        <circle cx="888" cy="273" r="2.6" fill="#26313a" />
        <path d="M912 356 V302 L924 290" />
        <circle cx="926" cy="288" r="2.4" fill="#26313a" />
        <path d="M884 356 V338 L874 328" />
        <circle cx="872" cy="326" r="2.3" fill="#26313a" />
      </g>

      {/* Subtle warm bronze trace accents on top-center & bottom-left */}
      <g stroke="#8e775a" strokeWidth="1.2" opacity="0.48">
        <path d="M554 0 V48 L568 62 V102" />
        <circle cx="568" cy="105" r="2.5" fill="#26313a" />
        <path d="M586 0 V78 L572 92 V134" />
        <circle cx="572" cy="137" r="2.5" fill="#26313a" />
        <path d="M39 356 V282 L25 268 V224" />
        <circle cx="25" cy="221" r="2.4" fill="#26313a" />
      </g>

      {/* --- Pixel Cluster 1: Top Center-Left (near Matrix Club title) --- */}
      <g opacity="0.88">
        <rect x="488" y="8" width="12" height="12" rx="1" fill="#3a454f" />
        <rect x="504" y="8" width="12" height="12" rx="1" fill="#d9a464" />
        <rect x="520" y="8" width="12" height="12" rx="1" fill="#46515b" />
        <rect x="472" y="24" width="12" height="12" rx="1" fill="#b38352" />
        <rect x="488" y="24" width="12" height="12" rx="1" fill="#d49e5f" />
        <rect x="504" y="24" width="12" height="12" rx="1" fill="#6d6073" />
        <rect x="488" y="40" width="12" height="12" rx="1" fill="#454e58" />
        <rect x="504" y="40" width="12" height="12" rx="1" fill="#7c6352" />
        <rect x="520" y="40" width="12" height="12" rx="1" fill="#b58354" />
        <rect x="472" y="56" width="12" height="12" rx="1" fill="#68566d" />
        <rect x="504" y="56" width="12" height="12" rx="1" fill="#c7955b" />
        <rect x="520" y="56" width="12" height="12" rx="1" fill="#4d555e" />
        <rect x="488" y="72" width="12" height="12" rx="1" fill="#595062" />
        <rect x="504" y="72" width="12" height="12" rx="1" fill="#8b6b51" />
      </g>

      {/* --- Pixel Cluster 2: Top Right Edge --- */}
      <g opacity="0.9">
        <rect x="1032" y="12" width="12" height="12" rx="1" fill="#d6a163" />
        <rect x="1048" y="12" width="12" height="12" rx="1" fill="#515c64" />
        <rect x="1016" y="28" width="12" height="12" rx="1" fill="#3a444d" />
        <rect x="1032" y="28" width="12" height="12" rx="1" fill="#c48e54" />
        <rect x="1048" y="28" width="12" height="12" rx="1" fill="#e0b072" />
        <rect x="1064" y="28" width="12" height="12" rx="1" fill="#8f6d4f" />
        <rect x="1016" y="44" width="12" height="12" rx="1" fill="#a87b51" />
        <rect x="1032" y="44" width="12" height="12" rx="1" fill="#4c555f" />
        <rect x="1048" y="44" width="12" height="12" rx="1" fill="#8e6f52" />
        <rect x="1064" y="44" width="12" height="12" rx="1" fill="#d8a567" />
        <rect x="1000" y="28" width="12" height="12" rx="1" fill="#5c6168" />
        <rect x="1048" y="60" width="12" height="12" rx="1" fill="#586168" />
        <rect x="1080" y="28" width="12" height="12" rx="1" fill="#424d56" />
      </g>

      {/* --- Pixel Cluster 3: Bottom Center-Left (below Showcase / beside Club Links) --- */}
      <g opacity="0.88">
        <rect x="272" y="308" width="12" height="12" rx="1" fill="#b78a58" />
        <rect x="288" y="308" width="12" height="12" rx="1" fill="#4d555e" />
        <rect x="304" y="308" width="12" height="12" rx="1" fill="#d8a567" />
        <rect x="320" y="308" width="12" height="12" rx="1" fill="#685b70" />
        <rect x="336" y="308" width="12" height="12" rx="1" fill="#7c637a" />
        <rect x="256" y="324" width="12" height="12" rx="1" fill="#404a53" />
        <rect x="272" y="324" width="12" height="12" rx="1" fill="#d49e60" />
        <rect x="288" y="324" width="12" height="12" rx="1" fill="#997351" />
        <rect x="304" y="324" width="12" height="12" rx="1" fill="#4b535d" />
        <rect x="320" y="324" width="12" height="12" rx="1" fill="#d4a062" />
        <rect x="336" y="324" width="12" height="12" rx="1" fill="#5b626b" />
        <rect x="288" y="340" width="12" height="12" rx="1" fill="#66586b" />
        <rect x="320" y="340" width="12" height="12" rx="1" fill="#896b52" />
        <rect x="352" y="324" width="12" height="12" rx="1" fill="#525a63" />
        <rect x="352" y="340" width="12" height="12" rx="1" fill="#987958" />
        <rect x="368" y="340" width="12" height="12" rx="1" fill="#434d56" />
      </g>

      {/* --- Pixel Cluster 4: Bottom Right (cool teal/sage/lavender mosaic) --- */}
      <g opacity="0.88">
        <rect x="1032" y="294" width="12" height="12" rx="1" fill="#6d6488" />
        <rect x="1048" y="294" width="12" height="12" rx="1" fill="#46525c" />
        <rect x="1064" y="294" width="12" height="12" rx="1" fill="#77a08e" />
        <rect x="1016" y="310" width="12" height="12" rx="1" fill="#526a7e" />
        <rect x="1032" y="310" width="12" height="12" rx="1" fill="#74a694" />
        <rect x="1048" y="310" width="12" height="12" rx="1" fill="#826c94" />
        <rect x="1064" y="310" width="12" height="12" rx="1" fill="#4b5c69" />
        <rect x="1080" y="310" width="12" height="12" rx="1" fill="#5e8787" />
        <rect x="1032" y="326" width="12" height="12" rx="1" fill="#4a5863" />
        <rect x="1048" y="326" width="12" height="12" rx="1" fill="#6ca08e" />
        <rect x="1064" y="326" width="12" height="12" rx="1" fill="#716388" />
        <rect x="1080" y="326" width="12" height="12" rx="1" fill="#3f4b54" />
        <rect x="1096" y="326" width="12" height="12" rx="1" fill="#638798" />
        <rect x="1048" y="340" width="12" height="12" rx="1" fill="#4e626f" />
        <rect x="1064" y="340" width="12" height="12" rx="1" fill="#5c8e83" />
      </g>
    </svg>
  );
}

/** Illustrated bronze anatomical Brain pin badge */
export function BrainPin({ className = 'w-14 h-12' }) {
  return (
    <svg
      viewBox="0 0 80 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`matrix-pin-shadow ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brainGrad" x1="12" y1="10" x2="66" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9c8069" />
          <stop offset="48%" stopColor="#776152" />
          <stop offset="100%" stopColor="#4f4038" />
        </linearGradient>
      </defs>
      {/* Brain stem */}
      <path
        d="M44 48 C46 53 49 58 53 60 C56 61 58 59 56 56 C54 53 51 49 51 45"
        fill="#625147"
        stroke="#161b1f"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Main cortex silhouette */}
      <path
        d="M19 36 C12 34 10 26 15 21 C15 15 21 11 27 12 C31 7 40 6 46 10 C53 9 60 13 62 20 C68 23 70 31 65 37 C63 44 55 48 48 46 C43 50 35 49 31 44 C24 46 18 42 19 36 Z"
        fill="url(#brainGrad)"
        stroke="#161b1f"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Highlight crest */}
      <path
        d="M23 18 C27 14 34 12 40 13 C45 12 52 14 57 18"
        stroke="#bda085"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Folds & gyri lines */}
      <g stroke="#2a211d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 25 C25 22 30 23 31 27 C32 30 28 33 25 32" />
        <path d="M32 16 C35 20 39 18 42 22 C44 25 41 29 37 28" />
        <path d="M47 16 C49 20 53 19 56 23 C58 26 55 30 51 29" />
        <path d="M26 39 C30 36 34 38 38 35 C42 33 47 34 50 38" />
        <path d="M41 39 C44 42 49 41 53 38" />
        <path d="M56 31 C59 32 61 36 58 39" />
        <path d="M33 32 C36 31 39 33 41 31" />
        <path d="M44 25 C47 26 48 30 46 32" />
      </g>
      {/* Subtle stipple dots matching engraved texture */}
      <g fill="#c9ab8f" opacity="0.45">
        <circle cx="26" cy="19" r="0.9" />
        <circle cx="38" cy="14" r="0.9" />
        <circle cx="51" cy="15" r="0.9" />
        <circle cx="60" cy="25" r="0.9" />
        <circle cx="21" cy="30" r="0.9" />
        <circle cx="34" cy="40" r="0.9" />
      </g>
    </svg>
  );
}

/** Illustrated tilted brushed-silver skeleton Key pin badge */
export function KeyPin({ className = 'w-14 h-14' }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`matrix-pin-shadow ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="keySteel" x1="16" y1="56" x2="58" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#77909d" />
          <stop offset="48%" stopColor="#aec6d1" />
          <stop offset="100%" stopColor="#6a8391" />
        </linearGradient>
      </defs>
      <g transform="rotate(-44 36 36)">
        {/* Key shaft & bow */}
        <path
          d="M11 36 C11 28.5 17 22.5 24.5 22.5 C30.8 22.5 36.1 26.8 37.5 32.7 L59 32.7 L62 35.8 L59 39.2 L55.5 39.2 L55.5 45 L51 45 L51 39.2 L47.5 39.2 L47.5 43.2 L43.5 43.2 L43.5 39.2 L37.5 39.2 C36.1 45.2 30.8 49.5 24.5 49.5 C17 49.5 11 43.5 11 36 Z"
          fill="url(#keySteel)"
          stroke="#182026"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Inner hole of bow */}
        <circle cx="22.5" cy="36" r="5" fill="#26313a" stroke="#182026" strokeWidth="2.2" />
        {/* Shine stripe on shaft */}
        <path d="M36 34.8 H56.5" stroke="#dcebf0" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
        {/* Subtle engraved collar rings */}
        <path d="M38 32.8 V39.2" stroke="#30424c" strokeWidth="1.8" />
        <path d="M40.8 33.2 V38.8" stroke="#30424c" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/** Top-right decorative pin cluster: Shield with M + Smartphone + Analytics Monitor */
export function DeviceCluster({ className = 'w-44 h-24 md:w-[190px] md:h-[104px]' }) {
  return (
    <svg
      viewBox="0 0 210 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`matrix-pin-shadow ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="shieldMetal" x1="10" y1="42" x2="54" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d4e4e7" />
          <stop offset="50%" stopColor="#8fa8b2" />
          <stop offset="100%" stopColor="#586e78" />
        </linearGradient>
        <linearGradient id="phoneBody" x1="62" y1="36" x2="104" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9d8db5" />
          <stop offset="50%" stopColor="#6c5d83" />
          <stop offset="100%" stopColor="#463d58" />
        </linearGradient>
        <linearGradient id="screenMint" x1="104" y1="16" x2="188" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9fd0b9" />
          <stop offset="55%" stopColor="#6fa892" />
          <stop offset="100%" stopColor="#4d8272" />
        </linearGradient>
        <linearGradient id="monitorBody" x1="94" y1="10" x2="194" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8f81a8" />
          <stop offset="60%" stopColor="#615475" />
          <stop offset="100%" stopColor="#413850" />
        </linearGradient>
      </defs>

      {/* --- Left: Tilted Silver Shield with Sage M --- */}
      <g transform="translate(8, 38) rotate(12 24 28)">
        <path
          d="M24 3 L43 11 V28 C43 40 34.5 49 24 53 C13.5 49 5 40 5 28 V11 L24 3 Z"
          fill="url(#shieldMetal)"
          stroke="#182026"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M24 8.5 L38 14.5 V27.5 C38 36.5 31.8 43.4 24 47 C16.2 43.4 10 36.5 10 27.5 V14.5 L24 8.5 Z"
          fill="#2d3c44"
          stroke="#b3c9ce"
          strokeWidth="1"
          opacity="0.3"
        />
        {/* Inner M */}
        <path
          d="M15 35 V19 L24 28 L33 19 V35"
          stroke="#7eb59f"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 35 V19 L24 28 L33 19 V35"
          stroke="#182026"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        />
      </g>

      {/* --- Right: Tilted Desktop Monitor with Mint Dashboard --- */}
      <g transform="translate(92, 6) rotate(-7 54 44)">
        {/* Stand */}
        <path
          d="M44 74 L41 88 H65 L62 74"
          fill="#4a4059"
          stroke="#171d22"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <rect
          x="33"
          y="86"
          width="40"
          height="7"
          rx="2.5"
          fill="#786b90"
          stroke="#171d22"
          strokeWidth="2.4"
        />
        {/* Monitor Frame */}
        <rect
          x="4"
          y="6"
          width="98"
          height="68"
          rx="6"
          fill="url(#monitorBody)"
          stroke="#171d22"
          strokeWidth="2.8"
        />
        {/* Mint Analytics Screen */}
        <rect
          x="10"
          y="12"
          width="86"
          height="52"
          rx="3"
          fill="url(#screenMint)"
          stroke="#1c272b"
          strokeWidth="2"
        />
        {/* Tiny Dashboard Header Dots */}
        <circle cx="17" cy="18" r="1.6" fill="#2c4a42" />
        <circle cx="22.5" cy="18" r="1.6" fill="#2c4a42" />
        <circle cx="28" cy="18" r="1.6" fill="#2c4a42" />
        <line x1="14" y1="23" x2="92" y2="23" stroke="#2c4a42" strokeWidth="1.2" opacity="0.7" />
        {/* Donut / Pie Chart inside screen */}
        <circle cx="32" cy="41" r="12" fill="#89bea6" stroke="#243f37" strokeWidth="1.8" />
        <path d="M32 41 L32 29 A12 12 0 0 1 43.2 44.8 Z" fill="#e0b072" stroke="#243f37" strokeWidth="1.4" />
        <path d="M32 41 L43.2 44.8 A12 12 0 0 1 25 50.6 Z" fill="#6f6288" stroke="#243f37" strokeWidth="1.4" />
        <circle cx="32" cy="41" r="4.5" fill="#95c7b0" stroke="#243f37" strokeWidth="1.2" />
        {/* Bar & Line widgets right side */}
        <g stroke="#243f37" strokeWidth="1.5" strokeLinecap="round">
          <line x1="53" y1="31" x2="86" y2="31" />
          <line x1="53" y1="37" x2="78" y2="37" />
          <line x1="53" y1="43" x2="84" y2="43" />
          <polyline points="53,55 62,49 70,53 81,46 88,50" fill="none" stroke="#213b33" strokeWidth="1.8" />
        </g>
        {/* Tiny power button dot */}
        <circle cx="53" cy="69" r="1.6" fill="#b7d9ca" />
      </g>

      {/* --- Middle: Tilted Purple Smartphone overlapping front-left --- */}
      <g transform="translate(60, 29) rotate(-13 21 32)">
        <rect
          x="3"
          y="3"
          width="34"
          height="58"
          rx="5.5"
          fill="url(#phoneBody)"
          stroke="#171d22"
          strokeWidth="2.8"
        />
        {/* Inner Screen */}
        <rect
          x="7.5"
          y="9.5"
          width="25"
          height="42"
          rx="2.5"
          fill="#8c7ca6"
          stroke="#262033"
          strokeWidth="1.6"
        />
        {/* Screen diagonal glass sheen */}
        <path d="M10 42 L29 15" stroke="#cbbde0" strokeWidth="2.2" opacity="0.42" strokeLinecap="round" />
        <path d="M16 46 L31 25" stroke="#cbbde0" strokeWidth="1.2" opacity="0.3" strokeLinecap="round" />
        {/* Speaker & Home dot */}
        <line x1="15.5" y1="6.4" x2="24.5" y2="6.4" stroke="#262033" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="20" cy="56" r="2" fill="#2b2438" />
      </g>
    </svg>
  );
}

/* ---------- Navigation Column Icons (Bronze/Slate Illustrated Style) ---------- */

export function ExploreVisionIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <g stroke="#e0ae6e" strokeWidth="1.7" strokeLinecap="round">
        <line x1="12" y1="1.8" x2="12" y2="3.8" />
        <line x1="4.8" y1="4.8" x2="6.2" y2="6.2" />
        <line x1="19.2" y1="4.8" x2="17.8" y2="6.2" />
        <line x1="2.2" y1="11.5" x2="4.2" y2="11.5" />
        <line x1="19.8" y1="11.5" x2="21.8" y2="11.5" />
      </g>
      <path
        d="M12 6a5.5 5.5 0 0 0-3.5 9.75c.65.54 1.05 1.32 1.15 2.15h4.7c.1-.83.5-1.61 1.15-2.15A5.5 5.5 0 0 0 12 6Z"
        fill="#e0ae6e"
        stroke="#1b2227"
        strokeWidth="1.2"
      />
      <path d="M9.6 19.6h4.8M10.4 21.8h3.2" stroke="#c99c65" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function WorkshopsIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect x="2.5" y="4" width="19" height="13" rx="2" fill="#3a454d" stroke="#d4a062" strokeWidth="1.7" />
      <polyline points="6,13 9.5,9.5 12.5,12 16.5,7.5 18.5,9" stroke="#e0ae6e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 17.5 L8.2 20.5 M15 17.5 L15.8 20.5 M6.8 20.5 H17.2" stroke="#c7955b" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CreativeLabsIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z"
        fill="#27323b"
        stroke="#b89872"
        strokeWidth="1.7"
      />
      <path
        d="M10.3 2.5h3.4l.6 2.3a7.2 7.2 0 0 1 1.7.7l2-1.2 2.4 2.4-1.2 2c.3.5.5 1.1.7 1.7l2.3.6v3.4l-2.3.6a7.2 7.2 0 0 1-.7 1.7l1.2 2-2.4 2.4-2-1.2a7.2 7.2 0 0 1-1.7.7l-.6 2.3h-3.4l-.6-2.3a7.2 7.2 0 0 1-1.7-.7l-2 1.2-2.4-2.4 1.2-2a7.2 7.2 0 0 1-.7-1.7l-2.3-.6v-3.4l2.3-.6a7.2 7.2 0 0 1 .7-1.7l-1.2-2 2.4-2.4 2 1.2a7.2 7.2 0 0 1 1.7-.7l.6-2.3Z"
        fill="#8f989c"
        stroke="#1c2429"
        strokeWidth="1.2"
        fillRule="evenodd"
        clipRule="evenodd"
      />
      <circle cx="12" cy="12" r="3.4" fill="#27323b" stroke="#c7955b" strokeWidth="1.3" />
      {/* Mini wrench diagonal */}
      <path d="M13.2 13.2 L19.2 19.2" stroke="#e0ae6e" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="13.2" cy="13.2" r="2.2" fill="#e0ae6e" stroke="#1c2429" strokeWidth="0.9" />
    </svg>
  );
}

export function NetworkingHubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <g stroke="#c79b6a" strokeWidth="1.5" strokeLinecap="round">
        <line x1="12" y1="12" x2="12" y2="4.2" />
        <line x1="12" y1="12" x2="12" y2="19.8" />
        <line x1="12" y1="12" x2="4.5" y2="8.2" />
        <line x1="12" y1="12" x2="19.5" y2="8.2" />
        <line x1="12" y1="12" x2="4.5" y2="15.8" />
        <line x1="12" y1="12" x2="19.5" y2="15.8" />
      </g>
      <circle cx="12" cy="12" r="2.7" fill="#e0ae6e" stroke="#1b2227" strokeWidth="1" />
      <circle cx="12" cy="4" r="1.9" fill="#c79b6a" />
      <circle cx="12" cy="20" r="1.9" fill="#c79b6a" />
      <circle cx="4.3" cy="8" r="1.9" fill="#c79b6a" />
      <circle cx="19.7" cy="8" r="1.9" fill="#c79b6a" />
      <circle cx="4.3" cy="16" r="1.9" fill="#c79b6a" />
      <circle cx="19.7" cy="16" r="1.9" fill="#c79b6a" />
    </svg>
  );
}

export function ShowcaseIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.4" fill="#3a454d" stroke="#d4a062" strokeWidth="1.7" />
      <line x1="2.5" y1="9" x2="21.5" y2="9" stroke="#d4a062" strokeWidth="1.3" />
      <circle cx="5.8" cy="6.8" r="0.9" fill="#e0ae6e" />
      <circle cx="8.6" cy="6.8" r="0.9" fill="#e0ae6e" />
      <polyline points="6,16.2 9.5,12.8 12.5,15.2 16.5,11.2 18.4,12.6" stroke="#e0ae6e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MembershipIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <ellipse cx="12" cy="12" rx="7.5" ry="7.5" fill="#354048" stroke="#d4a062" strokeWidth="1.7" />
      <path d="M5.5 9.2 H18.5 M5.5 14.8 H18.5" stroke="#c7955b" strokeWidth="1.2" opacity="0.85" />
      <path d="M2.5 11.6 Q12 15.2 21.5 11.6" stroke="#e0ae6e" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.1" fill="#e0ae6e" stroke="#1e272d" strokeWidth="0.9" />
    </svg>
  );
}

export function CommunityGuideIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <g transform="rotate(-42 12 12)">
        <circle cx="7.5" cy="12" r="4.2" fill="#e0ae6e" stroke="#1b2227" strokeWidth="1.2" />
        <circle cx="7" cy="12" r="1.5" fill="#27323b" />
        <path d="M11.6 10.6 H21.5 V13.4 H19.2 V16 H17 V13.4 H15.2 V15.2 H13.4 V13.4 H11.6 Z" fill="#e0ae6e" stroke="#1b2227" strokeWidth="1" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function SupportForumIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M4 5.5 C4 4.1 5.3 3 7 3 H15 C16.7 3 18 4.1 18 5.5 V10.8 C18 12.2 16.7 13.3 15 13.3 H8.8 L5 16.3 V13.2 C4.4 12.6 4 11.7 4 10.8 V5.5 Z"
        fill="#39444c"
        stroke="#d4a062"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="7.5" y1="6.8" x2="14.2" y2="6.8" stroke="#e0ae6e" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="7.5" y1="9.6" x2="12.2" y2="9.6" stroke="#c7955b" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M11.5 13.8 H18 C19.4 13.8 20.5 14.7 20.5 15.9 V18.6 C20.5 19.7 19.4 20.6 18 20.6 H17.2 L14.5 22.3 V20.6 H11.5 C10.1 20.6 9 19.7 9 18.6 V15.9 C9 14.7 10.1 13.8 11.5 13.8 Z"
        fill="#27323b"
        stroke="#b89161"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FaqIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M12 3.2 C6.9 3.2 2.8 6.8 2.8 11.2 C2.8 13.3 3.7 15.2 5.3 16.6 L4.2 20.8 L8.5 18.5 C9.6 18.9 10.8 19.1 12 19.1 C17.1 19.1 21.2 15.5 21.2 11.2 C21.2 6.8 17.1 3.2 12 3.2 Z"
        fill="#39444c"
        stroke="#d4a062"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 9.3 C9.6 7.8 10.7 6.9 12.1 6.9 C13.5 6.9 14.5 7.7 14.5 9 C14.5 10.1 13.6 10.7 12.7 11.2 C12.1 11.6 11.9 12 11.9 12.8"
        stroke="#e0ae6e"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="11.9" cy="15.3" r="1.1" fill="#e0ae6e" />
    </svg>
  );
}

export function TermsIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M5.5 3 H14.5 L18.5 7 V20.5 C18.5 21 18.1 21.4 17.6 21.4 H5.5 C5 21.4 4.6 21 4.6 20.5 V3.9 C4.6 3.4 5 3 5.5 3 Z"
        fill="#39444c"
        stroke="#d4a062"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14.2 3 V7.2 H18.5" stroke="#d4a062" strokeWidth="1.4" />
      <g stroke="#d9c6a8" strokeWidth="1.4" strokeLinecap="round">
        <line x1="7.8" y1="9.6" x2="15.2" y2="9.6" />
        <line x1="7.8" y1="12.6" x2="15.2" y2="12.6" />
        <line x1="7.8" y1="15.6" x2="15.2" y2="15.6" />
        <line x1="7.8" y1="18.3" x2="12.4" y2="18.3" />
      </g>
    </svg>
  );
}

export function PrivacyIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M12 2.8 L19.2 5.6 V11.4 C19.2 16 16 19.6 12 21.4 C8 19.6 4.8 16 4.8 11.4 V5.6 L12 2.8 Z"
        fill="#3b464f"
        stroke="#d4a062"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9.6 11.2 V9.4 C9.6 8 10.7 6.9 12 6.9 C13.3 6.9 14.4 8 14.4 9.4 V11.2" stroke="#e0ae6e" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="8.6" y="10.8" width="6.8" height="5.4" rx="1.2" fill="#e0ae6e" stroke="#1b2227" strokeWidth="1" />
      <circle cx="12" cy="13.5" r="0.9" fill="#27323b" />
    </svg>
  );
}

export function DataHandlingIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M5.5 3 H14.5 L18.5 7 V20.5 C18.5 21 18.1 21.4 17.6 21.4 H5.5 C5 21.4 4.6 21 4.6 20.5 V3.9 C4.6 3.4 5 3 5.5 3 Z"
        fill="#39444c"
        stroke="#d4a062"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14.2 3 V7.2 H18.5" stroke="#d4a062" strokeWidth="1.4" />
      <path d="M8 10.2 H14.5 M8 13.3 H13" stroke="#d9c6a8" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M14.8 14.2 L18.8 15.6 V18.6 C18.8 20.4 17 21.8 14.8 22.5 C12.6 21.8 10.8 20.4 10.8 18.6 V15.6 L14.8 14.2 Z"
        fill="#e0ae6e"
        stroke="#1c242a"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function CopyrightIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" fill="#354048" stroke="#d4a062" strokeWidth="1.8" />
      <path
        d="M14.9 9.2 A4 4 0 1 0 14.9 14.8"
        stroke="#e0ae6e"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TwitterBirdIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M21.5 6.4c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.6.7-2.4.9-.7-.8-1.7-1.2-2.8-1.2-2.1 0-3.9 1.7-3.9 3.9 0 .3 0 .6.1.9-3.2-.2-6-1.7-7.9-4-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.5 1.7 3.2-.6 0-1.2-.2-1.7-.5v.1c0 1.9 1.3 3.4 3.1 3.8-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.7 3.6 2.7-1.3 1-3 1.7-4.8 1.7-.3 0-.6 0-.9-.1 1.7 1.1 3.7 1.7 5.9 1.7 7.1 0 11-5.9 11-11v-.5c.8-.5 1.4-1.2 1.9-2Z"
        fill="#e0ae6e"
        stroke="#1b2227"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#e0ae6e" stroke="#1b2227" strokeWidth="1.2" />
      <circle cx="8.1" cy="8.2" r="1.45" fill="#27323b" />
      <rect x="6.8" y="10.6" width="2.6" height="7" rx="0.4" fill="#27323b" />
      <path
        d="M11.6 10.6 H14 V11.7 C14.5 10.9 15.5 10.4 16.6 10.4 C18.5 10.4 19.5 11.6 19.5 13.8 V17.6 H16.9 V14.2 C16.9 13.2 16.5 12.6 15.6 12.6 C14.7 12.6 14.2 13.2 14.2 14.2 V17.6 H11.6 V10.6 Z"
        fill="#27323b"
      />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.8" stroke="#e0ae6e" strokeWidth="1.85" />
      <circle cx="12" cy="12" r="4" stroke="#e0ae6e" strokeWidth="1.8" />
      <circle cx="17" cy="7.2" r="1.2" fill="#e0ae6e" />
    </svg>
  );
}

export function XLogoIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M4.2 3.8 H8.6 L13.4 10.6 L19.1 3.8 H20.9 L14.2 11.7 L21.2 20.2 H16.8 L11.7 13 L5.6 20.2 H3.8 L10.8 11.8 L4.2 3.8 Z"
        stroke="#d4a062"
        strokeWidth="1.65"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function DiscordIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M19.3 5.4A15.4 15.4 0 0 0 15.5 4.2l-.5 1a14 14 0 0 0-6 0l-.5-1a15.4 15.4 0 0 0-3.8 1.2C2.3 9 1.6 12.6 1.9 16.1a15.6 15.6 0 0 0 4.7 2.4l1-1.6a10 10 0 0 1-1.5-.7l.4-.3a11 11 0 0 0 9.4 0l.4.3a10 10 0 0 1-1.5.7l1 1.6a15.6 15.6 0 0 0 4.7-2.4c.4-4-.7-7.5-2.8-10.7Z"
        fill="#e0ae6e"
        stroke="#1b2227"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="8.8" cy="12.6" r="1.55" fill="#27323b" />
      <circle cx="15.2" cy="12.6" r="1.55" fill="#27323b" />
    </svg>
  );
}

export function JoinClubIcon({ className = 'w-6 h-5' }) {
  return (
    <svg viewBox="0 0 28 22" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M1.8 11.4 L6.4 6.2 L11.4 8.2 L15 5.4 C15.8 4.8 17 4.9 17.8 5.6 L21.4 6 L26 11 L21.8 15 L18 11.8 L15 14.4 L18.2 17.2 C19 18 18.2 19.6 16.9 19.2 L14.5 18.4 L13.8 19.5 C13 20.4 11.6 20.3 10.9 19.4 L9.5 19.8 C8.5 20.2 7.4 19.7 7 18.7 L5.2 18 C4.2 17.6 3.7 16.5 4 15.5 L1.8 11.4 Z"
        fill="#c9955e"
        stroke="#1b2227"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M10.4 8.8 L13.8 12.1 C14.5 12.8 15.7 12.8 16.5 12.1 L19.2 9.8" stroke="#1b2227" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M6.8 15.6 L9 13.6 M9.3 17.6 L11.4 15.5 M12.2 18.6 L13.8 17" stroke="#634329" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}