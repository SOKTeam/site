// The home page, client side: the wall, the five libraries, the candidates,
// the live sorting, the server's log and the questions. Texts come from the
// page (#home-data), in its language.
{
  const { T, WORDS, SEASON } = JSON.parse(document.getElementById('home-data').textContent);
  const params = new URLSearchParams(location.search);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SQ = new Set(['ram', 'ram10', 'queen', 'queen2', 'wembley']);
  const src = (k) => '/covers/' + k + '.webp';
  const img = (k) => '<img src="' + src(k) + '" alt=""' + (SQ.has(k) ? ' class="sq"' : '') + '>';
  document.querySelectorAll('img[data-img]').forEach((el) => { el.src = src(el.dataset.img); });
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // 1. The wall: one shelf per library, already sorted. Each cover knows its file.
  const SHELVES = [
    { word: WORDS[0], dir: '/media/Movies/', t: 150, k: [
      ['inception', 'Inception (2010).mkv', 'Inception.2010.1080p.BluRay.x264-SPARKS.mkv'], ['alien', 'Alien (1979).mkv', 'Alien.mkv'],
      ['amelie', 'Amélie (2001).mkv', 'Le.Fabuleux.Destin.d.Amelie.Poulain.2001.FRENCH.1080p.BluRay.mkv'], ['matrix', 'The Matrix (1999).mkv', 'The.Matrix.1999.REMASTERED.2160p.UHD.BluRay.x265.mkv'],
      ['oppenheimer', 'Oppenheimer (2023).mkv', 'Oppenheimer.2023.IMAX.2160p.HDR.mkv'], ['spirited', 'Spirited Away (2001).mkv', 'Spirited.Away.2001.JAPANESE.1080p.BluRay.mkv'],
      ['bladerunner', 'Blade Runner 2049 (2017).mkv', 'Blade.Runner.2049.2017.1080p.BluRay.DTS.x264.mkv'], ['romulus', 'Alien Romulus (2024).mkv', 'Alien.Romulus.2024.2160p.WEB-DL.mkv'],
      ['dune2', 'Dune Part Two (2024).mkv', 'Dune.Part.Two.2024.MULTI.1080p.WEB.H264.mkv'], ['reloaded', 'The Matrix Reloaded (2003).mkv', 'The.Matrix.Reloaded.2003.1080p.BluRay.mkv'],
      ['covenant', 'Alien Covenant (2017).mkv', 'alien_covenant_2017_720p.mkv'], ['resurrections', 'The Matrix Resurrections (2021).mkv', 'Matrix.4.2021.MULTI.2160p.mkv'],
      ['alien3', 'Alien³ (1992).mkv', 'Alien.3.1992.Assembly.Cut.1080p.mkv']] },
    { word: WORDS[1], dir: '/media/TV Shows/', t: 130, back: 1, k: [
      ['breakingbad', 'Breaking Bad/' + SEASON + ' 1/Breaking Bad S01E01 Pilot.mkv', 'Breaking.Bad.S01E01.Pilot.1080p.mkv'], ['dark', 'Dark/' + SEASON + ' 1/Dark S01E01 Secrets.mkv', 'Dark.S01E01.MULTI.1080p.NF.WEB-DL.mkv'],
      ['office', 'The Office/' + SEASON + ' 2/The Office S02E01 The Dundies.mkv', 'The.Office.S02E01.720p.WEB.mkv'], ['darkangel', 'Dark Angel/' + SEASON + ' 1/Dark Angel S01E01 Pilot.avi', 'Dark.Angel.S01E01.DVDRip.XviD.avi'],
      ['officeuk', 'The Office (UK)/' + SEASON + ' 1/The Office (UK) S01E01 Downsize.avi', 'The.Office.UK.S01E01.DVDRip.avi']] },
    { word: WORDS[2], dir: '/media/Music/', t: 120, k: [
      ['ram', 'Daft Punk - Random Access Memories/08 - Get Lucky.flac', 'Daft Punk - Random Access Memories/08 - Get Lucky.flac'],
      ['queen2', 'Queen - A Night at the Opera/11 - Bohemian Rhapsody.flac', 'Queen - A Night At The Opera (1975) [FLAC]/11. Bohemian Rhapsody.flac'],
      ['ram10', 'Daft Punk - Random Access Memories (10th Anniversary Edition)/01 - Give Life Back to Music.flac', 'RAM 10th Anniversary/01 give life back to music.flac'],
      ['wembley', 'Queen - Live at Wembley Stadium/01 - One Vision.flac', 'Queen.Live.At.Wembley.86.FLAC/101-one_vision.flac'],
      ['queen', 'Queen - Bohemian Rhapsody/01 - Bohemian Rhapsody.mp3', 'Queen - Bohemian Rhapsody.mp3']] },
    { word: WORDS[3], dir: '/media/Books/', t: 140, back: 1, k: [
      ['dunebook', 'Frank Herbert/Frank Herbert - Dune (1965).epub', 'Frank Herbert - Dune.epub'], ['orwell', 'George Orwell/George Orwell - Nineteen Eighty-Four (1949).epub', '1984 - Orwell.epub'],
      ['petitprince', 'Antoine de Saint-Exupéry/Antoine de Saint-Exupéry - Le Petit Prince (1943).epub', 'Antoine de Saint-Exupery - Le Petit Prince.epub'],
      ['messiah', 'Frank Herbert/Frank Herbert - Dune Messiah (1969).epub', 'dune_messiah.epub'], ['animalfarm', 'George Orwell/George Orwell - Animal Farm (1945).epub', 'animal-farm.epub'],
      ['children', 'Frank Herbert/Frank Herbert - Children of Dune (1976).epub', 'Children.of.Dune.Frank.Herbert.epub']] },
    { word: WORDS[4], dir: '/media/Games/', t: 110, k: [
      ['pokemon', 'Game Boy Advance/Pokémon Emerald Version (USA).gba', 'Pokemon - Emerald Version (USA).gba'], ['mario', 'Super Nintendo/Super Mario World (USA).smc', 'Super Mario World (U) [!].smc'],
      ['zelda', 'Nintendo 64/The Legend of Zelda Ocarina of Time (USA).z64', 'The Legend of Zelda - Ocarina of Time (USA).z64']] },
  ];
  const wall = document.getElementById('wall');
  const mode = params.get('open') || 'c';
  // Each row repeats its covers until it is wide enough, then once more for the loop.
  wall.innerHTML = SHELVES.map((sh, si) => {
    const reps = Math.max(2, Math.ceil(22 / sh.k.length));
    const half = Array.from({ length: reps }, () => sh.k.map(([k], ci) => img(k).replace('<img ', '<img data-s="' + si + '" data-c="' + ci + '" '))).flat().join('');
    return '<div class="shelf"><div class="lbl"><b>' + sh.word + '<sup>' + sh.k.length + '</sup></b><span>' + sh.dir + '</span></div>' +
      '<div class="track"><div class="row' + (sh.back ? ' back' : '') + '" style="--t:' + sh.t + 's" aria-hidden="true">' + half + half + '</div></div></div>';
  }).join('');

  // B: hovering a cover shows its file, before and after.
  const tip = document.getElementById('tip');
  let mixing = false;
  wall.addEventListener('mouseover', (e) => {
    const el = e.target.closest('img[data-s]');
    if (!el || mixing) return;
    const sh = SHELVES[el.dataset.s], [, neu, old] = sh.k[el.dataset.c];
    tip.innerHTML = '<div><span class="d">' + esc(sh.dir) + '</span><span class="n">' + esc(neu) + '</span></div><div class="w">' + T.was + ' ' + esc(old) + '</div>';
    const r = el.getBoundingClientRect();
    tip.classList.add('on');
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    const x = Math.max(12, Math.min(innerWidth - tw - 12, r.left + r.width / 2 - tw / 2));
    const y = r.bottom + 10 + th > innerHeight ? r.top - th - 10 : r.bottom + 10;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  });
  wall.addEventListener('mouseout', (e) => { if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('img[data-s]')) tip.classList.remove('on'); });
  addEventListener('scroll', () => tip.classList.remove('on'), { passive: true });

  // C: the wall starts mixed; the first scroll puts every cover on its shelf,
  // then the shelves drift. Scrolling back up mixes it again, from wherever
  // the shelves have drifted to (their animation is paused while mixed).
  if (mode === 'c' && !still) {
    mixing = true;
    wall.classList.add('mixing');
    const labels = [...wall.querySelectorAll('.lbl')];
    let moves = [];
    const seeded = (n) => { let a = 7; return () => (a = (a * 9301 + 49297) % 233280) / 233280; };
    function measure() {
      const wb = wall.getBoundingClientRect();
      const slots = [];
      wall.querySelectorAll('img[data-s]').forEach((el) => {
        el.style.transform = '';
        const r = el.getBoundingClientRect();
        if (r.left > wb.right + 40) return;
        slots.push({ el, x: r.left - wb.left, y: r.top - wb.top, w: r.width, h: r.height });
      });
      const rand = seeded();
      const order = slots.map((_, i) => i).sort(() => rand() - 0.5);
      // The same cover never twice within three places on a shelf: swap with a
      // later place that fits. at[j] = the cover that lands on place j.
      const at = []; order.forEach((j, i) => { at[j] = i; });
      const key = (i) => slots[i].el.dataset.s + '-' + slots[i].el.dataset.c;
      const sameRow = (j, m) => m >= 0 && m < slots.length && Math.abs(slots[j].y - slots[m].y) < 4;
      const clash = (j, i) => [-3, -2, -1, 1, 2, 3].some((d) => sameRow(j, j + d) && key(at[j + d]) === key(i));
      for (let j = 0; j < slots.length; j++) {
        if (!clash(j, at[j])) continue;
        for (let m = 0; m < slots.length; m++) {
          if (m === j) continue;
          const a = at[j], b = at[m];
          at[j] = b; at[m] = a;
          if (!clash(j, b) && !clash(m, a)) break;
          at[j] = a; at[m] = b;
        }
      }
      at.forEach((i, j) => { order[i] = j; });
      moves = slots.map((sl, i) => {
        const t = slots[order[i]];
        const k = Math.min(1, t.w / sl.w, t.h / sl.h);
        return { el: sl.el, dx: t.x - sl.x + (t.w - sl.w * k) / 2, dy: t.y - sl.y + (t.h - sl.h * k) / 2, k, r: rand() };
      });
    }
    function sortWall(p) {
      moves.forEach((m) => {
        const q = ease(clamp((p - m.r * 0.25) / 0.75));
        m.el.style.transform = q >= 1 ? '' : 'translate(' + m.dx * (1 - q) + 'px,' + m.dy * (1 - q) + 'px) scale(' + (m.k + (1 - m.k) * q) + ')';
      });
      labels.forEach((l) => { l.style.opacity = String(clamp((p - 0.5) / 0.5)); });
    }
    const wallForced = params.has('wp') ? Number(params.get('wp')) : null;
    function onWallScroll() {
      const p = wallForced ?? clamp(scrollY / (innerHeight * 0.5));
      if (p >= 1) {
        if (mixing) {
          mixing = false;
          moves.forEach((m) => { m.el.style.transform = ''; });
          labels.forEach((l) => { l.style.opacity = '1'; });
          wall.classList.remove('mixing');
        }
        return;
      }
      if (!mixing) {
        // Back above the line: freeze the shelves where they are and mix from there.
        mixing = true;
        tip.classList.remove('on');
        wall.classList.add('mixing');
        measure();
      }
      sortWall(p);
    }
    Promise.all([...wall.querySelectorAll('img')].map((el) => el.decode().catch(() => {}))).then(() => {
      measure();
      onWallScroll();
      addEventListener('scroll', onWallScroll, { passive: true });
      addEventListener('resize', () => { if (mixing) { measure(); onWallScroll(); } });
    });
  }

  // 2. The five libraries.
  // Each library as it ends up on disk; 'h' marks the file of the example, 'w' what it was called.
  const LIBS = [
    { word: WORDS[0], c: 'rgb(60, 124, 156)', cover: 'amelie', bases: 'TMDB · OMDb', note: T.libs.notes[0], t: [
      [0, '/media/Movies/', 'root'], [1, 'Alien (1979).mkv'], [1, 'Amélie (2001).mkv', 'h'],
      [1, 'Le.Fabuleux.Destin.d.Amelie.Poulain.2001.FRENCH.1080p.BluRay.mkv', 'w'], [1, 'Amélie (2001).fr.srt', 'h'],
      [1, 'Inception (2010).mkv'], [1, 'The Matrix (1999).mkv']] },
    { word: WORDS[1], c: 'rgb(132, 142, 52)', cover: 'breakingbad', bases: 'TMDB · TVDB', note: T.libs.notes[1], t: [
      [0, '/media/TV Shows/', 'root'], [1, 'Breaking Bad/', 'dir'], [2, SEASON + ' 1/', 'dir'],
      [3, 'Breaking Bad S01E01 Pilot.mkv', 'h'], [3, 'Breaking.Bad.S01E01.Pilot.1080p.mkv', 'w'],
      [1, 'Dark/', 'dir'], [2, SEASON + ' 1/', 'dir'], [3, 'Dark S01E01 Secrets.mkv']] },
    { word: WORDS[2], c: 'rgb(176, 146, 86)', cover: 'ram', bases: 'MusicBrainz · Deezer · Spotify · Last.fm', note: T.libs.notes[2], t: [
      [0, '/media/Music/', 'root'], [1, 'Daft Punk - Random Access Memories/', 'dir'],
      [2, '07 - Touch.flac'], [2, '08 - Get Lucky.flac', 'h'], [2, 'Daft Punk - Get Lucky.flac', 'w'], [2, '09 - Beyond.flac'],
      [1, 'Queen - A Night at the Opera/', 'dir'], [2, '11 - Bohemian Rhapsody.flac']] },
    { word: WORDS[3], c: 'rgb(156, 120, 44)', cover: 'petitprince', bases: 'Open Library · Google Books', note: T.libs.notes[3], t: [
      [0, '/media/Books/', 'root'], [1, 'Antoine de Saint-Exupéry/', 'dir'],
      [2, 'Antoine de Saint-Exupéry - Le Petit Prince (1943).epub', 'h'], [2, 'Antoine de Saint-Exupery - Le Petit Prince.epub', 'w'],
      [1, 'Frank Herbert/', 'dir'], [2, 'Frank Herbert - Dune (1965).epub'], [2, 'Frank Herbert - Dune Messiah (1969).epub']] },
    { word: WORDS[4], c: 'rgb(96, 168, 112)', cover: 'zelda', bases: 'IGDB · RAWG', note: T.libs.notes[4], t: [
      [0, '/media/Games/', 'root'], [1, 'Game Boy Advance/', 'dir'], [2, 'Pokémon Emerald Version (USA).gba'],
      [1, 'Nintendo 64/', 'dir'], [2, 'The Legend of Zelda Ocarina of Time (USA).z64', 'h'], [2, 'The Legend of Zelda - Ocarina of Time (USA).z64', 'w'],
      [1, 'Super Nintendo/', 'dir'], [2, 'Super Mario World (USA).smc']] },
  ];
  const tabs = document.getElementById('tabs');
  tabs.innerHTML = LIBS.map((l, i) => '<button type="button" role="tab" data-i="' + i + '">' + l.word + '</button>').join('');
  const tabButtons = [...tabs.children];
  const panel = document.getElementById('panel');
  const cover = document.getElementById('lib-cover');
  const ltree = document.getElementById('ltree');
  const CLS = { root: 'r root', dir: 'r dir', h: 'r hi', w: 'r was' };
  function showLib(i) {
    const l = LIBS[i];
    tabButtons.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    panel.style.setProperty('--lit', l.c);
    cover.innerHTML = img(l.cover);
    const el = cover.firstChild;
    el.decode().catch(() => {}).then(() => requestAnimationFrame(() => el.classList.add('in')));
    ltree.innerHTML = l.t.map(([d, txt, f]) => '<div class="' + (CLS[f] || 'r') + '" style="--d:' + d + '">' +
      (f === 'w' ? T.was + ' <span>' + esc(txt) + '</span>' : esc(txt)) + '</div>').join('');
    [...ltree.children].forEach((r, k) => setTimeout(() => r.classList.add('in'), still ? 0 : 30 + k * 40));
    document.getElementById('lib-note').textContent = l.note;
    document.getElementById('lib-bases').textContent = T.libs.recognized.replace('{bases}', l.bases);
  }
  tabButtons.forEach((b, i) => {
    b.addEventListener('click', () => showLib(i));
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const j = (i + (e.key === 'ArrowRight' ? 1 : -1) + LIBS.length) % LIBS.length;
      showLib(j); tabButtons[j].focus();
    });
  });
  showLib(Number(params.get('lib') ?? 0));

  // 4a. The candidates for Alien.mkv: pick one.
  const CANDS = [
    ['alien', 'Alien', '1979 · Ridley Scott'], ['romulus', 'Alien: Romulus', '2024 · Fede Álvarez'],
    ['covenant', 'Alien: Covenant', '2017 · Ridley Scott'], ['alien3', 'Alien³', '1992 · David Fincher'],
  ];
  const cands = document.getElementById('cands');
  cands.innerHTML = CANDS.map(([k, t, s], i) => '<div class="file' + (i === 0 ? ' on' : '') + '" role="button" tabindex="0">' + img(k) +
    '<div class="t">' + t + '<small>' + s + '</small></div><span class="side-r pick">' + (i === 0 ? T.doubt.picked : T.doubt.pick) + '</span></div>').join('');
  [...cands.children].forEach((el) => {
    const pick = () => [...cands.children].forEach((o) => { o.classList.toggle('on', o === el); o.querySelector('.pick').textContent = o === el ? T.doubt.picked : T.doubt.pick; });
    el.addEventListener('click', pick);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });

  // 3. The live sorting. raw = [text, kept?]; m = also on phones.
  const FILES = [
    { raw: [['Inception', 1], ['.2010', 1], ['.1080p.BluRay.x264-SPARKS', 0], ['.mkv', 1]], cl: 'Inception (2010).mkv', p: 'inception', g: 5, col: 'movies', m: 1 },
    { raw: [['Breaking.Bad', 1], ['.S01E01', 1], ['.Pilot', 1], ['.1080p', 0], ['.mkv', 1]], cl: 'Breaking Bad S01E01 Pilot.mkv', p: 'breakingbad', g: 5, col: 'tv', m: 1 },
    { raw: [['The.Matrix', 1], ['.1999', 1], ['.REMASTERED.2160p.UHD.BluRay.x265', 0], ['.mkv', 1]], cl: 'The Matrix (1999).mkv', p: 'matrix', g: 5, col: 'movies', m: 1 },
    { raw: [['Frank Herbert - Dune', 1], ['.epub', 1]], cl: 'Frank Herbert - Dune (1965).epub', p: 'dunebook', g: 4, col: 'books', m: 1 },
    { raw: [['Le.Fabuleux.Destin.d.Amelie.Poulain', 1], ['.2001', 1], ['.FRENCH.1080p.BluRay', 0], ['.mkv', 1]], cl: 'Amélie (2001).mkv', p: 'amelie', g: 4, col: 'movies' },
    { raw: [['Daft Punk - Random Access Memories/', 1], ['08 - Get Lucky', 1], ['.flac', 1]], cl: '08 - Get Lucky.flac', p: 'ram', g: 5, col: 'music', shape: 'sq', m: 1 },
    { raw: [['Dark', 1], ['.S01E01', 1], ['.MULTI.1080p.NF.WEB-DL', 0], ['.mkv', 1]], cl: 'Dark S01E01 Secrets.mkv', p: 'dark', g: 5, col: 'tv' },
    { raw: [['VID_20240612_183001', 1], ['.mp4', 1]], cl: 'VID_20240612_183001.mp4', stay: 1, col: 'left', m: 1 },
    { raw: [['Dune.Part.Two', 1], ['.2024', 1], ['.MULTI.1080p.WEB.H264', 0], ['.mkv', 1]], cl: 'Dune Part Two (2024).mkv', p: 'dune2', g: 5, col: 'movies' },
    { raw: [['Pokemon - Emerald Version', 1], [' (USA)', 1], ['.gba', 1]], cl: 'Pokémon Emerald Version (USA).gba', p: 'pokemon', g: 4, col: 'games', shape: 'box', m: 1 },
    { raw: [['The.Office', 1], ['.S02E01', 1], ['.720p.WEB', 0], ['.mkv', 1]], cl: 'The Office S02E01 The Dundies.mkv', p: 'office', g: 4, col: 'tv' },
    { raw: [['Blade.Runner.2049', 1], ['.2017', 1], ['.1080p.BluRay.DTS.x264', 0], ['.mkv', 1]], cl: 'Blade Runner 2049 (2017).mkv', p: 'bladerunner', g: 5, col: 'movies' },
    { raw: [['Queen - Bohemian Rhapsody', 1], ['.mp3', 1]], cl: '01 - Bohemian Rhapsody.mp3', p: 'queen', g: 4, col: 'music', shape: 'sq' },
    { raw: [['Spirited.Away', 1], ['.2001', 1], ['.JAPANESE.1080p.BluRay', 0], ['.mkv', 1]], cl: 'Spirited Away (2001).mkv', p: 'spirited', g: 5, col: 'movies' },
    { raw: [['Super Mario World', 1], [' (U)', 1], [' [!]', 0], ['.smc', 1]], cl: 'Super Mario World (USA).smc', p: 'mario', g: 4, col: 'games', shape: 'box' },
  ];
  const MESS = [0.02, 0.5, 0.16, 0.62, 0.05, 0.38, 0.7, 0.08, 0.62, 0.1, 0.44, 0.03, 0.66, 0.3, 0.58];
  const JITTER = [0, 0.6, -0.4, 0.8, -0.7, 0.3, -0.2, 0.9, -0.8, 0.4, -0.5, 0.7, -0.3, 0.5, -0.6];
  const DEPTH = [0.95, 0.6, 0.85, 0.55, 0.75, 0.9, 0.6, 0.8, 0.65, 0.9, 0.55, 0.8, 0.7, 0.6, 0.85];
  const COLUMNS = [
    [['movies', WORDS[0], '/media/Movies']],
    [['tv', WORDS[1], '/media/TV Shows'], ['music', WORDS[2], '/media/Music']],
    [['books', WORDS[3], '/media/Books'], ['games', WORDS[4], '/media/Games'], ['left', T.sorting.leftGroup, '/downloads']],
  ];
  const RATIO = { sq: 1, box: 4 / 3 };
  const field = document.getElementById('field');
  const tree = document.getElementById('tree');
  const box = document.getElementById('items');
  const gaugeHtml = (g) => '<span class="gauge" aria-hidden="true">' + Array.from({ length: 5 }, (_, k) => '<i' + (k < g ? '' : ' class="off"') + '></i>').join('') + '</span>';

  tree.innerHTML = COLUMNS.map((groups, c) => '<div class="c' + (c + 1) + '">' + groups.map(([key, word, path]) => {
    const files = FILES.map((f, i) => [f, i]).filter(([f]) => f.col === key);
    const phone = files.filter(([f]) => f.m).length;
    const slots = files.map(([f, i]) => '<div class="slot' + (f.stay ? ' stay' : '') + '" data-k="' + i + '"' + (f.m ? ' data-m' : '') + '>' +
      (f.stay ? '' : '<span class="gth ' + (f.shape || '') + '"></span>') + '<span>' + esc(f.cl) + '</span>' +
      (f.stay ? '<small style="font:12px var(--ui)">' + T.sorting.unknown + '</small>' : '') + '</div>').join('');
    return '<div class="grp"><div class="head' + (key === 'left' ? ' left' : '') + '"><b>' + word +
      '<sup><span class="ca">' + files.length + '</span><span class="cp">' + phone + '</span></sup></b><span>' + path + '</span></div>' + slots + '</div>';
  }).join('') + '</div>').join('');

  box.innerHTML = FILES.map((f, i) => '<div class="it' + (f.stay ? ' stay' : '') + '" data-k="' + i + '"' + (f.m ? ' data-m' : '') + '>' +
    (f.stay ? '' : '<span class="th">' + img(f.p) + '</span>') +
    '<span class="nm"><span class="raw">' + f.raw.map(([t, keep]) => '<i' + (keep ? '' : ' class="n"') + '>' + esc(t) + '</i>').join('') +
    '</span><span class="cl">' + esc(f.cl) + '</span></span>' +
    (f.stay ? '<small>' + T.sorting.unknown + '</small>' : gaugeHtml(f.g)) + '</div>').join('');

  const items = [...box.children].map((el, i) => ({
    el, f: FILES[i], th: el.querySelector('.th'), raw: el.querySelector('.raw'), cl: el.querySelector('.cl'), nm: el.querySelector('.nm'),
    ga: el.querySelector('.gauge'), note: el.querySelector('small'), noise: [...el.querySelectorAll('.raw i.n')].map((n) => ({ n, w: 0 })),
    keep: [...el.querySelectorAll('.raw i:not(.n)')], slot: tree.querySelector('.slot[data-k="' + i + '"]'),
  }));
  const heads = [...tree.querySelectorAll('.head')];
  const scan = document.getElementById('scan');
  const stage = document.getElementById('stage');
  const run = document.getElementById('run');
  const count = document.getElementById('count');
  const stepItems = [...document.querySelectorAll('#steps li')];
  const stepCap = document.getElementById('step-cap');
  const CAPS = T.sorting.caps.map((c, i) => (i === 2 ? c.replace('{gauge}', gaugeHtml(4)) : i === 4 ? (n) => c.replace('{filed}', n - 1) : c));
  let shownCap = null;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const lerp = (a, b, t) => a + (b - a) * t;
  let H = 0, shown = [];

  function layout() {
    const fb = field.getBoundingClientRect();
    const padL = parseFloat(getComputedStyle(field).paddingLeft);
    const W = fb.width - padL * 2;
    H = fb.height;
    tree.style.left = tree.style.right = padL + 'px';
    for (let gt = 54; gt >= 14; gt -= 2) {
      tree.style.setProperty('--gt', gt + 'px');
      if (tree.scrollHeight <= H + 1) break;
    }
    shown = items.filter((it) => getComputedStyle(it.el).display !== 'none');
    shown.forEach((it) => {
      it.noise.forEach((x) => { x.n.style.maxWidth = ''; x.w = x.n.getBoundingClientRect().width; });
      it.nm.style.width = '';
      it.kw = it.keep.reduce((s, k) => s + k.getBoundingClientRect().width, 0);
      it.clw = it.cl.getBoundingClientRect().width;
    });
    const row = H / shown.length;
    shown.forEach((it, j) => {
      const k = items.indexOf(it);
      it.cx = padL + Math.min(MESS[k] * W, Math.max(0, W - it.raw.scrollWidth));
      it.cy = j * row + (row - 18) / 2 + JITTER[k] * row * 0.3;
      const s = it.slot.getBoundingClientRect();
      it.gx = s.left - fb.left;
      it.gy = s.top - fb.top;
      const g = it.slot.querySelector('.gth');
      it.gw = g ? g.offsetWidth : 0;
      it.ratio = RATIO[it.f.shape] || 1.5;
      it.d = DEPTH[k];
      it.j = j;
    });
    const order = [...tree.querySelectorAll('.slot')].filter((s) => getComputedStyle(s).display !== 'none').map((s) => Number(s.dataset.k));
    shown.forEach((it) => { it.o = order.indexOf(items.indexOf(it)); });
  }

  function render(p) {
    const lineY = lerp(-60, H + 60, seg(p, 0.06, 0.34));
    scan.style.transform = 'translateY(' + lineY + 'px)';
    scan.style.opacity = String(Math.min(seg(p, 0.05, 0.08), 1 - seg(p, 0.32, 0.35)));
    stage.style.setProperty('--glow', String(seg(p, 0.74, 0.95)));
    heads.forEach((h) => { h.style.opacity = String(seg(p, 0.68, 0.8)); });
    let read = 0, found = 0, placed = 0;
    const n = shown.length;
    shown.forEach((it) => {
      const r = clamp((lineY - it.cy) / 70);
      const mT = ease(seg(p, 0.36 + it.j * 0.011, 0.43 + it.j * 0.011));
      const vT = ease(seg(p, 0.56 + it.o * 0.009, 0.7 + it.o * 0.009));
      if (r >= 1) read++;
      if (mT >= 1 && !it.f.stay) found++;
      if (vT >= 1 && !it.f.stay) placed++;
      it.noise.forEach((x) => { x.n.style.maxWidth = x.w * (1 - r) + 'px'; x.n.style.opacity = String(1 - r); });
      it.el.style.setProperty('--r', String(r));
      it.nm.style.width = lerp(it.kw + it.noise.reduce((s, x) => s + x.w * (1 - r), 0), it.clw, mT) + 'px';
      it.el.style.opacity = String(lerp(it.d, 1, Math.max(r, mT)));
      let thH = 0;
      if (it.f.stay) {
        it.el.style.color = mT > 0 ? 'var(--caution)' : '';
        it.note.style.opacity = String(mT);
        it.el.classList.toggle('col', vT > 0.5);
      } else {
        const tw = vT > 0 ? lerp(22, it.gw, vT) : 22 * mT;
        thH = tw * it.ratio;
        it.th.style.width = tw + 'px';
        it.th.style.height = thH + 'px';
        it.th.style.marginRight = Math.min(12, tw * 0.6) + 'px';
        it.raw.style.clipPath = 'inset(0 0 0 ' + mT * 100 + '%)';
        it.cl.style.clipPath = 'inset(0 ' + (1 - mT) * 100 + '% 0 0)';
        it.ga.style.opacity = String(mT * (1 - seg(vT, 0, 0.3)));
      }
      const rowH = Math.max(18, thH);
      it.el.style.transform = 'translate(' + lerp(it.cx, it.gx, vT) + 'px,' + lerp(it.cy + 9 - rowH / 2, it.gy, vT) + 'px)';
    });
    count.innerHTML = p < 0.06 ? T.sorting.files.replace('{n}', n) + ' · /downloads'
      : p < 0.36 ? T.sorting.read + ' <b>' + read + '</b> / ' + n + ' · /downloads'
      : p < 0.56 ? T.sorting.found + ' <b>' + found + '</b> / ' + n + ' · /downloads'
      : T.sorting.filed + ' <b>' + placed + '</b> · ' + T.sorting.left + ' 1 · /media';
    // The three steps: the current one lit, its line filling.
    const fill = [seg(p, 0.06, 0.34), seg(p, 0.36, 0.55), seg(p, 0.56, 0.8)];
    const cur = p < 0.06 ? -1 : p < 0.36 ? 0 : p < 0.56 ? 1 : 2;
    stepItems.forEach((li, k) => {
      li.classList.toggle('on', k === cur);
      li.classList.toggle('done', k < cur);
      li.style.setProperty('--f', String(k <= cur ? fill[k] : 0));
    });
    const c = CAPS[(cur === 2 && p >= 0.8 ? 3 : cur) + 1];
    const html = typeof c === 'function' ? c(n) : c;
    if (html !== shownCap) { shownCap = html; stepCap.innerHTML = html; }
  }

  const forced = null;
  function progress() {
    if (forced !== null) return forced;
    if (still) return 1;
    const r = run.getBoundingClientRect();
    return clamp((52 - r.top) / (r.height - innerHeight + 52) / 0.9);
  }
  let queued = false;
  function frame() { queued = false; render(progress()); }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  function relayout() { render(0); layout(); render(progress()); }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', relayout);
  relayout();
  if (document.fonts) document.fonts.ready.then(relayout);

  // The server's log: its lines arrive one by one, once.
  const tlog = document.getElementById('tlog');
  if (!still && 'IntersectionObserver' in window) {
    tlog.classList.add('armed');
    new IntersectionObserver((entries, obs) => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      [...tlog.children].forEach((d, k) => setTimeout(() => d.classList.add('in'), 200 + k * 420));
    }, { threshold: 0.5 }).observe(tlog);
  }

  // The questions: one open at a time (the name attribute does it; this covers older browsers).
  const faqs = [...document.querySelectorAll('details[name="faq"]')];
  faqs.forEach((d) => d.addEventListener('toggle', () => { if (d.open) faqs.forEach((o) => { if (o !== d && o.open) o.open = false; }); }));

  // The visitor's system gets its tag in the last call.
  const ua = navigator.userAgent;
  const os = /Mac/.test(ua) ? 'mac' : /Win/.test(ua) ? 'win' : /Linux|X11/.test(ua) && !/Android/.test(ua) ? 'linux' : '';
  const tag = os && document.querySelector('a[data-os="' + os + '"] em');
  if (tag) tag.hidden = false;
}
