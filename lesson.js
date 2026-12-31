/* درس تصویری قدم‌به‌قدم و تشویق پیشرفت */
(() => {
const make = (tag, text = '', props = {}) => Object.assign(document.createElement(tag), {textContent: text}, props);
const f = n => fa(n);
const sum = (n, x) => Array(n).fill(f(x)).join(' + ');
const WAY = {
  1: b => `یک بشقاب داریم، پس همان ${f(b)} تا است.`,
  2: b => `دو برابر یعنی دو بار همان عدد: ${sum(2, b)} = ${f(2 * b)}`,
  3: b => `اول دو بشقاب: ${f(2 * b)}. حالا یک بشقاب دیگر: ${f(2 * b)} + ${f(b)} = ${f(3 * b)}`,
  4: b => `اول دو بشقاب: ${f(2 * b)}. دو بشقاب دیگر هم همین‌قدر: ${f(2 * b)} + ${f(2 * b)} = ${f(4 * b)}`,
  5: b => `${f(b)} تا ${f(5)}تا بشمار: ${Array.from({length: b}, (_, i) => f(5 * i + 5)).join('، ')}`,
  6: b => `پنج بشقاب ${f(5 * b)} تا است، یک بشقاب دیگر: ${f(5 * b)} + ${f(b)} = ${f(6 * b)}`,
  7: b => `پنج بشقاب ${f(5 * b)} و دو بشقاب ${f(2 * b)}: ${f(5 * b)} + ${f(2 * b)} = ${f(7 * b)}`,
  8: b => `چهار بشقاب ${f(4 * b)} تا است. چهار بشقاب دیگر هم: ${sum(2, 4 * b)} = ${f(8 * b)}`,
  9: b => `ده بشقاب ${f(10 * b)} تا است. یک بشقاب را بردار: ${f(10 * b)} − ${f(b)} = ${f(9 * b)}`,
  10: b => `${f(b)} تا دسته‌ی ده‌تایی: ${f(10 * b)}`,
  11: b => `ده بشقاب ${f(10 * b)} و یک بشقاب ${f(b)}: ${f(10 * b)} + ${f(b)} = ${f(11 * b)}`,
  12: b => `ده بشقاب ${f(10 * b)} و دو بشقاب ${f(2 * b)}: ${f(10 * b)} + ${f(2 * b)} = ${f(12 * b)}`
};
Object.assign(TIPS, {2: 'دو برابر یعنی همان عدد را دو بار جمع کن.', 3: 'دو بار جمع کن، بعد یک بار دیگر.', 4: 'دو برابرش را دو بار با هم جمع کن.', 8: 'چهار برابرش را دو بار با هم جمع کن.'});

const dlg = make('dialog', '', {className: 'lesson'});
dlg.setAttribute('aria-label', 'درس ضرب');
const pick = (label, value) => { const s = make('select', '', {ariaLabel: label}); N.forEach(n => s.add(new Option(f(n), n))); s.value = value; return s; };
const A = pick('عدد اول', 2), B = pick('عدد دوم', 4);
const head = make('h2'), plates = make('div', '', {className: 'plates'}), say = make('p'), next = make('button', '', {className: 'main'});
say.setAttribute('aria-live', 'polite');
const row = make('p', '', {dir: 'ltr'}); row.append(A, ' × ', B);
dlg.append(make('button', '✕ بستن', {onclick: () => dlg.close()}), row, head, plates, say, next);
document.body.append(dlg);
let step;
function begin() {
  step = 0; plates.replaceChildren();
  const a = +A.value, b = +B.value;
  head.textContent = `${f(a)} بشقاب، در هر بشقاب ${f(b)} سیب`;
  say.textContent = 'دکمه را بزن تا بشقاب‌ها را یکی‌یکی بچینیم.';
  next.textContent = '🍎 یک بشقاب بگذار';
}
next.onclick = () => {
  const a = +A.value, b = +B.value;
  if (step < a) {
    step++;
    plates.append(make('span', '🍎'.repeat(b)));
    say.textContent = `${f(step)} بشقاب شد ${f(step * b)} سیب`;
    if (step === a) next.textContent = '💡 راه آسان را نشانم بده';
  } else if (step === a) {
    step++;
    say.textContent = `${WAY[a](b)}　✅ پس ${f(a)} ضربدر ${f(b)} می‌شود ${f(a * b)}`;
    next.textContent = '🔁 دوباره';
  } else begin();
};
A.onchange = B.onchange = begin;
const open = (a, b) => { A.value = a; B.value = b; begin(); dlg.showModal(); };

const learn = make('button', '📖 یادم بده', {onclick: () => open(Math.max(2, ORDER.find(t => pct(t) < .8) || 12), 4)});
$('smart').after(' ', learn);
const show = make('button', '📖 با تصویر نشانم بده', {hidden: true});
$('next').before(show, ' ');

/* تشویق: هر ضرب تازه و هر گیاه کامل */
const check0 = check;
check = v => {
  if (locked) return;
  const [a, b] = cur.split('x').map(Number), key = cur, was = fact(key).l, plant = pct(a);
  check0(v);
  const now = fact(key).l, wrong = v !== goal;
  show.hidden = !wrong; show.onclick = () => open(a, b);
  if (was < 2 && now >= 2) { $('msg').textContent += ' 🌟 یک ضرب تازه یاد گرفتی!'; burst(innerWidth / 2, innerHeight / 3, 30, 220); }
  if (plant < .8 && pct(a) >= .8) $('msg').textContent += ` 🎉 گیاه ضرب ${f(a)} رشد کرد!`;
};
const ask0 = ask;
ask = () => { show.hidden = true; ask0(); };
$('next').onclick = () => ask();

const label = make('p'), bar = make('div', '', {className: 'bar'}), fill = make('i');
bar.append(fill); learn.after(label, bar);
const garden0 = garden;
garden = () => {
  garden0();
  const known = Object.values(S.f).filter(x => x.l >= 2).length;
  label.textContent = known ? `🏅 آفرین! تا حالا ${f(known)} ضرب را بلدی.` : '🌱 اولین ضربت را یاد بگیر!';
  fill.style.width = known / 144 * 100 + '%';
};
view('garden');
})();
