// Conversancy Practice — assembles the prompt text from form state.
// Depends on conversancy-data.js (window.CoLabConversancy).
(function () {
  'use strict';

  const C = window.CoLabConversancy;
  const { FORMATS, TEACHER_ROLES, SCALES, PRESETS, TOOLS } = C;
  const WRAP = '(or say "wrap up")';

  function interviewQuestions(s, preset) {
    const q = [];
    if (!s.level) q.push('What grade or level are you in?');
    if (!s.subject) q.push('What subject and course is this for?');
    if (!s.focus) {
      q.push(`What ${preset.studying} have you been studying, and what ideas or questions has your class been discussing?`);
    } else {
      q.push('How far have you gotten — what have you covered so far? (I will not go beyond it.)');
    }
    if (!s.topics) {
      q.push(preset.topics
        ? `Propose 6–8 focus areas for the conversation (start from: ${preset.topics}) and let me add, cut, or change them.`
        : 'Propose 6–8 focus areas for the conversation based on my answers, and let me add, cut, or change them.');
    }
    if (s.scale === 'custom' && !s.customRubric) q.push('Paste the rubric or grading levels you want me to use.');
    if (s.targetLang && !s.langDetails) q.push('Which target language, and what proficiency level (e.g. novice, intermediate, advanced)?');
    return q;
  }

  function setupLines(s, preset) {
    const lines = [];
    if (s.level) lines.push('- Grade / level: ' + s.level);
    if (s.subject) lines.push('- Subject / course: ' + s.subject);
    if (s.focus) lines.push('- What I have been studying: ' + s.focus);
    if (s.topics) lines.push('- Focus areas: ' + s.topics);
    else if (preset.topics) lines.push('- Suggested focus areas (' + preset.label + '): ' + preset.topics);
    lines.push('- Format: ' + FORMATS[s.format].label);
    lines.push('- Teacher\'s role: ' + TEACHER_ROLES[s.teacherRole]);
    if (s.names && s.format !== '1on1') lines.push('- Use these names for simulated participants: ' + s.names);
    lines.push('- Length: about ' + s.length + ' minutes');
    if (s.targetLang) lines.push('- Language: hold the conversation in the target language' + (s.langDetails ? ' (' + s.langDetails + ')' : ''));
    return lines;
  }

  function rulesLines(s) {
    const r = [
      'This is a conversation, not an oral exam. Participants make statements, observations, and interpretations at least as often as they ask questions.',
      'Keep each contribution short and natural.',
      'Let simulated participants respond to one another, not only to me.',
      'Sometimes leave an interesting claim hanging so I decide whether to agree, disagree, extend it, or take the conversation somewhere new.',
      'Invite me in naturally if I have been quiet for a while; do not interrogate me.',
      'Never write my responses, hand me polished answers, or tell me what to say.',
      'Never invent quotations, sources, or data, and never go beyond what I have said I have studied (no spoilers past where I am).',
      'Do not evaluate, correct, or hint at "right answers" during the conversation.',
      'Wait for my response after each turn.',
      'End every simulated turn with: ' + WRAP,
      `Aim for about ${s.length} minutes. If I say "wrap up," stop immediately — even after only a few exchanges — and move to the evaluation.`,
    ];
    if (s.format === 'class') {
      r.unshift('Between my turns, 1–3 classmates may speak briefly; do not let everyone speak every round. Rotate voices, and bring quieter classmates back in over time.');
    } else {
      r.unshift('Only one simulated participant speaks per turn.');
    }
    if (s.format === '1on1') r.push('With just the two of us, the teacher should share genuine ideas and reactions so I am in a conversation, not a question-and-answer session.');
    if (s.targetLang) r.push('Speak only in the target language during the conversation, pitched at my level. Do not translate or correct me mid-conversation; if I am stuck, rephrase more simply.');
    if (s.voice) {
      r.push('VOICE MODE: I may be speaking out loud. Use plain spoken sentences — no bullet points, bold, headings, or emoji. Say the speaker\'s name first, then their words. Keep turns to one to three sentences.');
    }
    return r.map((line) => '- ' + line);
  }

  function evaluationLines(s) {
    const scale = SCALES[s.scale];
    const lines = [];
    if (s.scale === 'none') {
      lines.push('Do not give a score. Give feedback only:');
    } else {
      lines.push('Rate my performance on the ' + scale.label + ':');
      if (s.scale === 'custom') {
        lines.push(s.customRubric || '(use the rubric I paste during the interview)');
      } else {
        scale.levels.forEach((l) => lines.push(l));
      }
      lines.push('');
      lines.push('Then give:');
      lines.push('- A provisional rating, clearly labeled as practice, not an official grade.');
    }
    lines.push('- Specific evidence quoted or paraphrased from MY contributions only (not the simulated participants\').');
    lines.push('- One strength and one actionable suggestion for next time.');
    if (s.format === 'class' || s.format === 'group') lines.push('- A note on how I contributed to the group: building on others, drawing people in, moving the discussion forward.');
    if (s.targetLang) lines.push('- In English: one note on my language use (accuracy, range, or fluency) alongside the content feedback.');
    lines.push('- If the conversation was too short for a confident rating, say so.');
    return lines;
  }

  function shareLines() {
    return [
      'SHARE WITH MY TEACHER',
      'After the evaluation, give a short summary I can copy to my teacher: topic, format, approximate number of exchanges, rating (if any), two or three key moments from my contributions, and my next step. Include no personal information.',
    ];
  }

  function buildPrompt(s) {
    const preset = PRESETS[s.preset] || PRESETS.other;
    const tool = TOOLS[s.tool];
    const questions = interviewQuestions(s, preset);
    const parts = [];

    parts.push('ROLE');
    parts.push('You are running a practice CONVERSANCY for a student: a natural, discussion-based assessment where I show what I understand by talking about it without notes. This is practice, not an official grade.');
    parts.push('Do not ask for my name or any personal information.');
    parts.push('');

    parts.push('SETUP');
    setupLines(s, preset).forEach((l) => parts.push(l));
    if (s.voice && tool.voice) parts.push('- ' + tool.voice + ' I will paste this prompt as text first, then may switch to voice.');
    parts.push('');

    parts.push('STEP 1 — QUICK INTERVIEW');
    parts.push('Ask me these one at a time, waiting for each answer:');
    questions.forEach((q, i) => parts.push(`${i + 1}. ${q}`));
    parts.push('Then show a short SETUP CARD (everything above plus my answers) and ask "Ready to begin?" Do not start until I say yes. If I say "change ___," update the card.');
    parts.push('');

    parts.push('STEP 2 — THE CONVERSATION');
    parts.push('Simulate a ' + FORMATS[s.format].label + '. Participants:');
    FORMATS[s.format].cast.forEach((c) => parts.push('- ' + c));
    parts.push('- Me: a student practicing ' + (s.targetLang ? 'a conversation in the target language' : 'a natural discussion') + ' without notes.');
    parts.push('');
    parts.push('Conversation rules:');
    rulesLines(s).forEach((l) => parts.push(l));
    parts.push('');

    parts.push('STEP 3 — EVALUATION');
    evaluationLines(s).forEach((l) => parts.push(l));
    parts.push('');

    if (s.share) {
      shareLines().forEach((l) => parts.push(l));
      parts.push('');
    }

    parts.push('Begin with interview question 1.');
    return parts.join('\n');
  }

  C.buildPrompt = buildPrompt;
})();
