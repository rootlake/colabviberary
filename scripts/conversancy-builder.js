// Conversancy Practice — UI wiring: reads the form, renders the prompt, handles copy.
// Depends on conversancy-data.js and conversancy-blocks.js (window.CoLabConversancy).
(function () {
  'use strict';

  const C = window.CoLabConversancy;
  const form = document.getElementById('cv-form');
  const preview = document.getElementById('prompt-preview');
  const copyStatus = document.getElementById('copy-status');
  const copyButtons = [document.getElementById('copy-btn'), document.getElementById('copy-btn-bottom')];
  const presetGroup = document.getElementById('preset-options');

  Object.entries(C.PRESETS).forEach(([value, p], i) => {
    const label = document.createElement('label');
    label.className = 'pb-option';
    label.innerHTML = `<input type="radio" name="preset" value="${value}"${i === 0 ? ' checked' : ''} /><span class="pb-option-body"><strong>${p.label}</strong></span>`;
    presetGroup.appendChild(label);
  });

  const radio = (name) => (form.querySelector(`input[name="${name}"]:checked`) || {}).value || '';
  const checked = (name) => !!form.querySelector(`input[name="${name}"]:checked`);
  const text = (id) => document.getElementById(id).value.trim();

  function readState() {
    return {
      level: text('cv-level'),
      subject: text('cv-subject'),
      preset: radio('preset'),
      focus: text('cv-focus'),
      topics: text('cv-topics'),
      format: radio('format'),
      teacherRole: radio('teacher-role'),
      names: text('cv-names'),
      length: radio('length'),
      scale: radio('scale'),
      customRubric: text('cv-rubric'),
      targetLang: checked('target-lang'),
      langDetails: text('cv-lang'),
      tool: radio('tool'),
      voice: checked('voice'),
      share: checked('share'),
    };
  }

  function syncConditionalFields(s) {
    document.getElementById('rubric-field').hidden = s.scale !== 'custom';
    document.getElementById('lang-field').hidden = !s.targetLang;
    document.getElementById('names-field').hidden = s.format === '1on1';
  }

  function render() {
    const s = readState();
    syncConditionalFields(s);
    preview.textContent = C.buildPrompt(s);
  }

  function selectPrompt() {
    const range = document.createRange();
    range.selectNodeContents(preview);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(preview.textContent);
      copyButtons.forEach((btn) => {
        btn.classList.add('is-copied');
        btn.textContent = 'Copied';
      });
      copyStatus.textContent = 'Prompt copied — paste it into your AI chat.';
      setTimeout(() => {
        copyButtons.forEach((btn) => {
          btn.classList.remove('is-copied');
          btn.textContent = 'Copy prompt';
        });
      }, 1800);
    } catch (err) {
      selectPrompt();
      copyStatus.textContent = 'Clipboard blocked — prompt selected; press ⌘C / Ctrl+C.';
    }
  }

  form.addEventListener('change', render);
  form.addEventListener('input', render);
  copyButtons.forEach((btn) => btn.addEventListener('click', copyPrompt));
  document.getElementById('select-all-btn').addEventListener('click', () => {
    selectPrompt();
    preview.focus();
    copyStatus.textContent = 'Selected — press ⌘C / Ctrl+C to copy.';
  });

  render();
})();
