window.__casebook_tabs = window.__casebook_tabs || {};
window.__casebook_tabs["all"] = `<div class="all-cases-container" data-all-scope>
  <!-- PAGE HEADER (Advocate Charcoal & Gold Head with Icon, Title, and Action Switcher) -->
  <div class="page-header">
    <div class="ph-left">
      <div class="ph-icon crest" aria-hidden="true">
        <svg class="lucide lucide-scale" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>
      </div>
      <div class="ph-title-wrap">
        <h1 class="ph-title">Cases Register</h1>
        <div class="ph-subtitle">
          <span class="ph-dot"></span>
          Master Chamber Registry &bull; Real-time Docket Tracking
        </div>
      </div>
    </div>

    <div class="ph-actions">
      <!-- Dual View Switcher (Table vs Cards) -->
      <div class="view-toggle" role="group" aria-label="Switch display mode">
        <button
          type="button"
          class="active"
          id="casesViewToggleTable"
          onclick="setCasesViewMode('table')"
          title="Switch to Table View"
        >
          <svg class="lucide lucide-table-2" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg> Table
        </button>
        <button
          type="button"
          id="casesViewToggleCards"
          onclick="setCasesViewMode('cards')"
          title="Switch to Cards View"
        >
          <svg class="lucide lucide-layout-grid" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg> Cards
        </button>
      </div>

      <div class="all-print-wrap" id="allCasesPrintWrap">
        <button
          type="button"
          class="btn-print-register"
          id="allCasesPrintBtn"
          aria-haspopup="menu"
          aria-expanded="false"
          aria-controls="allCasesPrintMenu"
          title="Print Complete Cases Register (Sorted)"
        >
          <svg class="lucide lucide-printer" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>
          <span>Print Register</span>
          <svg class="lucide lucide-chevron-down" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="all-print-menu" id="allCasesPrintMenu" role="menu" aria-labelledby="allCasesPrintBtn">
          <div class="all-print-menu-hdr">Sort &amp; Print Register</div>
          <button type="button" class="all-print-item" role="menuitem" data-print-sort="court">
            <span>Court-wise (A–Z)</span>
          </button>
          <button type="button" class="all-print-item" role="menuitem" data-print-sort="year-desc">
            <span>Year-wise (Newest First)</span>
          </button>
          <button type="button" class="all-print-item" role="menuitem" data-print-sort="year-asc">
            <span>Year-wise (Oldest First)</span>
          </button>
          <button type="button" class="all-print-item" role="menuitem" data-print-sort="caseType">
            <span>Case Type-wise</span>
          </button>
          <button type="button" class="all-print-item" role="menuitem" data-print-sort="nextHearing">
            <span>Next Hearing Date-wise</span>
          </button>
          <div class="all-print-divider" role="separator"></div>
          <label class="all-print-scope-opt" for="allCasesPrintUseFilters">
            <input type="checkbox" id="allCasesPrintUseFilters" checked />
            <span>Use current active filters</span>
          </label>
        </div>
      </div>

      <button type="button" class="btn-add" onclick="showTab('add')" title="Register a new legal case">
        <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg> Add Case
      </button>
    </div>
  </div>

  <!-- STATS ROW (5 Master Metrics: Total, Pending, Listed Today, Pending Forward Date, Disposed) -->
  <div class="stats-row">
    <div
      class="stat-card stat-total active"
      data-stat="total"
      onclick="filterAllCasesByType(''); setAllCasesStatusFilter('')"
      title="Show All Registered Cases"
    >
      <div class="stat-top">
        <div class="stat-icon-wrap icon-total">
          <svg class="lucide lucide-layers" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>
        </div>
        <span class="stat-sub-badge badge-total">All Files</span>
      </div>
      <div class="stat-value" id="casesStatTotal">0</div>
      <div class="stat-label">Total Matters</div>
    </div>
    <div
      class="stat-card stat-pending"
      data-stat="pending"
      onclick="setAllCasesStatusFilter('pending')"
      title="Filter Pending Matters"
    >
      <div class="stat-top">
        <div class="stat-icon-wrap icon-pending">
          <svg class="lucide lucide-clock" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <span class="stat-sub-badge badge-pending">Active</span>
      </div>
      <div class="stat-value" id="casesStatPending">0</div>
      <div class="stat-label">Pending</div>
    </div>
    <div
      class="stat-card stat-today"
      data-stat="today"
      onclick="setAllCasesDateFilter('today')"
      title="Filter Hearings Listed Today"
    >
      <div class="stat-top">
        <div class="stat-icon-wrap icon-today">
          <svg class="lucide lucide-calendar-check" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>
        </div>
        <span class="stat-sub-badge badge-today">Today</span>
      </div>
      <div class="stat-value" id="casesStatToday">0</div>
      <div class="stat-label">Listed Today</div>
    </div>
    <div
      class="stat-card stat-undated"
      data-stat="undated"
      onclick="setAllCasesStatusFilter('pending_forward')"
      title="Filter Cases Pending Forward Date"
    >
      <div class="stat-top">
        <div class="stat-icon-wrap icon-undated">
          <svg class="lucide lucide-calendar-clock" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.25V14"/><circle cx="16" cy="16" r="6"/></svg>
        </div>
        <span class="stat-sub-badge badge-undated">Forward</span>
      </div>
      <div class="stat-value" id="casesStatUndated">0</div>
      <div class="stat-label">Pending Forward Date</div>
    </div>
    <div
      class="stat-card stat-disposed"
      data-stat="disposed"
      onclick="setAllCasesStatusFilter('disposed')"
      title="Filter Disposed Matters"
    >
      <div class="stat-top">
        <div class="stat-icon-wrap icon-disposed">
          <svg class="lucide lucide-check-circle-2" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
        </div>
        <span class="stat-sub-badge badge-disposed">Closed</span>
      </div>
      <div class="stat-value" id="casesStatDisposed">0</div>
      <div class="stat-label">Disposed</div>
    </div>
  </div>

  <!-- FILTER TABS (Category Pills with Lucide Icons and Counter Badges) -->
  <div class="filter-tabs" id="filterTabs" role="tablist">
    <button
      type="button"
      class="ftab active"
      data-type=""
      onclick="filterAllCasesByType('')"
    >
      All Cases <span class="ftab-count" id="pillCountAll">0</span>
    </button>
    <button
      type="button"
      class="ftab color-civil"
      data-type="civil"
      onclick="filterAllCasesByType('civil')"
    >
      <svg class="lucide lucide-landmark" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg> Civil Cases
      <span class="ftab-count" id="pillCountCivil">0</span>
    </button>
    <button
      type="button"
      class="ftab color-state"
      data-type="state"
      onclick="filterAllCasesByType('state')"
    >
      <svg class="lucide lucide-shield-alert" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg> State Cases
      <span class="ftab-count" id="pillCountState">0</span>
    </button>
    <button
      type="button"
      class="ftab color-family"
      data-type="family"
      onclick="filterAllCasesByType('family')"
    >
      <svg class="lucide lucide-users" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Family Cases
      <span class="ftab-count" id="pillCountFamily">0</span>
    </button>
    <button
      type="button"
      class="ftab color-revenue"
      data-type="revenue"
      onclick="filterAllCasesByType('revenue')"
    >
      <svg class="lucide lucide-sprout" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg> Revenue Cases
      <span class="ftab-count" id="pillCountRevenue">0</span>
    </button>
    <button
      type="button"
      class="ftab color-misc-civil"
      data-type="misc_civil"
      onclick="filterAllCasesByType('misc_civil')"
    >
      <svg class="lucide lucide-files" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7h-3a2 2 0 0 1-2-2V2"/><path d="M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z"/><path d="M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h11"/></svg> Misc Civil
      <span class="ftab-count" id="pillCountMiscCivil">0</span>
    </button>
    <button
      type="button"
      class="ftab color-misc-crim"
      data-type="misc_criminal"
      onclick="filterAllCasesByType('misc_criminal')"
    >
      <svg class="lucide lucide-gavel" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 13-7.5 7.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/></svg> Misc Criminal
      <span class="ftab-count" id="pillCountMiscCriminal">0</span>
    </button>
    <button
      type="button"
      class="ftab color-complaint"
      data-type="complaint"
      onclick="filterAllCasesByType('complaint')"
    >
      <svg class="lucide lucide-octagon-alert" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg> Complaint Cases
      <span class="ftab-count" id="pillCountComplaint">0</span>
    </button>
    <button
      type="button"
      class="ftab color-waiting-filing"
      data-type="waiting_filing"
      onclick="filterAllCasesByType('waiting_filing')"
      title="Cases filed awaiting first hearing date / admission"
    >
      <svg class="lucide lucide-file-clock" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 22h2a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="8" cy="16" r="6"/><polyline points="8 14 8 16 10 17"/></svg> Waiting for Initial Filing
      <span class="ftab-count" id="pillCountWaitingFiling">0</span>
    </button>
    <button
      type="button"
      class="ftab color-incomplete"
      data-type="incomplete"
      onclick="filterAllCasesByType('incomplete')"
      title="Cases with missing or pending registration details"
    >
      <svg class="lucide lucide-alert-circle" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg> Incomplete Details
      <span class="ftab-count" id="pillCountIncomplete">0</span>
    </button>
  </div>

  <!-- SEARCH + FILTERS TOOLBAR (Integrated Search with Paisa-style Filter Popup) -->
  <div class="all-cases-filter-bar">
    <div class="search-container all-cases-search-container">
      <!-- Search input area -->
      <div class="search-input-area">
        <svg class="lucide lucide-search all-cases-search-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input
          type="text"
          id="allCasesSearchInput"
          class="all-cases-search-input"
          placeholder="Search by Case No, Parties, Client, Court, Police Station, Crime No, Remarks..."
          aria-label="Search all cases"
          oninput="renderUnifiedCasesView()"
          enterkeyhint="search"
          autocomplete="off"
        />
        <button
          type="button"
          id="allCasesSearchClearBtn"
          class="search-clear-btn hidden"
          onclick="clearAllCasesSearch()"
          title="Clear search query"
        >
          <svg class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      <!-- Filter button -->
      <button
        class="filter-btn"
        id="allCasesFilterBtn"
        type="button"
        aria-haspopup="true"
        aria-expanded="false"
        onclick="toggleAllCasesFilterPopup(event)"
        title="Open Filters"
      >
        <svg class="lucide lucide-sliders-horizontal" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>
        <span class="btn-text">Filters</span>
        <span class="filter-badge" id="allCasesFilterBadge">0</span>
      </button>

      <!-- Filter Popup -->
      <div class="filter-popup" id="allCasesFilterPopup" onclick="event.stopPropagation()">
        <form class="filter-form" id="allCasesFilterForm" onsubmit="event.preventDefault(); applyAllCasesFilterPopup();">
          <div class="filter-form-header">
            <span class="filter-form-title">Filters</span>
            <button type="button" class="filter-reset" id="allCasesFilterResetBtn" onclick="resetAllCasesFilters()">Reset</button>
          </div>

          <!-- 1. Case Type Dropdown -->
          <div class="form-group">
            <label for="allCasesTypeSelect" class="form-label">
              <svg class="lucide lucide-landmark" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg> Case Type
            </label>
            <div class="custom-dropdown" id="allCasesTypeDropdown">
              <button
                type="button"
                class="custom-dropdown-trigger dropdown-trigger"
                id="allCasesTypeTrigger"
                aria-haspopup="listbox"
                aria-expanded="false"
              >
                <span class="custom-dropdown-label dropdown-label" id="allCasesTypeLabel">All Case Types</span>
                <svg class="lucide lucide-chevron-down custom-dropdown-chevron dropdown-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div class="custom-dropdown-menu dropdown-menu opacity-0 invisible scale-95" id="allCasesTypeMenu">
                <div class="custom-dropdown-search-wrap">
                  <div class="custom-dropdown-search-inner">
                    <svg class="lucide lucide-search custom-dropdown-search-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" class="custom-dropdown-search-input" placeholder="Search case types..." autocomplete="off">
                  </div>
                </div>
                <ul class="custom-dropdown-list options-list custom-scrollbar" id="allCasesTypeList" role="listbox"></ul>
                <div class="custom-dropdown-empty hidden">No case types found.</div>
              </div>
              <select
                id="allCasesTypeSelect"
                class="f-select sr-only"
                onchange="if (window.handleAllCasesTypeSelectChange) window.handleAllCasesTypeSelectChange()"
              >
                <option value="">All Case Types</option>
                <option value="civil">Civil</option>
                <option value="state">State (Criminal)</option>
                <option value="family">Family</option>
                <option value="revenue">Revenue</option>
                <option value="misc_civil">Misc Civil</option>
                <option value="misc_criminal">Misc Criminal</option>
                <option value="complaint">Complaint</option>
              </select>
            </div>
          </div>

          <!-- 2. Case Status Dropdown -->
          <div class="form-group">
            <label for="allCasesStatusSelect" class="form-label">
              <svg class="lucide lucide-activity" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.48 12H2"/></svg> Case Status
            </label>
            <div class="custom-dropdown" id="allCasesStatusDropdown">
              <button
                type="button"
                class="custom-dropdown-trigger dropdown-trigger"
                id="allCasesStatusTrigger"
                aria-haspopup="listbox"
                aria-expanded="false"
              >
                <span class="custom-dropdown-label dropdown-label" id="allCasesStatusLabel">All Statuses</span>
                <svg class="lucide lucide-chevron-down custom-dropdown-chevron dropdown-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div class="custom-dropdown-menu dropdown-menu opacity-0 invisible scale-95" id="allCasesStatusMenu">
                <div class="custom-dropdown-search-wrap">
                  <div class="custom-dropdown-search-inner">
                    <svg class="lucide lucide-search custom-dropdown-search-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" class="custom-dropdown-search-input" placeholder="Search statuses..." autocomplete="off">
                  </div>
                </div>
                <ul class="custom-dropdown-list options-list custom-scrollbar" id="allCasesStatusList" role="listbox"></ul>
                <div class="custom-dropdown-empty hidden">No statuses found.</div>
              </div>
              <select
                id="allCasesStatusSelect"
                class="f-select sr-only"
                onchange="renderUnifiedCasesView()"
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="not_bail_out">Not Bail Out (ज़मानत शेष)</option>
                <option value="not_appeared">Not Appeared (उपस्थिति शेष)</option>
                <option value="pending_forward">Pending Forward Date</option>
                <option value="disposed">Disposed</option>
                <option value="archived">Archived</option>
                <option value="undated">Undated</option>
              </select>
            </div>
          </div>

          <!-- 3. Court / Forum Dropdown -->
          <div class="form-group">
            <label for="allCasesCourtSelect" class="form-label">
              <svg class="lucide lucide-building-2" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg> Court / Forum
            </label>
            <div class="custom-dropdown" id="allCasesCourtDropdown">
              <button
                type="button"
                class="custom-dropdown-trigger dropdown-trigger"
                id="allCasesCourtTrigger"
                aria-haspopup="listbox"
                aria-expanded="false"
              >
                <span class="custom-dropdown-label dropdown-label" id="allCasesCourtLabel">All Courts</span>
                <svg class="lucide lucide-chevron-down custom-dropdown-chevron dropdown-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div class="custom-dropdown-menu dropdown-menu opacity-0 invisible scale-95" id="allCasesCourtMenu">
                <div class="custom-dropdown-search-wrap">
                  <div class="custom-dropdown-search-inner">
                    <svg class="lucide lucide-search custom-dropdown-search-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" class="custom-dropdown-search-input" placeholder="Search courts..." autocomplete="off">
                  </div>
                </div>
                <ul class="custom-dropdown-list options-list custom-scrollbar" id="allCasesCourtList" role="listbox"></ul>
                <div class="custom-dropdown-empty hidden">No courts found.</div>
              </div>
              <select
                id="allCasesCourtSelect"
                class="f-select sr-only"
                onchange="renderUnifiedCasesView()"
              >
                <option value="">All Courts</option>
              </select>
            </div>
          </div>

          <button type="button" class="filter-reset-desktop" id="allCasesFilterResetDesktopBtn" onclick="resetAllCasesFilters()" title="Reset all filters">
            <svg class="lucide lucide-rotate-ccw" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            <span>Reset</span>
          </button>
          <button type="button" class="filter-apply" id="allCasesFilterApplyBtn" onclick="closeAllCasesFilterPopup()">Apply Filters</button>
        </form>
      </div>
    </div>

    <!-- Active Filter Chips Row (Visible when any filter is active) -->
    <div id="allCasesActiveFiltersBar" class="all-cases-active-filters-bar hidden">
      <span class="all-cases-active-filters-label">Active:</span>
      <div id="allCasesActiveChipsContainer" class="all-cases-active-chips-container"></div>
      <button
        type="button"
        class="all-cases-clear-all-filters-btn"
        onclick="resetAllCasesFilters()"
        title="Reset all filters"
      >
        Reset all
      </button>
    </div>
  </div>

  <!-- VIEW 1: TABLE VIEW -->
  <div id="casesTableViewContainer" class="cases-view-section">
    <div class="table-card">
      <div class="table-top">
        <div class="entries-control">
          <span>Show</span>
          <select id="allCasesPageSizeSelect" onchange="handleAllCasesPageSizeChange(this.value)">
            <option value="10" selected>10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
            <option value="all">All</option>
          </select>
          <span class="entries-label">entries per page</span>
        </div>
        <div class="table-top-right">
          <div class="showing-info" id="allCasesCountBadge">Showing 0 of 0 cases</div>
          <div class="all-table-menu-wrap" id="allCasesTableMenuWrap">
            <button
              type="button"
              class="btn-table-menu"
              id="allCasesTableMenuBtn"
              onclick="toggleAllCasesTableMenu(event)"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-controls="allCasesTableMenu"
              title="Table Display Options"
              aria-label="Table Display Options"
            >
              <svg class="lucide lucide-ellipsis-vertical" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
            </button>
            <div
              class="all-table-menu"
              id="allCasesTableMenu"
              role="menu"
              aria-labelledby="allCasesTableMenuBtn"
              onclick="event.stopPropagation()"
            >
              <div class="all-table-menu-hdr">Table Options</div>
              <label class="all-table-toggle-row" for="allCasesScrollableToggle">
                <span class="all-table-toggle-label">
                  <svg class="lucide lucide-move-horizontal" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 8 22 12 18 16"/><polyline points="6 8 2 12 6 16"/><line x1="2" x2="22" y1="12" y2="12"/></svg>
                  <span>Make Scrollable</span>
                </span>
                <span class="all-toggle-switch">
                  <input
                    type="checkbox"
                    id="allCasesScrollableToggle"
                    onchange="toggleAllCasesScrollableMode(this.checked)"
                  />
                  <span class="all-toggle-slider" aria-hidden="true"></span>
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="table-scroll">
        <table class="data-table" id="allCasesTable">
          <thead>
            <tr>
              <th aria-sort="none"><button type="button" class="th-sort-btn" data-sort-key="caseNo" onclick="sortAllCasesTable('caseNo')"><span>CASE NUMBER</span><span class="sort-icon" aria-hidden="true"><svg class="lucide lucide-chevrons-up-down" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg></span></button></th>
              <th aria-sort="none"><button type="button" class="th-sort-btn" data-sort-key="caseName" onclick="sortAllCasesTable('caseName')"><span>CASE NAME</span><span class="sort-icon" aria-hidden="true"><svg class="lucide lucide-chevrons-up-down" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg></span></button></th>
              <th aria-sort="none"><button type="button" class="th-sort-btn" data-sort-key="courtName" onclick="sortAllCasesTable('courtName')"><span>COURT / FORUM</span><span class="sort-icon" aria-hidden="true"><svg class="lucide lucide-chevrons-up-down" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg></span></button></th>
              <th aria-sort="none"><button type="button" class="th-sort-btn" data-sort-key="clientName" onclick="sortAllCasesTable('clientName')"><span>CLIENT NAME</span><span class="sort-icon" aria-hidden="true"><svg class="lucide lucide-chevrons-up-down" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg></span></button></th>
              <th aria-sort="none"><button type="button" class="th-sort-btn" data-sort-key="parties" onclick="sortAllCasesTable('parties')"><span>PARTIES</span><span class="sort-icon" aria-hidden="true"><svg class="lucide lucide-chevrons-up-down" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg></span></button></th>
              <th aria-sort="none"><button type="button" class="th-sort-btn" data-sort-key="nextHearing" onclick="sortAllCasesTable('nextHearing')"><span>NEXT HEARING</span><span class="sort-icon" aria-hidden="true"><svg class="lucide lucide-chevrons-up-down" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg></span></button></th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="pagination" id="allCasesPaginationBar">
        <div class="page-info" id="allCasesPaginationInfo">Showing 0 to 0 of 0 entries</div>
        <div class="page-btns" id="allCasesPaginationControls"></div>
      </div>
    </div>
  </div>

  <!-- VIEW 2: CARDS GRID VIEW -->
  <div id="casesCardsViewContainer" class="cases-view-section hidden">
    <div class="cards-count-summary-bar">
      <span id="unifiedCardsCountBadge" class="showing-info">Showing 0 cases</span>
    </div>
    <div id="unifiedCaseCardsGrid" class="cards-feed-grid"></div>
  </div>
</div>
`;

