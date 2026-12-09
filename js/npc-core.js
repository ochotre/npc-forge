/**
 * NPC Forge — Shared Core Utilities, Sheet Renderer & Library Storage
 * Used by both index.html (app.js) and library.html (library.js).
 */
(function (global) {
  'use strict';

  const { t, lang } = global.NPC_I18N;
  const ui = t.ui;

  const STAT_ORDER = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
  const PROFICIENCY_BONUS = 2;
  const LIBRARY_STORAGE_KEY = 'npcforge_library_v1';

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function calcMod(score) {
    const n = Number(score);
    const val = Number.isFinite(n) ? Math.floor((n - 10) / 2) : 0;
    return (val >= 0 ? '+' : '') + val;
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
    const dmgSuffix = lang === 'es'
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

  function buildSheetInnerHtml(npc, opts) {
    const options = opts || {};
    const editable = Boolean(options.editable);
    const ce = (key) => (editable ? ` contenteditable="true" data-k="${key}"` : '');
    const kickerText = options.kicker || (editable ? ui.kicker : ui.librarySheetKicker);
    const combatIdAttr = options.combatNoteId ? ` id="${escapeHtml(options.combatNoteId)}"` : '';

    const statsHtml = STAT_ORDER.map((k) => {
      const val = npc.stats[k];
      return `
        <div class="stat-cell">
          <span class="stat-abbr">${escapeHtml(ui.statKeys[k])}</span>
          <span class="stat-val-row"><b class="stat-score"${ce(`stat.${k}`)}>${escapeHtml(val)}</b> <span class="stat-mod">(${calcMod(val)})</span></span>
        </div>`;
    }).join('');

    return `
      <div class="sheet-header">
        <p class="sheet-kicker">${escapeHtml(kickerText)}</p>
        <h2 class="npc-name"${ce('name')}>${escapeHtml(npc.name)}</h2>
        <div class="npc-tags">
          <span class="npc-tag"${ce('species')}>${escapeHtml(npc.species)}</span>
          <span class="npc-tag"${ce('gender')}>${escapeHtml(npc.gender)}</span>
          <span class="npc-tag"><span${ce('age')}>${escapeHtml(npc.age)}</span> ${escapeHtml(ui.ageSuffix)}</span>
          <span class="npc-tag"${ce('job')}>${escapeHtml(npc.job)}</span>
        </div>
      </div>

      <p class="npc-blurb"${ce('blurb')}>${escapeHtml(npc.blurb)}</p>

      <div class="sheet-grid">
        <section class="sheet-col" aria-label="${escapeHtml(ui.personaHeading)}">
          <h3 class="section-heading">${escapeHtml(ui.personaHeading)}</h3>
          <dl class="kv-list">
            <dt>${escapeHtml(ui.lookLabel)}</dt><dd${ce('look')}>${escapeHtml(npc.look)}</dd>
            <dt>${escapeHtml(ui.voiceLabel)}</dt><dd${ce('voice')}>${escapeHtml(npc.voice)}</dd>
            <dt>${escapeHtml(ui.jobLabel)}</dt><dd${ce('job')}>${escapeHtml(npc.job)}</dd>
            <dt>${escapeHtml(ui.traitLabel)}</dt><dd${ce('trait')}>${escapeHtml(npc.trait)}</dd>
            <dt>${escapeHtml(ui.idealLabel)}</dt><dd${ce('ideal')}>${escapeHtml(npc.ideal)}</dd>
            <dt>${escapeHtml(ui.bondLabel)}</dt><dd${ce('bond')}>${escapeHtml(npc.bond)}</dd>
            <dt>${escapeHtml(ui.flawLabel)}</dt><dd${ce('flaw')}>${escapeHtml(npc.flaw)}</dd>
            <dt>${escapeHtml(ui.hookLabel)}</dt><dd${ce('hook')}>${escapeHtml(npc.hook)}</dd>
          </dl>
        </section>

        <section class="sheet-col" aria-label="${escapeHtml(ui.sheetHeading)}">
          <h3 class="section-heading">${escapeHtml(ui.sheetHeading)}</h3>
          <div class="stats-grid" aria-label="${escapeHtml(ui.statsAria)}">${statsHtml}</div>
          <dl class="kv-list">
            <dt>${escapeHtml(ui.acLabel)}</dt><dd${ce('ac')}>${escapeHtml(npc.ac)}</dd>
            <dt>${escapeHtml(ui.hpLabel)}</dt><dd${ce('hp')}>${escapeHtml(npc.hp)}</dd>
            <dt>${escapeHtml(ui.speedLabel)}</dt><dd${ce('speed')}>${escapeHtml(npc.speed)}</dd>
            <dt>${escapeHtml(ui.alignmentLabel)}</dt><dd${ce('alignment')}>${escapeHtml(npc.alignment)}</dd>
            <dt>${escapeHtml(ui.langLabel)}</dt><dd${ce('lang')}>${escapeHtml(npc.lang)}</dd>
            <dt>${escapeHtml(ui.gearLabel)}</dt><dd${ce('gear')}>${escapeHtml(npc.gear)}</dd>
          </dl>
          <p class="combat-note"${combatIdAttr}>${renderAttackHtml(npc)}</p>
        </section>
      </div>

      ${options.actionsHtml ? `<div class="sheet-actions">${options.actionsHtml}</div>` : ''}
    `;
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

  function buildTxtContent(npc) {
    const s = npc.stats;
    const sk = ui.statKeys;
    const w = npc.weapon;
    const { toHit, distanceText, dmgAvg, dmgRoll } = buildAttackParts(w, s);
    const dmgSuffix = lang === 'es'
      ? `${ui.damageWord} ${w.dmgType}`
      : `${w.dmgType.charAt(0).toUpperCase() + w.dmgType.slice(1)} ${ui.damageWord}`;
    const rollPart = dmgRoll ? ` ${dmgRoll}` : '';
    const attackLine = `${w.name}. ${ui.attackTypes[w.mode]} ${toHit}, ${distanceText}. ${ui.hitLabel} ${dmgAvg}${rollPart} ${dmgSuffix}. ${ui.profNote}`;

    return [
      ui.txtHeaderTitle,
      '==================================================',
      `${npc.name}`,
      `${npc.species} · ${npc.gender} · ${npc.age} ${ui.ageSuffix} · ${npc.job}`,
      '',
      npc.blurb,
      '',
      `[ ${ui.personaHeading.toUpperCase()} ]`,
      `${ui.lookLabel}: ${npc.look}`,
      `${ui.voiceLabel}: ${npc.voice}`,
      `${ui.jobLabel}: ${npc.job}`,
      `${ui.traitLabel}: ${npc.trait}`,
      `${ui.idealLabel}: ${npc.ideal}`,
      `${ui.bondLabel}: ${npc.bond}`,
      `${ui.flawLabel}: ${npc.flaw}`,
      `${ui.hookLabel}: ${npc.hook}`,
      '',
      `[ ${ui.sheetHeading.toUpperCase()} ]`,
      `${sk.STR}: ${s.STR} (${calcMod(s.STR)}) | ${sk.DEX}: ${s.DEX} (${calcMod(s.DEX)}) | ${sk.CON}: ${s.CON} (${calcMod(s.CON)})`,
      `${sk.INT}: ${s.INT} (${calcMod(s.INT)}) | ${sk.WIS}: ${s.WIS} (${calcMod(s.WIS)}) | ${sk.CHA}: ${s.CHA} (${calcMod(s.CHA)})`,
      `${ui.acLabel}: ${npc.ac} | ${ui.hpLabel}: ${npc.hp} | ${ui.speedLabel}: ${npc.speed}`,
      `${ui.alignmentLabel}: ${npc.alignment}`,
      `${ui.langLabel}: ${npc.lang}`,
      `${ui.gearLabel}: ${npc.gear}`,
      `${ui.txtAttackLabel}: ${attackLine}`,
      ''
    ].join('\n');
  }

  function triggerDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function slugifyFilename(name, fallback) {
    const slug = String(name || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return slug || fallback;
  }

  function downloadNpcTxt(npc) {
    const filename = `${slugifyFilename(npc.name, 'npc-forge')}.txt`;
    triggerDownload(filename, buildTxtContent(npc), 'text/plain;charset=utf-8');
    showToast(ui.txtExportedToast);
  }

  function copyNpcToClipboard(npc) {
    const text = buildClipboardText(npc);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(ui.copiedToast))
        .catch(() => showToast(ui.copyErrorToast));
    } else {
      showToast(ui.copyErrorToast);
    }
  }

  function printNpcSheet(npc) {
    const prevTitle = document.title;
    const npcName = (npc.name || '').trim();
    if (npcName) document.title = `${npcName} — NPC Forge`;
    window.print();
    setTimeout(() => { document.title = prevTitle; }, 500);
  }

  function showToast(msg) {
    const el = document.getElementById('toastNotice');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function cloneNpc(npc) {
    return JSON.parse(JSON.stringify(npc));
  }

  function generateLibraryId() {
    return 'npc_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function loadLibrary() {
    try {
      const raw = localStorage.getItem(LIBRARY_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((item) => item && item.npc && item.npc.name) : [];
    } catch (_err) {
      return [];
    }
  }

  function updateLibraryBadge(count) {
    const badge = document.getElementById('libraryCountBadge');
    if (badge) badge.textContent = String(count);
  }

  function persistLibrary(list) {
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(list));
    updateLibraryBadge(list.length);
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

  global.NPC_CORE = {
    STAT_ORDER,
    PROFICIENCY_BONUS,
    LIBRARY_STORAGE_KEY,
    escapeHtml,
    calcMod,
    formatSigned,
    renderAttackHtml,
    buildSheetInnerHtml,
    buildClipboardText,
    buildTxtContent,
    triggerDownload,
    downloadNpcTxt,
    copyNpcToClipboard,
    printNpcSheet,
    showToast,
    cloneNpc,
    generateLibraryId,
    loadLibrary,
    updateLibraryBadge,
    persistLibrary,
    initTheme,
    initForgeSwitcher
  };
})(window);
