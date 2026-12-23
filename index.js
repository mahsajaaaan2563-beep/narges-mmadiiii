const $ = id => document.getElementById(id);
function show(id) { document.querySelectorAll('section').forEach(s => s.hidden = s.id !== id) }

// رمز
function norm(v) {
    return v.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
        .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .split(/\D+/).filter(Boolean).map(Number).join('/');
}
function login() {
    const n = norm($('pass').value);
    if (n === '1389/05/31' || n === '13890531') {
        show('s1');
    } else $('err').textContent = 'رمز درست نیست، دوباره امتحان کن.';
}
$('enter').onclick = login;
$('pass').onkeydown = e => { if (e.key === 'Enter') login() };

// دکمه‌ی فراری
const yes = $('yes'); let runs = 0, skip = false;
function flee() {
    runs++;
    if (!yes.classList.contains('run')) {
        const r = yes.getBoundingClientRect();
        const gap = document.createElement('span');
        gap.style.width = r.width + 'px'; yes.before(gap);
        document.body.appendChild(yes); yes.classList.add('run');
        yes.style.left = r.left + 'px'; yes.style.top = r.top + 'px'; yes.offsetWidth;
    }
    const w = innerWidth - yes.offsetWidth - 24, h = innerHeight - yes.offsetHeight - 24;
    const old = yes.getBoundingClientRect(); let x, y, i = 0;
    do { x = 12 + Math.random() * w; y = 12 + Math.random() * h }
    while (Math.hypot(x - old.left, y - old.top) < 130 && ++i < 30);
    yes.style.left = x + 'px'; yes.style.top = y + 'px';
}
yes.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && runs < 6) flee() });
yes.addEventListener('pointerdown', e => {
    skip = runs < 6;
    if (skip) { e.preventDefault(); flee() }
});
yes.onclick = e => {
    if (skip) { skip = false; return }
    if (runs < 6) { flee(); return }
    yes.hidden = true; show('s2');
};
$('no').onclick = () => $('noMsg').textContent = 'نرگسیی می خای نه رو بزنی این همه زحمت گسشیدم ';
$('sure').onclick = () => show('s3');

// اثر انگشت
const fp = $('fp'), fill = $('fill'); let raf = 0, done = false;
function start() {
    if (raf || done) return;
    const t0 = performance.now();
    (function step(t) {
        const p = Math.min(Math.max(t - t0, 0) / 2000, 1);
        fill.style.height = p * 100 + '%';
        if (p < 1) raf = requestAnimationFrame(step); else finish();
    })(t0);
}
function stop() { if (done) return; cancelAnimationFrame(raf); raf = 0; fill.style.height = '0' }
fp.onpointerdown = e => { e.preventDefault(); start() };
['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(n => fp.addEventListener(n, stop));
fp.addEventListener('pointermove', e => {
    const r = fp.getBoundingClientRect();
    if (Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) > r.width / 2) stop();
});
fp.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start() } };
fp.onkeyup = stop;
fp.oncontextmenu = e => e.preventDefault();

function finish() {
    done = true; show('end');
    const flowers = ['بیبییی', 'نرگسی جوننن', 'نرگسیییی', 'نرگسیییییی'];
    setInterval(() => {
        if (document.hidden) return;
        const f = document.createElement('span');
        f.className = 'flower'; f.textContent = flowers[Math.random() * 4 | 0];
        f.style.left = Math.random() * 95 + 'vw';
        f.style.fontSize = 20 + Math.random() * 24 + 'px';
        f.style.animationDuration = 3 + Math.random() * 3 + 's';
        f.onanimationend = () => f.remove();
        document.body.appendChild(f);
    }, 130);
}

// افکت‌ها
setInterval(() => {
    if (document.hidden) return;
    const h = document.createElement('span'); h.className = 'bubble'; h.textContent = '♥';
    h.style.left = Math.random() * 95 + 'vw'; h.style.fontSize = 14 + Math.random() * 30 + 'px';
    h.style.animationDuration = 5 + Math.random() * 4 + 's'; h.onanimationend = () => h.remove();
    document.body.appendChild(h);
}, 450);
const teases = ['اِ، نشد! 😜', 'یه کم سریع‌تر!', 'نزدیک بودی 😂', 'دستت کنده‌ها!', 'هنوز تلاش می‌کنی؟', 'باشه، دیگه فرار نمی‌کنم 🥲'];
const flee0 = flee;
flee = function () { flee0(); $('tease').textContent = teases[Math.min(runs, 6) - 1]; if (navigator.vibrate) navigator.vibrate(30) };
$('no').addEventListener('click', () => { const c = $('s1'); c.style.animation = 'none'; c.classList.remove('shake'); c.offsetWidth; c.style.animation = ''; c.classList.add('shake') });
const start0 = start, stop0 = stop;
start = function () { start0(); if (!done) fp.classList.add('on') };
stop = function () { stop0(); fp.classList.remove('on') };
['pointerup', 'pointerleave', 'pointercancel', 'blur', 'keyup'].forEach(n => fp.addEventListener(n, () => fp.classList.remove('on')));