/**
 * Initialize smooth horizontal swipe and drag-to-scroll on mobile / desktop
 * for the Cases Register stat-cards
 */
function initAllCasesStatsSwipe() {
  const row = document.querySelector('.all-cases-container .stats-row, #all .stats-row');
  if (!row || row.dataset.swipeInit === 'true') return;
  row.dataset.swipeInit = 'true';

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let hasDragged = false;

  // 1. Mouse drag-to-scroll (desktop emulation & touchpads)
  row.addEventListener('mousedown', (e) => {
    isDown = true;
    hasDragged = false;
    startX = e.pageX - row.offsetLeft;
    scrollLeft = row.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    if (isDown) {
      isDown = false;
      setTimeout(() => { hasDragged = false; }, 50);
    }
  });

  row.addEventListener('mouseleave', () => {
    isDown = false;
  });

  row.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const x = e.pageX - row.offsetLeft;
    const walk = (x - startX) * 1.3;
    if (Math.abs(walk) > 4) {
      hasDragged = true;
    }
    row.scrollLeft = scrollLeft - walk;
  });

  // Prevent click on card if user was dragging
  row.querySelectorAll('.stat-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  });
}

/**
 * Initialize smooth horizontal swipe and drag-to-scroll on mobile / desktop
 * for Category Filter Tabs
 */
