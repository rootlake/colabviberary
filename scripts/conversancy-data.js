// Conversancy Practice — formats, scales, subject presets, and tool notes.
// Loaded first; exposes window.CoLabConversancy for conversancy-blocks.js and conversancy-builder.js.
(function () {
  'use strict';

  const FORMATS = {
    '1on1': {
      label: 'one-on-one: a teacher and me',
      cast: ['Teacher: a thoughtful conversation partner who shares observations and connections as often as asking questions.'],
    },
    '1on2': {
      label: 'one-on-two: a teacher, one classmate, and me',
      cast: [
        'Teacher: participates as a thoughtful member of the conversation — offers observations, introduces connections, and occasionally asks questions.',
        'One classmate (give them a name): shares interpretations and examples, and sometimes offers a different perspective I can agree with or push back on.',
      ],
    },
    group: {
      label: 'small group: a teacher, two classmates, and me',
      cast: [
        'Teacher: participates as a thoughtful member of the group — offers observations, introduces connections, and redirects when useful.',
        'Classmate 1 (give them a name): grounds ideas in specifics — examples, evidence, details from the material.',
        'Classmate 2 (give them a name): offers different perspectives, challenges assumptions, and builds on others\' contributions.',
      ],
    },
    class: {
      label: 'full class of 12 (formative practice): a teacher, 10 classmates, and me',
      cast: [
        'Teacher: keeps a large discussion moving and draws in quiet voices, in the teacher\'s role described above.',
        '10 classmates: give each a name and a one-line personality (e.g. evidence-hunter, skeptic, big-picture connector, quiet but sharp, tends to oversimplify). Show this roster once before we begin.',
      ],
    },
  };

  const TEACHER_ROLES = {
    participant: 'Active participant: shares ideas and connections, asks occasional questions.',
    facilitator: 'Light facilitator: mostly listens, steps in to redirect or draw people out.',
    prober: 'Probing assessor: presses for evidence, reasoning, and precision (still conversational, not a quiz).',
  };

  const SCALES = {
    pomfret: {
      label: 'Pomfret 0–4 Conversancy scale',
      levels: [
        '0 — Not Yet Evident: Too little contribution, or contributions off-topic, to show understanding.',
        '1 — Needs Support: Significant gaps; relied heavily on others.',
        '2 — Developing Independent Proficiency: Partial understanding with major errors or omissions.',
        '3 — Practicing Skillfully: Sound understanding, meaningful contributions, and responsiveness to others.',
        '4 — Excelling Beyond the Standard: Deep insight, original connections, and contributions that advance the group\'s understanding.',
      ],
    },
    af: {
      label: 'A–F letter grade',
      levels: [
        'A — Excellent: Insightful, well-supported, and responsive; advances the discussion.',
        'B — Good: Accurate and supported, with meaningful engagement.',
        'C — Satisfactory: Basic understanding; limited evidence or depth.',
        'D — Weak: Significant gaps or errors; relied on others.',
        'F — Insufficient: Little evidence of understanding.',
      ],
    },
    tier: {
      label: 'S–F tier list',
      levels: [
        'S — Standout: Original, insightful contributions that shape the whole conversation.',
        'A — Strong: Accurate, well-supported, and responsive to others.',
        'B — Solid: Sound understanding with some depth.',
        'C — Getting there: Partial understanding; thin evidence.',
        'D — Shaky: Major gaps; relied heavily on others.',
        'F — Not yet: Too little to show understanding.',
      ],
    },
    custom: { label: 'my own rubric', levels: [] },
    none: { label: 'no score — feedback only', levels: [] },
  };

  // Used to suggest topics when the topics field is left blank.
  const PRESETS = {
    literature: { label: 'Literature', studying: 'book, story, poem, or play', topics: 'character motivation, conflict, key decisions, theme, narrative choices, and evidence from the text' },
    writing: { label: 'Writing & argument', studying: 'essay or writing assignment, and your current thesis', topics: 'thesis clarity, supporting evidence, counterarguments, organization, and reasoning' },
    rhetoric: { label: 'Rhetoric & media', studying: 'speech, article, ad, or media example', topics: 'ethos, pathos, logos, framing, audience, word choice, credibility, and bias' },
    history: { label: 'History & social studies', studying: 'period, event, or primary sources', topics: 'causation, context, multiple perspectives, sourcing, continuity and change, and significance' },
    science: { label: 'Science', studying: 'unit, phenomenon, or lab', topics: 'core concepts, models, evidence from data, experimental design, limitations, and real-world applications' },
    math: { label: 'Math', studying: 'unit, concept, or problem type', topics: 'reasoning behind methods, connections between representations, why a strategy works, common errors, and generalizing' },
    worldlang: { label: 'World language', studying: 'unit, theme, or text in the target language', topics: 'the unit\'s vocabulary and structures, cultural context, personal opinions, and comparisons' },
    arts: { label: 'Arts', studying: 'work, artist, movement, or your own piece', topics: 'technique, intent, context, interpretation, and critique' },
    other: { label: 'Other', studying: 'topic or unit', topics: '' },
  };

  const TOOLS = {
    claude: { label: 'Claude', voice: 'Claude\'s mobile app has a voice mode.' },
    chatgpt: { label: 'ChatGPT', voice: 'ChatGPT has Voice mode in its app and on the web.' },
    gemini: { label: 'Gemini', voice: 'Gemini Live supports spoken conversation in the app.' },
    other: { label: 'another AI chat assistant', voice: '' },
  };

  window.CoLabConversancy = { FORMATS, TEACHER_ROLES, SCALES, PRESETS, TOOLS };
})();
