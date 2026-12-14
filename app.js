/* heate.rs — Combined Best-of-Both interactive logic
   - Still-first paint -> lazy WebGL 3D viewer (real .glb models, reduced-motion safe)
   - Tap-first hero funnel + honest ZIP coverage (99501 / 5xxxx uncovered)
   - Safety thermostat + dynamic microscope illustration + mixer valve toggle
   - Live Home Check + Visual Quote Checker + Source-on-tap modal */

'use strict';

const SOURCES = {
  age: {
    title: 'When most tank water heaters quit',
    body: 'An insurer study (Brotherhood Mutual, citing IBHS) found tank water heaters fail at 10.7 years on average, and about 75% fail by age 12.',
    url: 'https://www.brotherhoodmutual.com/resources/safety-library/risk-management-articles/buildings-and-property/building-maintenance/maintain-water-heater-to-prevent-problems/'
  },
  leak: {
    title: 'How most water heaters fail',
    body: 'Nearly 70% of water heater failures in that insurer study were a tank leak or burst, causing an average of $4,000 or more in water damage.',
    url: 'https://www.brotherhoodmutual.com/resources/safety-library/risk-management-articles/buildings-and-property/building-maintenance/maintain-water-heater-to-prevent-problems/'
  },
  hard: {
    title: 'How hard water shortens tank life',
    body: 'In hard-water areas, mineral buildup speeds up rust and overheating — an unserviced tank can fail in as little as 6 years (Ferguson).',
    url: 'https://www.ferguson.com/content/ideas-and-learning-center/trade-talk/boosting-water-heater-lifespan/'
  },
  energy: {
    title: 'Your second-biggest energy bill',
    body: 'Water heating makes up about 18% of a typical home’s energy use — second only to heating and cooling (U.S. Department of Energy).',
    url: 'https://www.energy.gov/energysaver/articles/water-heating'
  },
  hpwh: {
    title: 'How much less power heat-pump units use',
    body: 'An ENERGY STAR certified heat pump water heater uses about one quarter of the energy of a standard electric tank model.',
    url: 'https://www.energystar.gov/products/energy_star_home_upgrade/super_efficient_water_heater'
  },
  tankless: {
    title: 'Gas tankless lifespan',
    body: 'ENERGY STAR estimates a gas tankless water heater life expectancy of about 20 years.',
    url: 'https://www.energystar.gov/products/whole_home_tankless_gas_water_heaters/benefits-savings'
  },
  germs: {
    title: 'Where water-tank germs grow',
    body: 'CDC guidance notes Legionella grows best at 77°F to 113°F. Wisconsin DHS notes growth can continue up to at least 122°F, and sediment inside older tanks helps germs survive.',
    url: 'https://www.cdc.gov/control-legionella/php/guidance/monitor-water-guidance.html'
  },
  burn: {
    title: 'How fast hot water burns skin',
    body: 'CPSC urges a 120°F tap setting. Third-degree burn times: 150°F in 2 seconds, 140°F in 6 seconds, 130°F in 30 seconds, 120°F in about 5 minutes.',
    url: 'https://www.cpsc.gov/s3fs-public/5098-Tap-Water-Scalds.pdf'
  },
  mix: {
    title: 'How a mixer valve fixes both',
    body: 'CDC control guidance: store hot water above 140°F to stop bacteria growth and use a thermostatic mixing valve near the outlet so faucet water stays safely around 120°F.',
    url: 'https://www.cdc.gov/control-legionella/php/toolkit/potable-water-systems-module.html'
  },
  rules2029: {
    title: '2029 efficiency standards (more choice now)',
    body: 'New federal efficiency standards for consumer water heaters apply from May 6, 2029 (Federal Register). Planning ahead gives homeowners more model choices today.',
    url: 'https://www.govinfo.gov/content/pkg/FR-2024-05-06/pdf/2024-09209.pdf'
  },
  irs: {
    title: 'Federal 25C credit ended Dec 31, 2025',
    body: 'Per the IRS, the federal 25C credit is not allowed for property placed in service after December 31, 2025. Ask about state and local utility rebates instead.',
    url: 'https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-act-obbb'
  }
};

const MILESTONES = [
  { yr: 4,  label: 'Year 4: Gritty buildup on floor', tip: 'Minerals settle at the bottom of the tank. Flushing a younger tank clears it out and keeps it quiet.' },
  { yr: 7,  label: 'Year 7: Rust-blocker rod half gone', tip: 'The metal rod inside takes the rust so your tank doesn’t. Swapping it on a healthy tank can add years.' },
  { yr: 9,  label: 'Year 9: Safety valve drip', tip: 'Crust or drips at the side pressure valve point to age or high pressure. Never cap a dripping pipe.' },
  { yr: 10, label: 'Year 10: Rust at seams', tip: 'Rust streaks around the bottom rim or top pipes mean moisture is getting past the lining.' },
  { yr: 13, label: 'Year 13: Cracked lining & pan water', tip: 'Once rust eats through the inner tank, it cannot be patched — replace before it floods the floor.' }
];