function initAllCasesFilterTabsSwipe() {
  const tabs = document.querySelector('.all-cases-container .filter-tabs, #all .filter-tabs, #filterTabs');
  if (!tabs || tabs.dataset.swipeInit === 'true') return;
  tabs.dataset.swipeInit = 'true';

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let hasDragged = false;

  tabs.addEventListener('mousedown', (e) => {
    isDown = true;
    hasDragged = false;
    startX = e.pageX - tabs.offsetLeft;
    scrollLeft = tabs.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    if (isDown) {
      isDown = false;
      setTimeout(() => { hasDragged = false; }, 50);
    }
  });

  tabs.addEventListener('mouseleave', () => {
    isDown = false;
  });

  tabs.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const x = e.pageX - tabs.offsetLeft;
    const walk = (x - startX) * 1.3;
    if (Math.abs(walk) > 4) {
      hasDragged = true;
    }
    tabs.scrollLeft = scrollLeft - walk;
  });

  tabs.querySelectorAll('.ftab').forEach((tab) => {
    tab.addEventListener('click', (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  });
}

const ALL_CASES_SCROLLABLE_KEY = 'casebook_all_cases_scrollable';

function toggleAllCasesPrintMenu(e) {
  if (e) e.stopPropagation();
  closeAllCasesTableMenu();
  const menu = document.getElementById('allCasesPrintMenu');
  const btn = document.getElementById('allCasesPrintBtn');
  if (!menu) return;
  const willOpen = !menu.classList.contains('open');
  menu.classList.toggle('open', willOpen);
  if (btn) btn.setAttribute('aria-expanded', String(willOpen));
}

function closeAllCasesPrintMenu() {
  const menu = document.getElementById('allCasesPrintMenu');
  const btn = document.getElementById('allCasesPrintBtn');
  if (menu) menu.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function toggleAllCasesTableMenu(e) {
  if (e) e.stopPropagation();
  closeAllCasesPrintMenu();
  const menu = document.getElementById('allCasesTableMenu');
  const btn = document.getElementById('allCasesTableMenuBtn');
  if (!menu) return;
  const willOpen = !menu.classList.contains('open');
  menu.classList.toggle('open', willOpen);
  if (btn) btn.setAttribute('aria-expanded', String(willOpen));
}

function closeAllCasesTableMenu() {
  const menu = document.getElementById('allCasesTableMenu');
  const btn = document.getElementById('allCasesTableMenuBtn');
  if (menu) menu.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function toggleAllCasesScrollableMode(enabled, persist = true) {
  const isEnabled = Boolean(enabled);
  const tableCard = document.querySelector('#casesTableViewContainer .table-card');
  const toggle = document.getElementById('allCasesScrollableToggle');
  const btn = document.getElementById('allCasesTableMenuBtn');

  if (tableCard) tableCard.classList.toggle('is-scrollable-mode', isEnabled);
  if (toggle) toggle.checked = isEnabled;
  if (btn) btn.classList.toggle('is-active', isEnabled);

  if (persist && typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(ALL_CASES_SCROLLABLE_KEY, isEnabled ? '1' : '0');
    } catch (_) {
      // Ignore storage quota / privacy mode errors
    }
  }
}

function initAllCasesTableDragScroll() {
  const container = document.querySelector('#casesTableViewContainer .table-scroll');
  if (!container || container._hasDragScrollAttached) return;
  container._hasDragScrollAttached = true;

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let hasMoved = false;

  container.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    if (container.scrollWidth <= container.clientWidth) return;
    if (e.target.closest('button, a, input, select, textarea, label')) return;
    isDown = true;
    hasMoved = false;
    startX = e.pageX - container.getBoundingClientRect().left;
    scrollLeft = container.scrollLeft;
    container.classList.add('is-dragging');
  });

  const stopDrag = () => {
    if (!isDown) return;
    isDown = false;
    container.classList.remove('is-dragging');
  };

  container.addEventListener('mouseleave', stopDrag);
  window.addEventListener('mouseup', stopDrag);

  container.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const x = e.pageX - container.getBoundingClientRect().left;
    const walk = (x - startX) * 1.3;
    if (Math.abs(walk) > 4) {
      hasMoved = true;
      e.preventDefault();
    }
    container.scrollLeft = scrollLeft - walk;
  });

  container.addEventListener('click', (e) => {
    if (hasMoved) {
      e.preventDefault();
      e.stopPropagation();
      hasMoved = false;
    }
  }, true);
}

