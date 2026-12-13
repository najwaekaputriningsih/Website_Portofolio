lucide.createIcons();
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar blur saat scroll
const nav = document.getElementById('nav');
const navCls = ['bg-stone-50/85','dark:bg-stone-950/85','backdrop-blur','border-b','border-stone-200','dark:border-stone-800'];
window.addEventListener('scroll', () => navCls.forEach(c => nav.classList.toggle(c, scrollY > 20)));

// Menu mobile
const links = document.getElementById('navLinks');
const mt=document.getElementById("menuToggle"); if(mt) mt.onclick = () => links.classList.toggle('open');
links.querySelectorAll('a').forEach(a => a.onclick = () => links.classList.remove('open'));

// Tema gelap
const root = document.documentElement;
try { if (localStorage.getItem('theme') === 'dark') root.classList.add('dark'); } catch (e) {}
document.getElementById('themeToggle').onclick = () => {
  const d = root.classList.toggle('dark');
  try { localStorage.setItem('theme', d ? 'dark' : 'light'); } catch (e) {}
};

// Animasi muncul
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Link aktif
const secs = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if (scrollY >= s.offsetTop - 120) cur = s.id; });
  document.querySelectorAll('.nav-link').forEach(a => {
    const on = a.getAttribute('href') === '#' + cur;
    a.classList.toggle('text-stone-900', on);
    a.classList.toggle('dark:text-white', on);
  });
});

// Filter + paginasi proyek
const PER_PAGE = 6; // jumlah proyek per halaman
const fBtns = document.querySelectorAll('.filter-btn');
const pager = document.getElementById('projectPager');
const cards = [...document.querySelectorAll('#proyek article[data-cat]')];
let curFilter = 'all', curPage = 1;

const btnCls = 'page-btn min-w-[2.5rem] h-10 px-3 rounded-full border border-stone-300 dark:border-stone-700 hover:border-accent transition disabled:opacity-40 disabled:pointer-events-none';

function renderProjects(scroll) {
  const visible = cards.filter(a => curFilter === 'all' || a.dataset.cat === curFilter);
  const pages = Math.max(1, Math.ceil(visible.length / PER_PAGE));
  curPage = Math.min(curPage, pages);
  cards.forEach(a => {
    a.classList.toggle('hide', !visible.includes(a));
    a.classList.add('page-hide');
  });
  visible.slice((curPage - 1) * PER_PAGE, curPage * PER_PAGE).forEach(a => {
    a.classList.remove('page-hide');
    a.classList.add('show');
  });
  if (!pager) return;
  pager.innerHTML = '';
  if (pages <= 1) return;
  const mk = (label, page, opts = {}) => {
    const b = document.createElement('button');
    b.className = btnCls + (opts.active ? ' active' : '');
    b.innerHTML = label;
    b.disabled = !!opts.disabled;
    if (opts.aria) b.setAttribute('aria-label', opts.aria);
    if (opts.active) b.setAttribute('aria-current', 'page');
    b.onclick = () => { curPage = page; renderProjects(true); };
    pager.appendChild(b);
  };
  mk('&lsaquo;', curPage - 1, { disabled: curPage === 1, aria: 'Sebelumnya' });
  for (let i = 1; i <= pages; i++) mk(i, i, { active: i === curPage });
  mk('&rsaquo;', curPage + 1, { disabled: curPage === pages, aria: 'Berikutnya' });
  if (scroll) document.getElementById('proyek').scrollIntoView({ behavior: 'smooth' });
}

fBtns.forEach(b => b.onclick = () => {
  fBtns.forEach(x => x.classList.toggle('active', x === b));
  curFilter = b.dataset.filter;
  curPage = 1;
  renderProjects(false);
});
fBtns[0] && fBtns[0].classList.add('active');
renderProjects(false);

// Tools marquee: dibangun otomatis dari #toolsList (cukup edit daftarnya di index.html)
(() => {
  const list = document.getElementById('toolsList'), box = document.getElementById('toolsMarquee');
  if (!list || !box) return;
  const items = [...list.children].map(el => el.outerHTML);
  if (!items.length) return;
  const half = Math.ceil(items.length / 2);
  const row2 = items.slice(half).concat(items.slice(0, half)); // urutan beda supaya 2 baris tidak kembar
  const fill = arr => { let out = []; while (out.length < 12) out = out.concat(arr); return out.join(''); };
  const row = (arr, rev) => { const seq = fill(arr); return `<div class="marquee-row"><div class="marquee-track${rev ? ' reverse' : ''}">${seq}${seq}</div></div>`; };
  box.innerHTML = row(items, false) + row(row2, true);
})();
