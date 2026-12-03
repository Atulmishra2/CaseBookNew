/**
 * CaseBook Dedicated Incomplete Details Cases Tab Module
 * Location: components/tabs/incomplete/tab-incomplete.js
 * Conforms 100% to DESIGN.md, GEMINI.md, and ui-rules.md
 */

(function () {
  let incSearchQuery = '';
  let incActiveFilter = 'all';
  let incSortKey = 'missing';
  let incSortDir = 'desc';
  let incEditingKey = null;
  let incShowMissingOnly = false;
  let incIsSaving = false;

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCaseKey(c, fallbackIdx) {
    if (!c) return String(fallbackIdx || '');
    return String(c.id || c.caseNo || c.criminalCaseNumber || c.case_number || fallbackIdx || '');
  }

  function getRecords() {
    if (typeof window !== 'undefined' && Array.isArray(window.allCaseRecords)) return window.allCaseRecords;
    if (typeof allCaseRecords !== 'undefined' && Array.isArray(allCaseRecords)) return allCaseRecords;
    return [];
  }

  function isExcludedStatus(c) {
    const disposed = typeof isCaseDisposed === 'function' ? isCaseDisposed(c) : false;
    const archived = typeof isCaseArchived === 'function' ? isCaseArchived(c) : false;
    return disposed || archived;
  }

  function getMissingFieldObjects(c) {
    const missing = [];
    const cn = String(c.caseNo || c.criminalCaseNumber || c.case_number || '').trim();
    if (!cn || /pending/i.test(cn) || cn.endsWith('-') || cn.endsWith('/') || !/\d/.test(cn)) {
      missing.push({ key: 'caseNo', label: 'Case No.' });
    }
    const cy = String(c.caseYear || c.crimeYear || c.case_year || '').trim();
    if (!cy) {
      missing.push({ key: 'caseYear', label: 'Year' });
    }
    const fd = String(c.filingDate || c.crimeFilingDate || c.filing_date || '').trim();
    if (!fd || fd === '—' || fd === '-') {
      missing.push({ key: 'filingDate', label: 'Filing Date' });
    }
    const ph = String(c.clientNumber || c.criminalClientNumber || c.client_number || '').trim();
    if (!ph || ph === '1234567890' || ph === '1231567890' || /^0+$/.test(ph) || ph.replace(/\D/g, '').length < 10) {
      missing.push({ key: 'clientNumber', label: 'Client Phone' });
    }
    const t = String(c.caseType || c.case_type || '').trim().toLowerCase();
    if (t === 'state' || t === 'criminal' || t === 'misc_criminal' || t === 'complaint') {
      const ps = String(c.policeStation || c.police_station || '').trim();
      const sec = String(c.crimeSection || c.sectionAct || c.crime_section || '').trim();
      const cr = String(c.crimeNumber || c.crime_number || '').trim();
      if (!ps) missing.push({ key: 'policeStation', label: 'Police Station' });
      if (!sec || /to be updated|updated soon|pending/i.test(sec)) {
        missing.push({ key: 'crimeSection', label: 'Section' });
      }
      if ((t === 'state' || t === 'criminal') && (!cr || /^0+$/.test(cr) || /to be updated|pending/i.test(cr))) {
        missing.push({ key: 'crimeNumber', label: 'Crime No.' });
      }
    }
    return missing;
  }

  function getTotalFieldsForCase(c) {
    const t = String(c.caseType || c.case_type || '').trim().toLowerCase();
    if (t === 'state' || t === 'criminal') return 7;
    if (t === 'misc_criminal' || t === 'complaint') return 6;
    return 4;
  }

  function getPartyDisplay(c) {
    return (
      c.caseName ||
      c.partyName ||
      [c.firstParty || c.plaintiff || c.petitioner || c.applicant, c.accusedName || c.defendant || c.respondent || c.oppositeParty]
        .filter(Boolean)
        .join(' vs. ') ||
      c.clientName ||
      'Unnamed Party'
    );
  }

  function getIncompleteItems() {
    const list = getRecords();
    const out = [];
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (!c || isExcludedStatus(c)) continue;
      const missing = getMissingFieldObjects(c);
      if (missing.length > 0) {
        out.push({
          raw: c,
          key: getCaseKey(c, i),
          caseNo: String(c.caseNo || c.criminalCaseNumber || c.case_number || '').trim(),
          caseType: String(c.caseType || c.case_type || 'civil').trim(),
          partyName: getPartyDisplay(c),
          courtName: String(c.courtName || c.court_name || 'Court Not Set').trim(),
          missing,
          totalFields: getTotalFieldsForCase(c)
        });
      }
    }
    return out;
  }

  function updateIncompleteNavCount(totalCount) {
    const badge = document.getElementById('incompleteNavCount');
    if (badge) badge.textContent = String(totalCount);
  }

  function renderFilterSegments(allItems) {
    const mount = document.getElementById('incompleteFilterSeg');
    if (!mount) return;

    const countAll = allItems.length;
    const countPhone = allItems.filter(item => item.missing.some(m => m.key === 'clientNumber')).length;
    const countCaseNo = allItems.filter(item => item.missing.some(m => m.key === 'caseNo' || m.key === 'caseYear')).length;
    const countCrim = allItems.filter(item => item.missing.some(m => ['policeStation', 'crimeNumber', 'crimeSection'].includes(m.key))).length;

    const tabs = [
      { key: 'all', label: 'All', count: countAll },
      { key: 'phone', label: 'No Phone', count: countPhone },
      { key: 'caseno', label: 'No Case No.', count: countCaseNo },
      { key: 'criminal', label: 'FIR / Sec', count: countCrim }
    ];

    mount.innerHTML = tabs
      .map(
        t => `
        <button type="button" class="incomplete-seg-btn ${incActiveFilter === t.key ? 'active' : ''}" onclick="setIncompleteFilter('${t.key}')">
          <span>${t.label}</span>
          <span style="opacity:0.75;">(${t.count})</span>
        </button>`
      )
      .join('');
  }

  function getFilteredItems(allItems) {
    const q = incSearchQuery.toLowerCase();
    const filtered = allItems
      .filter(item => {
        if (incActiveFilter === 'phone') return item.missing.some(m => m.key === 'clientNumber');
        if (incActiveFilter === 'caseno') return item.missing.some(m => m.key === 'caseNo' || m.key === 'caseYear');
        if (incActiveFilter === 'criminal') return item.missing.some(m => ['policeStation', 'crimeNumber', 'crimeSection'].includes(m.key));
        return true;
      })
      .filter(item => {
        if (!q) return true;
        return (
          item.partyName.toLowerCase().includes(q) ||
          item.caseNo.toLowerCase().includes(q) ||
          item.courtName.toLowerCase().includes(q) ||
          item.missing.some(m => m.label.toLowerCase().includes(q))
        );
      });

    filtered.sort((a, b) => {
      let cmp = 0;
      if (incSortKey === 'party') cmp = a.partyName.localeCompare(b.partyName);
      else if (incSortKey === 'court') cmp = a.courtName.localeCompare(b.courtName);
      else cmp = a.missing.length - b.missing.length;
      return incSortDir === 'asc' ? cmp : -cmp;
    });

    return filtered;
  }

  function renderIncompleteCasesTab() {
    const allItems = getIncompleteItems();
    updateIncompleteNavCount(allItems.length);

    const badge = document.getElementById('incompleteTotalBadge');
    if (badge) badge.textContent = `${allItems.length} Case${allItems.length === 1 ? '' : 's'}`;

    renderFilterSegments(allItems);

    const mount = document.getElementById('incompleteTableMount');
    if (!mount) return;

    const list = getFilteredItems(allItems);
    if (list.length === 0) {
      mount.innerHTML = `
        <div class="inc-empty">
          <div class="inc-empty-icon">
            <svg class="lucide lucide-check-circle-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
          </div>
          <h3>${allItems.length === 0 ? 'All Cases Complete' : 'No Matching Incomplete Cases'}</h3>
          <p>${allItems.length === 0 ? 'Every active case has all required registration details.' : 'Try clearing your search or switching the filter.'}</p>
        </div>
      `;
      return;
    }

    const desktopHtml = `
      <div class="inc-desktop-table-wrap">
        <table class="inc-desktop-table">
          <thead>
            <tr>
              <th>
                <button type="button" class="inc-sort-btn" onclick="toggleIncompleteSort('party')">
                  <span>Case &amp; Party</span>
                  <svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
                </button>
              </th>
              <th>
                <button type="button" class="inc-sort-btn" onclick="toggleIncompleteSort('court')">
                  <span>Court</span>
                  <svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
                </button>
              </th>
              <th>
                <button type="button" class="inc-sort-btn" onclick="toggleIncompleteSort('missing')">
                  <span>Missing Details</span>
                  <svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
                </button>
              </th>
              <th style="width: 124px; text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map(item => {
                const filled = Math.max(0, item.totalFields - item.missing.length);
                const pct = Math.round((filled / item.totalFields) * 100);
                return `
                  <tr onclick="openIncompleteQuickModal('${escHtml(item.key)}')">
                    <td>
                      <div class="inc-case-title">${escHtml(item.partyName)}</div>
                      <div class="inc-case-sub">
                        <span>${escHtml(item.caseNo || 'Pending No.')}</span>
                        <span>·</span>
                        <span class="inc-type-tag">${escHtml(item.caseType)}</span>
                      </div>
                    </td>
                    <td>${escHtml(item.courtName)}</td>
                    <td>
                      <div class="inc-missing-inline">${escHtml(item.missing.map(m => m.label).join(' · '))}</div>
                      <div class="inc-progress-row">
                        <div class="inc-progress-track"><div class="inc-progress-fill ${pct >= 65 ? 'is-good' : ''}" style="width:${pct}%"></div></div>
                        <span class="inc-progress-label">${filled}/${item.totalFields} filled</span>
                      </div>
                    </td>
                    <td style="text-align: right;">
                      <button type="button" class="inc-complete-btn" onclick="event.stopPropagation(); openIncompleteQuickModal('${escHtml(item.key)}')">
                        <svg class="lucide lucide-pencil" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                        <span>Complete</span>
                      </button>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    const mobileHtml = `
      <div class="inc-mobile-table-wrap">
        <table class="inc-mobile-table">
          <thead>
            <tr>
              <th>Case &amp; Party</th>
              <th class="col-missing">Missing</th>
              <th class="col-chevron" aria-label="Open"></th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map(
                item => `
              <tr class="${item.missing.length >= 3 ? 'is-urgent-missing' : ''}" onclick="openIncompleteQuickModal('${escHtml(item.key)}')">
                <td>
                  <div class="m-case-name">${escHtml(item.partyName)}</div>
                  <div class="m-case-meta">${escHtml(item.caseNo || 'Pending No.')} · ${escHtml(item.courtName)}</div>
                </td>
                <td class="m-missing-cell">
                  <span class="m-missing-hint">${item.missing.length} missing</span>
                  <span class="m-missing-sub">${escHtml(item.missing[0].label)}${item.missing.length > 1 ? ` +${item.missing.length - 1}` : ''}</span>
                </td>
                <td class="m-chevron-cell">
                  <svg class="lucide lucide-chevron-right" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
        <div class="m-table-foot">
          <span>Tap any row to complete</span>
          <span>${list.length} pending</span>
        </div>
      </div>
    `;

    mount.innerHTML = desktopHtml + mobileHtml;
  }

  function findRawCaseByKey(key) {
    const list = getRecords();
    for (let i = 0; i < list.length; i++) {
      if (getCaseKey(list[i], i) === key) return list[i];
    }
    return null;
  }

  function readDraftCase(base) {
    return {
      ...base,
      caseNo: document.getElementById('incFieldCaseNo').value.trim(),
      caseYear: document.getElementById('incFieldCaseYear').value.trim(),
      filingDate: document.getElementById('incFieldFilingDate').value.trim(),
      clientNumber: document.getElementById('incFieldClientNumber').value.trim(),
      policeStation: document.getElementById('incFieldPoliceStation').value.trim(),
      crimeNumber: document.getElementById('incFieldCrimeNumber').value.trim(),
      crimeSection: document.getElementById('incFieldCrimeSection').value.trim()
    };
  }

  function updateIncompleteModalProgress() {
    const base = findRawCaseByKey(incEditingKey);
    if (!base) return;
    const draft = readDraftCase(base);
    const missing = getMissingFieldObjects(draft);
    const missingKeys = new Set(missing.map(m => m.key));
    const total = getTotalFieldsForCase(draft);
    const filled = Math.max(0, total - missing.length);
    const pct = Math.round((filled / total) * 100);

    const progBox = document.getElementById('incModalProgress');
    const isComplete = missing.length === 0;
    if (progBox) progBox.classList.toggle('is-complete', isComplete);

    const sumEl = document.getElementById('incMissingSummaryText');
    if (sumEl) {
      sumEl.textContent = isComplete
        ? 'All required registration fields complete!'
        : `Missing: ${missing.map(m => m.label).join(', ')}`;
    }

    const fracEl = document.getElementById('incProgressFraction');
    if (fracEl) fracEl.textContent = `${filled}/${total} fields`;

    const barEl = document.getElementById('incModalBarFill');
    if (barEl) barEl.style.width = `${pct}%`;

    document.querySelectorAll('#incFormGrid .inc-field').forEach(el => {
      const key = el.getAttribute('data-field');
      const isMiss = missingKeys.has(key);
      el.classList.toggle('is-missing', isMiss);
      const flag = el.querySelector('.inc-missing-flag');
      if (flag) flag.hidden = !isMiss;
    });
  }

  function applyMissingOnlyFilter(base) {
    const initialMissingKeys = new Set(getMissingFieldObjects(base).map(m => m.key));
    const t = String(base.caseType || base.case_type || '').trim().toLowerCase();
    const isCriminal = ['state', 'criminal', 'misc_criminal', 'complaint'].includes(t);

    document.querySelectorAll('#incFormGrid .inc-field').forEach(el => {
      const isCrimField = el.classList.contains('criminal-only');
      if (isCrimField && !isCriminal) {
        el.style.display = 'none';
        return;
      }
      const key = el.getAttribute('data-field');
      if (incShowMissingOnly && !initialMissingKeys.has(key)) {
        el.style.display = 'none';
      } else {
        el.style.display = 'flex';
      }
    });

    const toggleBtn = document.getElementById('incToggleMissingBtn');
    if (toggleBtn) {
      toggleBtn.textContent = incShowMissingOnly ? 'Show all fields' : 'Show missing only';
    }
  }

  function toggleIncompleteMissingOnly() {
    const base = findRawCaseByKey(incEditingKey);
    if (!base) return;
    incShowMissingOnly = !incShowMissingOnly;
    applyMissingOnlyFilter(base);
  }

  function openIncompleteQuickModal(key) {
    const c = findRawCaseByKey(key);
    if (!c) return;
    incEditingKey = key;
    incShowMissingOnly = false;

    const missing = getMissingFieldObjects(c);
    const party = getPartyDisplay(c);
    const court = String(c.courtName || c.court_name || 'Court Not Set').trim();
    const cType = String(c.caseType || c.case_type || 'civil').toUpperCase();

    document.getElementById('incModalTitle').textContent = party;
    document.getElementById('incModalSub').textContent = `${court} · ${cType}`;

    const rawCn = String(c.caseNo || c.criminalCaseNumber || c.case_number || '').trim();
    const rawCy = String(c.caseYear || c.crimeYear || c.case_year || '').trim();
    const rawFd = String(c.filingDate || c.crimeFilingDate || c.filing_date || '').trim();
    const rawPh = String(c.clientNumber || c.criminalClientNumber || c.client_number || '').trim();
    const rawPs = String(c.policeStation || c.police_station || '').trim();
    const rawCr = String(c.crimeNumber || c.crime_number || '').trim();
    const rawSec = String(c.crimeSection || c.sectionAct || c.crime_section || '').trim();

    document.getElementById('incFieldCaseNo').value = /pending/i.test(rawCn) ? '' : rawCn;
    document.getElementById('incFieldCaseYear').value = rawCy;
    document.getElementById('incFieldFilingDate').value = rawFd === '—' || rawFd === '-' ? '' : rawFd;
    document.getElementById('incFieldClientNumber').value =
      rawPh === '1234567890' || rawPh === '1231567890' || /^0+$/.test(rawPh) ? '' : rawPh;
    document.getElementById('incFieldPoliceStation').value = rawPs;
    document.getElementById('incFieldCrimeNumber').value = /^0+$/.test(rawCr) || /to be updated|pending/i.test(rawCr) ? '' : rawCr;
    document.getElementById('incFieldCrimeSection').value = /to be updated|updated soon|pending/i.test(rawSec) ? '' : rawSec;

    const allItems = getIncompleteItems();
    const hasMore = allItems.some(item => item.key !== key);
    const nextBtn = document.getElementById('incSaveNextBtn');
    if (nextBtn) nextBtn.style.display = hasMore ? 'inline-flex' : 'none';

    renderIncompleteExtraClients(
      typeof parseAdditionalClients === 'function'
        ? parseAdditionalClients(c.additionalClients || c.additional_clients)
        : []
    );

    applyMissingOnlyFilter(c);
    updateIncompleteModalProgress();

    const modal = document.getElementById('incompleteQuickModal');
    if (modal) {
      // Portal to document.body so .tab.active (contain: layout style) does not trap position: fixed
      if (modal.parentElement !== document.body) {
        modal.setAttribute('data-incomplete-scope', '');
        document.body.appendChild(modal);
      }
      modal.classList.add('is-open');
    }
    document.body.classList.add('body-modal-open');

    if (missing.length > 0) {
      const firstInput = document.querySelector(`#incFormGrid .inc-field[data-field="${missing[0].key}"] .inc-input`);
      if (firstInput) setTimeout(() => firstInput.focus(), 80);
    }
  }

  function closeIncompleteQuickModal() {
    const modal = document.getElementById('incompleteQuickModal');
    if (modal) modal.classList.remove('is-open');
    document.body.classList.remove('body-modal-open');
    incEditingKey = null;
  }

  async function saveIncompleteQuickModal(event, openNext) {
    if (event) event.preventDefault();
    if (incIsSaving) return;

    const c = findRawCaseByKey(incEditingKey);
    if (!c) return;

    incIsSaving = true;
    const saveBtn = document.getElementById('incSaveBtn');
    const nextBtn = document.getElementById('incSaveNextBtn');
    if (saveBtn) saveBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;

    try {
      const originalNo = String(c.caseNo || c.criminalCaseNumber || c.case_number || '').trim();
      const newCaseNo = document.getElementById('incFieldCaseNo').value.trim().toUpperCase() || originalNo;
      const newYear = document.getElementById('incFieldCaseYear').value.trim();
      const newFiling = document.getElementById('incFieldFilingDate').value.trim();
      const newPhone = document.getElementById('incFieldClientNumber').value.trim();
      const newPs = document.getElementById('incFieldPoliceStation').value.trim();
      const newCrimeNo = document.getElementById('incFieldCrimeNumber').value.trim();
      const newSec = document.getElementById('incFieldCrimeSection').value.trim();

      c.caseNo = newCaseNo;
      if ('criminalCaseNumber' in c) c.criminalCaseNumber = newCaseNo;
      c.caseYear = newYear;
      if ('crimeYear' in c) c.crimeYear = newYear;
      c.filingDate = newFiling;
      if ('crimeFilingDate' in c) c.crimeFilingDate = newFiling;
      c.clientNumber = newPhone;
      if ('criminalClientNumber' in c) c.criminalClientNumber = newPhone;
      c.policeStation = newPs;
      c.crimeNumber = newCrimeNo;
      c.crimeSection = newSec;
      if ('sectionAct' in c) c.sectionAct = newSec;
      c.additionalClients = readIncompleteExtraClients();
      c.additional_clients = c.additionalClients;

      const caseType = String(c.caseType || c.case_type || 'civil').trim().toLowerCase();
      if (typeof updateCaseInSupabase === 'function') {
        await updateCaseInSupabase(originalNo, newCaseNo, caseType, c);
      }

      if (typeof renderAllCasesTable === 'function') renderAllCasesTable();
      if (typeof renderUndatedCasesTab === 'function') renderUndatedCasesTab();
      renderIncompleteCasesTab();

      const remaining = getMissingFieldObjects(c);
      const party = getPartyDisplay(c);
      if (typeof showNotification === 'function') {
        showNotification(
          remaining.length === 0
            ? `${party} completed and removed from Incomplete Cases.`
            : `${party} updated (${remaining.length} field${remaining.length > 1 ? 's' : ''} still pending).`,
          'success'
        );
      }

      if (openNext) {
        const nextItems = getFilteredItems(getIncompleteItems()).filter(item => item.key !== getCaseKey(c));
        if (nextItems.length > 0) {
          openIncompleteQuickModal(nextItems[0].key);
          return;
        }
      }
      closeIncompleteQuickModal();
    } catch (err) {
      console.error('Error saving incomplete case details:', err);
      if (typeof showNotification === 'function') {
        showNotification('Could not save case details. Please try again.', 'error');
      }
    } finally {
      incIsSaving = false;
      if (saveBtn) saveBtn.disabled = false;
      if (nextBtn) nextBtn.disabled = false;
    }
  }

  async function refreshIncompleteFromSupabase() {
    if (typeof fetchCasesFromSupabase === 'function') {
      await fetchCasesFromSupabase();
    }
    renderIncompleteCasesTab();
    if (typeof showNotification === 'function') {
      showNotification('Incomplete cases synced.', 'success');
    }
  }

  function handleIncompleteSearch(val) {
    incSearchQuery = String(val || '').trim();
    renderIncompleteCasesTab();
  }

  function setIncompleteFilter(filterKey) {
    incActiveFilter = filterKey || 'all';
    renderIncompleteCasesTab();
  }

  function toggleIncompleteSort(key) {
    if (incSortKey === key) {
      incSortDir = incSortDir === 'asc' ? 'desc' : 'asc';
    } else {
      incSortKey = key;
      incSortDir = key === 'missing' ? 'desc' : 'asc';
    }
    renderIncompleteCasesTab();
  }

  function initIncompleteTab() {
    renderIncompleteCasesTab();
  }

  function renderIncompleteExtraClients(list) {
    const container = document.getElementById('incExtraClientsList');
    if (!container) return;
    container.innerHTML = '';
    (list || []).forEach(item => addIncompleteExtraClientRow(item.name, item.phone));
  }

  function addIncompleteExtraClientRow(nameVal = '', phoneVal = '') {
    const container = document.getElementById('incExtraClientsList');
    if (!container) return;
    const row = document.createElement('div');
    row.className = 'inc-extra-client-row';
    row.innerHTML = `
      <input type="text" class="inc-input inc-extra-name" placeholder="2nd Client Name" value="${escHtml(nameVal)}" />
      <input type="tel" class="inc-input inc-extra-phone" inputmode="numeric" maxlength="15" placeholder="10-digit Mobile" value="${escHtml(phoneVal)}" />
      <button type="button" class="inc-remove-client-btn" onclick="this.parentElement.remove()" title="Remove client" aria-label="Remove client">
        <svg class="lucide lucide-trash-2" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
      </button>
    `;
    container.appendChild(row);
  }

  function readIncompleteExtraClients() {
    const container = document.getElementById('incExtraClientsList');
    if (!container) return [];
    const out = [];
    container.querySelectorAll('.inc-extra-client-row').forEach(row => {
      const name = (row.querySelector('.inc-extra-name')?.value || '').trim();
      const phone = (row.querySelector('.inc-extra-phone')?.value || '').trim();
      if (name || phone) out.push({ name, phone, role: 'Co-Client' });
    });
    return out;
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && incEditingKey) {
      closeIncompleteQuickModal();
    }
  });

  if (typeof window !== 'undefined') {
    window.initIncompleteTab = initIncompleteTab;
    window.renderIncompleteCasesTab = renderIncompleteCasesTab;
    window.openIncompleteQuickModal = openIncompleteQuickModal;
    window.closeIncompleteQuickModal = closeIncompleteQuickModal;
    window.saveIncompleteQuickModal = saveIncompleteQuickModal;
    window.updateIncompleteModalProgress = updateIncompleteModalProgress;
    window.toggleIncompleteMissingOnly = toggleIncompleteMissingOnly;
    window.handleIncompleteSearch = handleIncompleteSearch;
    window.setIncompleteFilter = setIncompleteFilter;
    window.toggleIncompleteSort = toggleIncompleteSort;
    window.refreshIncompleteFromSupabase = refreshIncompleteFromSupabase;
    window.addIncompleteExtraClientRow = addIncompleteExtraClientRow;
  }
})();
