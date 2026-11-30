// Sentence styles. Each style's three sentences are written to follow one another.
// {term} is the skill's name, {did} what it looked like, {tip} one thing to try.
const STYLES = {
  name: {
    a: {
      first: '{name} did a great job with {term}, {did}.',
      growth: 'The next skill to work on is {term}. To improve, {he} can {tip}.',
      second: '{He} also did very well with {term}, {did}.',
      growthOnly: 'A skill to work on is {term}. To improve, {he} can {tip}.'
    },
    b: {
      first: '{name} did really well with {term}, {did}.',
      growth: 'Next, {he} can focus on {term}. It will help to {tip}.',
      second: '{He} also showed great progress with {term}, {did}.',
      growthOnly: 'A good skill to focus on is {term}. It will help to {tip}.'
    },
    c: {
      first: 'A real highlight for {name} was {term}. {He} did really well, {did}.',
      growth: 'One thing to keep practising is {term}. {He} can {tip}.',
      second: 'It was also lovely to see {name} progress with {term}, {did}.',
      growthOnly: 'One thing to keep practising is {term}. {He} can {tip}.'
    }
  },
  parenttot: {
    a: {
      first: '{name} did a great job with {term}, {did}.',
      growth: 'The next skill to work on together is {term}. You can {tip}.',
      second: '{He} also did very well with {term}, {did}.',
      growthOnly: 'A skill to work on together is {term}. You can {tip}.'
    },
    b: {
      first: '{name} did really well with {term}, {did}.',
      growth: 'Next, you can help {name} with {term}. Try to {tip}.',
      second: '{He} also showed great progress with {term}, {did}.',
      growthOnly: 'You can help {name} with {term}. Try to {tip}.'
    },
    c: {
      first: 'A real highlight for {name} was {term}. {He} did really well, {did}.',
      growth: 'Something to keep practising together is {term}. It will help to {tip}.',
      second: 'It was also lovely to see {name} progress with {term}, {did}.',
      growthOnly: 'Something to keep practising together is {term}. It will help to {tip}.'
    }
  },
  you: {
    a: {
      first: 'You did a great job with {term}, {did}.',
      growth: 'The next skill to work on is {term}. To improve, you can {tip}.',
      second: 'You also did very well with {term}, {did}.',
      growthOnly: 'A skill to work on is {term}. To improve, you can {tip}.'
    },
    b: {
      first: 'You did really well with {term}, {did}.',
      growth: 'Next, you can focus on {term}. It will help to {tip}.',
      second: 'You also showed great progress with {term}, {did}.',
      growthOnly: 'A skill to focus on is {term}. It will help to {tip}.'
    },
    c: {
      first: 'A real highlight was {term}. You did really well, {did}.',
      growth: 'One thing to keep practising is {term}. Try to {tip}.',
      second: 'It was also great to see your progress with {term}, {did}.',
      growthOnly: 'One thing to keep practising is {term}. Try to {tip}.'
    }
  }
};

// Used when the area for growth is "Keep practising": a general next step not tied to one skill.
const KEEP_PRACTISING = {
  name: [
    'The next step is to keep practising all of the skills from this level, which will help {him} feel even more confident.',
    'Going forward, {he} can keep practising these skills during family or public swims.',
    'With regular time in the water, {he} can keep building on all of the skills from this level.'
  ],
  parenttot: [
    'The next step is to keep practising these skills together, which will help {name} feel even more confident.',
    'You can keep practising these skills together during relaxed, playful swims.',
    'Regular time in the water together will help {name} keep building on these skills.'
  ],
  you: [
    'The next step is to keep practising all of the skills from this level, which will help you feel even more confident.',
    'Going forward, you can keep practising these skills during public or lane swims.',
    'With regular time in the water, you can keep building on all of the skills from this level.'
  ]
};

const PHRASES = {
  name: {
    intros: ['It was a pleasure having {name} in class this session!', '{name} was a pleasure to teach this session!',
      'It was lovely having {name} in class this session!'],
    closings: ['Keep it up, {name}!', 'Well done this session, {name}!', 'Keep having fun in the water, {name}!']
  },
  parenttot: {
    intros: ['It was a pleasure teaching you and {name} this session!', 'It was lovely having you and {name} in class this session!',
      'You and {name} were a pleasure to teach this session!'],
    closings: ['Keep up the great work, {name}!', 'Have fun practising together!', 'Well done to you both!']
  },
  you: {
    intros: ['It was a pleasure having you in class this session!', 'You were a pleasure to teach this session!',
      'It was lovely having you in class this session!'],
    closings: ['Keep it up!', 'Well done this session!', 'Keep enjoying your time in the water!']
  }
};
