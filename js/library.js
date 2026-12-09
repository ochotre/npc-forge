/**
 * NPC Forge — Dedicated NPC Library Page
 * D&D-style filter bar, sortable table, inline (+) full sheet expansion,
 * Send to NPC Forge, TXT/PDF export, and PC JSON backup/restore.
 */
(function () {
  'use strict';

  const { t } = window.NPC_I18N;
  const ui = t.ui;
  const data = t.data;
  const core = window.NPC_CORE;

  let expandedIds = new Set();
  let sortState = { key: 'savedAt', dir: 'desc' };

  function getFilters() {
    return {
      name: (document.getElementById('fltName')?.value || '').trim().toLowerCase(),
      category: document.getElementById('fltCategory')?.value || '',
      species: document.getElementById('fltSpecies')?.value || '',
      job: (document.getElementById('fltJob')?.value || '').trim().toLowerCase(),
      alignment: document.getElementById('fltAlignment')?.value || '',
      gender: document.getElementById('fltGender')?.value || '',
      ageMin: document.getElementById('fltAgeMin')?.value ? Number(document.getElementById('fltAgeMin').value) : null,
      ageMax: document.getElementById('fltAgeMax')?.value ? Number(document.getElementById('fltAgeMax').value) : null
    };
  }

  function populateFilterSelects(library) {
    const catSel = document.getElementById('fltCategory');
    const spSel = document.getElementById('fltSpecies');
    const alignSel = document.getElementById('fltAlignment');
    const genSel = document.getElementById('fltGender');

    const prevCat = catSel ? catSel.value : '';
    const categories = Array.from(new Set(
      library.map((e) => (e.category || ui.fallbackCategory).trim()).filter(Boolean)
    )).sort((a, b) => a.localeCompare(b));

    if (catSel) {
      catSel.innerHTML = `<option value="">${core.escapeHtml(ui.libraryFilterAll)}</option>` +
        categories.map((c) => `<option value="${core.escapeHtml(c)}">${core.escapeHtml(c)}</option>`).join('');
      if (prevCat && categories.includes(prevCat)) catSel.value = prevCat;
    }

    if (spSel && spSel.options.length === 0) {
      const speciesNames = Array.from(new Set([
        ...data.species.map((s) => s.name),
        ...library.map((e) => e.npc.species).filter(Boolean)
      ]));
      spSel.innerHTML = `<option value="">${core.escapeHtml(ui.libraryFilterAny)}</option>` +
        speciesNames.map((s) => `<option value="${core.escapeHtml(s)}">${core.escapeHtml(s)}</option>`).join('');
    }

    if (alignSel && alignSel.options.length === 0) {
      alignSel.innerHTML = `<option value="">${core.escapeHtml(ui.libraryFilterAny)}</option>` +
        data.alignments.map((a) => `<option value="${core.escapeHtml(a)}">${core.escapeHtml(a)}</option>`).join('');
    }

    if (genSel && genSel.options.length === 0) {
      genSel.innerHTML = `<option value="">${core.escapeHtml(ui.libraryFilterAny)}</option>` +
        data.genders.map((g) => `<option value="${core.escapeHtml(g.label)}">${core.escapeHtml(g.label)}</option>`).join('');
    }
  }

  function renderCategoryTabs(library) {
    const tabsEl = document.getElementById('libraryCategoryTabs');
    const catSel = document.getElementById('fltCategory');
    if (!tabsEl) return;

    const counts = new Map();
    library.forEach((entry) => {
      const cat = entry.category || ui.fallbackCategory;
      counts.set(cat, (counts.get(cat) || 0) + 1);
    });

    const activeCat = catSel ? catSel.value : '';
    const tabs = [
      { key: '', label: ui.libraryAllCategory, count: library.length },
      ...Array.from(counts.entries()).map(([cat, count]) => ({ key: cat, label: cat, count }))
    ];

    tabsEl.innerHTML = tabs.map((item) => {
      const selected = activeCat === item.key;
      return `
        <button class="library-cat-chip" type="button" role="tab" aria-selected="${selected}" data-cat="${core.escapeHtml(item.key)}">
          <span>${core.escapeHtml(item.label)}</span>
          <span class="library-cat-count">(${item.count})</span>
        </button>`;
    }).join('');

    tabsEl.querySelectorAll('.library-cat-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (catSel) catSel.value = btn.getAttribute('data-cat') || '';
        renderTable();
      });
    });
  }

  function filterAndSort(library) {
    const f = getFilters();
    const filtered = library.filter((entry) => {
      const n = entry.npc;
      const cat = entry.category || ui.fallbackCategory;
      if (f.name && !String(n.name || '').toLowerCase().includes(f.name)) return false;
      if (f.category && cat !== f.category) return false;
      if (f.species && n.species !== f.species) return false;
      if (f.job && !String(n.job || '').toLowerCase().includes(f.job)) return false;
      if (f.alignment && n.alignment !== f.alignment) return false;
      if (f.gender && n.gender !== f.gender) return false;
      const ageNum = Number(n.age);
      if (f.ageMin !== null && !Number.isNaN(ageNum) && ageNum < f.ageMin) return false;
      if (f.ageMax !== null && !Number.isNaN(ageNum) && ageNum > f.ageMax) return false;
      return true;
    });

    const { key, dir } = sortState;
    const mult = dir === 'asc' ? 1 : -1;
    filtered.sort((a, b) => {
      const getVal = (entry) => {
        if (key === 'category') return entry.category || ui.fallbackCategory;
        if (key === 'savedAt') return entry.savedAt || '';
        return String(entry.npc[key] || '');
      };
      return getVal(a).localeCompare(getVal(b)) * mult;
    });

    return filtered;
  }

  function buildExpandedActionsHtml(id) {
    return `
      <a class="btn-primary" href="index.html?npc=${encodeURIComponent(id)}">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        <span>${core.escapeHtml(ui.librarySendToForgeBtn)}</span>
      </a>
      <button class="btn-secondary" type="button" data-action="copy">${core.escapeHtml(ui.copyBtn)}</button>
      <button class="btn-secondary" type="button" data-action="txt">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>
        <span>${core.escapeHtml(ui.exportTxtBtn)}</span>
      </button>
      <button class="btn-secondary" type="button" data-action="pdf">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
        <span>${core.escapeHtml(ui.exportPdfBtn)}</span>
      </button>
      <button class="btn-danger-ghost btn-sm" type="button" data-action="delete" aria-label="${core.escapeHtml(ui.libraryDeleteAria)}">${core.escapeHtml(ui.libraryDeleteBtn)}</button>
    `;
  }

  function updateSortHeaders() {
    document.querySelectorAll('.npc-th-sort').forEach((th) => {
      const col = th.getAttribute('data-sort');
      const arrow = th.querySelector('.sort-arrows');
      const active = sortState.key === col;
      th.classList.toggle('is-sorted', active);
      if (arrow) {
        arrow.textContent = active ? (sortState.dir === 'asc' ? '↑' : '↓') : '↕';
      }
    });
  }

  function renderTable() {
    const library = core.loadLibrary();
    core.updateLibraryBadge(library.length);
    populateFilterSelects(library);
    renderCategoryTabs(library);
    updateSortHeaders();

    const bodyEl = document.getElementById('libraryTableBody');
    const countEl = document.getElementById('libraryResultsCount');
    if (!bodyEl) return;

    const filtered = filterAndSort(library);
    if (countEl) {
      countEl.textContent = ui.libraryResultsCount
        .replace('{shown}', String(filtered.length))
        .replace('{total}', String(library.length));
    }

    if (library.length === 0) {
      bodyEl.innerHTML = `
        <div class="library-empty">
          <p class="library-empty-title">${core.escapeHtml(ui.libraryEmptyTitle)}</p>
          <p class="library-empty-desc">${core.escapeHtml(ui.libraryEmptyDesc)}</p>
        </div>`;
      return;
    }

    if (filtered.length === 0) {
      bodyEl.innerHTML = `
        <div class="library-empty">
          <p class="library-empty-desc">${core.escapeHtml(ui.libraryNoMatch)}</p>
        </div>`;
      return;
    }

    bodyEl.innerHTML = filtered.map((entry) => {
      const n = entry.npc;
      const cat = entry.category || ui.fallbackCategory;
      const isOpen = expandedIds.has(entry.id);
      const toggleLabel = isOpen ? ui.libraryCollapseAria : ui.libraryExpandAria;

      const sheetHtml = isOpen
        ? `<article class="npc-sheet-card npc-inline-sheet">${core.buildSheetInnerHtml(n, {
            editable: false,
            actionsHtml: buildExpandedActionsHtml(entry.id)
          })}</article>`
        : '';

      return `
        <div class="npc-row-group${isOpen ? ' is-open' : ''}" data-id="${core.escapeHtml(entry.id)}">
          <div class="npc-row" role="row" tabindex="0" aria-expanded="${isOpen}">
            <div class="npc-td npc-td-cat"><span class="library-card-cat">${core.escapeHtml(cat)}</span></div>
            <div class="npc-td npc-td-name">
              <div class="npc-row-title">${core.escapeHtml(n.name)}</div>
              <div class="npc-row-sub">${core.escapeHtml(n.gender)} · ${core.escapeHtml(n.age)} ${core.escapeHtml(ui.ageSuffix)}</div>
            </div>
            <div class="npc-td npc-td-species">${core.escapeHtml(n.species)}</div>
            <div class="npc-td npc-td-job">${core.escapeHtml(n.job)}</div>
            <div class="npc-td npc-td-align">${core.escapeHtml(n.alignment)}</div>
            <div class="npc-td npc-td-hook" title="${core.escapeHtml(n.hook)}">${core.escapeHtml(n.hook)}</div>
            <div class="npc-td npc-td-expand">
              <button class="npc-expand-btn" type="button" aria-label="${core.escapeHtml(toggleLabel)}" aria-expanded="${isOpen}">${isOpen ? '−' : '+'}</button>
            </div>
          </div>
          <div class="npc-row-detail"${isOpen ? '' : ' hidden'}>${sheetHtml}</div>
        </div>`;
    }).join('');

    bodyEl.querySelectorAll('.npc-row-group').forEach((group) => {
      const id = group.getAttribute('data-id');
      const row = group.querySelector('.npc-row');
      const toggleExpand = () => {
        if (expandedIds.has(id)) expandedIds.delete(id);
        else expandedIds.add(id);
        renderTable();
      };

      row?.addEventListener('click', toggleExpand);
      row?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleExpand();
        }
      });

      const detail = group.querySelector('.npc-row-detail');
      if (!detail || detail.hidden) return;

      const entry = library.find((item) => item.id === id);
      if (!entry) return;

      detail.querySelector('[data-action="copy"]')?.addEventListener('click', () => {
        core.copyNpcToClipboard(entry.npc);
      });

      detail.querySelector('[data-action="txt"]')?.addEventListener('click', () => {
        core.downloadNpcTxt(entry.npc);
      });

      detail.querySelector('[data-action="pdf"]')?.addEventListener('click', () => {
        const sheetCard = detail.querySelector('.npc-inline-sheet');
        if (sheetCard) sheetCard.classList.add('printing-active');
        core.printNpcSheet(entry.npc);
        setTimeout(() => sheetCard?.classList.remove('printing-active'), 600);
      });

      detail.querySelector('[data-action="delete"]')?.addEventListener('click', () => {
        const next = core.loadLibrary().filter((item) => item.id !== id);
        expandedIds.delete(id);
        core.persistLibrary(next);
        renderTable();
        core.showToast(ui.deletedToast);
      });
    });
  }

  function exportLibraryToPc() {
    const library = core.loadLibrary();
    if (library.length === 0) {
      core.showToast(ui.libraryEmptyToast);
      return;
    }
    const dateStamp = new Date().toISOString().slice(0, 10);
    const payload = {
      app: 'NPC Forge',
      version: 1,
      exportedAt: new Date().toISOString(),
      npcs: library
    };
    core.triggerDownload(`npc-forge-library-${dateStamp}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    core.showToast(ui.libraryExportedToast);
  }

  function importLibraryFromPc(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const incoming = Array.isArray(parsed) ? parsed : parsed?.npcs;
        if (!Array.isArray(incoming)) throw new Error('Invalid shape');

        const valid = incoming.filter((item) => item && item.npc && item.npc.name && item.npc.stats);
        if (valid.length === 0 && incoming.length > 0) throw new Error('No valid NPCs');

        const current = core.loadLibrary();
        const byId = new Map(current.map((e) => [e.id, e]));
        valid.forEach((item) => {
          const id = item.id || core.generateLibraryId();
          byId.set(id, {
            id,
            category: String(item.category || '').trim() || ui.fallbackCategory,
            savedAt: item.savedAt || new Date().toISOString(),
            npc: item.npc
          });
        });

        core.persistLibrary(Array.from(byId.values()));
        renderTable();
        core.showToast(ui.libraryImportedToast);
      } catch (_err) {
        core.showToast(ui.libraryImportErrorToast);
      }
    };
    reader.readAsText(file);
  }

  function init() {
    core.initTheme();
    core.initForgeSwitcher();

    document.getElementById('libraryFilterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      renderTable();
    });

    ['fltName', 'fltJob', 'fltAgeMin', 'fltAgeMax'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', renderTable);
    });
    ['fltCategory', 'fltSpecies', 'fltAlignment', 'fltGender'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', renderTable);
    });

    document.getElementById('btnResetFilters')?.addEventListener('click', () => {
      ['fltName', 'fltCategory', 'fltSpecies', 'fltJob', 'fltAlignment', 'fltGender', 'fltAgeMin', 'fltAgeMax']
        .forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.value = '';
        });
      renderTable();
    });

    const advBtn = document.getElementById('btnToggleAdvanced');
    const advPanel = document.getElementById('advancedFiltersPanel');
    advBtn?.addEventListener('click', () => {
      if (!advPanel) return;
      const nextOpen = advPanel.hidden;
      advPanel.hidden = !nextOpen;
      advBtn.setAttribute('aria-expanded', String(nextOpen));
      const label = advBtn.querySelector('span');
      if (label) label.textContent = nextOpen ? ui.libraryHideAdvanced : ui.libraryShowAdvanced;
    });

    document.querySelectorAll('.npc-th-sort').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.getAttribute('data-sort');
        if (!key) return;
        if (sortState.key === key) {
          sortState.dir = sortState.dir === 'asc' ? 'desc' : 'asc';
        } else {
          sortState = { key, dir: 'asc' };
        }
        renderTable();
      });
    });

    document.getElementById('btnExportLibraryPc')?.addEventListener('click', exportLibraryToPc);
    document.getElementById('inputImportLibraryPc')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      importLibraryFromPc(file);
      e.target.value = '';
    });

    renderTable();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
