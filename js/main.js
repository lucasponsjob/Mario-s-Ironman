// ── Config ───────────────────────────────────────────────────
const RACE_DATE  = new Date('2026-10-25T08:00:00');
const PLAN_START = new Date('2026-05-07T00:00:00');

// ── Week data from 25-week master plan ──────────────────────
const WEEKS = [
  { w:1,  phase:'base',      r:false, dates:'07–13 May',    focus:'Fundamentos técnicos',  swim:8,   bike:150, run:30,  hrs:14   },
  { w:2,  phase:'base',      r:false, dates:'14–20 May',    focus:'Fundamentos técnicos',  swim:9,   bike:170, run:33,  hrs:15.5 },
  { w:3,  phase:'base',      r:false, dates:'21–27 May',    focus:'Primera progresión',    swim:10,  bike:190, run:36,  hrs:17   },
  { w:4,  phase:'base',      r:true,  dates:'28 May–3 Jun', focus:'RECOVERY',              swim:6,   bike:100, run:22,  hrs:10,  test:'Test 1000m natación' },
  { w:5,  phase:'base',      r:false, dates:'04–10 Jun',    focus:'Primera progresión',    swim:10,  bike:200, run:38,  hrs:18   },
  { w:6,  phase:'base',      r:false, dates:'11–17 Jun',    focus:'Primera progresión',    swim:11,  bike:220, run:40,  hrs:19.5 },
  { w:7,  phase:'base',      r:false, dates:'18–24 Jun',    focus:'Consolidación',         swim:12,  bike:240, run:43,  hrs:21   },
  { w:8,  phase:'base',      r:true,  dates:'25 Jun–1 Jul', focus:'RECOVERY',              swim:7,   bike:120, run:25,  hrs:11.5, test:'Test FTP Ciclismo (20min)' },
  { w:9,  phase:'base',      r:false, dates:'02–08 Jul',    focus:'Consolidación base',    swim:12,  bike:250, run:44,  hrs:21.5 },
  { w:10, phase:'base',      r:false, dates:'09–15 Jul',    focus:'Consolidación base',    swim:13,  bike:260, run:46,  hrs:22.5 },
  { w:11, phase:'base',      r:false, dates:'16–22 Jul',    focus:'Pico base',             swim:13,  bike:270, run:48,  hrs:23.5, test:'Test 5km Carrera' },
  { w:12, phase:'base',      r:true,  dates:'23–29 Jul',    focus:'RECOVERY',              swim:8,   bike:140, run:28,  hrs:12.5 },
  { w:13, phase:'build',     r:false, dates:'30 Jul–5 Ago', focus:'Entrada intensidad',    swim:13,  bike:270, run:48,  hrs:23   },
  { w:14, phase:'build',     r:false, dates:'06–12 Ago',    focus:'Build intensidad',      swim:14,  bike:290, run:50,  hrs:24.5 },
  { w:15, phase:'build',     r:false, dates:'13–19 Ago',    focus:'Build intensidad',      swim:14,  bike:300, run:52,  hrs:25.5 },
  { w:16, phase:'build',     r:true,  dates:'20–26 Ago',    focus:'RECOVERY',              swim:8,   bike:150, run:28,  hrs:12.5, test:'Test FTP + 1000m TT natación' },
  { w:17, phase:'build',     r:false, dates:'27 Ago–2 Sep', focus:'Simulacro completo',    swim:14,  bike:310, run:54,  hrs:26,   test:'🏁 SIMULACRO 70.3 COMPLETO' },
  { w:18, phase:'build',     r:false, dates:'03–09 Sep',    focus:'Pico de volumen',       swim:15,  bike:320, run:55,  hrs:27   },
  { w:19, phase:'build',     r:false, dates:'10–16 Sep',    focus:'Inicio bajada',         swim:14,  bike:300, run:52,  hrs:25   },
  { w:20, phase:'build',     r:true,  dates:'17–23 Sep',    focus:'RECOVERY',              swim:9,   bike:160, run:30,  hrs:13.5, test:'Test 5km Carrera' },
  { w:21, phase:'race-spec', r:false, dates:'24–30 Sep',    focus:'Race pace total',       swim:13,  bike:270, run:48,  hrs:22   },
  { w:22, phase:'race-spec', r:false, dates:'01–07 Oct',    focus:'Última carga',          swim:12,  bike:240, run:42,  hrs:20   },
  { w:23, phase:'taper',     r:false, dates:'08–14 Oct',    focus:'Taper suave',           swim:9,   bike:180, run:33,  hrs:15   },
  { w:24, phase:'taper',     r:false, dates:'15–21 Oct',    focus:'Taper profundo',        swim:7.5, bike:130, run:20,  hrs:11   },
  { w:25, phase:'taper',     r:false, dates:'22–28 Oct',    focus:'🏁 RACE WEEK',          swim:3,   bike:70,  run:10,  hrs:5    },
];

