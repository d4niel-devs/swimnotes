// Connects the interface (script.js) to the comment engine: comments are assembled from the
// phrase bank in data/*.js (see compose.js).
const APP = {
  notes: 'parts',
  pdf: true,
  pronouns: true,
  usesPronouns: level => getVoice(level) !== 'you',
  // Extra choices listed above the skills in each dropdown (see compose.js).
  extraChoices: {
    s1: [{ value: NONE_CHOICE, label: 'None' }],
    s2: [{ value: NONE_CHOICE, label: 'None' }],
    w1: [
      { value: NONE_CHOICE, label: 'None' },
      { value: KEEP_CHOICE, label: 'Keep practising (general next step)' }
    ]
  }
};

// Dropdown headings, in the order they are listed. Each skill in data/*.js names its heading in `group`.
const SKILL_GROUPS = [
  'Entries and exits',
  'Breathing and underwater',
  'Floats, glides and rolls',
  'Kicks',
  'Strokes and swimming',
  'Treading water and movement',
  'Fitness and sequences',
  'Safety, rescue and first aid'
];

function getSkillLabels(level) {
  return LEVEL_DATA[level] ? LEVEL_DATA[level].skills.map(skill => skill.label) : [];
}

// The level's skills sorted under their headings. A skill with a missing or misspelled
// group is listed under "Other skills" so it never disappears from the dropdown.
function getSkillGroups(level) {
  const skills = LEVEL_DATA[level] ? LEVEL_DATA[level].skills : [];
  const labelsWhere = test => skills.filter(test).map(skill => skill.label);
  return [
    ...SKILL_GROUPS.map(name => ({ name, labels: labelsWhere(skill => skill.group === name) })),
    { name: 'Other skills', labels: labelsWhere(skill => !SKILL_GROUPS.includes(skill.group)) }
  ].filter(group => group.labels.length);
}

function getLevelDescription(level) {
  return LEVEL_DATA[level] ? LEVEL_DATA[level].desc : '';
}

async function produceComment({ level, name, gender, s1, s2, w1, notes, avoid }) {
  const result = buildComment({ level, name, gender, s1, s2, w1, notes, avoid });
  if (!result) {
    throw { userMessage: 'Those skills are not part of this level. Pick the level again, then choose the skills.' };
  }
  return result;
}