const TEN_REASONS = [
  { n: '01', title: 'The odds turn after year 10', text: 'Average failure age is 10.7 years; about 75% fail by age 12.', src: 'age' },
  { n: '02', title: 'When a tank fails, it floods', text: 'Nearly 70% of failures are leaks or bursts averaging $4,000+ in damage.', src: 'leak' },
  { n: '03', title: 'Your schedule, not an emergency', text: 'Planning ahead lets you pick the unit and compare quotes instead of taking whatever is on the truck.', src: 'age' },
  { n: '04', title: 'Repairs don’t save a rusted tank', text: 'A new valve or heating part can’t stop rust that’s already eating the steel wall.', src: 'age' },
  { n: '05', title: 'Your #2 home energy bill', text: 'Water heating is about 18% of home energy use.', src: 'energy' },
  { n: '06', title: 'New heaters are much better', text: 'Certified heat-pump tanks use ~1/4 the power; gas tankless units last around 20 years.', src: 'hpwh' },
  { n: '07', title: 'Hot water that keeps up', text: 'Older tanks lose usable capacity as gritty buildup piles up on the bottom.', src: 'hard' },
  { n: '08', title: 'A clean safety reset', text: 'A new unit plus a safe mixer valve gives you hot 140°F storage and safe 120°F faucets.', src: 'mix' },
  { n: '09', title: 'Hard water ages tanks faster', text: 'In hard-water areas, an unserviced tank can quit in as little as 6 years.', src: 'hard' },
  { n: '10', title: 'More choice before 2029', text: 'New federal efficiency standards start May 6, 2029 — planning now gives you more options.', src: 'rules2029' }
];

const QUOTE_RANGES = {
  tank:     { label: 'tank', lo: 1400, hi: 2600 },
  tankless: { label: 'gas tankless', lo: 2800, hi: 4800 },
  heatpump: { label: 'heat pump', lo: 2400, hi: 4200 }
};

// State
const S = {
  zip: '78704',
  emergency: false,
  step: 'choose', // 'choose' | 'zip' | 'contact' | 'done' | 'email_only' | 'no_cov'
  situation: '',
  unit: 'gas-tank-50',
  age: 11,
  cut: 78,
  temp: 120,
  mixer: false,
  selectedMilestone: null,
  viewer3d: null,
  prefersStatic: false
};

// Deterministic ZIP helper: 99501 or any ZIP starting with '5' shows honest no-coverage flow
function getZipProfile(zip) {
  const clean = (zip || '').replace(/\D/g, '').slice(0, 5);
  const uncovered = clean === '99501' || clean.startsWith('5');
  if (uncovered) {
    return {
      zip: clean || '99501',
      covered: false,
      open: false,
      buyerName: null,
      phone: null,
      mins: null,
      water: 'Moderately hard',
      medianYear: 1994,
      costRange: [1900, 3400],
      note: `We don’t have a vetted local plumber in ZIP ${clean} yet.`
    };
  }
  if (clean === '78704') {
    return {
      zip: '78704',
      covered: true,
      open: true,
      buyerName: 'Hill Country Plumbing',
      phone: '(512) 555-0194',
      mins: 11,
      water: 'Hard (165 mg/L)',
      medianYear: 1996,
      costRange: [1750, 3100],
      note: 'Austin has hard water — tanks tend to wear out faster here.'
    };
  }
  const n = parseInt(clean || '60614', 10) || 60614;
  const hard = (n % 3 !== 0);
  return {
    zip: clean || '78704',
    covered: true,
    open: true,
    buyerName: `Vetted Local Plumber (ZIP ${clean || '78704'})`,
    phone: '(512) 555-0194',
    mins: 12,
    water: hard ? 'Hard' : 'Moderate',
    medianYear: 1982 + (n % 26),
    costRange: [1600, 3000],
    note: `Licensed local installers are open now for ZIP ${clean || '78704'}.`
  };
}

