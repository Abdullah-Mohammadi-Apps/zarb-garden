/* قفل والدین، پشتیبان، مرور فاصله‌دار، آیکن‌ها و جدول بزرگ */
(() => {
const DAY = 864e5, GAPS = [1, 3, 7, 14, 30];
const make = (tag, text, props = {}) => Object.assign(document.createElement(tag), {textContent: text}, props);
const latin = s => s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));

/* ۱. مرور فاصله‌دار: ۱، ۳، ۷، ۱۴ و ۳۰ روز */
const check0 = check;
check = v => {
  if (locked) return;
  const key = cur, before = fact(key);
  check0(v);
  const f = S.f[key];
  if (v !== goal) { f.r = 0; f.due = Date.now(); }
  else if (f.l >= 2 && (!before.due || before.due <= Date.now())) {
    f.r = Math.min(GAPS.length, (before.r || 0) + 1);
    f.due = Date.now() + GAPS[f.r - 1] * DAY;
  }
  save();
};
const dueList = () => Object.keys(S.f).filter(k => S.f[k].due <= Date.now()).sort((a, b) => S.f[a].due - S.f[b].due);
const smart0 = smart;
$('smart').onclick = () => {
  const due = dueList().slice(0, 7);
  if (!due.length) return smart0();
  const t = ORDER.find(t => pct(t) < .8) || 12;
  mix(N.map(n => t + 'x' + n)).forEach(k => { if (due.length < 10 && !due.includes(k)) due.push(k); });
  start(mix(due));
};

/* ۲. اشتباه‌های بازی‌ها هم در گزارش ثبت می‌شوند */
const quiz0 = quiz;
quiz = done => {
  quiz0(done);
  const key = latin($('gm').textContent).match(/\d+/g).slice(0, 2).map(Number).join('x');
  $('arena').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    if (!b.classList.contains('b')) return;
    const f = fact(key);
    S.f[key] = {...f, l: Math.min(f.l, 1), w: f.w + 1, seen: f.seen + 1, r: 0, due: Date.now()};
    save();
  }));
};

/* ۳. آیکن‌های یک‌دست SVG */
const svg = body => `<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">${body}</svg>`;
const leaves = '<path d="M16 30V14" stroke="#2e7d32" stroke-width="3"/><path d="M16 20Q4 20 5 10Q16 10 16 20ZM16 16Q28 16 27 6Q16 6 16 16Z" fill="#5fbf45"/>';
const PLANTS = {
  '🔒': svg('<rect x="6" y="14" width="20" height="15" rx="4" fill="#a98252"/><path d="M10 14V10a6 6 0 0112 0v4" fill="none" stroke="#a98252" stroke-width="3"/><circle cx="16" cy="21" r="2.5" fill="#fff"/>'),
  '🌱': svg(leaves),
  '🌿': svg(leaves + '<circle cx="16" cy="9" r="5" fill="#8fd96b"/>'),
  '🌷': svg(leaves + '<path d="M9 3l4 4 3-5 3 5 4-4v7a7 7 0 01-14 0z" fill="#f0508c"/>'),
  '🌳': svg('<path d="M13 30V18h6v12z" fill="#8a5024"/><circle cx="16" cy="12" r="11" fill="#3f9b35"/><g fill="#ffc927"><circle cx="11" cy="9" r="2.5"/><circle cx="21" cy="12" r="2.5"/><circle cx="14" cy="17" r="2.5"/></g>')
};
const NAV = {
  garden: ['باغ', svg(leaves)],
  games: ['بازی‌ها', svg('<rect x="3" y="9" width="26" height="16" rx="8" fill="#8b4fd8"/><path d="M11 13v8M7 17h8" stroke="#fff" stroke-width="3"/><circle cx="22" cy="17" r="3" fill="#ffc927"/>')],
  map: ['نقشه', svg('<path d="M3 7l8-3 10 3 8-3v21l-8 3-10-3-8 3z" fill="#4aa3e8"/><path d="M11 4v21M21 7v21" stroke="#fff" stroke-width="2"/>')],
  friend: ['دوست من', svg('<path d="M4 4l8 6h8l8-6-2 15-10 10L6 19z" fill="#f28a2e"/><g fill="#3b2412"><circle cx="11" cy="16" r="2"/><circle cx="21" cy="16" r="2"/><circle cx="16" cy="24" r="2.5"/></g>')],
  parent: ['والدین', svg('<circle cx="11" cy="9" r="6" fill="#2e7d32"/><path d="M1 29a10 10 0 0120 0z" fill="#2e7d32"/><circle cx="23" cy="15" r="4.5" fill="#f0508c"/><path d="M15 29a8 8 0 0116 0z" fill="#f0508c"/>')]
};
document.querySelectorAll('nav button').forEach(b => { const [label, icon] = NAV[b.dataset.v]; b.innerHTML = icon + `<span>${label}</span>`; });

