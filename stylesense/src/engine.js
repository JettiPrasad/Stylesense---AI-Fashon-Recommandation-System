import { OCCASIONS } from './data.js';

// ── OUTFIT GENERATION ENGINE ─────────────────────────────────────────────────
export function generateOutfits(selected, occasionId, sliders) {
  if (!selected.length) return [];

  const occ     = OCCASIONS.find(o => o.id === occasionId) || OCCASIONS[0];
  const targetF = occ.f * 0.6 + sliders.formal * 0.4;

  const tops    = selected.filter(i => i.cat === 'Tops');
  const bottoms = selected.filter(i => i.cat === 'Bottoms');
  const dresses = selected.filter(i => i.cat === 'Dresses');
  const outer   = selected.filter(i => i.cat === 'Outerwear');
  const shoes   = selected.filter(i => i.cat === 'Shoes');
  const bags    = selected.filter(i => i.cat === 'Bags');
  const accs    = selected.filter(i => i.cat === 'Accessories');

  const scoreCombo = combo => {
    const avgF      = combo.reduce((a, i) => a + i.f, 0) / combo.length;
    const fScore    = 100 - Math.abs(avgF - targetF);
    const prefStyle = sliders.minimal > 60 ? 'minimal' : sliders.bold > 60 ? 'bold' : 'elegant';
    const styleBon  = combo.filter(i => i.style === prefStyle).length * 14;
    return fScore + styleBon;
  };

  const combos = [];

  dresses.forEach(d => {
    combos.push([d]);
    if (outer.length)                    combos.push([d, outer[0]]);
    if (shoes.length)                    combos.push([d, shoes[0]]);
    if (outer.length && shoes.length)    combos.push([d, outer[0], shoes[0]]);
    if (bags.length)                     combos.push([d, bags[0]]);
    if (outer.length && bags.length)     combos.push([d, outer[0], bags[0]]);
  });

  tops.forEach(t => {
    bottoms.forEach(b => {
      combos.push([t, b]);
      if (shoes.length)                        combos.push([t, b, shoes[0]]);
      if (outer.length)                        combos.push([t, b, outer[0]]);
      if (outer.length && shoes.length)        combos.push([t, b, outer[0], shoes[0]]);
      if (bags.length)                         combos.push([t, b, bags[0]]);
      if (accs.length)                         combos.push([t, b, accs[0]]);
      if (shoes.length && bags.length)         combos.push([t, b, shoes[0], bags[0]]);
    });
  });

  // Deduplicate
  const seen   = new Set();
  const unique = combos.filter(c => {
    const key = c.map(x => x.id).sort().join(',');
    if (seen.has(key)) return false;
    seen.add(key); return true;
  });

  const scored = unique
    .map(c => ({ items: c, score: scoreCombo(c) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  const NAMES = {
    minimal:  ['Clean Edit',     'Quiet Luxury',   'Tonal Study',   'The Essentialist'],
    elegant:  ['Silk Hour',      'Golden Ratio',   'The Refined One','Soft Authority'],
    formal:   ['Power Dressing', 'Sharp Lines',    'Executive Cut', 'The Statement'],
    casual:   ['Easy Sunday',    'Off Duty',       'The Relaxed One','Weekend Mode'],
    bold:     ['After Dark',     'The Edge',       'Contrast Study','Bold Move'],
    feminine: ['Garden Party',   'La Parisienne',  'Bloom Edit',    'The Romantic'],
  };
  const MOODS = ['Confident','Effortless','Playful','Refined','Wanderer','Serene'];

  return scored.map(({ items, score }, idx) => {
    const styles  = items.map(i => i.style);
    const dom     = styles.sort((a, b) => styles.filter(x => x === b).length - styles.filter(x => x === a).length)[0];
    const name    = (NAMES[dom] || NAMES.minimal)[idx % 4];
    const match   = Math.min(99, Math.round(76 + (score / 100) * 22 + Math.random() * 2));
    const palette = [...new Set(items.map(i => i.c))].slice(0, 4);
    const colors  = [...new Set(items.map(i => i.cName))].slice(0, 3).join(', ');

    const top   = items.find(i => i.cat === 'Tops');
    const bot   = items.find(i => i.cat === 'Bottoms');
    const dress = items.find(i => i.cat === 'Dresses');
    const out   = items.find(i => i.cat === 'Outerwear');
    const shoe  = items.find(i => i.cat === 'Shoes');
    const bag   = items.find(i => i.cat === 'Bags');

    let rationale = '';
    if (dress && out)
      rationale = `${dress.label} sets the silhouette with ${dress.desc.toLowerCase()} energy. The ${out.label.toLowerCase()} adds layered structure, keeping formality balanced for ${occ.label.toLowerCase()}. Palette: ${colors}.`;
    else if (dress)
      rationale = `The ${dress.label.toLowerCase()} works as a complete look — ${dress.desc.toLowerCase()} and fully occasion-matched to ${occ.label.toLowerCase()}. ${shoe ? `${shoe.label} at the base.` : ''} Palette: ${colors}.`;
    else if (top && bot)
      rationale = `${top.label} in ${top.cName.toLowerCase()} meets ${bot.label.toLowerCase()} in ${bot.cName.toLowerCase()} — a ${top.f > 50 ? 'polished' : 'relaxed'} pairing with intentional contrast. ${out ? `The ${out.label.toLowerCase()} completes the silhouette.` : ''} ${shoe ? `${shoe.label} grounds it.` : ''} Palette: ${colors}.`;
    else
      rationale = `A curated ${name.toLowerCase()} for ${occ.label.toLowerCase()}. ${items.length} pieces chosen for colour and formality alignment. Palette: ${colors}.`;

    const why = [];
    if (dress && out)
      why.push(`${dress.label} + ${out.label}: the dress provides the shape; the jacket adds a third layer that completes rather than competes.`);
    else if (top && bot)
      why.push(`${top.label} + ${bot.label}: ${top.cName}/${bot.cName} contrast reads as intentional. Formality levels (${top.f}% vs ${bot.f}%) are close enough to feel cohesive.`);
    if (shoe)
      why.push(`${shoe.label}: at ${shoe.f}% formality, this shoe ${shoe.f >= targetF - 10 ? 'matches the occasion target well' : 'keeps the look approachable'}.`);
    if (out && !dress)
      why.push(`${out.label}: adds the structural outer layer — moves the outfit from "two pieces" to a complete look.`);
    if (bag)
      why.push(`${bag.label}: ${bag.desc.toLowerCase()}. Colour-aligned with the ${colors.split(',')[0].trim()} base.`);
    const colArr = [...new Set(items.map(i => i.cName))];
    if (colArr.length <= 2)
      why.push(`Colour palette: ${colArr.join(' + ')} — a tonal pairing that reads as deliberate, not accidental.`);
    else if (colArr.length === 3)
      why.push(`Three-colour composition (${colArr.join(', ')}) — the third colour is an accent, keeping the look balanced.`);

    return {
      id: idx + 1, name, match, items, palette, rationale, why,
      tags: [
        dom === 'minimal' ? 'MINIMAL' : dom === 'bold' ? 'BOLD' : dom === 'formal' ? 'FORMAL' : 'ELEGANT',
        occ.label.toUpperCase().replace(' ', '·'),
        match > 93 ? 'TOP PICK' : match > 87 ? 'GREAT MATCH' : 'GOOD MATCH',
      ],
      mood: MOODS[idx % 6],
    };
  });
}
