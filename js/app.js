/**
 * NPC Forge — Lightweight D&D 5.5e / 2024 Commoner Generator
 * Clean, zero-dependency, bilingual (es/en) via window.NPC_I18N + window.NPC_CORE.
 */
(function () {
  'use strict';

  const { t } = window.NPC_I18N;
  const ui = t.ui;
  const data = t.data;
  const core = window.NPC_CORE;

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

  let customMode = false;
  let currentNpc = null;

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const capitalize = (str) => (str ? str.charAt(0).toUpperCase() + str.slice(1) : '');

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
    const vals = core.STAT_ORDER.map(() => rollBaseStat());
    const count12 = () => vals.filter((v) => v === 12).length;
    const count8 = () => vals.filter((v) => v === 8).length;
    const countLow = () => vals.filter((v) => v === 8 || v === 9).length;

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
    core.STAT_ORDER.forEach((key, idx) => { stats[key] = vals[idx]; });
    return stats;
  }

  function pickWeapon() {
    return Math.random() < 0.001
      ? pick(data.weapons.rare)
      : pick(data.weapons.common);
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
          if (modEl) modEl.textContent = `(${core.calcMod(val)})`;
          if (statKey === 'STR' || statKey === 'DEX') {
            const combatEl = document.getElementById('combatNote');
            if (combatEl) combatEl.innerHTML = core.renderAttackHtml(currentNpc);
          }
        } else {
          currentNpc[key] = val;
        }
      });
    });
  }

  function renderNpc(npc) {
    const sheetEl = document.getElementById('sheet');
    if (!sheetEl) return;

    const actionsHtml = `
      <button class="btn-primary" id="btnAnother" type="button">${core.escapeHtml(ui.anotherBtn)}</button>
      <button class="btn-secondary btn-save-library" id="btnSaveNpc" type="button">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
        <span>${core.escapeHtml(npc.libraryId ? ui.updateNpcBtn : ui.saveNpcBtn)}</span>
      </button>
      <button class="btn-secondary" id="btnCopy" type="button">${core.escapeHtml(ui.copyBtn)}</button>
      <button class="btn-secondary" id="btnExportTxt" type="button">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>
        <span>${core.escapeHtml(ui.exportTxtBtn)}</span>
      </button>
      <button class="btn-secondary" id="btnExportPdf" type="button">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
        <span>${core.escapeHtml(ui.exportPdfBtn)}</span>
      </button>
    `;

    sheetEl.innerHTML = core.buildSheetInnerHtml(npc, {
      editable: true,
      combatNoteId: 'combatNote',
      actionsHtml
    });

    bindEditableFields(sheetEl);

    document.getElementById('btnAnother')?.addEventListener('click', () => {
      currentNpc = runGenerate();
      renderNpc(currentNpc);
    });
    document.getElementById('btnSaveNpc')?.addEventListener('click', openSaveModal);
    document.getElementById('btnCopy')?.addEventListener('click', () => core.copyNpcToClipboard(currentNpc));
    document.getElementById('btnExportTxt')?.addEventListener('click', () => core.downloadNpcTxt(currentNpc));
    document.getElementById('btnExportPdf')?.addEventListener('click', () => core.printNpcSheet(currentNpc));
  }

  function getAvailableCategories(library) {
    const seen = new Set();
    const categories = [];
    const addCat = (cat) => {
      const clean = String(cat || '').trim();
      if (clean && !seen.has(clean.toLowerCase())) {
        seen.add(clean.toLowerCase());
        categories.push(clean);
      }
    };
    (ui.defaultCategories || []).forEach(addCat);
    library.forEach((entry) => addCat(entry.category));
    return categories;
  }

  function openSaveModal() {
    const modal = document.getElementById('saveNpcModal');
    const preview = document.getElementById('saveNpcPreview');
    const select = document.getElementById('saveCategorySelect');
    const customInput = document.getElementById('saveCategoryCustom');
    const confirmBtn = document.getElementById('btnConfirmSaveNpc');
    if (!modal || !select || !currentNpc) return;

    const library = core.loadLibrary();
    const isExisting = Boolean(currentNpc.libraryId && library.some((e) => e.id === currentNpc.libraryId));
    const categories = getAvailableCategories(library);

    if (preview) {
      preview.textContent = `${currentNpc.name} — ${currentNpc.species} · ${currentNpc.job}`;
    }

    select.innerHTML = categories
      .map((cat) => `<option value="${core.escapeHtml(cat)}">${core.escapeHtml(cat)}</option>`)
      .join('');

    if (currentNpc.libraryCategory && categories.includes(currentNpc.libraryCategory)) {
      select.value = currentNpc.libraryCategory;
    }
    if (customInput) customInput.value = '';
    if (confirmBtn) confirmBtn.textContent = isExisting ? ui.saveModalUpdateConfirm : ui.saveModalConfirm;

    modal.hidden = false;
    select.focus();
  }

  function closeSaveModal() {
    const modal = document.getElementById('saveNpcModal');
    if (modal) modal.hidden = true;
  }

  function saveCurrentNpc(categoryName) {
    if (!currentNpc) return;
    const library = core.loadLibrary();
    const category = String(categoryName || '').trim() || ui.fallbackCategory;
    const now = new Date().toISOString();
    const existingIdx = currentNpc.libraryId
      ? library.findIndex((entry) => entry.id === currentNpc.libraryId)
      : -1;

    const npcSnapshot = core.cloneNpc(currentNpc);
    delete npcSnapshot.libraryId;
    delete npcSnapshot.libraryCategory;

    if (existingIdx !== -1) {
      library[existingIdx] = {
        ...library[existingIdx],
        category,
        savedAt: now,
        npc: npcSnapshot
      };
      currentNpc.libraryCategory = category;
      core.persistLibrary(library);
      core.showToast(ui.updatedToast);
    } else {
      const id = core.generateLibraryId();
      library.unshift({ id, category, savedAt: now, npc: npcSnapshot });
      currentNpc.libraryId = id;
      currentNpc.libraryCategory = category;
      core.persistLibrary(library);
      core.showToast(ui.savedToast);
    }

    const saveBtnText = document.querySelector('#btnSaveNpc span');
    if (saveBtnText) saveBtnText.textContent = ui.updateNpcBtn;
    closeSaveModal();
  }

  function initSaveModal() {
    core.updateLibraryBadge(core.loadLibrary().length);

    document.getElementById('btnCloseSaveModal')?.addEventListener('click', closeSaveModal);
    document.getElementById('btnCancelSaveModal')?.addEventListener('click', closeSaveModal);

    document.getElementById('saveNpcForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const customVal = (document.getElementById('saveCategoryCustom')?.value || '').trim();
      const selectVal = document.getElementById('saveCategorySelect')?.value || '';
      saveCurrentNpc(customVal || selectVal);
    });

    const backdrop = document.getElementById('saveNpcModal');
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeSaveModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop && !backdrop.hidden) closeSaveModal();
    });
  }

  function populateSelects() {
    const speciesSel = document.getElementById('fSpecies');
    const genderSel = document.getElementById('fGender');
    const jobSel = document.getElementById('fJob');

    if (speciesSel) {
      speciesSel.innerHTML = `<option value="">${core.escapeHtml(ui.anyOption)}</option>` +
        data.species.map((s, idx) => `<option value="${idx}">${core.escapeHtml(s.name)}</option>`).join('');
    }
    if (genderSel) {
      genderSel.innerHTML = `<option value="">${core.escapeHtml(ui.anyGenderOption)}</option>` +
        data.genders.map((g) => `<option value="${core.escapeHtml(g.id)}">${core.escapeHtml(g.label)}</option>`).join('');
    }
    if (jobSel) {
      jobSel.innerHTML = `<option value="">${core.escapeHtml(ui.anyOption)}</option>` +
        data.jobs.map((j) => `<option value="${core.escapeHtml(j)}">${core.escapeHtml(j)}</option>`).join('');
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

  function loadNpcFromQuery() {
    try {
      const id = new URLSearchParams(window.location.search).get('npc');
      if (!id) return null;
      const entry = core.loadLibrary().find((item) => item.id === id);
      if (!entry) return null;
      const loaded = core.cloneNpc(entry.npc);
      loaded.libraryId = entry.id;
      loaded.libraryCategory = entry.category || ui.fallbackCategory;
      return loaded;
    } catch (_err) {
      return null;
    }
  }

  function init() {
    core.initTheme();
    core.initForgeSwitcher();
    initSaveModal();
    populateSelects();

    document.getElementById('modeRandom')?.addEventListener('click', () => setMode(false));
    document.getElementById('modeCustom')?.addEventListener('click', () => setMode(true));
    document.getElementById('btnGenerate')?.addEventListener('click', () => {
      currentNpc = runGenerate();
      renderNpc(currentNpc);
    });

    const fromLib = loadNpcFromQuery();
    currentNpc = fromLib || generateNpc();
    renderNpc(currentNpc);
    if (fromLib) {
      core.showToast(ui.loadedToast);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
