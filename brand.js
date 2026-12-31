/* لوگو، صفحه‌ی آغاز و خوش‌آمد. به داده‌های پیشرفت کودک دست نمی‌زند. */
(() => {
  const DIR = 'public/images/brand/';
  const img = (file, cls, size, alt) => Object.assign(new Image(size, size), {src: DIR + file, className: cls, alt});

  const title = document.querySelector('h1');
  title.replaceChildren(img('mark-96.png', '', 44, ''), 'باغ ضرب');
  document.getElementById('vgarden').prepend(img('logo-720.webp', 'brand-home', 720, 'لوگوی باغ ضرب'));
  document.querySelector('#vparent .card').prepend(img('logo-720.webp', 'brand-parent', 96, ''));

  const splash = document.getElementById('splash');
  const enter = document.getElementById('enter');
  const page = document.querySelector('main');
  const close = () => { splash.classList.add('done'); page.inert = false; };
  let seen = false;
  try { seen = !!localStorage.getItem('bagh-welcome'); } catch (e) {}
  page.inert = true;
  const ready = () => {
    splash.querySelector('.load').hidden = true;
    if (seen) return setTimeout(close, 700);
    enter.hidden = false;
    enter.focus();
  };
  enter.onclick = () => {
    try { localStorage.setItem('bagh-welcome', '1'); } catch (e) {}
    close();
  };
  const logo = splash.querySelector('img');
  if (logo.complete) ready(); else logo.onload = logo.onerror = ready;
})();

/* حالت آفلاین */
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('offline mode unavailable', e));
}
