/* heate.rs v2 — Ultra-simple, 3-screen, high-conversion logic
   - 1-Tap Age -> ZIP -> Instant Ballpark Price Reveal -> Relief Call or Free Exact Quote
   - 3-Button 3D cutaway tank (Brand new / 10 years old / About to leak)
   - 1-Click Safe Hot Water toggle + 1-Line Visual Quote Checker
   - Honest uncovered ZIP handling (99501 or any 5xxxx ZIP) & strict email-only isolation */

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
    title: 'How hard water wears tanks out faster',
    body: 'In hard-water areas, mineral buildup speeds up rust — an unserviced tank can fail in as little as 6 years (Ferguson).',
    url: 'https://www.ferguson.com/content/ideas-and-learning-center/trade-talk/boosting-water-heater-lifespan/'
  },
  energy: {
    title: 'Your second-biggest energy bill',
    body: 'Water heating makes up about 18% of a typical home’s energy use (U.S. Department of Energy).',
    url: 'https://www.energy.gov/energysaver/articles/water-heating'
  },
  hpwh: {
    title: 'Heat-pump water heater savings',
    body: 'An ENERGY STAR certified heat pump water heater uses about one quarter of the energy of a standard electric tank.',
    url: 'https://www.energystar.gov/products/energy_star_home_upgrade/super_efficient_water_heater'
  },
  germs: {
    title: 'Where water-tank germs grow',
    body: 'CDC notes Legionella grows best at 77°F to 113°F. Wisconsin DHS notes growth can continue up to at least 122°F, and gritty buildup helps germs survive.',
    url: 'https://www.cdc.gov/control-legionella/php/guidance/monitor-water-guidance.html'
  },
  burn: {
    title: 'How fast hot water burns skin',
    body: 'CPSC urges a 120°F faucet setting. Third-degree burn times: 150°F in 2 seconds, 140°F in 6 seconds, 130°F in 30 seconds, 120°F in about 5 minutes.',
    url: 'https://www.cpsc.gov/s3fs-public/5098-Tap-Water-Scalds.pdf'
  },
  mix: {
    title: 'How a safe mixer valve works',
    body: 'CDC control guidance: store water above 140°F to stop germs and use a mixing valve so faucet water stays safely around 120°F.',
    url: 'https://www.cdc.gov/control-legionella/php/toolkit/potable-water-systems-module.html'
  },
  rules2029: {
    title: '2029 efficiency standards (more choice now)',
    body: 'New federal efficiency standards for consumer water heaters apply from May 6, 2029 (Federal Register). Planning ahead gives homeowners more choices today.',
    url: 'https://www.govinfo.gov/content/pkg/FR-2024-05-06/pdf/2024-09209.pdf'
  },
  irs: {
    title: 'Federal 25C credit ended Dec 31, 2025',
    body: 'Per the IRS, the federal 25C credit is not allowed for units placed in service after December 31, 2025. Ask about state and local utility rebates instead.',
    url: 'https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-act-obbb'
  }
};

const STAGE_CAPTIONS = {
  0:  'Brand new: clean metal inside, full rust-blocker rod, clear tank floor.',
  10: '10 years old: rust & mud pile up on the bottom and start eating the tank.',
  15: 'About to leak: rust breaks through the bottom — 7 in 10 fail with water on the floor.'
};

const S = {
  zip: '78704',
  emergency: false,
  step: 'age', // 'age' | 'zip' | 'reveal' | 'done' | 'email_only'
  ageChoice: '10+', // 'under6' | '6to9' | '10+' | 'unsure' | 'leak' | 'upgrade'
  ageLabel: '10+ years old',
  stageAge: 10,
  viewer3d: null
};