function initAllCasesTableOptions() {
  let saved = false;
  if (typeof localStorage !== 'undefined') {
    try {
      saved = localStorage.getItem(ALL_CASES_SCROLLABLE_KEY) === '1';
    } catch (_) {
      saved = false;
    }
  }
  toggleAllCasesScrollableMode(saved, false);
  initAllCasesTableDragScroll();
}

function getAllCasesRecordsForPrint(useActiveFilters) {
  let base = [];
  if (typeof window !== 'undefined' && Array.isArray(window.allCaseRecords) && window.allCaseRecords.length) {
    base = window.allCaseRecords;
  } else if (typeof allCaseRecords !== 'undefined' && Array.isArray(allCaseRecords) && allCaseRecords.length) {
    base = allCaseRecords;
  } else if (typeof window !== 'undefined' && Array.isArray(window.allCases) && window.allCases.length) {
    base = window.allCases;
  } else if (typeof allCases !== 'undefined' && Array.isArray(allCases) && allCases.length) {
    base = allCases;
  }
  if (!useActiveFilters) {
    return { records: base, filterLabel: 'All Registered Cases' };
  }

  const query = (document.getElementById('allCasesSearchInput')?.value || '').trim().toLowerCase();
  const selectedType = (document.getElementById('allCasesTypeSelect')?.value || window._currentActiveFilterTab || '').trim().toLowerCase();
  const selectedStatus = (document.getElementById('allCasesStatusSelect')?.value || '').trim().toLowerCase();
  const selectedCourt = (document.getElementById('allCasesCourtSelect')?.value || '').trim().toLowerCase();

  const parts = [];
  if (selectedCourt) parts.push(`Court: ${document.getElementById('allCasesCourtSelect')?.value}`);
  if (selectedType) parts.push(`Type: ${selectedType.toUpperCase()}`);
  if (selectedStatus) parts.push(`Status: ${selectedStatus}`);
  if (query) parts.push(`Search: "${query}"`);

  const filtered = base.filter((c) => {
    const type = String(c.caseType || c.case_type || 'civil').toLowerCase();
    if (selectedType) {
      if (selectedType === 'state' || selectedType === 'criminal') {
        if (!['state', 'criminal'].includes(type)) return false;
      } else if (type !== selectedType) {
        return false;
      }
    }
    if (selectedCourt) {
      const court = String(c.courtName || c.criminalCourtName || c.court_name || '').trim().toLowerCase();
      if (court !== selectedCourt) return false;
    }
    if (selectedStatus) {
      const disp = c.status === 'disposed' || c.isDisposed === true || Boolean(c.disposalComment || c.disposal_comment);
      if (selectedStatus === 'disposed' && !disp) return false;
      if (selectedStatus === 'pending' && disp) return false;
      if (selectedStatus === 'pending_forward' && typeof evaluateCaseUndatedState === 'function') {
        const st = evaluateCaseUndatedState(c, new Date().toISOString().split('T')[0]);
        if (!st.isUndated) return false;
      }
    }
    if (query) {
      const hay = [
        c.caseNo, c.criminalCaseNumber, c.case_number, c.caseName, c.case_name,
        c.courtName, c.criminalCourtName, c.clientName, c.criminalClientName,
        c.plaintiff, c.defendant, c.victimName, c.accusedName
      ].filter(Boolean).join(' ').toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  return {
    records: filtered,
    filterLabel: parts.length ? parts.join(' • ') : 'All Registered Cases'
  };
}

function handleAllCasesPrint(sortBy) {
  closeAllCasesPrintMenu();
  const useFilters = Boolean(document.getElementById('allCasesPrintUseFilters')?.checked);
  const { records, filterLabel } = getAllCasesRecordsForPrint(useFilters);
  if (typeof window.printAllCasesRegister === 'function') {
    window.printAllCasesRegister(sortBy, { records, filterLabel });
  } else if (typeof showToast === 'function') {
    showToast('Print engine is loading, please try again.', 'warning');
  }
}

function syncAllCasesCourtDropdownFromSelect() {
  if (typeof initCustomDropdown === 'function') {
    initCustomDropdown('allCasesCourtDropdown', 'allCasesCourtSelect', () => {
      if (typeof renderUnifiedCasesView === 'function') renderUnifiedCasesView();
    });
  }
}

function initAllCasesSwipeGestures() {
  initAllCasesStatsSwipe();
  initAllCasesFilterTabsSwipe();
  initAllCasesTableOptions();
}

if (typeof window !== 'undefined') {
  window.toggleAllCasesPrintMenu = toggleAllCasesPrintMenu;
  window.closeAllCasesPrintMenu = closeAllCasesPrintMenu;
  window.toggleAllCasesTableMenu = toggleAllCasesTableMenu;
  window.closeAllCasesTableMenu = closeAllCasesTableMenu;
  window.toggleAllCasesScrollableMode = toggleAllCasesScrollableMode;
  window.initAllCasesTableOptions = initAllCasesTableOptions;
  window.handleAllCasesPrint = handleAllCasesPrint;
  window.initAllCasesStatsSwipe = initAllCasesStatsSwipe;
  window.initAllCasesFilterTabsSwipe = initAllCasesFilterTabsSwipe;
  window.initAllCasesSwipeGestures = initAllCasesSwipeGestures;
  window.syncAllCasesCourtDropdownFromSelect = syncAllCasesCourtDropdownFromSelect;
  window.addEventListener('casebook:data-synced', () => {
    syncAllCasesCourtDropdownFromSelect();
  });
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('#allCasesPrintBtn');
    if (toggleBtn) {
      toggleAllCasesPrintMenu(e);
      return;
    }
    const sortItem = e.target.closest('.all-print-item[data-print-sort]');
    if (sortItem) {
      handleAllCasesPrint(sortItem.getAttribute('data-print-sort'));
      return;
    }
    const wrap = document.getElementById('allCasesPrintWrap');
    if (wrap && !wrap.contains(e.target)) closeAllCasesPrintMenu();
    const tableMenuWrap = document.getElementById('allCasesTableMenuWrap');
    if (tableMenuWrap && !tableMenuWrap.contains(e.target)) closeAllCasesTableMenu();
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(initAllCasesSwipeGestures, 60);
    });
  } else {
    setTimeout(initAllCasesSwipeGestures, 60);
  }
}
if (typeof global !== 'undefined') {
  global.toggleAllCasesPrintMenu = toggleAllCasesPrintMenu;
  global.closeAllCasesPrintMenu = closeAllCasesPrintMenu;
  global.handleAllCasesPrint = handleAllCasesPrint;
}
