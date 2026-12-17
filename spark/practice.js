// Standalone quizzes only. The hosted assessment has its own server-side session.
(() => {
  const key = 'internspark.quiz.v2.' + document.currentScript.dataset.track;
  const limit = 20 * 60 * 1000;
  const byId = id => document.getElementById(id);
  const form = byId('quizForm');
  const submit = form.querySelector('button');
  const modal = new bootstrap.Modal(byId('resultModal'), {backdrop:'static',keyboard:false});
  let draft, finished = false;
  try { draft = JSON.parse(sessionStorage.getItem(key)); } catch {}
  const now = Date.now();
  if (!draft || !Number.isFinite(draft.start) || draft.start > now ||
      draft.count !== questions.length || !Array.isArray(draft.answers)) {
    draft = {start:now, count:questions.length, answers:[]};
  }
  function save() {
    try { sessionStorage.setItem(key, JSON.stringify(draft)); } catch {}
  }
  const inputs = [...form.querySelectorAll('input[type=radio]')];
  function restore() {
    for (const radio of inputs) radio.checked = draft.answers[Number(radio.name.slice(1))] === Number(radio.value);
  }
  restore();
  window.addEventListener('pageshow', restore);
  save();
  form.addEventListener('change', event => {
    const input = event.target;
    if (finished || input.type !== 'radio') return;
    if (Date.now() >= draft.start + limit) { restore(); finish(); return; }
    draft.answers[Number(input.name.slice(1))] = Number(input.value);
    save();
  });
  function finish() {
    if (finished) return modal.show();
    finished = true;
    clearInterval(timer);
    try { sessionStorage.removeItem(key); } catch {}
    const score = questions.reduce((n,q,i) => n + Number(draft.answers[i] === q.answer), 0);
    const passed = score >= Math.ceil(questions.length * 0.6);
    byId('modalScore').textContent = score + ' / ' + questions.length;
    byId('modalResultMsg').textContent = passed ? 'Congratulations! You passed.' : 'You did not pass. You can retry the assessment.';
    byId('modalCertificateBtn').classList.toggle('d-none', !passed);
    byId('retryBtn').classList.toggle('d-none', passed);
    inputs.forEach(radio => radio.disabled = true);
    submit.textContent = 'View result';
    modal.show();
  }
  function tick() {
    const remaining = Math.max(0, Math.ceil((draft.start + limit - Date.now()) / 1000));
    byId('time').textContent = Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2,'0');
    if (!remaining) finish();
  }
  submit.addEventListener('click', finish);
  form.addEventListener('submit', event => {event.preventDefault();finish();});
  const timer = setInterval(tick, 500);
  tick();
})();