// Honest ZIP lookup: 99501 or any ZIP starting with '5' shows no-coverage flow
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
      water: 'Moderately hard water',
      price: [1850, 3250]
    };
  }
  if (clean === '78704' || !clean) {
    return {
      zip: '78704',
      covered: true,
      open: true,
      buyerName: 'Hill Country Plumbing',
      phone: '(512) 555-0194',
      mins: 11,
      water: 'Hard water in 78704 (ages tanks faster)',
      price: [1750, 3100]
    };
  }
  return {
    zip: clean,
    covered: true,
    open: true,
    buyerName: `Local Licensed Plumber (${clean})`,
    phone: '(512) 555-0194',
    mins: 12,
    water: `Hard water area in ${clean}`,
    price: [1650, 3000]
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
    <p style="color:var(--ink); margin-bottom:8px;">Talk directly to <strong>${p.buyerName}</strong> at <strong class="mono">${p.phone}</strong> — open right now in ZIP ${p.zip}.</p>
    <p class="subtle" style="margin:0;">No call center. Free 2-minute ballpark estimate. heate.rs connects you with local licensed plumbers; we do not install.</p>
  `;
  document.getElementById('modal').hidden = false;
}

function setDemoMode(mode, zip) {
  S.emergency = (mode === 'emergency');
  S.zip = zip;
  S.step = 'age';
  syncCoverage();
  renderFunnel();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncCoverage() {
  const p = getZipProfile(S.zip);
  const showCall = p.covered && p.open;
  ['hdr-call', 'em-call-btn', 'mob-call', 'bottom-live-row', 'bottom-call-btn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.hidden = !showCall;
  });
  if (showCall) {
    document.getElementById('hdr-call-text').textContent = `Call ${p.phone}`;
    document.getElementById('bottom-live-text').textContent = `Open right now in ${p.zip} · ${p.buyerName}`;
    document.getElementById('bottom-call-btn').textContent = `Call ${p.phone} for a free estimate`;
  }
  document.getElementById('em-banner').hidden = !S.emergency;
}

function focusFunnel() {
  document.getElementById('funnel-box').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// =========================================================================
// 3-BUTTON 3D WATER HEATER (Still-first paint -> Lazy WebGL .glb)
// =========================================================================
function pickStage(yr) {
  S.stageAge = yr;
  document.querySelectorAll('[data-stage-yr]').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.stageYr, 10) === yr);
  });
  document.getElementById('stage-caption').textContent = STAGE_CAPTIONS[yr] || STAGE_CAPTIONS[10];
  const still = document.getElementById('stage-still');
  if (still) still.src = `./stills/gas-tank-50-y${yr}-cut.webp`;
  if (S.viewer3d) {
    S.viewer3d.setMode('age');
    S.viewer3d.setAge(yr);
    S.viewer3d.setCut(82);
  }
}

function boot3DViewer() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (reduced || saveData) return;

  const root = document.getElementById('heater-3d');
  const start = () => {
    import('./assets/viewer-3d.js').then(({ mountViewer3D }) => {
      S.viewer3d = mountViewer3D(root, {
        unit: 'gas-tank-50',
        age: S.stageAge,
        cut: 82,
        mode: 'age',
        autoRotate: true
      });
    }).catch(() => {});
  };
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 800 });
  else setTimeout(start, 200);
}

// =========================================================================
// 1-CLICK HOT WATER SAFETY TOGGLE
// =========================================================================
function setSafeView(withMixer) {
  document.getElementById('seg-plain').classList.toggle('active', !withMixer);
  document.getElementById('seg-mixer').classList.toggle('active', withMixer);
  const el = document.getElementById('safe-copy');
  if (withMixer) {
    el.innerHTML = `A new tank + simple mixer valve keeps water hot (<button type="button" class="fact-tap" onclick="openSource('mix')">140°F</button>) inside to kill germs, and mixes in cold water so it pours safe (<button type="button" class="fact-tap" onclick="openSource('mix')">120°F</button>) at every faucet.`;
    if (S.viewer3d) S.viewer3d.setTemp(140, true);
  } else {
    el.innerHTML = `A plain tank set to <button type="button" class="fact-tap" onclick="openSource('burn')">120°F</button> protects skin from quick burns, but sits right on the edge where <button type="button" class="fact-tap" onclick="openSource('germs')">tank germs grow (77–113°F)</button>.`;
    if (S.viewer3d) S.viewer3d.setTemp(120, false);
  }
}

// =========================================================================
// 1-TAP HERO FUNNEL + INSTANT PRICE REVEAL
// =========================================================================
function pickAge(code, label, isEmergency) {
  S.ageChoice = code;
  S.ageLabel = label;
  if (isEmergency) S.emergency = true;
  if (code === 'under6') pickStage(0);
  else if (code === 'leak' || code === '10+') pickStage(15);
  else pickStage(10);
  S.step = 'zip';
  syncCoverage();
  renderFunnel();
  focusFunnel();
}

function startUpgradeFlow(label) {
  S.ageChoice = 'upgrade';
  S.ageLabel = label;
  S.step = 'zip';
  renderFunnel();
  focusFunnel();
}

function startCallbackFlow() {
  S.ageChoice = '10+';
  S.ageLabel = 'Quick callback request';
  const p = getZipProfile(S.zip);
  S.step = p.covered ? 'reveal' : 'zip';
  renderFunnel();
  focusFunnel();
}

function openEmailOnly() {
  S.step = 'email_only';
  renderFunnel();
  focusFunnel();
}

function verdictForChoice(code) {
  if (code === 'leak') return { badge: 'URGENT', col: 'var(--hot)', title: 'Turn off water & call a pro right away', lowRisk: false };
  if (code === '10+') return { badge: 'HIGH LEAK RISK', col: 'var(--hot)', title: 'Your tank is past the average 10-year mark', lowRisk: false };
  if (code === '6to9') return { badge: 'PLAN AHEAD', col: 'var(--ember)', title: 'Smart time to see prices before it quits', lowRisk: false };
  if (code === 'unsure') return { badge: 'WORTH CHECKING', col: 'var(--ember)', title: 'Most homes in your ZIP have aging tanks', lowRisk: false };
  if (code === 'upgrade') return { badge: 'FREE ESTIMATE', col: 'var(--safe)', title: 'Here’s what a swap usually costs near you', lowRisk: false };
  return { badge: 'LOW RISK FOR NOW', col: 'var(--safe)', title: 'Good news — your tank is probably fine for now!', lowRisk: true };
}

function renderFunnel() {
  const box = document.getElementById('funnel-content');
  const mobBar = document.getElementById('mob-bar');
  if (mobBar) {
    mobBar.hidden = (window.innerWidth < 768 && (S.step === 'zip' || S.step === 'reveal' || S.step === 'email_only'));
  }

  if (S.step === 'age') {
    box.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <strong style="font-size:1.08rem;">How old is your water heater?</strong>
        <span class="subtle" style="font-weight:750;">20 sec · Free</span>
      </div>
      <div class="age-grid">
        <button type="button" class="tap-tile" onclick="pickAge('under6', 'Under 6 years', false)">
          Under 6 yrs <small>Just checking</small>
        </button>
        <button type="button" class="tap-tile" onclick="pickAge('6to9', '6–9 years old', false)">
          6 – 9 yrs <small>Getting older</small>
        </button>
        <button type="button" class="tap-tile" onclick="pickAge('10+', '10+ years old', false)">
          10+ years <small>Past average life</small>
        </button>
        <button type="button" class="tap-tile" onclick="pickAge('unsure', 'Not sure of age', false)">
          No idea <small>Check my ZIP</small>
        </button>
      </div>
      <button type="button" class="tap-urgent" onclick="pickAge('leak', 'Leaking or no hot water', true)">
        <span>It’s leaking or I have no hot water right now</span>
        <span>→</span>
      </button>

      <ul class="trust-list">
        <li><span class="trust-check">✓</span> 1 vetted local plumber — never shared with 10 companies</li>
        <li><span class="trust-check">✓</span> Free local price check — zero pressure to buy</li>
        <li><span class="trust-check">✓</span> Straight to a real local pro, not a call center</li>
      </ul>

      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-top:12px; font-size:0.82rem;" class="muted">
        <button type="button" class="link-btn" onclick="document.getElementById('quote-check').scrollIntoView({behavior:'smooth'})">Check a quote I already got</button>
        <button type="button" class="link-btn" onclick="openEmailOnly()">Email me a 1-page checklist</button>
      </div>
    `;
    return;
  }

  if (S.step === 'zip') {
    box.innerHTML = `
      <form onsubmit="submitZip(event)" style="display:flex; flex-direction:column; gap:14px;">
        <div class="subtle" style="font-weight:800; text-transform:uppercase;">Step 2 of 2 · See your local price</div>
        <h3 style="font-size:1.3rem; margin:0;">What’s your 5-digit ZIP code?</h3>
        <p class="muted" style="font-size:0.92rem; margin:0;">We’ll show your ballpark installed price right away — no email required.</p>
        <input id="f-zip" class="input mono" type="text" inputmode="numeric" maxlength="5" required value="${S.zip}" placeholder="e.g. 78704" style="font-size:1.15rem; font-weight:800;" />
        <div style="display:flex; align-items:center; gap:14px;">
          <button type="button" class="link-btn subtle" onclick="S.step='age';renderFunnel();">← Back</button>
          <button type="submit" class="btn btn-primary" style="flex:1;">See my local price →</button>
        </div>
      </form>
    `;
    return;
  }

  if (S.step === 'reveal') {
    const p = getZipProfile(S.zip);
    const v = verdictForChoice(S.ageChoice);

    // Price Reveal header (always shown free, never gated!)
    const revealHeader = `
      <div class="price-reveal">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
          <span class="mono" style="font-size:0.74rem; font-weight:850; color:${v.col};">${v.badge} · ZIP ${p.zip}</span>
          <button type="button" class="link-btn subtle" onclick="S.step='age';renderFunnel();">Change</button>
        </div>
        <div style="font-weight:800; font-size:1rem; margin-bottom:6px;">${v.title}</div>
        <div class="price-big mono">$${p.price[0].toLocaleString()} – $${p.price[1].toLocaleString()}</div>
        <div class="subtle" style="margin-top:3px;">Typical installed range · ${p.water}</div>
      </div>
    `;

    // Low-risk visitor: offer a friendly reminder first (honest PRD rule!)
    if (v.lowRisk) {
      box.innerHTML = revealHeader + `
        <form onsubmit="submitEmailDone(event, 'Reminder set! We’ll send a quiet check-in when your tank gets closer to year 8 — never calls or spam.')" style="display:flex; flex-direction:column; gap:10px;">
          <strong style="font-size:0.95rem;">No rush to buy. Want a free reminder when it turns 8?</strong>
          <input required type="email" class="input" placeholder="you@example.com" />
          <p class="subtle" style="margin:0; color:var(--safe);"><strong>Email only:</strong> Never triggers a call or text. Unsubscribe in 1 tap.</p>
          <button type="submit" class="btn btn-safe btn-block">Remind me later (free)</button>
          <button type="button" class="link-btn subtle" style="align-self:center; margin-top:4px;" onclick="S.ageChoice='upgrade';renderFunnel();">Actually, I still want a local quote →</button>
        </form>
      `;
      return;
    }

    // Uncovered ZIP (e.g. 99501 or 5xxxx): plain honest no-coverage path!
    if (!p.covered) {
      box.innerHTML = revealHeader + `
        <form onsubmit="submitEmailDone(event, 'Sent! We’ll email your free price checklist and let you know when a vetted plumber covers ZIP ' + p.zip + '.')" style="display:flex; flex-direction:column; gap:10px;">
          <strong style="font-size:1rem;">Honest heads-up: we don’t have a vetted plumber in ${p.zip} yet.</strong>
          <p class="muted" style="font-size:0.88rem; margin:0;">We won’t promise quotes we can’t deliver. Want our 1-page checklist and a note when a local pro opens near you?</p>
          <input required type="email" class="input" placeholder="you@example.com" />
          <p class="subtle" style="margin:0;"><strong>Email only:</strong> Never sold, never calls. Unsubscribe in 1 tap.</p>
          <button type="submit" class="btn btn-safe btn-block">Email my free checklist</button>
        </form>
      `;
      return;
    }

    // Covered ZIP: Instant Relief Call Box + 1-Tap Exact Free Quote Form
    box.innerHTML = revealHeader + `
      <div class="call-box">
        <div class="live-pill"><span class="live-dot" aria-hidden="true"></span> Open right now · ${p.buyerName}</div>
        <a href="tel:${p.phone.replace(/[^\d+]/g, '')}" onclick="openCallModal(event)" class="btn btn-safe btn-block">
          Call ${p.phone} for a 2-min estimate
        </a>
        <div class="subtle" style="text-align:center;">Talk straight to a local pro — no call center, no pressure.</div>
      </div>

      <form onsubmit="submitLead(event)" style="display:flex; flex-direction:column; gap:10px;">
        <strong style="font-size:0.92rem;">Or have ${p.buyerName} reach out (~${p.mins} min):</strong>
        <div class="field-row">
          <input required name="name" autocomplete="name" class="input" placeholder="Your name" />
          <input required name="phone" type="tel" inputmode="tel" autocomplete="tel" class="input mono" placeholder="Phone number" />
        </div>
        <div class="field-row">
          <label class="card-soft" style="padding:9px; text-align:center; font-size:0.84rem; font-weight:750; cursor:pointer;">
            <input type="radio" name="pref" value="Call" checked style="margin-right:5px;" />Call me
          </label>
          <label class="card-soft" style="padding:9px; text-align:center; font-size:0.84rem; font-weight:750; cursor:pointer;">
            <input type="radio" name="pref" value="Text" style="margin-right:5px;" />Text me
          </label>
        </div>
        <p class="subtle" style="margin:0; line-height:1.38;">
          By tapping below, you agree that heate.rs and <strong>${p.buyerName}</strong> (only this 1 local pro) may call or text you about your water heater. Free estimate — zero obligation. heate.rs does not install.
        </p>
        <button type="submit" class="btn btn-primary btn-block">Lock in my exact free quote →</button>
      </form>
    `;
    return;
  }

  if (S.step === 'done') {
    const p = getZipProfile(S.zip);
    box.innerHTML = `
      <div style="background:var(--safe-soft); border:1.5px solid var(--safe); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:10px;">
        <div class="subtle" style="color:var(--safe); font-weight:850; text-transform:uppercase;">You’re all set!</div>
        <h3 style="font-size:1.3rem; margin:0;">${p.buyerName} got your request</h3>
        <p class="muted" style="font-size:0.92rem; margin:0;">Expect a message in about <strong>${p.mins} minutes</strong>. Good questions to ask: are permits, a drain pan, and hauling away the old tank included?</p>
        <a href="tel:${p.phone.replace(/[^\d+]/g, '')}" onclick="openCallModal(event)" class="btn btn-safe btn-sm" style="align-self:flex-start;">Want to talk right now? Call ${p.phone}</a>
        <div><button type="button" class="link-btn subtle" onclick="S.step='age';renderFunnel();">Start over</button></div>
      </div>
    `;
    return;
  }

  if (S.step === 'email_only') {
    box.innerHTML = `
      <form onsubmit="submitEmailDone(event, 'Checklist sent! We will never call, text, or pass your email to any plumber.')" style="display:flex; flex-direction:column; gap:12px;">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <strong style="font-size:1.05rem;">Email me the 1-page checklist</strong>
          <button type="button" class="link-btn subtle" onclick="S.step='age';renderFunnel();">← Back</button>
        </div>
        <p class="muted" style="font-size:0.9rem; margin:0;">3 things to check on your tank today + fair price tips so you never overpay.</p>
        <input required type="email" class="input" placeholder="you@example.com" />
        <p class="subtle" style="margin:0; color:var(--safe);"><strong>Email only:</strong> Never calls, never texts, never shared with installers. Unsubscribe in 1 tap.</p>
        <button type="submit" class="btn btn-safe btn-block">Send my free checklist</button>
      </form>
    `;
  }
}