// =========================================================================
// THEME, MODALS & COVERAGE SYNC
// =========================================================================
function toggleTheme() {
  const app = document.getElementById('app');
  app.setAttribute('data-theme', app.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
}

function openSource(key) {
  const s = SOURCES[key];
  if (!s) return;
  document.getElementById('m-title').textContent = s.title;
  document.getElementById('m-body').innerHTML = `
    <p style="color:var(--ink); margin-bottom:12px;">${s.body}</p>
    <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="link-btn" style="color:var(--ember);">Read official source ↗</a>
  `;
  document.getElementById('modal').hidden = false;
}

function openCallModal(e) {
  e.preventDefault();
  const p = getZipProfile(S.zip);
  if (!p.covered || !p.open) return;
  document.getElementById('m-title').textContent = `Call ${p.buyerName}`;
  document.getElementById('m-body').innerHTML = `
    <p style="color:var(--ink); margin-bottom:10px;">Tap-to-call connects you directly to <strong>${p.buyerName}</strong> at <strong class="mono">${p.phone}</strong> (open now in ZIP ${p.zip}).</p>
    <p class="subtle" style="margin:0;">heate.rs connects homeowners with independent licensed plumbers; we do not install.</p>
  `;
  document.getElementById('modal').hidden = false;
}

function openReminderModal() {
  document.getElementById('m-title').textContent = 'Remind me when it turns 10';
  document.getElementById('m-body').innerHTML = `
    <form onsubmit="submitReminderModal(event)" style="display:flex; flex-direction:column; gap:10px;">
      <p style="margin:0; color:var(--ink);">Get one quiet email reminder before your tank hits the 10-year mark — plus a yearly flush reminder.</p>
      <input required type="email" class="input" placeholder="you@example.com" />
      <p class="subtle" style="margin:0;"><strong>Email only:</strong> Never triggers a call or text. Unsubscribe in 1 tap.</p>
      <button type="submit" class="btn btn-safe btn-block">Set my free reminder</button>
    </form>
  `;
  document.getElementById('modal').hidden = false;
}

function submitReminderModal(e) {
  e.preventDefault();
  document.getElementById('m-body').innerHTML = `
    <p style="color:var(--safe); font-weight:750; margin-bottom:8px;">Reminder saved (email only)!</p>
    <p style="margin:0;">We’ll send a quiet reminder before your heater turns 10. We will never call, text, or share your email.</p>
  `;
}

function setDemoMode(mode, zip) {
  S.emergency = (mode === 'emergency');
  S.zip = zip;
  S.step = 'choose';
  const hcZip = document.getElementById('hc-zip');
  if (hcZip) hcZip.value = zip;
  syncCoverage();
  updateHomeCheck();
  renderFunnel();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncCoverage() {
  const p = getZipProfile(S.zip);
  const showCall = p.covered && p.open;
  ['hdr-call', 'em-call-btn', 'mob-call', 'em-phone-block'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.hidden = !showCall;
  });
  if (showCall) {
    document.getElementById('hdr-call').textContent = `Call ${p.phone}`;
    document.getElementById('em-phone-display').textContent = p.phone;
  }
  document.getElementById('em-banner').hidden = !S.emergency;
}

function focusFunnel() {
  const box = document.getElementById('funnel-box');
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// =========================================================================
// INTERACTIVE 3D WATER HEATER (Still-first paint -> Lazy WebGL .glb)
// =========================================================================
function nearestStillAge(yr) {
  if (yr <= 2) return 0;
  if (yr <= 7) return 5;
  if (yr <= 12) return 10;
  return 15;
}

function updateStillFallback() {
  const still = document.getElementById('stage-still');
  if (!still) return;
  const view = S.cut >= 35 ? 'cut' : 'ext';
  still.src = `./stills/${S.unit}-y${nearestStillAge(S.age)}-${view}.webp`;
}

function ageSummaryText(yr) {
  if (yr <= 2) return 'Clean glass lining, full rust-blocker rod, clear tank floor.';
  if (yr <= 6) return 'Early gritty buildup settling on the bottom. Flushing helps keep it healthy.';
  if (yr <= 9) return 'Gritty layer rising and rust-blocker rod wearing thin.';
  if (yr <= 12) return 'Gritty buildup covers the bottom. The rust-blocker rod is almost gone.';
  return 'Past typical lifespan — seam rust, valve crust, and higher leak risk.';
}

function renderMilestones() {
  const host = document.getElementById('milestone-pills');
  host.innerHTML = MILESTONES.map(m => {
    const reached = S.age >= m.yr ? 'reached' : '';
    const sel = S.selectedMilestone === m.yr ? 'selected' : '';
    return `<button type="button" class="m-pill ${reached} ${sel}" onclick="selectMilestone(${m.yr})">${m.label}</button>`;
  }).join('');

  const note = document.getElementById('milestone-note');
  const active = MILESTONES.find(m => m.yr === S.selectedMilestone);
  if (active) {
    note.hidden = false;
    note.innerHTML = `<strong>${active.label}:</strong> ${active.tip}`;
  } else {
    note.hidden = true;
  }
}

function selectMilestone(yr) {
  S.selectedMilestone = (S.selectedMilestone === yr) ? null : yr;
  document.getElementById('age-slider').value = String(yr);
  setTankAge(yr, true);
}

function setTankAge(val, fromPill) {
  S.age = Math.max(0, Math.min(15, parseInt(val, 10) || 0));
  if (!fromPill) S.selectedMilestone = null;
  document.getElementById('viewer-year').textContent = S.age === 0 ? 'Brand new' : `Year ${S.age}`;
  document.getElementById('viewer-summary').textContent = ageSummaryText(S.age);
  const slider = document.getElementById('age-slider');
  slider.setAttribute('aria-valuetext', `Year ${S.age}: ${ageSummaryText(S.age)}`);
  renderMilestones();
  updateMicroscope();
  if (S.viewer3d) {
    S.viewer3d.setAge(S.age);
  } else {
    updateStillFallback();
  }
}

function setTankCut(val) {
  S.cut = Math.max(0, Math.min(100, parseInt(val, 10) || 0));
  if (S.viewer3d) {
    S.viewer3d.setCut(S.cut);
  } else {
    updateStillFallback();
  }
}

function switchUnit(unitKey) {
  S.unit = unitKey;
  document.querySelectorAll('[data-unit-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.unitBtn === unitKey);
  });
  updateStillFallback();
  if (S.viewer3d) {
    S.viewer3d.loadUnit(unitKey);
  }
}

function reset3DView() {
  if (S.viewer3d) S.viewer3d.resetView();
}

function boot3DViewer() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  const tag = document.getElementById('viewer-mode-tag');

  if (reduced || saveData) {
    S.prefersStatic = true;
    if (tag) tag.textContent = 'FAST STILL MODE';
    updateStillFallback();
    return;
  }

  const root = document.getElementById('heater-3d');
  const start = () => {
    import('./assets/viewer-3d.js').then(({ mountViewer3D }) => {
      S.viewer3d = mountViewer3D(root, {
        unit: S.unit,
        age: S.age,
        cut: S.cut,
        mode: 'age',
        autoRotate: true
      });
    }).catch(() => {
      if (tag) tag.textContent = 'STILL VIEW';
      updateStillFallback();
    });
  };

  if ('requestIdleCallback' in window) {
    requestIdleCallback(start, { timeout: 900 });
  } else {
    setTimeout(start, 250);
  }
}

