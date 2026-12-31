/* باغ ضرب — تصویرسازی SVG. هر تابع یک جزء مستقل و قابل استفاده‌ی مجدد است. */
(() => {
  const many = (list, fn) => list.map(fn).join('');
  const grad = (id, ...colors) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${many(colors, (c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`)}</linearGradient>`;

  // باغچه‌ی گل‌ها: هر گل یک تابع مستقل است
  const ring = (n, rx, ry, fill, off = 0) => many([...Array(n).keys()], i =>
    `<g transform="rotate(${i * 360 / n + off})"><ellipse cy="${-ry}" rx="${rx}" ry="${ry}" fill="url(#${fill})"/><path d="M0-4V${-ry * 1.6}" stroke="#fff" stroke-width=".6" opacity=".5"/></g>`);
  const leaf = (y, dir) => `<g transform="translate(0 ${y}) scale(${dir} 1)"><path d="M0 0Q14-18 32-12Q24 8 0 0Z" fill="url(#bzLeaf)"/><path d="M0 0Q14-8 28-11" fill="none" stroke="#d6ffd9" stroke-width=".8"/></g>`;
  const face = `<g fill="#4a2a1a"><circle cx="-4" cy="-2" r="1.6"/><circle cx="4" cy="-2" r="1.6"/></g><path d="M-4 3q4 4 8 0" fill="none" stroke="#4a2a1a" stroke-width="1.3" stroke-linecap="round"/><g fill="#ff7f9f" opacity=".7"><circle cx="-7" cy="2" r="2"/><circle cx="7" cy="2" r="2"/></g>`;
  const heads = {
    sun: ring(16, 5, 16, 'bzSun') + ring(16, 3.5, 12, 'bzSun', 11) + `<circle r="11" fill="#a86b32"/><circle r="9" fill="none" stroke="#6e4020" stroke-width="2" stroke-dasharray="1 2.500"/>` + face,
    daisy: ring(18, 3.2, 13, 'bzWhite') + `<circle r="8" fill="#ffc83d"/>` + face,
    rose: ring(7, 10, 10, 'bzRose') + ring(5, 7.500, 7, 'bzRose', 36) + `<circle r="7" fill="#e8487a"/><path d="M-4 1C-5-6 6-6 4 1S-3 4-1-1S3-1 1 1" fill="none" stroke="#ffd0de" stroke-width="1.3"/>`,
    tulip: `<path d="M-14-14Q-19 12 0 14Q19 12 14-14L7-5L0-20L-7-5Z" fill="url(#bzTulip)"/><path d="M0-19Q-12-2 0 13Q12-2 0-19Z" fill="#fff" opacity=".25"/>`
  };
  const bloom = ([kind, x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="bz-sway" style="animation-delay:-${i * .6}s"><path d="M0 0Q-5 30 0 ${(150 - y) / s}" fill="none" stroke="#2f8f5b" stroke-width="4"/>${leaf(38, 1)}${leaf(52, -1)}${heads[kind]}</g></g>`;
  const bed = `<svg class="bz-bed" viewBox="0 0 400 150" aria-hidden="true"><defs>${grad('bzSun', '#fff07a', '#ff9f1c')}${grad('bzWhite', '#ffffff', '#d9dcff')}${grad('bzRose', '#ffa6c1', '#d6336c')}${grad('bzTulip', '#ff9a76', '#c9265f')}${grad('bzLeaf', '#8ee07a', '#1f7a55')}</defs>
    ${many([['daisy', 28, 80, .9], ['rose', 82, 62, 1], ['tulip', 134, 82, 1], ['sun', 200, 45, 1.25], ['tulip', 264, 84, .95], ['rose', 318, 60, 1.05], ['daisy', 372, 78, .95]], (f, i) => bloom(f, i))}
    <path d="M0 150V132Q50 118 100 134T200 132T300 134T400 130V150Z" fill="url(#bzLeaf)"/></svg>`;
  document.getElementById('vgarden')?.insertAdjacentHTML('beforeend', bed);
})();
