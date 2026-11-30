const LEVEL_DATA = {};

const PATROL_LEVELS = ['Swim For Life 9', 'Swim For Life 10', 'Swim For Life 11'];

function getVoice(level) {
  if (level.includes('Youth') || level.includes('Adult') || PATROL_LEVELS.includes(level)) return 'you';
  if (level.includes('Parent')) return 'parenttot';
  return 'name';
}

// Dropdown choices that are not a skill from the level.
const NONE_CHOICE = 'choice:none';            // leave that part out of the comment
const KEEP_CHOICE = 'choice:keep-practising';  // area for growth only: a general next step

function findSkill(level, label) {
  const data = LEVEL_DATA[level];
  return data ? data.skills.find(s => s.label === label) : undefined;
}

// How the swimmer is referred to after their name. "plural" picks the verb form ("they are", "you are").
const PRONOUNS = {
  female: { he: 'she', him: 'her', their: 'her', themself: 'herself', plural: false },
  male: { he: 'he', him: 'him', their: 'his', themself: 'himself', plural: false },
  neutral: { he: 'they', him: 'them', their: 'their', themself: 'themselves', plural: true },
  you: { he: 'you', him: 'you', their: 'your', themself: 'yourself', plural: true }
};

// Verb tokens: "{he} {is}" gives "she is" or "they are"; "get{s}" gives "gets" or "get".
const VERB_FORMS = {
  is: ['is', 'are'], was: ['was', 'were'], has: ['has', 'have'],
  s: ['s', ''], es: ['es', ''], ies: ['ies', 'y']
};

function fillTokens(template, voice, name, gender) {
  const p = voice === 'you' ? PRONOUNS.you : PRONOUNS[gender] || PRONOUNS.neutral;
  return template.replace(/\{(\w+)\}/g, (token, key) => {
    if (key === 'name') return name;
    if (key === 'He') return capitalizeFirst(p.he);
    if (VERB_FORMS[key]) return VERB_FORMS[key][p.plural ? 1 : 0];
    return typeof p[key] === 'string' ? p[key] : token;
  });
}

function capitalizeFirst(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// "liam chen" -> "Liam Chen"; leaves the rest of each word as typed so "McDonald" stays intact.
function formatName(raw) {
  return (raw || '').trim().replace(/\s+/g, ' ').replace(/(^|[\s-])(\p{L})/gu, (_, sep, letter) => sep + letter.toUpperCase());
}

function cleanNote(text) {
  let note = (text || '').trim().replace(/\s+/g, ' ');
  if (!note) return '';
  note = capitalizeFirst(note);
  if (!/[.!?]$/.test(note)) note += '.';
  return note;
}

function pickVariant(pool, avoid) {
  const fresh = pool.filter(p => !avoid.has(p));
  const source = fresh.length ? fresh : pool;
  return source[Math.floor(Math.random() * source.length)];
}

// Sandwich order: intro, strength, area for growth, second strength, closing.
// One sentence style is used for the whole comment so the sentences read as one paragraph.
// `avoid` is a Set of previously used wording so regenerating / batching varies it.
function buildComment({ level, name: rawName, gender, s1, s2, w1, notes = {}, avoid = new Set() }) {
  const name = formatName(rawName).split(' ')[0];
  const voice = getVoice(level);

  // A skill, null for "None", or undefined for a choice this level does not have.
  const choice = label => (label === NONE_CHOICE ? null : findSkill(level, label));
  const first = choice(s1);
  const second = choice(s2);
  const growth = w1 === KEEP_CHOICE ? 'keep' : choice(w1);
  if (first === undefined || second === undefined || growth === undefined) return null;

  const picks = [];
  const take = pool => {
    const template = pickVariant(pool, avoid);
    picks.push(template);
    return template;
  };
  const render = template => capitalizeFirst(fillTokens(template, voice, name, gender));
  const withNote = (sentence, note) => [sentence, cleanNote(note)].filter(Boolean).join(' ');

  const styles = STYLES[voice];
  const styleKey = take(Object.keys(styles).map(key => `${voice}:${key}`));
  const style = styles[styleKey.split(':')[1]];

  const praise = (frame, skill) => render(frame.replace('{term}', skill.term).replace('{did}', take(skill.did)));
  const nextStep = (frame, skill) => render(frame.replace('{term}', skill.term).replace('{tip}', take(skill.tip)));

  const intro = render(take(PHRASES[voice].intros));

  // The first skill praised gets the opening wording; "also" only appears on a second one.
  const firstText = withNote(first ? praise(style.first, first) : '', notes.s1);
  const secondText = withNote(second ? praise(first ? style.second : style.first, second) : '', notes.s2);

  let growthText = '';
  if (growth === 'keep') growthText = render(take(KEEP_PRACTISING[voice]));
  else if (growth) growthText = nextStep(first || second ? style.growth : style.growthOnly, growth);
  growthText = withNote(growthText, notes.w1);

  const closing = render(take(PHRASES[voice].closings));

  // With no first strength, the second one moves up so the comment still opens with praise.
  const middle = first ? [firstText, growthText, secondText] : [firstText, secondText, growthText];
  return { text: [intro, ...middle, closing].filter(Boolean).join(' '), picks };
}