function submitZip(e) {
  e.preventDefault();
  const z = (document.getElementById('f-zip').value || '').trim();
  if (!/^\d{5}$/.test(z)) return;
  S.zip = z;
  S.step = 'reveal';
  syncCoverage();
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
      <div class="subtle" style="color:var(--safe); font-weight:850; text-transform:uppercase;">Sent · Email only</div>
      <p style="font-weight:750; margin:0;">${msg}</p>
      <div><button type="button" class="link-btn subtle" onclick="S.step='age';renderFunnel();">← Back</button></div>
    </div>
  `;
}

// =========================================================================
// 1-LINE VISUAL QUOTE CHECKER
// =========================================================================
function updateQuoteCheck() {
  const amt = Math.max(0, parseFloat(document.getElementById('qc-amount').value) || 0);
  const lo = 1400, hi = 2600, maxScale = 6000;
  const pinPct = Math.max(3, Math.min(97, (amt / maxScale) * 100));

  document.getElementById('qc-pin').style.left = `${pinPct}%`;
  const lbl = document.getElementById('qc-pin-label');
  lbl.style.left = `${Math.max(12, Math.min(88, pinPct))}%`;
  lbl.textContent = `Yours: $${Math.round(amt).toLocaleString()}`;

  const verdict = document.getElementById('qc-verdict');
  if (amt > hi) {
    verdict.textContent = 'That’s above the normal range — worth getting a free second quote.';
    verdict.style.color = 'var(--ember)';
  } else if (amt < lo) {
    verdict.textContent = 'That’s lower than usual — double-check if permits & haul-away are included.';
    verdict.style.color = 'var(--safe)';
  } else {
    verdict.textContent = 'Right in the normal range for a standard tank swap.';
    verdict.style.color = 'var(--safe)';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  syncCoverage();
  renderFunnel();
  updateQuoteCheck();
  boot3DViewer();
});