// =========================================================================
// SAFETY THERMOSTAT + DYNAMIC MICROSCOPE SVG
// =========================================================================
function setTempSetting(val) {
  S.temp = Math.max(100, Math.min(150, parseInt(val, 10) || 120));
  if (S.mixer && S.temp < 140) S.mixer = false;
  renderSafety();
  if (S.viewer3d) S.viewer3d.setTemp(S.temp, S.mixer);
}

function toggleMixerValve() {
  S.mixer = !S.mixer;
  if (S.mixer) {
    S.temp = 140;
    document.getElementById('temp-slider').value = '140';
  }
  renderSafety();
  if (S.viewer3d) S.viewer3d.setTemp(S.temp, S.mixer);
}

function renderSafety() {
  const t = S.temp;
  const tapTemp = S.mixer ? 120 : t;
  const readout = document.getElementById('temp-readout');
  const sub = document.getElementById('temp-sub');
  const mixBtn = document.getElementById('mix-btn');

  readout.textContent = `${t}°F`;
  sub.textContent = S.mixer
    ? `inside the tank · safe 120°F at your faucet`
    : `in the tank and at your faucet`;

  mixBtn.textContent = S.mixer ? '✓ Safe mixer valve added (140°F tank / 120°F faucet)' : 'Add a safe mixer valve';
  mixBtn.classList.toggle('btn-safe', S.mixer);
  mixBtn.classList.toggle('btn-outline', !S.mixer);

  // Germ status (strictly CDC / Wisconsin DHS facts)
  let gTitle, gDesc, microTitle, microDesc;
  if (t <= 113) {
    gTitle = 'Peak growth zone';
    gDesc = 'Right inside the 77–113°F range where Legionella grows best.';
    microTitle = 'Growth conditions: favorable';
    microDesc = `Lukewarm water (${t}°F) plus a year-${S.age} tank lets germs multiply faster.`;
  } else if (t <= 122) {
    gTitle = 'Edge of growth zone';
    gDesc = 'Above peak growth, but Legionella can still grow up to about 122°F.';
    microTitle = 'Growth conditions: possible';
    microDesc = `Warm water plus a year-${S.age} tank. Older tanks hold more gritty buildup for germs to shelter in.`;
  } else if (t < 140) {
    gTitle = 'Growth slows down';
    gDesc = 'Too hot for fast growth, though CDC guidance recommends storing above 140°F.';
    microTitle = 'Growth conditions: limited';
    microDesc = `Above 122°F, growth slows — but storing above 140°F is what kills germs reliably.`;
  } else {
    gTitle = 'Kills germs fast';
    gDesc = S.mixer
      ? 'Tank stays at 140°F+ to stop bacteria while the mixer valve cools faucet water to 120°F.'
      : 'Meets CDC 140°F storage guidance — too hot for faucet safety without a mixer valve.';
    microTitle = 'Growth conditions: stopped';
    microDesc = 'Hot 140°F+ storage stops Legionella from thriving inside the tank.';
  }

  // Burn status (strictly CPSC facts based on faucet delivery temperature)
  let bTitle, bDesc;
  if (tapTemp <= 120) {
    bTitle = 'About 5 minutes';
    bDesc = `Time for a serious burn at ${tapTemp}°F at the faucet (CPSC).`;
  } else if (tapTemp < 135) {
    bTitle = 'About 30 seconds';
    bDesc = `Serious burn risk rises quickly around 130°F at the faucet (CPSC).`;
  } else if (tapTemp < 145) {
    bTitle = 'About 6 seconds';
    bDesc = `At 140°F without a mixer valve, skin burns in just 6 seconds (CPSC).`;
  } else {
    bTitle = 'About 2 seconds';
    bDesc = `At 150°F without a mixer valve, a third-degree burn takes 2 seconds (CPSC).`;
  }

  document.getElementById('germ-title').textContent = gTitle;
  document.getElementById('germ-desc').textContent = gDesc;
  document.getElementById('burn-title').textContent = bTitle;
  document.getElementById('burn-desc').textContent = bDesc;
  document.getElementById('micro-title').textContent = microTitle;
  document.getElementById('micro-desc').textContent = microDesc;

  updateMicroscope();
}

