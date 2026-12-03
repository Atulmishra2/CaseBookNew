window.__casebook_tabs = window.__casebook_tabs || {};
window.__casebook_tabs['add'] = `<div class="form-container tab-card-wrapper" data-add-scope>
  <!-- 1. Intake Cockpit Header Bar -->
  <div class="intake-header-bar">
    <div class="intake-header-left">
      <div class="intake-icon-badge">
        <svg class="lucide lucide-folder-plus" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path>
          <line x1="12" y1="10" x2="12" y2="16"></line>
          <line x1="9" y1="13" x2="15" y2="13"></line>
        </svg>
      </div>
      <div class="intake-title-wrap">
        <h1 class="intake-title">Register New Case</h1>
        <p class="intake-subtitle">Statutory Case Intake &amp; Institutional Dossier Console</p>
      </div>
    </div>
    <div class="intake-header-right">
      <span class="intake-shield-badge">
        <svg class="lucide lucide-shield-check" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <path d="m9 12 2 2 4-4"></path>
        </svg>
        <span>Unique Case Indexing</span>
      </span>
      <button
        type="button"
        class="intake-reset-btn"
        onclick="const f=document.querySelector('#add form'); if(f){f.reset(); if(typeof toggleCaseFormByType==='function')toggleCaseFormByType();}"
        title="Reset form fields"
      >
        <svg class="lucide lucide-rotate-ccw" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
          <path d="M3 3v5h5"></path>
        </svg>
        <span>Reset</span>
      </button>
    </div>
  </div>

  <form autocomplete="off">
    <!-- 2. Case Category Master Selector Deck -->
    <div class="case-category-deck">
      <div class="category-deck-header">
        <div class="deck-title-wrap">
          <svg class="lucide lucide-layout-grid" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="7" height="7" x="3" y="3" rx="1"></rect>
            <rect width="7" height="7" x="14" y="3" rx="1"></rect>
            <rect width="7" height="7" x="14" y="14" rx="1"></rect>
            <rect width="7" height="7" x="3" y="14" rx="1"></rect>
          </svg>
          <label for="caseTypeDropdown" class="deck-label">Statutory Jurisdiction &amp; Register Classification</label>
        </div>
        <span class="deck-category-count">7 Registers</span>
      </div>

      <!-- Quick Category Chips Rail -->
      <div class="category-chips-rail" role="tablist" aria-label="Statutory Case Categories">
        <button type="button" class="category-chip-btn active" data-type="civil" onclick="if(typeof setAddCaseCategory==='function')setAddCaseCategory('civil');" role="tab" aria-selected="true">
          <svg class="lucide lucide-scale" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
            <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
            <path d="M7 21h10"></path>
            <path d="M12 3v18"></path>
            <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path>
          </svg>
          <span>Civil Suits</span>
        </button>
        <button type="button" class="category-chip-btn" data-type="state" onclick="if(typeof setAddCaseCategory==='function')setAddCaseCategory('state');" role="tab" aria-selected="false">
          <svg class="lucide lucide-shield-alert" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <path d="M12 8v4"></path>
            <path d="M12 16h.01"></path>
          </svg>
          <span>State / Criminal</span>
        </button>
        <button type="button" class="category-chip-btn" data-type="family" onclick="if(typeof setAddCaseCategory==='function')setAddCaseCategory('family');" role="tab" aria-selected="false">
          <svg class="lucide lucide-users" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          <span>Family Court</span>
        </button>
        <button type="button" class="category-chip-btn" data-type="revenue" onclick="if(typeof setAddCaseCategory==='function')setAddCaseCategory('revenue');" role="tab" aria-selected="false">
          <svg class="lucide lucide-landmark" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="22" x2="21" y2="22"></line>
            <line x1="6" y1="18" x2="6" y2="11"></line>
            <line x1="10" y1="18" x2="10" y2="11"></line>
            <line x1="14" y1="18" x2="14" y2="11"></line>
            <line x1="18" y1="18" x2="18" y2="11"></line>
            <polygon points="12 2 20 7 4 7"></polygon>
          </svg>
          <span>Revenue &amp; Land</span>
        </button>
        <button type="button" class="category-chip-btn" data-type="misc_civil" onclick="if(typeof setAddCaseCategory==='function')setAddCaseCategory('misc_civil');" role="tab" aria-selected="false">
          <svg class="lucide lucide-file-stack" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 2v4a2 2 0 0 0 2 2h4"></path>
            <path d="M21 14V8a2 2 0 0 0-2-2h-3"></path>
            <path d="M3 7v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3"></path>
            <path d="M9 2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
          <span>Misc Civil (O.39 / Appeals)</span>
        </button>
        <button type="button" class="category-chip-btn" data-type="misc_criminal" onclick="if(typeof setAddCaseCategory==='function')setAddCaseCategory('misc_criminal');" role="tab" aria-selected="false">
          <svg class="lucide lucide-gavel" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m14 13-7.5 7.5c-.8.8-2.2.8-3 0s-.8-2.2 0-3L11 10"></path>
            <path d="m16 16 6-6"></path>
            <path d="m8 8 6-6"></path>
            <path d="m9 7 8 8"></path>
            <path d="m21 11-8-8"></path>
          </svg>
          <span>Misc Criminal (Bail / 156)</span>
        </button>
        <button type="button" class="category-chip-btn" data-type="complaint" onclick="if(typeof setAddCaseCategory==='function')setAddCaseCategory('complaint');" role="tab" aria-selected="false">
          <svg class="lucide lucide-file-text" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          <span>Complaint (138 NI / 200 CrPC)</span>
        </button>
      </div>

      <!-- Synchronized Native Select for Standard Form Accessibility -->
      <div class="category-select-wrapper">
        <select id="caseTypeDropdown" required class="category-dropdown-select">
          <option value="">-- Select Case Type --</option>
          <option value="civil">Civil Cases</option>
          <option value="state">State Cases (Criminal / FIR)</option>
          <option value="family">Family Cases (Matrimonial)</option>
          <option value="revenue">Revenue Cases (Land / Tehsil)</option>
          <option value="misc_civil">Misc Civil (Appeals / Revisions)</option>
          <option value="misc_criminal">Misc Criminal (Bails / Appeals)</option>
          <option value="complaint">Complaint Cases (Sec 138 / 200 CrPC)</option>
        </select>
        <span class="select-chevron-icon">
          <svg class="lucide lucide-chevron-down" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>
        </span>
      </div>
    </div>

    <!-- 2.5 Details Pending Mode Toggle -->
    <div class="details-pending-banner" id="detailsPendingBanner">
      <div class="details-pending-left">
        <div class="details-pending-icon" aria-hidden="true">
          <svg class="lucide lucide-clock" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        </div>
        <div class="details-pending-copy">
          <div class="details-pending-title">Details Pending (Fill Later)</div>
          <p class="details-pending-desc">Turn this ON if Case No., Crime No., Section, or Client Phone is unavailable — save with only <strong>Court + Party Names</strong>.</p>
        </div>
      </div>
      <label class="details-pending-switch" for="addDetailsPendingToggle">
        <span class="details-pending-state" id="addDetailsPendingState">OFF</span>
        <input
          type="checkbox"
          id="addDetailsPendingToggle"
          class="details-pending-checkbox"
          onchange="if(typeof toggleAddDetailsPending==='function')toggleAddDetailsPending(this.checked);"
        />
        <span class="details-pending-track" aria-hidden="true">
          <span class="details-pending-thumb"></span>
        </span>
      </label>
    </div>

    <!-- ══════════════════════════════════════════════════════════════
         PANEL 1: CIVIL CASES (Suits, Injunctions, Plaints)
         ══════════════════════════════════════════════════════════════ -->
    <div id="generalCaseForm" class="case-form-panel">
      <!-- Card A: Case Identity & Filing Forum -->
      <div class="intake-section-card">
        <div class="intake-card-header">
          <h4 class="intake-card-title">
            <span class="intake-card-icon">
              <svg class="lucide lucide-scale" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="M7 21h10"></path><path d="M12 3v18"></path><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path></svg>
            </span>
            <span>Civil Suit Details &amp; Filing Forum</span>
          </h4>
          <span class="intake-badge-tag">Original Suit</span>
        </div>
        <div class="intake-form-grid">
          <div class="form-group">
            <label for="caseNo">Case Number <span class="required-star">*</span></label>
            <input
              id="caseNo"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. CIV-2026-010 or OS-45/2026"
              required
            />
          </div>
          <div class="form-group">
            <label for="caseYear">Case Year <span class="required-star">*</span></label>
            <input
              id="caseYear"
              type="number"
              placeholder="Year"
              min="1900"
              max="2100"
              value="2026"
              required
            />
          </div>
          <div class="form-group">
            <label for="filingDate">Filing Date <span class="required-star">*</span></label>
            <input id="filingDate" type="date" required />
          </div>
          <div class="form-group">
            <label for="courtName">Court / Forum Name <span class="required-star">*</span></label>
            <div class="court-input-wrapper">
              <select id="courtName" required>
                <option value="">-- Select Court --</option>
              </select>
              <button
                type="button"
                id="addCourtBtn"
                class="mini-court-btn"
                title="Add New Court"
              >
                <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Card B: Litigants & Client Representation -->
      <div class="intake-section-card">
        <div class="intake-card-header">
          <h4 class="intake-card-title">
            <span class="intake-card-icon">
              <svg class="lucide lucide-users" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </span>
            <span>Parties &amp; Representation</span>
          </h4>
          <span class="intake-badge-tag">Litigants</span>
        </div>
        <div class="intake-form-grid">
          <div class="form-group">
            <label for="plaintiff">Plaintiff (Lead / First Party) <span class="required-star">*</span></label>
            <input
              id="plaintiff"
              type="text"
              placeholder="e.g. Ramesh Kumar &amp; Ors. or Lead Plaintiff Name"
              required
            />
            <small class="form-field-hint">
              <svg class="lucide lucide-info" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              Multi-party: Use <b>&amp; Ors.</b> (e.g. <i>Ramesh Kumar &amp; Ors.</i>) and list co-parties in Remarks.
            </small>
          </div>
          <div class="form-group">
            <label for="defendant">Defendant (Lead / First Party) <span class="required-star">*</span></label>
            <input
              id="defendant"
              type="text"
              placeholder="e.g. State of U.P. &amp; Ors. or Defendant Name"
              required
            />
            <small class="form-field-hint">
              <svg class="lucide lucide-info" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              Multi-party: e.g. <i>State of U.P. &amp; Ors.</i> or <i>Suresh Sharma &amp; Another</i>
            </small>
          </div>
          <div class="form-group">
            <label for="clientName">Client Name Represented <span class="required-star">*</span></label>
            <input
              id="clientName"
              type="text"
              placeholder="Enter Client Name"
              required
            />
          </div>
          <div class="form-group">
            <label for="clientNumber">Client Contact Number <span class="required-star">*</span></label>
            <input
              id="clientNumber"
              type="tel"
              placeholder="e.g. +91 9876543210"
              required
            />
          </div>
          <div class="form-group col-span-full">
            <label for="caseDocLink">Digital Document / Order Sheet Link (Drive / PDF)</label>
            <input
              id="caseDocLink"
              type="url"
              placeholder="https://drive.google.com/... or cloud document URL"
            />
          </div>
        </div>
      </div>

      <!-- Card C: Remarks & Co-parties Dossier -->
      <div class="remarks-coparties-box">
        <div class="remarks-box-header">
          <div class="remarks-box-title-wrap">
            <span class="remarks-box-icon">
              <svg class="lucide lucide-file-text" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </span>
            <label for="caseRemark" class="remarks-box-label">Case Remarks, Co-Parties &amp; Injunction Notes</label>
          </div>
          <span class="remarks-searchable-badge">
            <svg class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span>Live Searchable in Portal</span>
          </span>
        </div>
        <div class="remarks-quick-chips">
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('caseRemark', 'Co-Plaintiffs: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Co-Plaintiffs</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('caseRemark', 'Co-Defendants: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Co-Defendants</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('caseRemark', 'Connected Suit: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Connected Suit</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('caseRemark', 'Injunction Status: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Injunction Status</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof autoFormatRemarkField === 'function') autoFormatRemarkField('caseRemark')" title="Auto-format sections and numbered lines">
            <svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>
            <span>Auto-Format</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof previewRemarkLook === 'function') previewRemarkLook('caseRemark')" title="Preview structured cards">
            <svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>Preview</span>
          </button>
        </div>
        <textarea
          id="caseRemark"
          rows="3"
          placeholder="e.g. Plaintiffs: 1. Ramesh Kumar, 2. Suresh Kumar; Defendants: 1. State of U.P., 2. Tehsildar Sadar; Injunction granted on 12/03/2026..."
        ></textarea>
        <div class="remarks-box-footer">
          <span class="remarks-box-tip">
            <svg class="lucide lucide-lightbulb" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
            <b>Search Index:</b> Any co-plaintiff, co-defendant, or connected matter note entered here will be indexed &amp; searchable across My Cases &amp; Client Portal.
          </span>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════════════
         PANEL 2: STATE / CRIMINAL CASES (FIR, Sessions, BNS/IPC)
         ══════════════════════════════════════════════════════════════ -->
    <div id="stateCaseForm" class="case-form-panel hidden-case-form">
      <div class="intake-section-card">
        <div class="intake-card-header">
          <h4 class="intake-card-title">
            <span class="intake-card-icon">
              <svg class="lucide lucide-shield-alert" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
            </span>
            <span>Criminal Sessions &amp; Police Station Details</span>
          </h4>
          <span class="intake-badge-tag">Criminal Sessions / State of U.P.</span>
        </div>
        <div class="intake-form-grid">
          <div class="form-group">
            <label for="stateCaseNumber">Case Number / ST No. <span class="required-star">*</span></label>
            <input
              id="stateCaseNumber"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. ST-2026-001 or Sess. Case 104/2026"
            />
          </div>
          <div class="form-group">
            <label for="stateCrimeYear">Crime / Case Year</label>
            <input
              id="stateCrimeYear"
              type="number"
              placeholder="Year"
              min="1900"
              max="2100"
              value="2026"
            />
          </div>
          <div class="form-group">
            <label for="stateCrimeNumber">Crime / FIR Number</label>
            <input
              id="stateCrimeNumber"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. Crime No. 142/2026"
            />
          </div>
          <div class="form-group">
            <label for="statePoliceStation">Police Station / Thana</label>
            <select id="statePoliceStation">
              <option value="">-- Select Police Station --</option>
              <option value="Kotwali Sadar (Main town)">Kotwali Sadar (Main town)</option>
              <option value="Kheri">Kheri</option>
              <option value="Mahila Thana (Women's police station)">Mahila Thana (Women's police station)</option>
              <option value="Kotwali Gola (Gola Gokarannath)">Kotwali Gola (Gola Gokarannath)</option>
              <option value="Kotwali Gauriphanta">Kotwali Gauriphanta</option>
              <option value="Kotwali Chandan Chauki">Kotwali Chandan Chauki</option>
              <option value="Ishanagar">Ishanagar</option>
              <option value="Kotwali Dhaurahara">Kotwali Dhaurahara</option>
              <option value="Nighasan">Nighasan</option>
              <option value="Neemgaon">Neemgaon</option>
              <option value="Palia Kalan">Palia Kalan</option>
              <option value="Pasgawan">Pasgawan</option>
              <option value="Phoolbehar">Phoolbehar</option>
              <option value="Phardhan">Phardhan</option>
              <option value="Bhira (Bheera)">Bhira (Bheera)</option>
              <option value="Maigalganj">Maigalganj</option>
              <option value="Mailani">Mailani</option>
              <option value="Mitauli">Mitauli</option>
              <option value="Kotwali Mohammadi">Kotwali Mohammadi</option>
              <option value="Thana Sampurna Nagar">Thana Sampurna Nagar</option>
              <option value="Singahi">Singahi</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Kotwali Tikoniya">Kotwali Tikoniya</option>
              <option value="Other">Other / Outside District</option>
            </select>
            <input
              type="text"
              id="statePoliceStationCustom"
              placeholder="Specify other Police Station name..."
              class="custom-other-input"
              style="display: none;"
            />
          </div>
          <div class="form-group">
            <label for="stateCrimeSection">Sections (IPC / CrPC / BNS)</label>
            <input
              id="stateCrimeSection"
              type="text"
              placeholder="e.g. IPC 302, 307, 504 / BNS 103"
            />
          </div>
          <div class="form-group">
            <label for="stateFilingDate">Filing / Cognizance Date</label>
            <input id="stateFilingDate" type="date" />
          </div>
          <div class="form-group">
            <label for="stateFirstParty">First Party (Prosecution)</label>
            <input
              id="stateFirstParty"
              type="text"
              value="State of U.P."
              placeholder="State of U.P."
            />
            <small class="form-field-hint">
              <svg class="lucide lucide-info" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              Defaulted to <b>State of U.P.</b> (editable for private complaints)
            </small>
          </div>
          <div class="form-group">
            <label for="stateAccusedName">Accused Name (Lead / Opposite Party)</label>
            <input
              id="stateAccusedName"
              type="text"
              placeholder="e.g. Ramesh Kumar &amp; 2 Ors."
            />
            <small class="form-field-hint">
              <svg class="lucide lucide-info" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              Multi-accused: e.g. <i>Ramesh &amp; 2 Ors.</i> (list co-accused in Remarks below)
            </small>
          </div>
          <div class="form-group">
            <label for="stateCourtName">Court / Sessions Forum</label>
            <div class="court-input-wrapper">
              <select id="stateCourtName">
                <option value="">-- Select Court --</option>
              </select>
              <button
                type="button"
                id="addStateCourtBtn"
                class="mini-court-btn"
                title="Add Court"
              >
                <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
          </div>
          <div class="form-group">
            <label for="stateClientName">Client Name Represented</label>
            <input
              id="stateClientName"
              type="text"
              placeholder="Enter Client Name"
            />
          </div>
          <div class="form-group">
            <label for="stateClientNumber">Client Contact Number</label>
            <input
              id="stateClientNumber"
              type="tel"
              placeholder="Enter Client Phone Number"
            />
          </div>
          <div class="form-group">
            <label for="stateDocLink">Document / Order Sheet Link (Drive / PDF)</label>
            <input
              id="stateDocLink"
              type="url"
              placeholder="https://drive.google.com/... or document URL"
            />
          </div>
        </div>
      </div>

      <!-- Remarks Box -->
      <div class="remarks-coparties-box">
        <div class="remarks-box-header">
          <div class="remarks-box-title-wrap">
            <span class="remarks-box-icon">
              <svg class="lucide lucide-shield-alert" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
            </span>
            <label for="stateCaseRemark" class="remarks-box-label">Case Remarks &amp; Co-Accused / Custody Details</label>
          </div>
          <span class="remarks-searchable-badge">
            <svg class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span>Live Searchable in Portal</span>
          </span>
        </div>
        <div class="remarks-quick-chips">
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('stateCaseRemark', 'Co-Accused: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Co-Accused</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('stateCaseRemark', 'Custody / Jail: In District Jail since ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Jail / Custody</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('stateCaseRemark', 'Bail Surety: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Bail Surety</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('stateCaseRemark', 'Thana GD / CD Notes: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>GD / CD Notes</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof autoFormatRemarkField === 'function') autoFormatRemarkField('stateCaseRemark')" title="Auto-format sections and numbered lines">
            <svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>
            <span>Auto-Format</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof previewRemarkLook === 'function') previewRemarkLook('stateCaseRemark')" title="Preview structured cards">
            <svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>Preview</span>
          </button>
        </div>
        <textarea
          id="stateCaseRemark"
          rows="3"
          placeholder="e.g. Co-accused: 1. Suresh Kumar, 2. Rajesh; In District Jail since 15-01-2026; Case Diary summoned..."
        ></textarea>
        <div class="remarks-box-footer">
          <span class="remarks-box-tip">
            <svg class="lucide lucide-lightbulb" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
            <b>Search Index:</b> Co-accused names, custody details, and GD notes are indexed &amp; searchable across criminal registers.
          </span>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════════════
         PANEL 3: FAMILY CASES (Matrimonial, Maintenance, DV Act)
         ══════════════════════════════════════════════════════════════ -->
    <div id="familyCaseForm" class="case-form-panel hidden-case-form">
      <div class="intake-section-card">
        <div class="intake-card-header">
          <h4 class="intake-card-title">
            <span class="intake-card-icon">
              <svg class="lucide lucide-users" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </span>
            <span>Family Court &amp; Dispute Parameters</span>
          </h4>
          <span class="intake-badge-tag">Matrimonial / DV / Maintenance</span>
        </div>
        <div class="intake-form-grid">
          <div class="form-group">
            <label for="familyCaseNumber">Case Number <span class="required-star">*</span></label>
            <input
              id="familyCaseNumber"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. FC-2026-015 or Matrimonial Case 45/2026"
            />
          </div>
          <div class="form-group">
            <label for="familyCaseYear">Case Year</label>
            <input
              id="familyCaseYear"
              type="number"
              placeholder="Year"
              min="1900"
              max="2100"
              value="2026"
            />
          </div>
          <div class="form-group">
            <label for="familyMatterType">Dispute / Matter Type</label>
            <select id="familyMatterType">
              <option value="Maintenance (Sec 125 CrPC)">Maintenance (Sec 125 CrPC / Sec 144 BNSS)</option>
              <option value="Divorce (Sec 13 HMA)">Divorce Petition (Sec 13 HMA)</option>
              <option value="Restitution of Conjugal Rights (Sec 9 HMA)">Restitution of Conjugal Rights (Sec 9 HMA)</option>
              <option value="Domestic Violence (DV Act)">Domestic Violence (DV Act 2005)</option>
              <option value="Child Custody / Guardianship">Child Custody / Guardianship Act</option>
              <option value="Mutual Divorce (Sec 13B HMA)">Mutual Divorce (Sec 13B HMA)</option>
              <option value="Special Marriage Act">Special Marriage Act Dispute</option>
              <option value="Other Family Dispute">Other Family Dispute</option>
            </select>
            <input
              type="text"
              id="familyMatterTypeCustom"
              placeholder="Specify other family matter/dispute type..."
              class="custom-other-input"
              style="display: none;"
            />
          </div>
          <div class="form-group">
            <label for="familyFilingDate">Filing Date</label>
            <input id="familyFilingDate" type="date" />
          </div>
          <div class="form-group">
            <label for="familyPetitioner">Petitioner / Applicant (Wife / Husband)</label>
            <input
              id="familyPetitioner"
              type="text"
              placeholder="e.g. Smt. Pooja Sharma"
            />
          </div>
          <div class="form-group">
            <label for="familyRespondent">Respondent / Opposite Party</label>
            <input
              id="familyRespondent"
              type="text"
              placeholder="e.g. Rahul Sharma &amp; Ors."
            />
          </div>
          <div class="form-group">
            <label for="familyMarriageDate">Marriage Date (Optional)</label>
            <input id="familyMarriageDate" type="date" />
          </div>
          <div class="form-group">
            <label for="familyMaintenance">Maintenance Claimed / Ordered</label>
            <input
              id="familyMaintenance"
              type="text"
              placeholder="e.g. ₹15,000/month interim maintenance"
            />
          </div>
          <div class="form-group">
            <label for="familyCourtName">Family Court Forum</label>
            <div class="court-input-wrapper">
              <select id="familyCourtName">
                <option value="">-- Select Court --</option>
              </select>
              <button
                type="button"
                id="addFamilyCourtBtn"
                class="mini-court-btn"
                title="Add Court"
              >
                <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
          </div>
          <div class="form-group">
            <label for="familyClientName">Client Name</label>
            <input
              id="familyClientName"
              type="text"
              placeholder="Enter Client Name"
            />
          </div>
          <div class="form-group">
            <label for="familyClientNumber">Client Contact Number</label>
            <input
              id="familyClientNumber"
              type="tel"
              placeholder="Enter Client Phone Number"
            />
          </div>
          <div class="form-group">
            <label for="familyDocLink">Document / Order Sheet Link</label>
            <input
              id="familyDocLink"
              type="url"
              placeholder="https://drive.google.com/... or document URL"
            />
          </div>
        </div>
      </div>

      <!-- Remarks Box -->
      <div class="remarks-coparties-box">
        <div class="remarks-box-header">
          <div class="remarks-box-title-wrap">
            <span class="remarks-box-icon">
              <svg class="lucide lucide-users" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </span>
            <label for="familyCaseRemark" class="remarks-box-label">Case Remarks &amp; Mediation / Children Details</label>
          </div>
          <span class="remarks-searchable-badge">
            <svg class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span>Live Searchable in Portal</span>
          </span>
        </div>
        <div class="remarks-quick-chips">
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('familyCaseRemark', 'In-Laws Named: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>In-Laws Named</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('familyCaseRemark', 'Mediation Status: Referred on ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Mediation</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('familyCaseRemark', 'Minor Children: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Minor Children</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('familyCaseRemark', 'Interim Maintenance: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Maintenance</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof autoFormatRemarkField === 'function') autoFormatRemarkField('familyCaseRemark')" title="Auto-format sections and numbered lines">
            <svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>
            <span>Auto-Format</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof previewRemarkLook === 'function') previewRemarkLook('familyCaseRemark')" title="Preview structured cards">
            <svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>Preview</span>
          </button>
        </div>
        <textarea
          id="familyCaseRemark"
          rows="3"
          placeholder="e.g. In-laws named in petition: 1. Smt. Kamala, 2. Ram Lal; Referred to Mediation Center on 10/02/2026; Child custody dispute..."
        ></textarea>
        <div class="remarks-box-footer">
          <span class="remarks-box-tip">
            <svg class="lucide lucide-lightbulb" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
            <b>Search Index:</b> Relative names, children details, and mediation notes are indexed &amp; searchable across Family registers.
          </span>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════════════
         PANEL 4: REVENUE CASES (Land, Mutation, Tehsil, UP Rev Code)
         ══════════════════════════════════════════════════════════════ -->
    <div id="revenueCaseForm" class="case-form-panel hidden-case-form">
      <div class="intake-section-card">
        <div class="intake-card-header">
          <h4 class="intake-card-title">
            <span class="intake-card-icon">
              <svg class="lucide lucide-landmark" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg>
            </span>
            <span>Revenue Court &amp; Land Parcel Details</span>
          </h4>
          <span class="intake-badge-tag">UP Revenue Code</span>
        </div>
        <div class="intake-form-grid">
          <div class="form-group">
            <label for="revenueCaseNumber">Case Number / Computerized Case No. <span class="required-star">*</span></label>
            <input
              id="revenueCaseNumber"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. REV-2026-020 or Case No. T2026..."
            />
          </div>
          <div class="form-group">
            <label for="revenueCaseYear">Case Year</label>
            <input
              id="revenueCaseYear"
              type="number"
              placeholder="Year"
              min="1900"
              max="2100"
              value="2026"
            />
          </div>
          <div class="form-group">
            <label for="revenueActSection">Revenue Act &amp; Section</label>
            <select id="revenueActSection">
              <option value="Sec 34 (Mutation / दाखिल खारिज)">Sec 34 (Mutation / दाखिल खारिज)</option>
              <option value="Sec 24 (Demarcation / पत्थरगड्डी)">Sec 24 (Demarcation / पैमाइश / पत्थरगड्डी)</option>
              <option value="Sec 116 (Partition / कुर्रा बटवारा)">Sec 116 (Partition / कुर्रा बटवारा)</option>
              <option value="Sec 67 (Eviction Gaon Sabha Land)">Sec 67 (Gram Sabha Encroachment / बेदखली)</option>
              <option value="Sec 80 (Non-Agricultural Declaration)">Sec 80 (Non-Agri 143 Declaration)</option>
              <option value="Sec 144 (Declaratory Suit / घोषणात्मक वाद)">Sec 144 (Declaratory Suit / घोषणात्मक वाद)</option>
              <option value="Sec 38 (Correction of Revenue Map/Record)">Sec 38 (Map / Khatauni Record Correction)</option>
              <option value="Revision / Appeal (Sec 207 / 210)">Revision / Appeal (Sec 207 / 210)</option>
              <option value="Other Revenue Section">Other Revenue Section</option>
            </select>
            <input
              type="text"
              id="revenueActSectionCustom"
              placeholder="Specify other revenue act / section..."
              class="custom-other-input"
              style="display: none;"
            />
          </div>
          <div class="form-group">
            <label for="revenueFilingDate">Filing Date</label>
            <input id="revenueFilingDate" type="date" />
          </div>
          <div class="form-group">
            <label for="revenueVillage">Village / Mauja (मौजा / ग्राम)</label>
            <input
              id="revenueVillage"
              type="text"
              placeholder="e.g. Kalyanpur / Bijnor"
            />
          </div>
          <div class="form-group">
            <label for="revenueTehsil">Tehsil / Pargana (तहसील)</label>
            <input
              id="revenueTehsil"
              type="text"
              placeholder="e.g. Tehsil Sadar / Sarojini Nagar"
            />
          </div>
          <div class="form-group">
            <label for="revenueGataNo">Gata / Khasra No. &amp; Khatauni (गाटा सं० / खतौनी)</label>
            <input
              id="revenueGataNo"
              type="text"
              placeholder="e.g. Gata No. 245/1, Khatauni No. 112"
            />
          </div>
          <div class="form-group">
            <label for="revenueApplicant">Applicant / Plaintiff (वादी)</label>
            <input
              id="revenueApplicant"
              type="text"
              placeholder="e.g. Ram Prasad &amp; Ors."
            />
          </div>
          <div class="form-group">
            <label for="revenueOppositeParty">Opposite Party / Gaon Sabha (प्रतिवादी / गाँव सभा)</label>
            <input
              id="revenueOppositeParty"
              type="text"
              placeholder="e.g. Gaon Sabha &amp; 3 Ors."
            />
          </div>
          <div class="form-group">
            <label for="revenueCourtName">Revenue Court Forum</label>
            <div class="court-input-wrapper">
              <select id="revenueCourtName">
                <option value="">-- Select Court --</option>
              </select>
              <button
                type="button"
                id="addRevenueCourtBtn"
                class="mini-court-btn"
                title="Add Court"
              >
                <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
          </div>
          <div class="form-group">
            <label for="revenueClientName">Client Name</label>
            <input
              id="revenueClientName"
              type="text"
              placeholder="Enter Client Name"
            />
          </div>
          <div class="form-group">
            <label for="revenueClientNumber">Client Contact Number</label>
            <input
              id="revenueClientNumber"
              type="tel"
              placeholder="Enter Client Phone Number"
            />
          </div>
          <div class="form-group col-span-full">
            <label for="revenueDocLink">Document / Order Sheet Link (Drive / PDF)</label>
            <input
              id="revenueDocLink"
              type="url"
              placeholder="https://drive.google.com/... or document URL"
            />
          </div>
        </div>
      </div>

      <!-- Remarks Box -->
      <div class="remarks-coparties-box">
        <div class="remarks-box-header">
          <div class="remarks-box-title-wrap">
            <span class="remarks-box-icon">
              <svg class="lucide lucide-landmark" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg>
            </span>
            <label for="revenueCaseRemark" class="remarks-box-label">Case Remarks &amp; Co-Sharers / Land Details</label>
          </div>
          <span class="remarks-searchable-badge">
            <svg class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span>Live Searchable in Portal</span>
          </span>
        </div>
        <div class="remarks-quick-chips">
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('revenueCaseRemark', 'Co-Sharers: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Co-Sharers</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('revenueCaseRemark', 'Land Area: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Area / Rakba</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('revenueCaseRemark', 'Lekhpal / Kanoongo Report: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Revenue Report</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('revenueCaseRemark', 'Boundary / Demarcation: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Boundary Notes</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof autoFormatRemarkField === 'function') autoFormatRemarkField('revenueCaseRemark')" title="Auto-format sections and numbered lines">
            <svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>
            <span>Auto-Format</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof previewRemarkLook === 'function') previewRemarkLook('revenueCaseRemark')" title="Preview structured cards">
            <svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>Preview</span>
          </button>
        </div>
        <textarea
          id="revenueCaseRemark"
          rows="3"
          placeholder="e.g. Co-sharers: 1. Ram Kumar (1/3 share), 2. Shyam (2/3 share); Area 0.450 Hectare; Spot inspection report submitted..."
        ></textarea>
        <div class="remarks-box-footer">
          <span class="remarks-box-tip">
            <svg class="lucide lucide-lightbulb" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
            <b>Search Index:</b> Co-sharers and revenue spot inspection notes are indexed &amp; searchable across Revenue registers.
          </span>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════════════
         PANEL 5: MISC CIVIL CASES (Injunctions, Restoration, Appeals)
         ══════════════════════════════════════════════════════════════ -->
    <div id="miscCivilCaseForm" class="case-form-panel hidden-case-form">
      <div class="intake-section-card">
        <div class="intake-card-header">
          <h4 class="intake-card-title">
            <span class="intake-card-icon">
              <svg class="lucide lucide-file-stack" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 2v4a2 2 0 0 0 2 2h4"></path><path d="M21 14V8a2 2 0 0 0-2-2h-3"></path><path d="M3 7v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3"></path><path d="M9 2h4a2 2 0 0 1 2 2v2"></path></svg>
            </span>
            <span>Misc Civil Proceeding &amp; Connected Suit</span>
          </h4>
          <span class="intake-badge-tag">CPC Interlocutory / Appeals</span>
        </div>
        <div class="intake-form-grid">
          <div class="form-group">
            <label for="miscCivilCaseNumber">Misc / Application Case Number <span class="required-star">*</span></label>
            <input
              id="miscCivilCaseNumber"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. MCA-2026-101 or Misc App No."
            />
          </div>
          <div class="form-group">
            <label for="miscCivilCaseYear">Case Year</label>
            <input
              id="miscCivilCaseYear"
              type="number"
              placeholder="2026"
              value="2026"
            />
          </div>
          <div class="form-group">
            <label for="miscCivilOriginalCase">Original / Main Suit Number</label>
            <input
              id="miscCivilOriginalCase"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. OS No. 45/2024"
            />
          </div>
          <div class="form-group">
            <label for="miscCivilProceedingType">Proceeding / Application Type</label>
            <select id="miscCivilProceedingType">
              <option value="Temporary Injunction (Order 39 Rule 1 & 2 CPC)">Temporary Injunction (Order 39 Rule 1 &amp; 2 CPC)</option>
              <option value="Restoration Application (Order 9 Rule 13 / Rule 9 CPC)">Restoration (Order 9 Rule 13 / Rule 9 CPC)</option>
              <option value="Civil Appeal (Sec 96 CPC)">Civil Appeal (Sec 96 CPC)</option>
              <option value="Civil Revision (Sec 115 CPC)">Civil Revision (Sec 115 CPC)</option>
              <option value="Execution Application (Order 21 CPC)">Execution Petition (Order 21 CPC)</option>
              <option value="Review Application (Order 47 CPC / Sec 114)">Review Application (Order 47 CPC)</option>
              <option value="Misc Civil Appeal (Order 43 Rule 1 CPC)">Misc Civil Appeal (Order 43 CPC)</option>
              <option value="Other Misc Application">Other Misc Application</option>
            </select>
            <input
              type="text"
              id="miscCivilProceedingTypeCustom"
              placeholder="Specify other application / proceeding type..."
              class="custom-other-input"
              style="display: none;"
            />
          </div>
          <div class="form-group">
            <label for="miscCivilApplicant">Applicant / Appellant / Revisionist <span class="required-star">*</span></label>
            <input
              id="miscCivilApplicant"
              type="text"
              placeholder="Enter Applicant Name"
            />
          </div>
          <div class="form-group">
            <label for="miscCivilOppositeParty">Opposite Party / Respondent <span class="required-star">*</span></label>
            <input
              id="miscCivilOppositeParty"
              type="text"
              placeholder="Enter Opposite Party Name"
            />
          </div>
          <div class="form-group">
            <label for="miscCivilCourtName">Court Forum</label>
            <div class="court-input-wrapper">
              <select id="miscCivilCourtName">
                <option value="">-- Select Court --</option>
              </select>
              <button
                type="button"
                id="addMiscCivilCourtBtn"
                class="mini-court-btn"
                title="Add Court"
              >
                <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
          </div>
          <div class="form-group">
            <label for="miscCivilFilingDate">Filing Date</label>
            <input id="miscCivilFilingDate" type="date" />
          </div>
          <div class="form-group">
            <label for="miscCivilClientName">Client Name</label>
            <input
              id="miscCivilClientName"
              type="text"
              placeholder="Enter Client Name"
            />
          </div>
          <div class="form-group">
            <label for="miscCivilClientNumber">Client Contact Number</label>
            <input
              id="miscCivilClientNumber"
              type="tel"
              placeholder="Enter Client Phone Number"
            />
          </div>
          <div class="form-group col-span-full">
            <label for="miscCivilDocLink">Document / Order Sheet Link</label>
            <input
              id="miscCivilDocLink"
              type="url"
              placeholder="https://drive.google.com/... or document URL"
            />
          </div>
        </div>
      </div>

      <!-- Remarks Box -->
      <div class="remarks-coparties-box">
        <div class="remarks-box-header">
          <div class="remarks-box-title-wrap">
            <span class="remarks-box-icon">
              <svg class="lucide lucide-file-stack" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 2v4a2 2 0 0 0 2 2h4"></path><path d="M21 14V8a2 2 0 0 0-2-2h-3"></path><path d="M3 7v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3"></path><path d="M9 2h4a2 2 0 0 1 2 2v2"></path></svg>
            </span>
            <label for="miscCivilCaseRemark" class="remarks-box-label">Remarks &amp; Application Notes</label>
          </div>
          <span class="remarks-searchable-badge">
            <svg class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span>Live Searchable in Portal</span>
          </span>
        </div>
        <div class="remarks-quick-chips">
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('miscCivilCaseRemark', 'Order 39 Rule 1&2 CPC Grounds: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Injunction Grounds</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('miscCivilCaseRemark', 'Order 9 Rule 13 Ex-Parte Recall: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Recall Grounds</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('miscCivilCaseRemark', 'Lower Court Record (LCR): ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>LCR Summoned</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('miscCivilCaseRemark', 'Stay Order Status: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Stay Order</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof autoFormatRemarkField === 'function') autoFormatRemarkField('miscCivilCaseRemark')" title="Auto-format sections and numbered lines">
            <svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>
            <span>Auto-Format</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof previewRemarkLook === 'function') previewRemarkLook('miscCivilCaseRemark')" title="Preview structured cards">
            <svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>Preview</span>
          </button>
        </div>
        <textarea
          id="miscCivilCaseRemark"
          rows="3"
          placeholder="e.g. Temporary injunction application filed along with plaint; ex-parte ad-interim injunction granted; notice issued..."
        ></textarea>
        <div class="remarks-box-footer">
          <span class="remarks-box-tip">
            <svg class="lucide lucide-lightbulb" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
            <b>Search Index:</b> Application grounds, interlocutory orders, and stay notes are indexed &amp; searchable across registers.
          </span>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════════════
         PANEL 6: MISC CRIMINAL CASES (Bail, Appeals, Sec 156(3) CrPC)
         ══════════════════════════════════════════════════════════════ -->
    <div id="miscCriminalCaseForm" class="case-form-panel hidden-case-form">
      <div class="intake-section-card">
        <div class="intake-card-header">
          <h4 class="intake-card-title">
            <span class="intake-card-icon">
              <svg class="lucide lucide-gavel" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 13-7.5 7.5c-.8.8-2.2.8-3 0s-.8-2.2 0-3L11 10"></path><path d="m16 16 6-6"></path><path d="m8 8 6-6"></path><path d="m9 7 8 8"></path><path d="m21 11-8-8"></path></svg>
            </span>
            <span>Bail &amp; Criminal Miscellaneous Proceeding</span>
          </h4>
          <span class="intake-badge-tag">Bail / 156(3) / 482</span>
        </div>
        <div class="intake-form-grid">
          <div class="form-group">
            <label for="miscCriminalCaseNumber">Misc Criminal / Bail Application No. <span class="required-star">*</span></label>
            <input
              id="miscCriminalCaseNumber"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. BA-2026-050 or Cr. Misc No."
            />
          </div>
          <div class="form-group">
            <label for="miscCriminalCaseYear">Case Year</label>
            <input
              id="miscCriminalCaseYear"
              type="number"
              placeholder="2026"
              value="2026"
            />
          </div>
          <div class="form-group">
            <label for="miscCriminalOriginalCase">Original ST / Crime / FIR Number</label>
            <input
              id="miscCriminalOriginalCase"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. Crime No. 210/2026"
            />
          </div>
          <div class="form-group">
            <label for="miscCriminalProceedingType">Application / Proceeding Type</label>
            <select id="miscCriminalProceedingType">
              <option value="Regular Bail (Sec 439 CrPC / Sec 483 BNSS)">Regular Bail (Sec 439 CrPC / Sec 483 BNSS)</option>
              <option value="Anticipatory Bail (Sec 438 CrPC / Sec 482 BNSS)">Anticipatory Bail (Sec 438 CrPC / Sec 482 BNSS)</option>
              <option value="Criminal Appeal (Sec 374 CrPC / Sec 415 BNSS)">Criminal Appeal (Sec 374 CrPC / Sec 415 BNSS)</option>
              <option value="Criminal Revision (Sec 397/401 CrPC)">Criminal Revision (Sec 397/401 CrPC)</option>
              <option value="Application u/s 156(3) CrPC / Sec 175(3) BNSS">Application u/s 156(3) CrPC (FIR Order)</option>
              <option value="Criminal Misc Application (Sec 482 CrPC)">Criminal Misc Application (Sec 482 CrPC)</option>
              <option value="Other Criminal Application">Other Criminal Application</option>
            </select>
            <input
              type="text"
              id="miscCriminalProceedingTypeCustom"
              placeholder="Specify other application / proceeding type..."
              class="custom-other-input"
              style="display: none;"
            />
          </div>
          <div class="form-group">
            <label for="miscCriminalPoliceStation">Police Station / Thana</label>
            <select id="miscCriminalPoliceStation">
              <option value="">-- Select Police Station --</option>
              <option value="Kotwali Sadar (Main town)">Kotwali Sadar (Main town)</option>
              <option value="Kheri">Kheri</option>
              <option value="Mahila Thana (Women's police station)">Mahila Thana (Women's police station)</option>
              <option value="Kotwali Gola (Gola Gokarannath)">Kotwali Gola (Gola Gokarannath)</option>
              <option value="Kotwali Gauriphanta">Kotwali Gauriphanta</option>
              <option value="Kotwali Chandan Chauki">Kotwali Chandan Chauki</option>
              <option value="Ishanagar">Ishanagar</option>
              <option value="Kotwali Dhaurahara">Kotwali Dhaurahara</option>
              <option value="Nighasan">Nighasan</option>
              <option value="Neemgaon">Neemgaon</option>
              <option value="Palia Kalan">Palia Kalan</option>
              <option value="Pasgawan">Pasgawan</option>
              <option value="Phoolbehar">Phoolbehar</option>
              <option value="Phardhan">Phardhan</option>
              <option value="Bhira (Bheera)">Bhira (Bheera)</option>
              <option value="Maigalganj">Maigalganj</option>
              <option value="Mailani">Mailani</option>
              <option value="Mitauli">Mitauli</option>
              <option value="Kotwali Mohammadi">Kotwali Mohammadi</option>
              <option value="Thana Sampurna Nagar">Thana Sampurna Nagar</option>
              <option value="Singahi">Singahi</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Kotwali Tikoniya">Kotwali Tikoniya</option>
              <option value="Other">Other / Outside District</option>
            </select>
            <input
              type="text"
              id="miscCriminalPoliceStationCustom"
              placeholder="Specify other Police Station name..."
              class="custom-other-input"
              style="display: none;"
            />
          </div>
          <div class="form-group">
            <label for="miscCriminalCrimeSection">Section (IPC / BNS / Act)</label>
            <input
              id="miscCriminalCrimeSection"
              type="text"
              placeholder="e.g. IPC 307, 323, 504"
            />
          </div>
          <div class="form-group">
            <label for="miscCriminalApplicant">Applicant / Accused / Appellant <span class="required-star">*</span></label>
            <input
              id="miscCriminalApplicant"
              type="text"
              placeholder="Enter Applicant Name"
            />
          </div>
          <div class="form-group">
            <label for="miscCriminalOppositeParty">Opposite Party (Prosecution / Complainant) <span class="required-star">*</span></label>
            <input
              id="miscCriminalOppositeParty"
              type="text"
              placeholder="State of U.P."
              value="State of U.P."
            />
          </div>
          <div class="form-group">
            <label for="miscCriminalCourtName">Court Forum</label>
            <div class="court-input-wrapper">
              <select id="miscCriminalCourtName">
                <option value="">-- Select Court --</option>
              </select>
              <button
                type="button"
                id="addMiscCriminalCourtBtn"
                class="mini-court-btn"
                title="Add Court"
              >
                <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
          </div>
          <div class="form-group">
            <label for="miscCriminalFilingDate">Filing Date</label>
            <input id="miscCriminalFilingDate" type="date" />
          </div>
          <div class="form-group">
            <label for="miscCriminalClientName">Client Name</label>
            <input
              id="miscCriminalClientName"
              type="text"
              placeholder="Enter Client Name"
            />
          </div>
          <div class="form-group">
            <label for="miscCriminalClientNumber">Client Contact Number</label>
            <input
              id="miscCriminalClientNumber"
              type="tel"
              placeholder="Enter Client Phone Number"
            />
          </div>
          <div class="form-group col-span-full">
            <label for="miscCriminalDocLink">Document / Order Sheet Link</label>
            <input
              id="miscCriminalDocLink"
              type="url"
              placeholder="https://drive.google.com/... or document URL"
            />
          </div>
        </div>
      </div>

      <!-- Remarks Box -->
      <div class="remarks-coparties-box">
        <div class="remarks-box-header">
          <div class="remarks-box-title-wrap">
            <span class="remarks-box-icon">
              <svg class="lucide lucide-gavel" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 13-7.5 7.5c-.8.8-2.2.8-3 0s-.8-2.2 0-3L11 10"></path><path d="m16 16 6-6"></path><path d="m8 8 6-6"></path><path d="m9 7 8 8"></path><path d="m21 11-8-8"></path></svg>
            </span>
            <label for="miscCriminalCaseRemark" class="remarks-box-label">Remarks &amp; Case Progress</label>
          </div>
          <span class="remarks-searchable-badge">
            <svg class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span>Live Searchable in Portal</span>
          </span>
        </div>
        <div class="remarks-quick-chips">
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('miscCriminalCaseRemark', 'Bail Grounds: False implication, no overt act, ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Bail Grounds</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('miscCriminalCaseRemark', 'Parity: Co-accused granted bail on ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Parity Note</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('miscCriminalCaseRemark', 'Previous Antecedents: Clean record / no past cases')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Clean Antecedents</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('miscCriminalCaseRemark', 'Interim Protection: Stay of arrest granted till ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Interim Protection</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof autoFormatRemarkField === 'function') autoFormatRemarkField('miscCriminalCaseRemark')" title="Auto-format sections and numbered lines">
            <svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>
            <span>Auto-Format</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof previewRemarkLook === 'function') previewRemarkLook('miscCriminalCaseRemark')" title="Preview structured cards">
            <svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>Preview</span>
          </button>
        </div>
        <textarea
          id="miscCriminalCaseRemark"
          rows="3"
          placeholder="e.g. Bail rejected by CJM, moving to Sessions, CD summoned, interim protection..."
        ></textarea>
        <div class="remarks-box-footer">
          <span class="remarks-box-tip">
            <svg class="lucide lucide-lightbulb" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
            <b>Search Index:</b> Interlocutory bail orders, parity citations, and police CD notes are indexed &amp; searchable.
          </span>
        </div>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════════════════════
         PANEL 7: COMPLAINT CASES (Sec 138 NI Act, Sec 200 CrPC, Defamation)
         ══════════════════════════════════════════════════════════════ -->
    <div id="complaintCaseForm" class="case-form-panel hidden-case-form">
      <div class="intake-section-card">
        <div class="intake-card-header">
          <h4 class="intake-card-title">
            <span class="intake-card-icon">
              <svg class="lucide lucide-file-text" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </span>
            <span>Private Criminal Complaint &amp; Negotiable Instruments</span>
          </h4>
          <span class="intake-badge-tag">Sec 138 NI / Sec 200 CrPC</span>
        </div>
        <div class="intake-form-grid">
          <div class="form-group">
            <label for="complaintCaseNumber">Complaint / CC Number <span class="required-star">*</span></label>
            <input
              id="complaintCaseNumber"
              type="text"
              class="case-number-input"
              data-uppercase="true"
              placeholder="e.g. CC-2026-105 or Case No."
            />
          </div>
          <div class="form-group">
            <label for="complaintCaseYear">Case Year</label>
            <input
              id="complaintCaseYear"
              type="number"
              placeholder="2026"
              value="2026"
            />
          </div>
          <div class="form-group">
            <label for="complaintType">Complaint / Matter Type <span class="required-star">*</span></label>
            <select id="complaintType">
              <option value="Cheque Bounce (Sec 138 NI Act)">Cheque Bounce (Sec 138 NI Act)</option>
              <option value="Private Criminal Complaint (Sec 200 CrPC / Sec 223 BNSS)">Private Criminal Complaint (Sec 200 CrPC / 223 BNSS)</option>
              <option value="Defamation (Sec 500 IPC / Sec 356 BNS)">Defamation (Sec 500 IPC / 356 BNS)</option>
              <option value="Cheating &amp; Fraud (Sec 420 IPC / Sec 318 BNS)">Cheating &amp; Fraud (Sec 420 IPC)</option>
              <option value="Domestic / Harassment Complaint">Domestic / Harassment Complaint</option>
              <option value="Labour / Industrial Dispute Complaint">Labour / Industrial Dispute Complaint</option>
              <option value="Consumer Protection Complaint">Consumer Protection Complaint</option>
              <option value="Other Complaint">Other Complaint</option>
            </select>
            <input
              type="text"
              id="complaintTypeCustom"
              placeholder="Specify other complaint type..."
              class="custom-other-input"
              style="display: none;"
            />
          </div>
          <div class="form-group">
            <label for="complaintSectionAct">Sections &amp; Statutory Acts</label>
            <input
              id="complaintSectionAct"
              type="text"
              placeholder="e.g. Sec 138 NI Act, Sec 406/420 IPC"
            />
          </div>
          <div class="form-group">
            <label for="complaintComplainant">Complainant Name (परिवादी) <span class="required-star">*</span></label>
            <input
              id="complaintComplainant"
              type="text"
              placeholder="Enter Complainant Name"
            />
          </div>
          <div class="form-group">
            <label for="complaintAccusedName">Accused / Opposite Party (विपक्षी / अभियुक्त) <span class="required-star">*</span></label>
            <input
              id="complaintAccusedName"
              type="text"
              placeholder="Enter Accused / Opposite Party Name"
            />
          </div>
          <div class="form-group">
            <label for="complaintPoliceStation">Police Station Jurisdiction</label>
            <select id="complaintPoliceStation">
              <option value="">-- Select Police Station --</option>
              <option value="Kotwali Sadar (Main town)">Kotwali Sadar (Main town)</option>
              <option value="Kheri">Kheri</option>
              <option value="Mahila Thana (Women's police station)">Mahila Thana (Women's police station)</option>
              <option value="Kotwali Gola (Gola Gokarannath)">Kotwali Gola (Gola Gokarannath)</option>
              <option value="Kotwali Gauriphanta">Kotwali Gauriphanta</option>
              <option value="Kotwali Chandan Chauki">Kotwali Chandan Chauki</option>
              <option value="Ishanagar">Ishanagar</option>
              <option value="Kotwali Dhaurahara">Kotwali Dhaurahara</option>
              <option value="Nighasan">Nighasan</option>
              <option value="Neemgaon">Neemgaon</option>
              <option value="Palia Kalan">Palia Kalan</option>
              <option value="Pasgawan">Pasgawan</option>
              <option value="Phoolbehar">Phoolbehar</option>
              <option value="Phardhan">Phardhan</option>
              <option value="Bhira (Bheera)">Bhira (Bheera)</option>
              <option value="Maigalganj">Maigalganj</option>
              <option value="Mailani">Mailani</option>
              <option value="Mitauli">Mitauli</option>
              <option value="Kotwali Mohammadi">Kotwali Mohammadi</option>
              <option value="Thana Sampurna Nagar">Thana Sampurna Nagar</option>
              <option value="Singahi">Singahi</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Kotwali Tikoniya">Kotwali Tikoniya</option>
              <option value="Other">Other / Outside District</option>
            </select>
            <input
              type="text"
              id="complaintPoliceStationCustom"
              placeholder="Specify other Police Station name..."
              class="custom-other-input"
              style="display: none;"
            />
          </div>
          <div class="form-group">
            <label for="complaintCourtName">Court Forum</label>
            <div class="court-input-wrapper">
              <select id="complaintCourtName">
                <option value="">-- Select Court --</option>
              </select>
              <button
                type="button"
                id="addComplaintCourtBtn"
                class="mini-court-btn"
                title="Add Court"
              >
                <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
          </div>
          <div class="form-group">
            <label for="complaintFilingDate">Filing Date</label>
            <input id="complaintFilingDate" type="date" />
          </div>
          <div class="form-group">
            <label for="complaintClientName">Client Name</label>
            <input
              id="complaintClientName"
              type="text"
              placeholder="Enter Client Name"
            />
          </div>
          <div class="form-group">
            <label for="complaintClientNumber">Client Contact Number</label>
            <input
              id="complaintClientNumber"
              type="tel"
              placeholder="Enter Client Phone Number"
            />
          </div>
          <div class="form-group col-span-full">
            <label for="complaintDocLink">Document / Complaint Copy Link (Drive / PDF)</label>
            <input
              id="complaintDocLink"
              type="url"
              placeholder="https://drive.google.com/... or document URL"
            />
          </div>
        </div>
      </div>

      <!-- Remarks Box -->
      <div class="remarks-coparties-box">
        <div class="remarks-box-header">
          <div class="remarks-box-title-wrap">
            <span class="remarks-box-icon">
              <svg class="lucide lucide-file-text" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </span>
            <label for="complaintCaseRemark" class="remarks-box-label">Remarks &amp; Statutory Notes</label>
          </div>
          <span class="remarks-searchable-badge">
            <svg class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span>Live Searchable in Portal</span>
          </span>
        </div>
        <div class="remarks-quick-chips">
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('complaintCaseRemark', 'Cheque Details: No. , Date: , Amount: Rs. , Bank: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Cheque Details</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('complaintCaseRemark', 'Statutory Demand Notice Sent on: , Served on: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Notice Served</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('complaintCaseRemark', 'Sec 200 CrPC Statement Recorded on ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Sec 200 Statement</span>
          </button>
          <button type="button" class="remarks-chip-btn" onclick="insertRemarkChip('complaintCaseRemark', 'Summoning Order Date: ')">
            <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Summoning Order</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof autoFormatRemarkField === 'function') autoFormatRemarkField('complaintCaseRemark')" title="Auto-format sections and numbered lines">
            <svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>
            <span>Auto-Format</span>
          </button>
          <button type="button" class="remarks-chip-btn remarks-tool-btn" onclick="if (typeof previewRemarkLook === 'function') previewRemarkLook('complaintCaseRemark')" title="Preview structured cards">
            <svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>Preview</span>
          </button>
        </div>
        <textarea
          id="complaintCaseRemark"
          rows="3"
          placeholder="e.g. Cheque No. 458921, dishonour memo attached, statutory demand notice served, Sec 200 statement recorded..."
        ></textarea>
        <div class="remarks-box-footer">
          <span class="remarks-box-tip">
            <svg class="lucide lucide-lightbulb" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
            <b>Search Index:</b> Cheque numbers, memo details, notice dates, and summoning stages are indexed &amp; searchable.
          </span>
        </div>
      </div>
    </div>

    <!-- Initial Engagement & Readiness Status -->
    <div class="intake-section-card">
      <div class="intake-card-header">
        <h4 class="intake-card-title">
          <span class="intake-card-icon">
            <svg class="lucide lucide-activity" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.48 12H2"/></svg>
          </span>
          <span>Initial Engagement &amp; Readiness Status</span>
        </h4>
        <span class="intake-badge-tag">Bail / Appearance</span>
      </div>
      <div class="intake-form-grid">
        <div class="form-group col-span-full">
          <label for="addCaseStatusSelect">Initial Case Status</label>
          <div class="custom-dropdown" id="addCaseStatusDropdown">
            <select id="addCaseStatusSelect" class="sr-only" tabindex="-1" aria-hidden="true">
              <option value="Pending" selected>Pending (Active / Appeared)</option>
              <option value="Not Bail Out">Not Bail Out (ज़मानत शेष — Criminal Summon)</option>
              <option value="Not Appeared">Not Appeared (उपस्थिति शेष — Civil / Vakalatnama Pending)</option>
            </select>
            <button type="button" class="custom-dropdown-trigger dropdown-trigger" id="addCaseStatusTrigger" aria-haspopup="listbox" aria-expanded="false">
              <span class="custom-dropdown-label dropdown-label" id="addCaseStatusLabel"><span class="dropdown-text-main">Pending</span><span class="dropdown-text-sub">(Active / Appeared)</span></span>
              <svg class="lucide lucide-chevron-down custom-dropdown-chevron dropdown-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <div class="custom-dropdown-menu dropdown-menu opacity-0 invisible scale-95" id="addCaseStatusMenu">
              <ul class="custom-dropdown-list options-list custom-scrollbar" id="addCaseStatusList" role="listbox"></ul>
            </div>
          </div>
          <small class="form-field-hint">
            <svg class="lucide lucide-info" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
            Mark as <b>Not Bail Out</b> if criminal summon is received &amp; bail is pending, or <b>Not Appeared</b> if civil appearance is pending.
          </small>
        </div>
      </div>
    </div>

    <!-- 2.5 Additional Clients & Numbers (Optional) -->
    <div class="intake-section-card" id="addExtraClientsCard">
      <div class="intake-section-head">
        <div class="intake-section-title">
          <svg class="lucide lucide-users" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span>Additional Clients &amp; Numbers (Optional)</span>
        </div>
        <button type="button" class="add-extra-client-btn" onclick="if(typeof addExtraClientRow==='function')addExtraClientRow();">
          <svg class="lucide lucide-user-plus" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
          <span>+ Add Client</span>
        </button>
      </div>
      <div class="add-extra-clients-list" id="addExtraClientsList"></div>
    </div>

    <!-- 3. Modern Action Footer Bar -->
    <div class="intake-actions-bar">
      <button type="submit" class="primary-btn form-submit-btn btn-glow">
        <svg class="lucide lucide-send" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        <span>Submit Case Record</span>
      </button>
      <button
        type="reset"
        class="intake-secondary-btn"
        onclick="setTimeout(() => { if (typeof toggleCaseFormByType === 'function') toggleCaseFormByType(); if (typeof toggleAddDetailsPending === 'function') toggleAddDetailsPending(false); if (typeof clearAddExtraClients === 'function') clearAddExtraClients(); }, 10);"
      >
        <svg class="lucide lucide-rotate-ccw" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
        <span>Clear Form</span>
      </button>
    </div>
  </form>
</div>
`;

