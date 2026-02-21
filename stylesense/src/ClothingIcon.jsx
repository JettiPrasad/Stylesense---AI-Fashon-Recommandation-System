// ── SVG CLOTHING ICONS ────────────────────────────────────────────────────────
export default function ClothingIcon({ item, size = 80 }) {
  const col    = item.c;
  const isDark = col === '#1A1410' || col === '#2A2420' || col === '#3A3028' || col === '#2A2018';
  const hi  = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.72)';
  const sh  = isDark ? 'rgba(0,0,0,0.4)'        : 'rgba(0,0,0,0.1)';
  const bd  = isDark ? 'rgba(255,255,255,0.15)'  : 'rgba(0,0,0,0.13)';
  const cat = item.cat;
  const lbl = item.label.toLowerCase();

  // TOPS
  if (cat === 'Tops') {
    const isCami   = lbl.includes('cami') || lbl.includes('silk') || lbl.includes('tank') || lbl.includes('ribbed');
    const isKnit   = lbl.includes('knit') || lbl.includes('sweater') || lbl.includes('cardigan') || lbl.includes('vest') || lbl.includes('hoodie');
    const isStripe = lbl.includes('strip') || lbl.includes('breton');
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        {isCami ? (<>
          <path d="M28 16 L28 62 Q28 66 40 66 Q52 66 52 62 L52 16 Q48 12 40 12 Q32 12 28 16Z" fill={col} stroke={bd} strokeWidth="1"/>
          <line x1="28" y1="16" x2="22" y2="28" stroke={col} strokeWidth="3" strokeLinecap="round"/>
          <line x1="52" y1="16" x2="58" y2="28" stroke={col} strokeWidth="3" strokeLinecap="round"/>
          <path d="M28 32 Q40 36 52 32" stroke={hi} strokeWidth="1" fill="none"/>
        </>) : isStripe ? (<>
          <path d="M22 20 L14 34 L28 37 L28 64 L52 64 L52 37 L66 34 L58 20 L50 26 Q44 30 36 30 Q28 30 22 26Z" fill={col} stroke={bd} strokeWidth="1"/>
          <line x1="28" y1="42" x2="52" y2="42" stroke={hi} strokeWidth="2.5"/>
          <line x1="28" y1="50" x2="52" y2="50" stroke={hi} strokeWidth="2.5"/>
          <line x1="28" y1="58" x2="52" y2="58" stroke={hi} strokeWidth="2.5"/>
        </>) : (<>
          <path d="M22 20 L14 34 L28 37 L28 64 L52 64 L52 37 L66 34 L58 20 L50 26 Q44 30 36 30 Q28 30 22 26Z" fill={col} stroke={bd} strokeWidth="1"/>
          <path d="M36 30 Q40 33 44 30" fill={hi} opacity="0.5"/>
          {isKnit && <>
            <path d="M28 44 Q36 47 44 44 Q52 41 52 44" stroke={hi} strokeWidth="1" fill="none"/>
            <path d="M28 52 Q36 55 44 52 Q52 49 52 52" stroke={hi} strokeWidth="1" fill="none"/>
          </>}
        </>)}
      </svg>
    );
  }

  // BOTTOMS
  if (cat === 'Bottoms') {
    const isSkirt = lbl.includes('skirt');
    const isMini  = lbl.includes('mini');
    const isShort = lbl.includes('short');
    if (isSkirt) {
      const bottom = isMini ? 54 : 68;
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          <rect x="26" y="16" width="28" height="7" rx="2" fill={col} stroke={bd} strokeWidth="1"/>
          <path d={`M26 23 L${isMini?'20':'16'} ${bottom} L${isMini?'60':'64'} ${bottom} L54 23Z`} fill={col} stroke={bd} strokeWidth="1"/>
          <path d={`M26 23 Q40 27 54 23 L${isMini?'60':'64'} ${bottom} Q40 ${bottom+4} ${isMini?'20':'16'} ${bottom}Z`} fill={sh} opacity="0.3"/>
          <line x1="40" y1="23" x2="40" y2={bottom} stroke={hi} strokeWidth="1" opacity="0.5"/>
        </svg>
      );
    }
    const legBot = isShort ? 52 : 68;
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <rect x="26" y="16" width="28" height="6" rx="2" fill={col} stroke={bd} strokeWidth="1"/>
        <path d={`M26 22 L24 ${legBot} Q24 ${legBot+4} 28 ${legBot+4} L38 ${legBot+4} L40 ${legBot-8} L42 ${legBot+4} L52 ${legBot+4} Q56 ${legBot+4} 56 ${legBot} L54 22Z`} fill={col} stroke={bd} strokeWidth="1"/>
        <line x1="40" y1="22" x2="40" y2={legBot-4} stroke={sh} strokeWidth="2"/>
        {lbl.includes('jean') && <>
          <line x1="27" y1="34" x2="39" y2="34" stroke={hi} strokeWidth="1"/>
          <line x1="41" y1="34" x2="53" y2="34" stroke={hi} strokeWidth="1"/>
        </>}
      </svg>
    );
  }

  // DRESSES
  if (cat === 'Dresses') {
    const isMidi = lbl.includes('midi') || lbl.includes('wrap') || lbl.includes('maxi') || lbl.includes('slip') || lbl.includes('column') || lbl.includes('gown');
    const top2 = isMidi ? 66 : 60;
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <path d="M32 10 Q32 16 40 16 Q48 16 48 10" stroke={col} strokeWidth="2.5" fill="none"/>
        <path d={`M32 10 L26 22 L30 25 L28 ${top2} L52 ${top2} L50 25 L54 22 L48 10`} fill={col} stroke={bd} strokeWidth="1"/>
        <path d={`M28 ${top2} Q40 ${top2+4} 52 ${top2} L56 ${top2+8} Q40 ${top2+14} 24 ${top2+8}Z`} fill={col} stroke={bd} strokeWidth="1"/>
        <path d={`M30 38 Q40 42 50 38`} stroke={hi} strokeWidth="1" fill="none"/>
        <ellipse cx="40" cy="10" rx="5" ry="3" fill={col} stroke={bd} strokeWidth="1"/>
      </svg>
    );
  }

  // OUTERWEAR
  if (cat === 'Outerwear') {
    const isLong = lbl.includes('coat') || lbl.includes('trench');
    const bot = isLong ? 70 : 62;
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <path d={`M24 18 L14 32 L28 36 L28 ${bot} L52 ${bot} L52 36 L66 32 L56 18 L50 24 L44 20 L44 36 L36 36 L36 20 L30 24Z`} fill={col} stroke={bd} strokeWidth="1"/>
        <line x1="40" y1="36" x2="40" y2={bot} stroke={sh} strokeWidth="2"/>
        {!isLong && <line x1="28" y1="46" x2="52" y2="46" stroke={hi} strokeWidth="1"/>}
        <rect x="35" y="40" width="10" height="4" rx="1" fill={hi} opacity="0.4"/>
      </svg>
    );
  }

  // SHOES
  if (cat === 'Shoes') {
    const isBoots   = lbl.includes('boot');
    const isSandals = lbl.includes('sandal') || lbl.includes('mule') || lbl.includes('strappy');
    const isLoafer  = lbl.includes('loafer');
    if (isBoots) return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <rect x="28" y="14" width="20" height="38" rx="4" fill={col} stroke={bd} strokeWidth="1"/>
        <path d="M26 52 Q24 60 22 64 L58 64 Q56 58 54 52Z" fill={col} stroke={bd} strokeWidth="1"/>
        <line x1="28" y1="44" x2="48" y2="44" stroke={hi} strokeWidth="1"/>
        <rect x="22" y="62" width="36" height="5" rx="2" fill={sh} opacity="0.5"/>
      </svg>
    );
    if (isSandals) return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <path d="M20 60 Q40 52 60 60 L58 66 Q40 62 22 66Z" fill={col} stroke={bd} strokeWidth="1"/>
        <line x1="34" y1="60" x2="36" y2="42" stroke={col} strokeWidth="3" strokeLinecap="round"/>
        <line x1="48" y1="58" x2="50" y2="40" stroke={col} strokeWidth="3" strokeLinecap="round"/>
        <line x1="34" y1="42" x2="50" y2="40" stroke={col} strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    );
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <path d="M20 56 Q22 44 34 40 L54 40 Q64 40 64 52 L64 60 Q40 66 20 60Z" fill={col} stroke={bd} strokeWidth="1"/>
        <path d="M34 40 L36 26 L48 26 L50 40" fill={col} stroke={bd} strokeWidth="1"/>
        <path d="M20 60 Q40 64 64 60 L64 66 Q40 70 20 66Z" fill={sh} opacity="0.4"/>
        {isLoafer && <path d="M30 44 Q40 40 50 44" stroke={hi} strokeWidth="1.5" fill="none"/>}
      </svg>
    );
  }

  // BAGS
  if (cat === 'Bags') {
    const isTote  = lbl.includes('tote');
    const isWoven = lbl.includes('straw') || lbl.includes('woven') || lbl.includes('canvas');
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        {isTote ? (<>
          <path d="M28 28 Q28 18 40 18 Q52 18 52 28" fill="none" stroke={col} strokeWidth="3.5" strokeLinecap="round"/>
          <rect x="20" y="28" width="40" height="36" rx="5" fill={col} stroke={bd} strokeWidth="1"/>
          <line x1="20" y1="44" x2="60" y2="44" stroke={sh} strokeWidth="1.5"/>
          <rect x="34" y="38" width="12" height="9" rx="3" fill={hi} opacity="0.4" stroke={bd} strokeWidth="0.8"/>
        </>) : isWoven ? (<>
          <path d="M28 26 Q28 18 40 18 Q52 18 52 26" fill="none" stroke={col} strokeWidth="3" strokeLinecap="round"/>
          <rect x="22" y="26" width="36" height="34" rx="8" fill={col} stroke={bd} strokeWidth="1"/>
          <line x1="22" y1="34" x2="58" y2="34" stroke={hi} strokeWidth="1.5"/>
          <line x1="22" y1="42" x2="58" y2="42" stroke={hi} strokeWidth="1.5"/>
          <line x1="22" y1="50" x2="58" y2="50" stroke={hi} strokeWidth="1.5"/>
          <line x1="32" y1="26" x2="32" y2="60" stroke={hi} strokeWidth="1.5"/>
          <line x1="40" y1="26" x2="40" y2="60" stroke={hi} strokeWidth="1.5"/>
          <line x1="48" y1="26" x2="48" y2="60" stroke={hi} strokeWidth="1.5"/>
        </>) : (<>
          <path d="M36 28 Q36 20 40 20 Q44 20 44 28" fill="none" stroke={col} strokeWidth="2.5" strokeLinecap="round"/>
          <rect x="24" y="28" width="32" height="28" rx="5" fill={col} stroke={bd} strokeWidth="1"/>
          <line x1="24" y1="40" x2="56" y2="40" stroke={sh} strokeWidth="1.5"/>
          <rect x="34" y="35" width="12" height="8" rx="2" fill={hi} opacity="0.35"/>
        </>)}
      </svg>
    );
  }

  // ACCESSORIES
  if (lbl.includes('scarf')) return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M20 20 Q40 10 60 20 Q70 40 60 60 Q40 70 20 60 Q10 40 20 20Z" fill="none" stroke={col} strokeWidth="5" strokeLinecap="round"/>
      <path d="M40 10 L44 30 L52 24" fill="none" stroke={col} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  if (lbl.includes('necklace')) return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M20 24 Q40 48 60 24" fill="none" stroke={col} strokeWidth="3" strokeLinecap="round"/>
      <circle cx="40" cy="54" r="7" fill={col} stroke={bd} strokeWidth="1"/>
      <circle cx="20" cy="24" r="3.5" fill={col}/>
      <circle cx="60" cy="24" r="3.5" fill={col}/>
      <line x1="40" y1="47" x2="40" y2="38" stroke={col} strokeWidth="2"/>
    </svg>
  );
  if (lbl.includes('beret')) return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <ellipse cx="40" cy="52" rx="26" ry="7" fill={col} stroke={bd} strokeWidth="1"/>
      <path d="M14 52 Q16 26 40 24 Q64 26 66 52Z" fill={col} stroke={bd} strokeWidth="1"/>
      <circle cx="58" cy="34" r="4" fill={hi} opacity="0.6"/>
    </svg>
  );
  if (lbl.includes('earring') || lbl.includes('pearl')) return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="30" cy="28" r="5" fill={col} stroke={bd} strokeWidth="1"/>
      <line x1="30" y1="33" x2="30" y2="44" stroke={col} strokeWidth="2"/>
      <circle cx="30" cy="50" r="8" fill={col} stroke={bd} strokeWidth="1"/>
      <circle cx="50" cy="28" r="5" fill={col} stroke={bd} strokeWidth="1"/>
      <line x1="50" y1="33" x2="50" y2="44" stroke={col} strokeWidth="2"/>
      <circle cx="50" cy="50" r="8" fill={col} stroke={bd} strokeWidth="1"/>
    </svg>
  );
  if (lbl.includes('belt') && lbl.includes('accessori') || (lbl.includes('belt') && !lbl.includes('bag'))) return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <rect x="12" y="34" width="56" height="12" rx="4" fill={col} stroke={bd} strokeWidth="1"/>
      <rect x="34" y="30" width="12" height="20" rx="3" fill={col === '#2A2420' ? '#4A4040' : '#D4AF37'} stroke={bd} strokeWidth="1"/>
      <circle cx="40" cy="40" r="3" fill={col === '#2A2420' ? '#888' : '#F0EDE6'}/>
    </svg>
  );
  if (lbl.includes('ring')) return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="40" r="18" fill="none" stroke={col} strokeWidth="7"/>
      <circle cx="40" cy="22" r="7" fill={col} stroke={bd} strokeWidth="1"/>
      <circle cx="40" cy="22" r="3" fill={hi} opacity="0.8"/>
    </svg>
  );
  // Sunglasses default
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <line x1="10" y1="40" x2="22" y2="40" stroke={col} strokeWidth="3" strokeLinecap="round"/>
      <rect x="22" y="30" width="18" height="18" rx="7" fill={col} stroke={bd} strokeWidth="1"/>
      <rect x="24" y="32" width="14" height="12" rx="5" fill="rgba(255,255,255,0.1)"/>
      <rect x="40" y="30" width="18" height="18" rx="7" fill={col} stroke={bd} strokeWidth="1"/>
      <rect x="42" y="32" width="14" height="12" rx="5" fill="rgba(255,255,255,0.1)"/>
      <line x1="58" y1="40" x2="70" y2="40" stroke={col} strokeWidth="3" strokeLinecap="round"/>
      <line x1="40" y1="38" x2="40" y2="42" stroke={col} strokeWidth="3"/>
    </svg>
  );
}