const hint = make('p', '');
$('hello').after(hint);
const garden0 = garden;
garden = () => {
  garden0();
  $('path').querySelectorAll('button > span').forEach(s => s.innerHTML = PLANTS[s.textContent] || s.textContent);
  const due = dueList().length;
  hint.textContent = !S.stars ? '👇 دکمه‌ی سبز را بزن تا شروع کنیم!' : due ? `🔁 ${fa(due)} ضرب منتظر مرور است.` : '';
};

/* جایزه‌های بیشتر */
const friend0 = friend;
friend = () => {
  friend0();
  [['🌸', 180], ['🎀', 250], ['🚲', 350], ['🪁', 500]].forEach(([i, n]) => $('shop').append(
    make('button', `${i} ${fa(n)}⭐`, {disabled: S.stars < n, onclick: () => { S.wear = i; save(); friend(); }})));
  $('pet').innerHTML = NAV.friend[1];
  $('pet').append(make('span', S.wear || ''));
};

/* جدول بزرگ در نقشه */
const sel = make('select', '', {ariaLabel: 'جدول بزرگ'}), big = make('div', '', {className: 'bigt'});
sel.add(new Option('🔍 جدول بزرگ را انتخاب کن', 0));
N.forEach(t => sel.add(new Option('ضرب ' + fa(t), t)));
$('map').before(sel, big);
const draw = () => big.replaceChildren(...(+sel.value ? N : []).map(n => {
  const cell = $('map').children[+sel.value * 13 + n];
  return make('button', `${fa(+sel.value)} × ${fa(n)} = ${fa(sel.value * n)}`, {className: cell.className, dir: 'ltr', onclick: () => { cell.click(); $('eq').scrollIntoView({block: 'center'}); }});
}));
sel.onchange = draw;

/* قفل بخش والدین */
const panel = $('vparent'), gate = make('div', '', {className: 'card'});
const q = make('p', ''), inp = make('input', '', {inputMode: 'numeric', ariaLabel: 'جواب'}), msg = make('p', '');
let answer;
const lock = () => {
  const a = 12 + Math.floor(Math.random() * 18), b = 12 + Math.floor(Math.random() * 18);
  answer = a * b; inp.value = ''; msg.textContent = '';
  q.textContent = `برای ورود بزرگ‌ترها: ${fa(a)} × ${fa(b)} چند می‌شود؟`;
  panel.classList.add('locked');
};
const unlock = () => {
  if (+latin(inp.value.trim()) === answer) panel.classList.remove('locked');
  else { lock(); msg.textContent = 'درست نبود. سؤال تازه:'; }
};
inp.onkeydown = e => { if (e.key === 'Enter') unlock(); };
gate.id = 'gate';
gate.append(make('h2', '🔐 بخش والدین'), q, inp, ' ', make('button', 'ورود', {onclick: unlock}), msg);
panel.prepend(gate);

/* پشتیبان‌گیری */
const note = make('p', ''), file = make('input', '', {type: 'file', accept: '.json', hidden: true});
const exportData = () => {
  const data = {};
  Object.keys(localStorage).filter(k => /^bagh-(p|zarb-v1\d*)$/.test(k)).forEach(k => data[k] = localStorage.getItem(k));
  const url = URL.createObjectURL(new Blob([JSON.stringify({app: 'bagh-zarb', data})], {type: 'application/json'}));
  make('a', '', {href: url, download: 'bagh-zarb-backup.json'}).click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  note.textContent = 'فایل پشتیبان در بخش دانلودهای گوشی ذخیره می‌شود.';
};
file.onchange = async () => {
  try {
    const {app, data} = JSON.parse(await file.files[0].text());
    const items = Object.entries(data);
    const valid = app === 'bagh-zarb' && items.length && items.every(([k, v]) => {
      const o = JSON.parse(v);
      if (k === 'bagh-p') return Array.isArray(o.n) && o.n.every(n => typeof n === 'string') && Number.isInteger(o.c);
      return /^bagh-zarb-v1\d*$/.test(k) && o && typeof o.f === 'object' && typeof o.stars === 'number';
    });
    if (!valid) throw new Error('invalid backup');
    note.replaceChildren('پیشرفت فعلی با فایل جایگزین می‌شود. ', make('button', 'بله، بازیابی کن', {onclick: () => {
      try { items.forEach(([k, v]) => localStorage.setItem(k, v)); location.reload(); }
      catch (e) { note.textContent = 'بازیابی انجام نشد.'; }
    }}));
  } catch (e) { note.textContent = 'این فایل پشتیبان معتبر نیست.'; }
  file.value = '';
};
panel.querySelector('.card:not(#gate)').append(
  make('button', '💾 ذخیره‌ی پشتیبان', {onclick: exportData}), ' ',
  make('button', '📂 بازیابی پشتیبان', {onclick: () => file.click()}), file, note);

const view1 = view;
view = v => { if (v === 'parent') lock(); view1(v); if (v === 'map') draw(); };
view('garden');
})();