window.addExtraClientRow = function(nameVal = '', phoneVal = '', roleVal = '') {
  const container = document.getElementById('addExtraClientsList');
  if (!container) return;
  const row = document.createElement('div');
  row.className = 'add-extra-client-row';
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  row.innerHTML = `
    <input type="text" class="add-extra-name" placeholder="2nd Client Name" value="${esc(nameVal)}" />
    <input type="tel" class="add-extra-phone" inputmode="numeric" maxlength="15" placeholder="10-digit Mobile" value="${esc(phoneVal)}" />
    <input type="text" class="add-extra-role" placeholder="Role (optional)" value="${esc(roleVal)}" />
    <button type="button" class="add-extra-remove-btn" onclick="this.parentElement.remove()" title="Remove client" aria-label="Remove client">
      <svg class="lucide lucide-trash-2" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
    </button>
  `;
  container.appendChild(row);
};

window.getAddExtraClients = function() {
  const container = document.getElementById('addExtraClientsList');
  if (!container) return [];
  const out = [];
  container.querySelectorAll('.add-extra-client-row').forEach(row => {
    const name = (row.querySelector('.add-extra-name')?.value || '').trim();
    const phone = (row.querySelector('.add-extra-phone')?.value || '').trim();
    const role = (row.querySelector('.add-extra-role')?.value || '').trim();
    if (name || phone) out.push({ name, phone, role: role || 'Co-Client' });
  });
  return out;
};