function updateMicroscope() {
  const svg = document.getElementById('petri-svg');
  if (!svg) return;
  const t = S.temp;
  const ageBoost = S.age >= 8 ? 4 : (S.age >= 4 ? 2 : 0);
  const count = t <= 113 ? 13 + ageBoost : (t <= 122 ? 7 + Math.min(3, ageBoost) : (t < 140 ? 3 : 0));
  const bg = t >= 140 ? '#f8fafc' : (t <= 113 ? '#f3ecd8' : '#f4f0e4');

  const rods = [
    [34, 42, 22], [68, 30, -35], [96, 54, 15], [52, 68, -12], [82, 86, 42],
    [32, 82, -48], [66, 102, 10], [104, 80, -25], [46, 28, 55], [90, 32, -15],
    [24, 62, 18], [76, 58, -50], [58, 86, 30], [108, 62, 60], [42, 104, -20],
    [84, 108, 12], [60, 48, -8]
  ];

  const gritCount = Math.min(18, Math.round(S.age * 1.1));
  let gritHtml = '';
  for (let i = 0; i < gritCount; i++) {
    const gx = 24 + ((i * 37) % 92);
    const gy = 26 + ((i * 53) % 88);
    const gr = 1.4 + (i % 3) * 0.6;
    gritHtml += `<circle cx="${gx}" cy="${gy}" r="${gr}" fill="#8c7a5b" opacity="0.35" />`;
  }

  let rodHtml = '';
  for (let i = 0; i < Math.min(count, rods.length); i++) {
    const [x, y, rot] = rods[i];
    rodHtml += `<rect x="${x - 8}" y="${y - 2.5}" width="16" height="5" rx="2.5" fill="#c0567d" opacity="${t <= 113 ? 0.85 : 0.62}" transform="rotate(${rot} ${x} ${y})" />`;
  }

  svg.innerHTML = `
    <defs>
      <radialGradient id="petriGrad" cx="42%" cy="38%" r="62%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="${bg}" />
      </radialGradient>
    </defs>
    <circle cx="70" cy="70" r="70" fill="url(#petriGrad)" />
    ${gritHtml}
    ${rodHtml}
    <line x1="94" y1="114" x2="112" y2="114" stroke="#334155" stroke-width="1.5" />
    <text x="103" y="110" text-anchor="middle" font-size="8" font-family="monospace" fill="#334155">2 µm</text>
  `;
}

// =========================================================================
// HERO TAP-FIRST CONVERSION FUNNEL
// =========================================================================
function startSituation(sit, isEmergency) {
  S.situation = sit;
  if (isEmergency) S.emergency = true;
  S.step = 'zip';
  syncCoverage();
  renderFunnel();
  focusFunnel();
}

function openEmailOnly() {
  S.step = 'email_only';
  renderFunnel();
  focusFunnel();
}

function quoteFromHomeCheck() {
  S.zip = (document.getElementById('hc-zip').value || '78704').trim();
  S.situation = 'Home Check quote request';
  const p = getZipProfile(S.zip);
  S.step = p.covered ? 'contact' : 'no_cov';
  syncCoverage();
  renderFunnel();
  focusFunnel();
}

