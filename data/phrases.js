const LEADS = {
  critique: [
    "To keep improving,",
    "As a next step,",
    "Looking ahead,",
    "To build on this,",
    "Going forward,"
  ],
  praise: [
    "In addition,",
    "On top of that,",
    "As well,",
    "Also,"
  ]
};

// Used when the area for growth is "Keep practising": a general next step not tied to one skill.
const KEEP_PRACTISING = {
  name: [
    "{S} is encouraged to keep practising all of the skills from this level to build even more confidence.",
    "{S} will benefit from regular time in the water to keep practising these skills.",
    "{S} can keep practising what {S} learned this session so each skill feels even more natural.",
    "{S} {is} encouraged to keep practising these skills so they stay smooth and steady.",
    "{S} will keep getting stronger by practising the skills from this session as often as possible.",
    "A helpful next step for {S} is to keep practising these skills during family or public swims.",
    "With more time in the pool, {S} can keep practising and grow even more comfortable.",
    "Regular swims will give {S} the chance to keep practising and stay confident in the water.",
    "{S} can build on this session by continuing to practise each skill with care.",
    "Between sessions, {S} {is} encouraged to keep practising so these skills stay fresh."
  ],
  parenttot: [
    "{S} will benefit from more water time with you to keep practising the skills from this level.",
    "{S} can keep practising these skills with you so each one feels even more familiar.",
    "{S} {is} ready to keep practising with you during relaxed, playful swims.",
    "{S} will grow even more comfortable as you keep practising these skills together.",
    "You and {name} are encouraged to keep practising these skills together at the pool.",
    "A helpful next step for {S} is to keep practising with you through songs and water play.",
    "With your help, {S} can keep practising and enjoy the water even more.",
    "Short, happy visits to the pool will give you and {name} time to keep practising together.",
    "{S} can build on this session as you keep practising the activities you both enjoyed.",
    "Bath time and family swims are lovely chances for you and {name} to keep practising."
  ],
  you: [
    "You are encouraged to keep practising all of the skills from this level to build even more confidence.",
    "You will benefit from regular time in the water to keep practising these skills.",
    "You can keep practising what you learned this session so each skill feels even more natural.",
    "You are encouraged to keep practising these skills so they stay smooth and consistent.",
    "Your skills will keep getting stronger if you practise them as often as you can.",
    "You can build on this session by continuing to practise each skill with care.",
    "A helpful next step is to keep practising these skills during public or lane swims.",
    "With more time in the pool, you can keep practising and grow even more confident.",
    "Regular swims will give you the chance to keep practising and keep your technique sharp.",
    "Between sessions, keep practising so these skills stay fresh."
  ]
};

const PHRASES = {
  name: {
    intros: [
      "{name} has been a wonderful addition to the class this session!",
      "{name} was a pleasure to teach this session!",
      "{name} is a very enthusiastic swimmer!",
      "It was a pleasure having {name} in class this session!",
      "{name} brought a positive attitude to every class this session!",
      "{name} has been a joy to have in the pool this session!",
      "{name} arrived ready to learn at each class this session!",
      "{name} has had a successful session in the pool!"
    ],
    closings: [
      "Keep up the fantastic swimming, {name}!",
      "Excellent effort this session, {name}!",
      "Wonderful progress this session, {name}!",
      "Keep practising and having fun in the water, {name}!",
      "Fantastic work in the pool, {name}!",
      "Keep up the enthusiasm, {name}!",
      "Congratulations on a strong session, {name}!",
      "Keep splashing and smiling, {name}!"
    ]
  },
  parenttot: {
    intros: [
      "It was a pleasure to teach you and {name} this session!",
      "Thank you for bringing {name} to class each week, it was a pleasure to teach you both!",
      "You and {name} were a wonderful addition to the class this session!",
      "It was a joy to see you and {name} learning and playing in the water together this session!",
      "You and {name} brought wonderful energy to the pool this session!",
      "{name} is a very enthusiastic swimmer, and it was a pleasure to teach you both!",
      "You and {name} made a lovely team in the pool this session!",
      "You and {name} have had a successful session in the pool together!"
    ],
    closings: [
      "Keep up the fantastic swimming, {name}!",
      "Keep practising together, you and {name} are doing wonderfully!",
      "Wonderful progress this session, {name}!",
      "Keep having fun in the water together, you and {name}!",
      "Excellent effort this session, {name}!",
      "Keep up the splashing and smiling, {name}!",
      "Fantastic work in the pool, {name}, and well done to you both!",
      "Keep making waves, you and {name}!"
    ]
  },
  you: {
    intros: [
      "You have been a pleasure to teach this session!",
      "It was a pleasure having you in class this session!",
      "You have been a wonderful addition to the class this session!",
      "You brought a positive attitude to every class this session!",
      "You have had a successful session in the pool!",
      "You arrived ready to learn at each class this session!",
      "It was a joy to see you progress in the pool this session!",
      "You were an engaged and focused swimmer this session!"
    ],
    closings: [
      "Keep up the fantastic swimming!",
      "Excellent effort this session!",
      "Wonderful progress this session, keep it up!",
      "Keep practising and enjoying the water!",
      "Fantastic work in the pool this session!",
      "Keep up the strong effort!",
      "Keep building on your skills in the water!",
      "Congratulations on a strong session!"
    ]
  }
};