window.clearAddExtraClients = function() {
  const container = document.getElementById('addExtraClientsList');
  if (container) container.innerHTML = '';
};

// Bidirectional Category Rail Synchronizer
window.toggleAddDetailsPending = function(enabled) {
  const isOn = Boolean(enabled);
  const scope = document.querySelector(':is(#add, [data-add-scope])');
  const banner = document.getElementById('detailsPendingBanner');
  const stateEl = document.getElementById('addDetailsPendingState');
  const toggleEl = document.getElementById('addDetailsPendingToggle');
  if (toggleEl && toggleEl.checked !== isOn) toggleEl.checked = isOn;
  if (scope) scope.classList.toggle('is-pending-mode', isOn);
  if (banner) banner.classList.toggle('is-on', isOn);
  if (stateEl) stateEl.textContent = isOn ? 'ON' : 'OFF';

  const coreRequiredIds = new Set([
    'caseTypeDropdown',
    'courtName', 'stateCourtName', 'familyCourtName', 'revenueCourtName',
    'miscCivilCourtName', 'miscCriminalCourtName', 'complaintCourtName',
    'plaintiff', 'defendant', 'stateAccusedName', 'familyPetitioner', 'familyRespondent',
    'revenueApplicant', 'revenueOppositeParty', 'miscCivilApplicant', 'miscCivilOppositeParty',
    'miscCriminalApplicant', 'miscCriminalOppositeParty', 'complaintComplainant', 'complaintAccusedName'
  ]);

  const form = scope ? scope.querySelector('form') : null;
  if (!form) return;
  form.querySelectorAll('input, select, textarea').forEach((el) => {
    if (!el.id || coreRequiredIds.has(el.id)) return;
    if (el.hasAttribute('required')) {
      el.setAttribute('data-orig-required', 'true');
    }
    if (el.getAttribute('data-orig-required') === 'true') {
      if (isOn) {
        el.removeAttribute('required');
        el.closest('.form-group')?.classList.add('is-skippable-field');
      } else {
        el.setAttribute('required', '');
        el.closest('.form-group')?.classList.remove('is-skippable-field');
      }
    }
  });
};

