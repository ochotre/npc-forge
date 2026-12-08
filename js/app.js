/**
 * NPC Forge — Lightweight D&D 5.5e / 2024 Commoner Generator
 * Clean, zero-dependency, bilingual (es/en) via window.NPC_I18N.
 */
(function () {
  'use strict';

  const { t } = window.NPC_I18N;
  const ui = t.ui;
  const data = t.data;

  const FIRST = {
    masc: ['Aldric', 'Bram', 'Cedric', 'Dorian', 'Edric', 'Finnian', 'Gareth', 'Hadrian', 'Ivo', 'Jorund', 'Kael', 'Leoric', 'Merrick', 'Osric', 'Perrin', 'Quentin', 'Roderic', 'Soren', 'Thorne', 'Ulric', 'Vance', 'Wulfric', 'Yorick'],
    fem: ['Aelis', 'Brienne', 'Cora', 'Daphne', 'Elowen', 'Faye', 'Gwendolyn', 'Helena', 'Isolde', 'Jora', 'Liora', 'Maeve', 'Nerys', 'Odette', 'Phaedra', 'Rowena', 'Seraphine', 'Tamsin', 'Una', 'Vespera', 'Wynne', 'Ysolde'],
    nb: ['Ash', 'Briar', 'Cedar', 'Dale', 'Ember', 'Fern', 'Grey', 'Haven', 'Indigo', 'Juniper', 'Lark', 'Moss', 'Onyx', 'Pike', 'Quill', 'River', 'Sage', 'Vale', 'Wren']
  };

  const LAST = [
    'Ashford', 'Blackwood', 'Brightwater', 'Copperfield', 'Dunhollow',
    'Fairbrook', 'Greymoor', 'Hartwell', 'Ironvale', 'Kestrel',
    'Langley', 'Marsh', 'Northam', 'Oakenshield', 'Pebblebrook',
    'Ravenscroft', 'Stonehill', 'Thornbury', 'Underhill', 'Whitlock'
  ];

  const STAT_ORDER = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
  const PROFICIENCY_BONUS = 2;

  let customMode = false;
  let currentNpc = null;
  let toastTimer = null;

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const capitalize = (str) => (str ? str.charAt(0).toUpperCase() + str.slice(1) : '');

  function calcMod(score) {
    const n = Number(score);
    const val = Number.isFinite(n) ? Math.floor((n - 10) / 2) : 0;
    return (val >= 0 ? '+' : '') + val;
  }

  function rollCoinCount() {
    const r = Math.random();
    if (r < 0.30) return 2;
    if (r < 0.90) return randInt(3, 5);
    if (r < 0.98) return randInt(6, 9);
    return 10;
  }

  function rollCoinType() {
    const r = Math.random();
    if (r < 0.30) return data.coinTypes[0];
    if (r < 0.90) return data.coinTypes[1];
    return data.coinTypes[2];
  }

  function rollBaseStat() {
    const r = Math.random();
    if (r < 0.60) return randInt(10, 11);
    if (r < 0.85) return randInt(8, 9);
    return 12;
  }

  function generateCommonerStats() {
    const vals = STAT_ORDER.map(() => rollBaseStat());
    const count12 = () => vals.filter((v) => v === 12).length;
    const count8 = () => vals.filter((v) => v === 8).length;
    const countLow = () => vals.filter((v) => v === 8 || v === 9).length;

    // Si tiene 2+ stats en 12, debe tener mínimo 3 en 8
    if (count12() >= 2) {
      while (count8() < 3) {
        const midCandidates = vals
          .map((v, i) => (v !== 8 && v !== 12 ? i : -1))
          .filter((i) => i !== -1);
        const targetIdx = midCandidates.length > 0
          ? pick(midCandidates)
          : pick(vals.map((v, i) => (v === 12 ? i : -1)).filter((i) => i !== -1));
        vals[targetIdx] = 8;
      }
    }

    // Si tiene 2+ stats en 8 o 9, debe tener mínimo 1 en 12
    if (countLow() >= 2 && count12() === 0) {
      const midCandidates = vals
        .map((v, i) => (v === 10 || v === 11 ? i : -1))
        .filter((i) => i !== -1);
      const targetIdx = midCandidates.length > 0
        ? pick(midCandidates)
        : randInt(0, vals.length - 1);
      vals[targetIdx] = 12;
    }

    const stats = {};
    STAT_ORDER.forEach((key, idx) => { stats[key] = vals[idx]; });
    return stats;
  }

  function pickWeapon() {
    return Math.random() < 0.001
      ? pick(data.weapons.rare)
      : pick(data.weapons.common);
  }

  function formatSigned(val) {
    return (val >= 0 ? '+' : '') + val;
  }

  function getWeaponAbilityMod(weapon, stats) {
    const strMod = Math.floor(((Number(stats.STR) || 10) - 10) / 2);
    const dexMod = Math.floor(((Number(stats.DEX) || 10) - 10) / 2);
    if (weapon.ability === 'dex') return dexMod;
    if (weapon.ability === 'finesse') return Math.max(strMod, dexMod);
    return strMod;
  }

  function buildAttackParts(weapon, stats) {
    const mod = getWeaponAbilityMod(weapon, stats);
    const toHit = formatSigned(PROFICIENCY_BONUS + mod);

    let distanceText = '';
    if (weapon.mode === 'melee') {
      distanceText = `${ui.reachPrefix} ${weapon.reach} ${ui.ftUnit}`;
    } else if (weapon.mode === 'ranged') {
      distanceText = `${ui.rangePrefix} ${weapon.range} ${ui.ftUnit}`;
    } else {
      distanceText = `${ui.reachPrefix} ${weapon.reach} ${ui.ftUnit} ${ui.orRange} ${weapon.range} ${ui.ftUnit}`;
    }

    let dmgAvg;
    let dmgRoll = '';
    if (weapon.dice) {
      dmgAvg = Math.max(1, Math.floor(weapon.avg + mod));
      if (mod > 0) dmgRoll = `(${weapon.dice} + ${mod})`;
      else if (mod < 0) dmgRoll = `(${weapon.dice} - ${Math.abs(mod)})`;
      else dmgRoll = `(${weapon.dice})`;
    } else {
      dmgAvg = Math.max(1, 1 + mod);
    }

    return { toHit, distanceText, dmgAvg, dmgRoll };
  }

  function renderAttackHtml(npc) {
    const w = npc.weapon;
    const { toHit, distanceText, dmgAvg, dmgRoll } = buildAttackParts(w, npc.stats);
    const rollSpan = dmgRoll ? ` <span class="dice-pill">${escapeHtml(dmgRoll)}</span>` : '';
    const dmgSuffix = window.NPC_I18N.lang === 'es'
      ? `${ui.damageWord} ${w.dmgType}`
      : `${w.dmgType.charAt(0).toUpperCase() + w.dmgType.slice(1)} ${ui.damageWord}`;

    return `
      <strong><em>${escapeHtml(w.name)}.</em></strong>
      <em>${escapeHtml(ui.attackTypes[w.mode])}</em>
      <span class="dice-pill">${escapeHtml(toHit)}</span>,
      ${escapeHtml(distanceText)}.
      <em>${escapeHtml(ui.hitLabel)}</em>
      ${dmgAvg}${rollSpan} ${escapeHtml(dmgSuffix)}.
      <span class="combat-prof">${escapeHtml(ui.profNote)}</span>
    `;
  }

  function buildGear() {
    const parts = [
      ui.gearClothes,
      `${rollCoinCount()} ${rollCoinType()}`,
      ui.gearTool
    ];
    if (Math.random() >= 0.25) {
      parts.push(pick(data.trinkets));
    }
    return parts.join(', ');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('toastNotice');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
  }

  function generateNpc(opts) {
    const options = opts || {};
    const species = options.species || pick(data.species);
    const randomGenders = data.genders.filter((g) => g.id !== 'nb');
    const gender = options.gender || pick(randomGenders);
    const first = pick(FIRST[gender.id]);
    const last = pick(LAST);
    const baseJob = options.job || pick(data.jobs);

    let age;
    if (options.age != null) {
      age = options.age;
    } else if (Math.random() < 0.15) {
      age = randInt(12, 17);
    } else {
      let lo = Math.max(species.adult[0], 18);
      const hi = species.adult[1];
      if (lo > hi) lo = hi;
      age = randInt(lo, hi);
    }

    const job = age < 18
      ? ui.apprenticePrefix + (window.NPC_I18N.lang === 'es' ? baseJob.toLowerCase() : baseJob)
      : baseJob;

    const stats = generateCommonerStats();

    const look = data.formatLook(
      pick(data.hair),
      pick(data.build),
      pick(data.face),
      pick(data.clothes)
    );
    const hook = pick(data.hooks);
    const blurb = data.formatBlurb(first, last, gender.id, job, species.name, age, look, hook);

    return {
      name: `${first} ${last}`,
      species: species.name,
      gender: gender.label,
      age: String(age),
      job,
      alignment: pick(data.alignments),
      lang: species.lang ? `${ui.commonLang}${ui.langJoin}${species.lang}` : ui.commonLang,
      stats,
      hp: '4',
      ac: '10',
      speed: `${species.speed} ${ui.speedUnit}`,
      trait: capitalize(pick(data.traits)),
      ideal: capitalize(pick(data.ideals)),
      bond: capitalize(pick(data.bonds)),
      flaw: capitalize(pick(data.flaws)),
      look: capitalize(look),
      voice: capitalize(pick(data.voices)),
      hook: capitalize(hook),
      blurb,
      weapon: pickWeapon(),
      gear: buildGear()
    };
  }

  function bindEditableFields(sheetEl) {
    sheetEl.querySelectorAll('[data-k]').forEach((el) => {
      el.addEventListener('input', () => {
        const key = el.getAttribute('data-k');
        const val = el.textContent.trim();
        if (key.startsWith('stat.')) {
          const statKey = key.slice(5);
          currentNpc.stats[statKey] = val;
          const modEl = el.parentElement.querySelector('.stat-mod');
          if (modEl) modEl.textContent = `(${calcMod(val)})`;
          if (statKey === 'STR' || statKey === 'DEX') {
            const combatEl = document.getElementById('combatNote');
            if (combatEl) combatEl.innerHTML = renderAttackHtml(currentNpc);
          }
        } else {
          currentNpc[key] = val;
        }
      });
    });
  }

  function buildClipboardText(npc) {
    const s = npc.stats;
    const sk = ui.statKeys;
    return [
      `${npc.name} | ${npc.species} · ${npc.gender} · ${npc.age} ${ui.ageSuffix} | ${npc.job}`,
      npc.blurb,
      `${ui.acLabel} ${npc.ac} | ${ui.hpLabel} ${npc.hp} | ${ui.speedLabel} ${npc.speed}`,
      `${sk.STR} ${s.STR} (${calcMod(s.STR)}) | ${sk.DEX} ${s.DEX} (${calcMod(s.DEX)}) | ${sk.CON} ${s.CON} (${calcMod(s.CON)}) | ${sk.INT} ${s.INT} (${calcMod(s.INT)}) | ${sk.WIS} ${s.WIS} (${calcMod(s.WIS)}) | ${sk.CHA} ${s.CHA} (${calcMod(s.CHA)})`,
      `${ui.lookLabel}: ${npc.look}`,
      `${ui.voiceLabel}: ${npc.voice}`,
      `${ui.traitLabel}: ${npc.trait}. ${ui.idealLabel}: ${npc.ideal}. ${ui.bondLabel}: ${npc.bond}. ${ui.flawLabel}: ${npc.flaw}.`,
      `${ui.hookLabel}: ${npc.hook}`
    ].join('\n');
  }

  function renderNpc(npc) {
    const sheetEl = document.getElementById('sheet');
    if (!sheetEl) return;

    const statsHtml = STAT_ORDER.map((k) => {
      const val = npc.stats[k];
      return `
        <div class="stat-cell">
          <span class="stat-abbr">${escapeHtml(ui.statKeys[k])}</span>
          <span class="stat-val-row"><b class="stat-score" contenteditable="true" data-k="stat.${k}">${escapeHtml(val)}</b> <span class="stat-mod">(${calcMod(val)})</span></span>
        </div>`;
    }).join('');

    sheetEl.innerHTML = `
      <div class="sheet-header">
        <p class="sheet-kicker">${escapeHtml(ui.kicker)}</p>
        <h2 class="npc-name" contenteditable="true" data-k="name">${escapeHtml(npc.name)}</h2>
        <div class="npc-tags">
          <span class="npc-tag" contenteditable="true" data-k="species">${escapeHtml(npc.species)}</span>
          <span class="npc-tag" contenteditable="true" data-k="gender">${escapeHtml(npc.gender)}</span>
          <span class="npc-tag"><span contenteditable="true" data-k="age">${escapeHtml(npc.age)}</span> ${escapeHtml(ui.ageSuffix)}</span>
          <span class="npc-tag" contenteditable="true" data-k="job">${escapeHtml(npc.job)}</span>
        </div>
      </div>

      <p class="npc-blurb" contenteditable="true" data-k="blurb">${escapeHtml(npc.blurb)}</p>

      <div class="sheet-grid">
        <section class="sheet-col" aria-label="${escapeHtml(ui.personaHeading)}">
          <h3 class="section-heading">${escapeHtml(ui.personaHeading)}</h3>
          <dl class="kv-list">
            <dt>${escapeHtml(ui.lookLabel)}</dt><dd contenteditable="true" data-k="look">${escapeHtml(npc.look)}</dd>
            <dt>${escapeHtml(ui.voiceLabel)}</dt><dd contenteditable="true" data-k="voice">${escapeHtml(npc.voice)}</dd>
            <dt>${escapeHtml(ui.jobLabel)}</dt><dd contenteditable="true" data-k="job">${escapeHtml(npc.job)}</dd>
            <dt>${escapeHtml(ui.traitLabel)}</dt><dd contenteditable="true" data-k="trait">${escapeHtml(npc.trait)}</dd>
            <dt>${escapeHtml(ui.idealLabel)}</dt><dd contenteditable="true" data-k="ideal">${escapeHtml(npc.ideal)}</dd>
            <dt>${escapeHtml(ui.bondLabel)}</dt><dd contenteditable="true" data-k="bond">${escapeHtml(npc.bond)}</dd>
            <dt>${escapeHtml(ui.flawLabel)}</dt><dd contenteditable="true" data-k="flaw">${escapeHtml(npc.flaw)}</dd>
            <dt>${escapeHtml(ui.hookLabel)}</dt><dd contenteditable="true" data-k="hook">${escapeHtml(npc.hook)}</dd>
          </dl>
        </section>

        <section class="sheet-col" aria-label="${escapeHtml(ui.sheetHeading)}">
          <h3 class="section-heading">${escapeHtml(ui.sheetHeading)}</h3>
          <div class="stats-grid" aria-label="${escapeHtml(ui.statsAria)}">${statsHtml}</div>
          <dl class="kv-list">
            <dt>${escapeHtml(ui.acLabel)}</dt><dd contenteditable="true" data-k="ac">${escapeHtml(npc.ac)}</dd>
            <dt>${escapeHtml(ui.hpLabel)}</dt><dd contenteditable="true" data-k="hp">${escapeHtml(npc.hp)}</dd>
            <dt>${escapeHtml(ui.speedLabel)}</dt><dd contenteditable="true" data-k="speed">${escapeHtml(npc.speed)}</dd>
            <dt>${escapeHtml(ui.alignmentLabel)}</dt><dd contenteditable="true" data-k="alignment">${escapeHtml(npc.alignment)}</dd>
            <dt>${escapeHtml(ui.langLabel)}</dt><dd contenteditable="true" data-k="lang">${escapeHtml(npc.lang)}</dd>
            <dt>${escapeHtml(ui.gearLabel)}</dt><dd contenteditable="true" data-k="gear">${escapeHtml(npc.gear)}</dd>
          </dl>
          <p class="combat-note" id="combatNote">${renderAttackHtml(npc)}</p>
        </section>
      </div>

      <div class="sheet-actions">
        <button class="btn-primary" id="btnAnother" type="button">${escapeHtml(ui.anotherBtn)}</button>
        <button class="btn-secondary" id="btnCopy" type="button">${escapeHtml(ui.copyBtn)}</button>
        <button class="btn-secondary" id="btnExportPdf" type="button">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
          <span>${escapeHtml(ui.exportPdfBtn)}</span>
        </button>
      </div>
    `;

    bindEditableFields(sheetEl);

    document.getElementById('btnAnother').addEventListener('click', () => {
      currentNpc = runGenerate();
      renderNpc(currentNpc);
    });

    document.getElementById('btnCopy').addEventListener('click', () => {
      const text = buildClipboardText(currentNpc);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast(ui.copiedToast))
          .catch(() => showToast(ui.copyErrorToast));
      } else {
        showToast(ui.copyErrorToast);
      }
    });

    document.getElementById('btnExportPdf').addEventListener('click', () => {
      const prevTitle = document.title;
      const npcName = (currentNpc.name || '').trim();
      if (npcName) document.title = `${npcName} — NPC Forge`;
      window.print();
      setTimeout(() => { document.title = prevTitle; }, 500);
    });
  }

  function populateSelects() {
    const speciesSel = document.getElementById('fSpecies');
    const genderSel = document.getElementById('fGender');
    const jobSel = document.getElementById('fJob');

    if (speciesSel) {
      speciesSel.innerHTML = `<option value="">${escapeHtml(ui.anyOption)}</option>` +
        data.species.map((s, idx) => `<option value="${idx}">${escapeHtml(s.name)}</option>`).join('');
    }
    if (genderSel) {
      genderSel.innerHTML = `<option value="">${escapeHtml(ui.anyGenderOption)}</option>` +
        data.genders.map((g) => `<option value="${escapeHtml(g.id)}">${escapeHtml(g.label)}</option>`).join('');
    }
    if (jobSel) {
      jobSel.innerHTML = `<option value="">${escapeHtml(ui.anyOption)}</option>` +
        data.jobs.map((j) => `<option value="${escapeHtml(j)}">${escapeHtml(j)}</option>`).join('');
    }
  }

  function setMode(isCustom) {
    customMode = isCustom;
    const btnRandom = document.getElementById('modeRandom');
    const btnCustom = document.getElementById('modeCustom');
    const fields = document.getElementById('customFields');
    if (btnRandom) btnRandom.setAttribute('aria-pressed', String(!isCustom));
    if (btnCustom) btnCustom.setAttribute('aria-pressed', String(isCustom));
    if (fields) fields.classList.toggle('show', isCustom);
  }

  function runGenerate() {
    if (!customMode) return generateNpc();
    const ageVal = (document.getElementById('fAge')?.value || '').trim();
    const spIdx = document.getElementById('fSpecies')?.value || '';
    const genderId = document.getElementById('fGender')?.value || '';
    const jobVal = document.getElementById('fJob')?.value || '';

    const opts = {};
    if (spIdx !== '') opts.species = data.species[Number(spIdx)];
    if (genderId) opts.gender = data.genders.find((g) => g.id === genderId);
    if (jobVal) opts.job = jobVal;
    if (ageVal !== '') {
      const parsed = Number(ageVal);
      if (!Number.isNaN(parsed) && parsed > 0) opts.age = Math.floor(parsed);
    }
    return generateNpc(opts);
  }

  function initTheme() {
    const savedTheme = localStorage.getItem('npcforge_theme');
    if (savedTheme === 'parchment') {
      document.documentElement.dataset.theme = 'parchment';
    }
    const toggleBtn = document.getElementById('themeToggleBtn');
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-pressed', String(savedTheme === 'parchment'));
    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'parchment' ? '' : 'parchment';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('npcforge_theme', next);
      toggleBtn.setAttribute('aria-pressed', String(next === 'parchment'));
    });
  }

  function initForgeSwitcher() {
    const switcher = document.querySelector('.forge-switcher');
    if (!switcher) return;
    const btn = switcher.querySelector('.forge-switcher-btn');
    document.addEventListener('click', (e) => {
      if (!switcher.contains(e.target)) {
        switcher.classList.remove('open');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && switcher.classList.contains('open')) {
        switcher.classList.remove('open');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function init() {
    initTheme();
    initForgeSwitcher();
    populateSelects();

    document.getElementById('modeRandom')?.addEventListener('click', () => setMode(false));
    document.getElementById('modeCustom')?.addEventListener('click', () => setMode(true));
    document.getElementById('btnGenerate')?.addEventListener('click', () => {
      currentNpc = runGenerate();
      renderNpc(currentNpc);
    });

    currentNpc = generateNpc();
    renderNpc(currentNpc);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