function renderFunnel() {
  const box = document.getElementById('funnel-content');
  const mobBar = document.getElementById('mob-bar');
  if (mobBar) {
    mobBar.hidden = (window.innerWidth < 768 && (S.step === 'zip' || S.step === 'contact' || S.step === 'email_only'));
  }

  if (S.step === 'choose') {
    box.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:4px;">
        <strong style="font-size:1.02rem;">What’s going on? Tap one:</strong>
        <span class="subtle" style="font-weight:700;">Takes 30 sec</span>
      </div>
      <div class="tap-list">
        <button type="button" class="tap-btn tap-btn-urgent" onclick="startSituation('Leaking or no hot water', true)">
          <span>It’s leaking or I have no hot water</span>
          <span class="tap-arrow">→</span>
        </button>
        <button type="button" class="tap-btn" onclick="startSituation('Old water heater (8+ years) or noisy', false)">
          <span>It’s old (8+ years) or making noise</span>
          <span class="tap-arrow">→</span>
        </button>
        <button type="button" class="tap-btn" onclick="startSituation('Want a newer, lower-bill heater', false)">
          <span>I want a newer, lower-bill heater</span>
          <span class="tap-arrow">→</span>
        </button>
        <button type="button" class="tap-btn" onclick="document.getElementById('quote-check').scrollIntoView({behavior:'smooth'})">
          <span>I already got a quote — is it fair?</span>
          <span class="tap-arrow">→</span>
        </button>
      </div>
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding-top:4px; font-size:0.84rem;" class="muted">
        <span>Not ready for a call?</span>
        <button type="button" class="link-btn" onclick="openEmailOnly()">Email me a free home report instead</button>
      </div>
    `;
    return;
  }

  if (S.step === 'zip') {
    box.innerHTML = `
      <form onsubmit="submitFunnelZip(event)" style="display:flex; flex-direction:column; gap:14px;">
        <div class="subtle" style="font-weight:800; text-transform:uppercase;">Step 2 of 3 · Your ZIP code</div>
        <h3 style="font-size:1.28rem; margin:0;">Where is the home?</h3>
        <p class="muted" style="font-size:0.9rem; margin:0;">We check local water hardness and see which vetted plumbers cover your ZIP.</p>
        <input id="f-zip" class="input mono" type="text" inputmode="numeric" maxlength="5" required value="${S.zip}" placeholder="e.g. 78704" style="font-weight:750; font-size:1.1rem;" />
        <div style="display:flex; align-items:center; gap:14px;">
          <button type="button" class="link-btn subtle" onclick="S.step='choose';renderFunnel();">← Back</button>
          <button type="submit" class="btn btn-primary" style="flex:1;">Continue →</button>
        </div>
      </form>
    `;
    return;
  }

  if (S.step === 'no_cov') {
    box.innerHTML = `
      <form onsubmit="submitEmailDone(event, 'Guide sent! We’ll also email you if a vetted plumber opens in ZIP ' + S.zip + '.')" style="display:flex; flex-direction:column; gap:12px;">
        <div class="subtle" style="font-weight:800; color:var(--ember); text-transform:uppercase;">Honest heads-up · ZIP ${S.zip}</div>
        <h3 style="font-size:1.25rem; margin:0;">We don’t have a plumber in ${S.zip} yet.</h3>
        <p class="muted" style="font-size:0.9rem; margin:0;">We won’t promise quotes we can’t deliver. Want your free home report by email and an alert when a pro opens nearby?</p>
        <input required type="email" class="input" placeholder="you@example.com" />
        <p class="subtle" style="margin:0;"><strong>Email only:</strong> Never sold, never triggers calls or texts. Unsubscribe in 1 tap.</p>
        <div style="display:flex; align-items:center; gap:14px;">
          <button type="button" class="link-btn subtle" onclick="S.step='choose';renderFunnel();">← Back</button>
          <button type="submit" class="btn btn-safe" style="flex:1;">Email my free report</button>
        </div>
      </form>
    `;
    return;
  }

  if (S.step === 'contact') {
    const p = getZipProfile(S.zip);
    box.innerHTML = `
      <form onsubmit="submitLead(event)" style="display:flex; flex-direction:column; gap:12px;">
        <div class="subtle" style="font-weight:800; color:var(--safe); text-transform:uppercase;">Final step · Free quotes in ${p.zip}</div>
        <div class="card-soft" style="padding:12px 14px; font-size:0.86rem;">
          <div><strong>Who will contact you:</strong> ${p.buyerName}</div>
          <div><strong>How soon:</strong> Usually within ${p.mins} minutes</div>
          <div class="muted" style="margin-top:2px;">${p.note} Free estimate — zero pressure to buy.</div>
        </div>
        <input required name="name" autocomplete="name" class="input" placeholder="Your name" />
        <input required name="phone" type="tel" inputmode="tel" autocomplete="tel" class="input mono" placeholder="Phone number" />
        <div class="field-row">
          <label class="card-soft" style="padding:10px; text-align:center; font-size:0.86rem; font-weight:700; cursor:pointer;">
            <input type="radio" name="pref" value="Call" checked style="margin-right:6px;" />Call me
          </label>
          <label class="card-soft" style="padding:10px; text-align:center; font-size:0.86rem; font-weight:700; cursor:pointer;">
            <input type="radio" name="pref" value="Text" style="margin-right:6px;" />Text me
          </label>
        </div>
        <p class="subtle" style="margin:0; line-height:1.4;">
          By tapping <strong>“Get my free quotes”</strong>, you agree that heate.rs and <strong>${p.buyerName}</strong> may call or text you at this number about water heater help. No obligation to buy. heate.rs connects you with local plumbers; we do not install.
        </p>
        <div style="display:flex; align-items:center; gap:14px;">
          <button type="button" class="link-btn subtle" onclick="S.step='zip';renderFunnel();">← Back</button>
          <button type="submit" class="btn btn-primary" style="flex:1;">Get my free quotes</button>
        </div>
      </form>
    `;
    return;
  }

  if (S.step === 'done') {
    const p = getZipProfile(S.zip);
    box.innerHTML = `
      <div style="background:var(--safe-soft); border:1.5px solid var(--safe); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:10px;">
        <div class="subtle" style="color:var(--safe); font-weight:800; text-transform:uppercase;">You’re all set!</div>
        <h3 style="font-size:1.3rem; margin:0;">${p.buyerName} got your request</h3>
        <p class="muted" style="font-size:0.9rem; margin:0;">Expect a message in about <strong>${p.mins} minutes</strong>. Good questions to ask: are permits, a drain pan, and hauling away the old tank included?</p>
        <a href="tel:${p.phone.replace(/[^\d+]/g, '')}" onclick="openCallModal(event)" class="btn btn-safe btn-sm" style="align-self:flex-start;">Need help right now? Call ${p.phone}</a>
        <div><button type="button" class="link-btn subtle" onclick="S.step='choose';renderFunnel();">Start over</button></div>
      </div>
    `;
    return;
  }

  if (S.step === 'email_only') {
    box.innerHTML = `
      <form onsubmit="submitEmailDone(event, 'Report sent! We will never call, text, or share your email with any plumber.')" style="display:flex; flex-direction:column; gap:12px;">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <strong style="font-size:1.02rem;">Email me a free home report</strong>
          <button type="button" class="link-btn subtle" onclick="S.step='choose';renderFunnel();">← Back</button>
        </div>
        <p class="muted" style="font-size:0.9rem; margin:0;">Get a plain checklist of what to look for on your tank — plus a quiet reminder before it turns 10.</p>
        <input required type="email" class="input" placeholder="you@example.com" />
        <p class="subtle" style="color:var(--safe); margin:0;"><strong>Email only:</strong> We will never call, text, or pass your email to any installer. Unsubscribe in 1 tap.</p>
        <button type="submit" class="btn btn-safe btn-block">Email my free report</button>
      </form>
    `;
  }
}

function submitFunnelZip(e) {
  e.preventDefault();
  const z = (document.getElementById('f-zip').value || '').trim();
  if (!/^\d{5}$/.test(z)) return;
  S.zip = z;
  const hcZip = document.getElementById('hc-zip');
  if (hcZip) hcZip.value = z;
  const p = getZipProfile(z);
  S.step = p.covered ? 'contact' : 'no_cov';
  syncCoverage();
  updateHomeCheck();
  renderFunnel();
}

function submitLead(e) {
  e.preventDefault();
  S.step = 'done';
  renderFunnel();
}

function submitEmailDone(e, msg) {
  e.preventDefault();
  document.getElementById('funnel-content').innerHTML = `
    <div style="background:var(--safe-soft); border:1.5px solid var(--safe); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:10px;">
      <div class="subtle" style="color:var(--safe); font-weight:800; text-transform:uppercase;">Sent · Email only</div>
      <p style="font-weight:700; margin:0;">${msg}</p>
      <div><button type="button" class="link-btn subtle" onclick="S.step='choose';renderFunnel();">← Back</button></div>
    </div>
  `;
}

// =========================================================================
// LIVE HOME CHECK ESTIMATOR (#check)
// =========================================================================
function updateHomeCheck() {
  const zipInput = document.getElementById('hc-zip').value.trim();
  const yrBuilt = parseInt(document.getElementById('hc-year').value, 10) || 1996;
  const type = document.getElementById('hc-type').value;
  const ageSel = document.getElementById('hc-age').value;
  const rumble = document.getElementById('sym-rumble').checked;
  const rust = document.getElementById('sym-rust').checked;
  const wet = document.getElementById('sym-wet').checked;

  if (/^\d{5}$/.test(zipInput)) {
    S.zip = zipInput;
    syncCoverage();
  }
  const p = getZipProfile(S.zip);

  // Scoring anchored to PRD failure curves & adjustments
  let baseLo = 14, baseHi = 40;
  let conf = 'Neighborhood estimate';
  let ageLabel = 'Unknown — add it to sharpen';

  if (ageSel !== 'unsure') {
    const yrs = parseInt(ageSel, 10);
    conf = 'Unit estimate';
    if (yrs <= 4) { baseLo = 4; baseHi = 14; ageLabel = '0–4 years (young)'; }
    else if (yrs <= 7) { baseLo = 12; baseHi = 28; ageLabel = '5–7 years (mid-life)'; }
    else if (yrs <= 10) { baseLo = 30; baseHi = 58; ageLabel = '8–10 years (nearing average failure)'; }
    else { baseLo = 56; baseHi = 82; ageLabel = '11+ years (past 10.7 yr average)'; }
  } else if (yrBuilt >= 2016) {
    conf = 'Home estimate';
    const homeAge = Math.max(1, 2026 - yrBuilt);
    baseLo = Math.min(45, homeAge * 3);
    baseHi = Math.min(68, homeAge * 5 + 10);
    ageLabel = `Likely original (~${homeAge} yrs)`;
  }

  if (type === 'tankless') { baseLo = Math.round(baseLo * 0.55); baseHi = Math.round(baseHi * 0.6); }
  if (p.water.includes('Hard')) { baseLo += 5; baseHi += 8; }
  if (rumble) { baseLo += 12; baseHi += 14; }
  if (rust)   { baseLo += 16; baseHi += 18; }
  if (wet)    { baseLo = Math.max(baseLo, 74); baseHi = 95; }

  baseLo = Math.max(3, Math.min(90, baseLo));
  baseHi = Math.max(baseLo + 6, Math.min(97, baseHi));
  const mid = (baseLo + baseHi) / 2;

  let band = 'Low', segs = 1, segCls = 'on-low', headline = 'Low risk for now.', col = 'var(--safe)';
  if (mid >= 65) { band = 'Very high'; segs = 4; segCls = 'on-high'; headline = 'Plan a swap before it leaks.'; col = 'var(--hot)'; }
  else if (mid >= 42) { band = 'High'; segs = 3; segCls = 'on-mod'; headline = 'Smart time to compare quotes.'; col = 'var(--ember)'; }
  else if (mid >= 22) { band = 'Moderate'; segs = 2; segCls = 'on-mod'; headline = 'Worth keeping an eye on.'; col = 'var(--ember)'; }

  document.getElementById('hc-zip-label').textContent = `Homes near ZIP ${p.zip}`;
  document.getElementById('hc-headline').textContent = headline;
  const bandEl = document.getElementById('hc-band');
  bandEl.textContent = band;
  bandEl.style.color = col;
  document.getElementById('hc-pct').textContent = `${baseLo} to ${baseHi}%`;
  document.getElementById('hc-conf').textContent = conf;
  document.getElementById('hc-homes').textContent = `Built around ${yrBuilt}`;
  document.getElementById('hc-water').textContent = p.water;
  document.getElementById('hc-age-out').textContent = ageLabel;

  const range = type === 'tankless' ? [2800, 4800] : (type === 'heatpump' ? [2400, 4200] : p.costRange);
  document.getElementById('hc-cost').textContent = `$${range[0].toLocaleString()} to $${range[1].toLocaleString()}`;

  const segWrap = document.getElementById('hc-segs');
  segWrap.innerHTML = [0, 1, 2, 3].map(i => `<div class="risk-seg ${i < segs ? segCls : ''}"></div>`).join('');

  document.getElementById('hc-covered-cta').hidden = !p.covered;
  document.getElementById('hc-uncovered-cta').hidden = p.covered;
  document.getElementById('hc-uncov-zip').textContent = p.zip;
}

function submitHomeCheckEmail(e) {
  e.preventDefault();
  const msg = document.getElementById('hc-email-msg');
  msg.hidden = false;
  msg.textContent = 'Report sent! Email only — we will never call, text, or pass your email to any installer.';
  document.getElementById('hc-email').value = '';
}

// =========================================================================
// VISUAL QUOTE CHECKER (#quote-check)
// =========================================================================
function updateQuoteCheck() {
  const amt = Math.max(0, parseFloat(document.getElementById('qc-amount').value) || 0);
  const type = document.getElementById('qc-type').value;
  const r = QUOTE_RANGES[type] || QUOTE_RANGES.tank;

  const maxScale = 6000;
  const loPct = (r.lo / maxScale) * 100;
  const wPct = ((r.hi - r.lo) / maxScale) * 100;
  const pinPct = Math.max(2, Math.min(98, (amt / maxScale) * 100));

  document.getElementById('qc-normal-band').style.left = `${loPct}%`;
  document.getElementById('qc-normal-band').style.width = `${wPct}%`;
  document.getElementById('qc-pin').style.left = `${pinPct}%`;

  const lbl = document.getElementById('qc-pin-label');
  lbl.style.left = `${Math.max(12, Math.min(88, pinPct))}%`;
  lbl.textContent = `Yours: $${Math.round(amt).toLocaleString()}`;

  const verdict = document.getElementById('qc-verdict');
  if (amt > r.hi) {
    verdict.textContent = 'Above the typical range';
    verdict.style.color = 'var(--ember)';
  } else if (amt < r.lo) {
    verdict.textContent = 'Lower than usual — check what’s included';
    verdict.style.color = 'var(--safe)';
  } else {
    verdict.textContent = 'Right in the typical range';
    verdict.style.color = 'var(--safe)';
  }
  document.getElementById('qc-range-text').textContent =
    `Most ${r.label} installs fall between $${r.lo.toLocaleString()} and $${r.hi.toLocaleString()}.`;
}

// =========================================================================
// OPTIONAL ALL-10-REASONS GRID
// =========================================================================
function renderTenReasons() {
  const host = document.getElementById('all-10-grid');
  if (!host) return;
  host.innerHTML = TEN_REASONS.map(r => `
    <div class="reason-mini">
      <div class="reason-idx mono">${r.n}</div>
      <h3 style="font-size:0.95rem; margin-bottom:4px;">${r.title}</h3>
      <p class="muted" style="font-size:0.84rem; margin:0 0 6px;">${r.text}</p>
      <button type="button" class="link-btn subtle" onclick="openSource('${r.src}')">Source</button>
    </div>
  `).join('');
}

// =========================================================================
// BOOT
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  syncCoverage();
  renderFunnel();
  renderMilestones();
  renderSafety();
  renderTenReasons();
  updateHomeCheck();
  updateQuoteCheck();
  boot3DViewer();
});