window.setAddCaseCategory = function(type) {
  const dropdown = document.getElementById('caseTypeDropdown');
  if (dropdown) {
    let opt = dropdown.querySelector(`option[value="${type}"]`);
    if (!opt) {
      opt = document.createElement('option');
      opt.value = type;
      opt.textContent = type;
      dropdown.appendChild(opt);
    }
    dropdown.value = type;
    dropdown.dispatchEvent(new Event('change', { bubbles: true }));
  }
  const chips = document.querySelectorAll(':is(#add, [data-add-scope]) .category-chip-btn');
  chips.forEach(chip => {
    const isActive = chip.getAttribute('data-type') === type;
    chip.classList.toggle('active', isActive);
    chip.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
};

if (typeof document !== 'undefined') {
  document.addEventListener('change', function(e) {
    if (e.target && e.target.id === 'caseTypeDropdown') {
      const val = e.target.value;
      const chips = document.querySelectorAll(':is(#add, [data-add-scope]) .category-chip-btn');
      chips.forEach(chip => {
        const isActive = chip.getAttribute('data-type') === val;
        chip.classList.toggle('active', isActive);
        chip.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }
  });
}

// Initialize uniform custom dropdown for #addCaseStatusSelect
window.initAddCaseStatusDropdown = function() {
  const container = document.getElementById('addCaseStatusDropdown');
  const select = document.getElementById('addCaseStatusSelect');
  if (!container || !select) return;
  if (typeof window.initCaseHubDropdown === 'function') {
    window.initCaseHubDropdown('addCaseStatusDropdown', 'addCaseStatusSelect');
    return;
  }
  const trigger = document.getElementById('addCaseStatusTrigger');
  const menu = document.getElementById('addCaseStatusMenu');
  const listEl = document.getElementById('addCaseStatusList');
  const labelEl = document.getElementById('addCaseStatusLabel');
  const chevron = container.querySelector('.custom-dropdown-chevron');
  if (!trigger || !menu || !listEl) return;

  function formatText(raw) {
    const m = String(raw || '').match(/^(.*?)\s*(\([^)]+\))$/);
    if (!m || !m[1]) return raw;
    return `<span class="dropdown-text-main">${m[1]}</span><span class="dropdown-text-sub">${m[2]}</span>`;
  }
  function close() {
    menu.classList.remove('open', 'opacity-100', 'visible', 'scale-100');
    menu.classList.add('opacity-0', 'invisible', 'scale-95');
    if (chevron) chevron.classList.remove('rotate-180');
    trigger.setAttribute('aria-expanded', 'false');
  }
  function render() {
    listEl.innerHTML = '';
    Array.from(select.options).forEach(opt => {
      const li = document.createElement('li');
      const isSel = opt.value === select.value;
      li.className = `custom-dropdown-item ${isSel ? 'selected' : ''}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', isSel ? 'true' : 'false');
      li.setAttribute('data-value', opt.value);
      li.innerHTML = `<span class="truncate">${formatText(opt.textContent)}</span>${isSel ? '<svg class="lucide lucide-check w-4 h-4 checkmark custom-dropdown-check" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>' : ''}`;
      li.addEventListener('click', (ev) => {
        ev.stopPropagation();
        select.value = opt.value;
        if (labelEl) labelEl.innerHTML = formatText(opt.textContent);
        close();
        render();
        select.dispatchEvent(new Event('change', { bubbles: true }));
      });
      listEl.appendChild(li);
    });
    const cur = select.options[select.selectedIndex];
    if (labelEl && cur) labelEl.innerHTML = formatText(cur.textContent);
  }
  container._syncFromSelect = render;
  if (!trigger.dataset.bound) {
    trigger.dataset.bound = 'true';
    trigger.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const isOpen = menu.classList.contains('open');
      if (isOpen) close();
      else {
        menu.classList.remove('opacity-0', 'invisible', 'scale-95');
        menu.classList.add('open', 'opacity-100', 'visible', 'scale-100');
        if (chevron) chevron.classList.add('rotate-180');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
    document.addEventListener('click', (ev) => { if (!container.contains(ev.target)) close(); });
    document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') close(); });
  }
  render();
};

if (typeof document !== 'undefined') {
  setTimeout(() => { if (typeof window.initAddCaseStatusDropdown === 'function') window.initAddCaseStatusDropdown(); }, 0);
}