// ── Today's day type & kcal (from meal plan) ────────────────
function getTodayKcal() {
  const dow = new Date().getDay(); // 0=Sun 1=Mon ... 6=Sat
  if (dow === 2) return { label: 'Martes · DÍA PESADO',     range: '3.900 – 4.200' };
  if (dow === 6) return { label: 'Sábado · PICO (Long Ride)', range: '4.200 – 4.500' };
  return { label: ['Domingo','Lunes','','Miércoles','Jueves','Viernes',''][dow] + ' · DÍA NORMAL', range: '3.500 – 3.700' };
}

// ── Current week ─────────────────────────────────────────────
function getCurrentWeek() {
  const ms = new Date() - PLAN_START;
  return Math.min(Math.max(Math.floor(ms / (7 * 864e5)) + 1, 1), 25);
}

// ── Countdown ────────────────────────────────────────────────
function tick() {
  const diff = RACE_DATE - new Date();
  if (diff <= 0) return;
  const d = Math.floor(diff / 864e5);
  const h = Math.floor((diff % 864e5) / 36e5);
  const m = Math.floor((diff % 36e5) / 6e4);
  const s = Math.floor((diff % 6e4) / 1e3);
  document.getElementById('cd-days').textContent  = String(d).padStart(3, '0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
  document.getElementById('cd-mins').textContent  = String(m).padStart(2, '0');
  document.getElementById('cd-secs').textContent  = String(s).padStart(2, '0');
}

// ── Timeline ─────────────────────────────────────────────────
function buildTimeline() {
  const track = document.getElementById('timeline-track');
  const cur   = getCurrentWeek();

  WEEKS.forEach(wk => {
    const el  = document.createElement('div');
    const cls = wk.r ? 'recovery' : wk.phase;
    el.className = `week-block ${cls}`;
    if (wk.w < cur) el.classList.add('completed');
    if (wk.w === cur) el.classList.add('current');

    el.innerHTML = `
      <div class="week-block-dot"></div>
      <div class="week-block-num">${wk.w}</div>
    `;

    const tip = `Semana ${wk.w} · ${wk.dates}\n${wk.focus}${wk.test ? '\n⭐ ' + wk.test : ''}\nSwim ${wk.swim}km · Bike ${wk.bike}km · Run ${wk.run}km · ~${wk.hrs}h`;
    el.title = tip;
    track.appendChild(el);
  });
}

// ── Animated counter ─────────────────────────────────────────
function animateNum(el, to, dur = 1400) {
  const t0 = performance.now();
  (function loop(now) {
    const p = Math.min((now - t0) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(to * e);
    if (p < 1) requestAnimationFrame(loop);
  })(t0);
}

function setupCounters() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting && !en.target.dataset.done) {
        en.target.dataset.done = '1';
        animateNum(en.target, +en.target.dataset.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-target]').forEach(el => io.observe(el));
}

// ── Populate current week section ────────────────────────────
function populateWeek() {
  const cur  = getCurrentWeek();
  const info = WEEKS.find(w => w.w === cur) || WEEKS[0];
  const kcal = getTodayKcal();

  document.getElementById('current-week-num').textContent = cur;
  document.getElementById('week-phase-badge').textContent =
    `FASE ${info.phase.toUpperCase().replace('-',' ')} · ${info.focus.toUpperCase()}`;
  document.getElementById('kcal-value').innerHTML =
    `${kcal.range} <span>kcal</span>`;
  document.getElementById('kcal-sub').textContent = kcal.label;
  document.getElementById('wk-swim').textContent  = `${info.swim} km`;
  document.getElementById('wk-bike').textContent  = `${info.bike} km`;
  document.getElementById('wk-run').textContent   = `${info.run} km`;

  // Days stat & nav
  const daysLeft = Math.ceil((RACE_DATE - new Date()) / 864e5);
  const daysStat = document.getElementById('days-stat');
  if (daysStat) daysStat.dataset.target = daysLeft;

  const navPhase = document.getElementById('nav-phase');
  if (navPhase) navPhase.textContent =
    `SEMANA ${cur} · ${(info.r ? 'RECOVERY' : info.phase).toUpperCase()}`;
}

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildTimeline();
  populateWeek();
  tick();
  setInterval(tick, 1000);
  setupCounters();
});
