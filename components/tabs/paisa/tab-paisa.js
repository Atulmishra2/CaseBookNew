window.__casebook_tabs = window.__casebook_tabs || {};
window.__casebook_tabs['paisa'] = `
<!-- ==============================================================
     PAISA MANAGER (FINANCE & PRACTICE ACCOUNTS)
     Uniform Design & Multi-Tab Docket Parity (DESIGN.md)
     ============================================================== -->

<!-- 1. Unified Executive Masthead -->
<div class="paisa-header-bar">
  <div class="paisa-header-title">
    <div class="section-icon-badge" aria-hidden="true">
      <svg class="lucide lucide-indian-rupee" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12"/><path d="M6 8h12"/><path d="m6 13 8.5 8"/><path d="M6 13h3"/><path d="M9 13c6.667 0 6.667-10 0-10"/></svg>
    </div>
    <div class="paisa-title-text-wrap">
      <h2><span class="paisa-title-primary">Paisa Manager</span><span class="paisa-title-suffix"> &amp; Finance</span></h2>
    </div>
  </div>

  <!-- Account Switcher Tabs (Practice Account vs Personal Wallet) -->
  <div class="paisa-account-nav-tabs" role="tablist">
    <button
      type="button"
      class="paisa-nav-tab-btn active"
      id="paisaTabVirtualBtn"
      onclick="switchPaisaAccountTab('virtual')"
      role="tab"
      aria-selected="true"
    >
      <iconify-icon icon="lucide:scale"></iconify-icon> <span>Practice Account</span>
    </button>
    <button
      type="button"
      class="paisa-nav-tab-btn"
      id="paisaTabPersonalBtn"
      onclick="switchPaisaAccountTab('personal')"
      role="tab"
      aria-selected="false"
    >
      <iconify-icon icon="lucide:wallet"></iconify-icon> <span>Personal Wallet</span>
    </button>
  </div>

  <!-- Header Quick Action Buttons -->
  <div class="paisa-header-actions">
    <button
      type="button"
      id="paisaSyncBtn"
      class="paisa-icon-btn"
      onclick="fetchPaisaFromSupabase(true)"
      title="Fetch and Sync with Database"
    >
      <iconify-icon icon="lucide:rotate-cw"></iconify-icon>
      <span id="paisaSyncStatusText">Sync</span>
    </button>
    <button
      type="button"
      class="paisa-icon-btn"
      onclick="openPaisaReportsModal()"
      title="View Reports &amp; Analytics"
    >
      <iconify-icon icon="lucide:pie-chart"></iconify-icon> <span>Reports</span>
    </button>
  </div>
</div>

<!-- ==============================================================
     VIEW 1: PRACTICE ACCOUNT (VIRTUAL LEDGER)
     ============================================================== -->
<div id="paisaVirtualView" class="paisa-view-container">
  
  <!-- Master Financial Balance HUD -->
  <div class="paisa-account-card paisa-virtual-card" id="paisaVirtualCard">
    <div class="paisa-account-card-header paisa-card-heading">
      <div class="paisa-account-header-left">
        <div class="paisa-account-card-title">
          <iconify-icon icon="lucide:landmark"></iconify-icon>
          <span>Practice Operating Account</span>
        </div>
      </div>
      <div class="paisa-account-header-right">
        <div
          class="custom-dropdown paisa-period-select-wrapper"
          id="paisaTimeRangeDropdown"
          title="Select time range"
        >
          <select
            id="paisaTimeRangeSelect"
            class="paisa-period-dropdown"
            onchange="handlePaisaPeriodChange(this.value)"
            aria-label="Select time period"
            style="display: none;"
          >
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            <option value="custom_date">Specific Day...</option>
            <option value="week">Weekly</option>
            <option value="month" selected>Monthly</option>
            <option value="all">All Time</option>
          </select>
          <button
            type="button"
            class="custom-dropdown-trigger"
            aria-haspopup="listbox"
            aria-expanded="false"
          >
            <span class="custom-dropdown-label" id="paisaTimeRangeLabel">Monthly</span>
            <svg class="lucide lucide-chevron-down custom-dropdown-chevron" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="custom-dropdown-menu" id="paisaTimeRangeMenu">
            <div class="custom-dropdown-search-wrap">
              <div class="custom-dropdown-search-inner">
                <svg class="lucide lucide-search custom-dropdown-search-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="text" class="custom-dropdown-search-input" placeholder="Search range..." autocomplete="off">
              </div>
            </div>
            <ul class="custom-dropdown-list custom-scrollbar" id="paisaTimeRangeList" role="listbox"></ul>
            <div class="custom-dropdown-empty hidden">No ranges found.</div>
          </div>
          <input
            type="date"
            id="paisaSpecificDateInput"
            class="paisa-specific-date-picker hidden"
            onchange="handlePaisaSpecificDateChange(this.value)"
            title="Pick specific day"
          />
        </div>
      </div>
    </div>

    <!-- Main Balance Row: Net Operating Balance + Direct Action Buttons -->
    <div class="paisa-account-main-row">
      <div class="paisa-account-balance-block">
        <span class="paisa-account-balance-label">Net Operating Balance</span>
        <span id="paisaNetBalance" class="paisa-account-balance-amt">₹0</span>
      </div>
      <div class="paisa-account-actions paisa-big-actions">
        <button
          type="button"
          class="paisa-action-btn paisa-btn-receive"
          onclick="openPaisaReceivedModal()"
          title="Record income or client fee"
        >
          <iconify-icon icon="lucide:plus"></iconify-icon> <span>Received</span>
        </button>
        <button
          type="button"
          class="paisa-action-btn paisa-btn-spend"
          onclick="openPaisaSpendModal()"
          title="Record court or office cost"
        >
          <iconify-icon icon="lucide:minus"></iconify-icon> <span>Spent</span>
        </button>
        <button
          type="button"
          class="paisa-action-btn paisa-btn-transfer"
          onclick="openPaisaTransferModal()"
          title="Transfer surplus from Practice Account to Personal Wallet"
        >
          <iconify-icon icon="lucide:arrow-right-left"></iconify-icon> <span>Transfer</span>
        </button>
      </div>
    </div>

    <!-- Period Inflow & Outflow Breakdown Row -->
    <div class="paisa-account-summary-row">
      <div class="paisa-summary-item psm-item-inflow">
        <span class="psm-dot psm-dot-in"></span>
        <span class="psm-label">Total Inflow:</span>
        <span id="paisaTotalReceived" class="psm-val psm-in">₹0</span>
        <div class="paisa-recv-mini-tags">
          <span class="mini-tag mini-tag-online">Online <strong id="paisaRecvOnline">₹0</strong></span>
          <span class="mini-tag mini-tag-cash">Cash <strong id="paisaRecvCash">₹0</strong></span>
        </div>
      </div>
      <div class="paisa-summary-item psm-item-outflow">
        <span class="psm-dot psm-dot-out"></span>
        <span class="psm-label">Total Outflow:</span>
        <span id="paisaTotalSpent" class="psm-val psm-out">₹0</span>
        <span id="paisaSpentCategoryHint" class="spent-mini-hint">Court &amp; Office</span>
      </div>
    </div>

    <!-- Hidden compatibility graph container -->
    <div id="paisaVirtualGraphContainer" class="paisa-card-graph-box hidden" style="display: none;"></div>
  </div>

  <!-- Full-Width Executive Cashflow Pulse (Collapsible Telemetry Hub) -->
  <div class="paisa-stats-section paisa-pulse-card collapsed" id="paisaVirtualCashflowPulseCard">
    <div class="paisa-pulse-header" onclick="togglePaisaPulseCard(this)" role="button" aria-expanded="false">
      <div class="paisa-pulse-title-wrap">
        <div class="paisa-pulse-icon" id="paisaVirtualPulseHeaderIcon">
          <iconify-icon icon="lucide:activity"></iconify-icon>
        </div>
        <div class="paisa-pulse-title">Practice Cashflow Pulse</div>
      </div>
      <div class="paisa-pulse-header-right">
        <span class="paisa-status-badge" id="paisaVirtualStatusBadge"><span id="paisaVirtualStatusText">Operating</span></span>
        <iconify-icon icon="lucide:chevron-down" class="paisa-pulse-chevron"></iconify-icon>
      </div>
    </div>

    <div class="paisa-pulse-grid">
      <!-- Stat 1: Margin & Surplus -->
      <div class="paisa-pulse-tile">
        <div class="pulse-tile-label">Operating Margin</div>
        <div class="pulse-tile-val text-emerald font-mono" id="paisaVirtualMarginVal">0%</div>
        <div class="pulse-tile-sub" id="paisaVirtualSurplusVal">Surplus ₹0</div>
      </div>

      <!-- Stat 2: Avg Receipt -->
      <div class="paisa-pulse-tile">
        <div class="pulse-tile-label">Avg. Receipt</div>
        <div class="pulse-tile-val font-mono" id="paisaVirtualAvgReceiptVal">₹0</div>
        <div class="pulse-tile-sub text-muted font-mono" id="paisaVirtualReceiptCount">0 receipts</div>
      </div>

      <!-- Stat 3: Online vs Cash Meter -->
      <div class="paisa-pulse-tile pulse-tile-meter">
        <div class="pulse-meter-header">
          <span>Online: <strong id="paisaVirtualOnlinePct">0%</strong></span>
          <span>Cash: <strong id="paisaVirtualCashPct">0%</strong></span>
        </div>
        <div class="paisa-pulse-meter-track">
          <div id="paisaVirtualOnlineBar" class="paisa-bar-online" style="width: 50%;"></div>
          <div id="paisaVirtualCashBar" class="paisa-bar-cash" style="width: 50%;"></div>
        </div>
        <div class="pulse-meter-bounds">
          <span id="paisaVirtualOnlineAmtLbl">₹0</span>
          <span id="paisaVirtualCashAmtLbl">₹0</span>
        </div>
      </div>

      <!-- Stat 4: Office Drains & Available Surplus -->
      <div class="paisa-pulse-tile">
        <div class="pulse-tile-header">
          <span class="pulse-tile-label">Spend Drains</span>
          <span class="pulse-tile-sub" id="paisaVirtualExpenseCount">0 entries</span>
        </div>
        <div class="paisa-drains-list custom-scrollbar" id="paisaVirtualDrainsList"></div>
        <div class="pulse-tile-footer">
          <span class="pulse-reserve-label">Available Surplus:</span>
          <strong class="font-mono text-emerald" id="paisaVirtualAvailableTransferVal">₹0</strong>
        </div>
      </div>
    </div>
  </div>

  <!-- Full-Width Continuous Financial Docket & Ledger -->
  <div class="paisa-transactions-section">
    <div class="paisa-section-header">
      <div class="paisa-section-title">
        <iconify-icon icon="lucide:file-spreadsheet"></iconify-icon>
        <span>Practice Financial Docket</span>
        <span id="paisaTxnCountBadge" class="paisa-count-badge">0</span>
      </div>
      <div class="paisa-section-tools">
        <button
          type="button"
          class="paisa-tool-btn"
          onclick="exportPaisaStatementAsImage('virtual')"
          title="Export statement as PNG Image"
        >
          <iconify-icon icon="lucide:download"></iconify-icon> <span>Export Image</span>
        </button>
      </div>
    </div>

    <!-- Search & Filter Hub -->
    <div class="paisa-table-filter-bar">
      <div class="search-container paisa-search-container">
        <!-- Search Input Area -->
        <div class="search-input-area">
          <iconify-icon icon="lucide:search" class="search-icon paisa-search-icon"></iconify-icon>
          <input
            type="text"
            id="paisaTxnSearchInput"
            class="paisa-table-search-input"
            placeholder="Search payee, client, case, remarks, ₹..."
            oninput="handlePaisaTxnSearch(this.value)"
            autocomplete="off"
          />
          <button
            type="button"
            id="paisaSearchClearBtn"
            class="paisa-search-clear-btn hidden"
            onclick="clearPaisaTxnSearch()"
            title="Clear search"
          >
            &times;
          </button>
        </div>

        <!-- Filter Button -->
        <button
          class="filter-btn"
          id="filterBtn"
          type="button"
          aria-haspopup="true"
          aria-expanded="false"
          onclick="togglePaisaFilterPopup(event)"
          title="Open Filters"
        >
          <iconify-icon icon="lucide:sliders-horizontal"></iconify-icon>
          <span class="btn-text">Filters</span>
          <span class="filter-badge" id="filterBadge">0</span>
        </button>

        <!-- Filter Popup -->
        <div class="filter-popup" id="filterPopup" onclick="event.stopPropagation()">
          <form class="filter-form" id="filterForm" onsubmit="event.preventDefault(); applyPaisaFilterPopup();">
            <div class="filter-form-header">
              <span class="filter-form-title">Filter Transactions</span>
              <button type="button" class="filter-reset" id="resetBtn" onclick="resetAllPaisaFilters('virtual')">Reset</button>
            </div>

            <!-- Transaction Type -->
            <div class="form-group">
              <label class="form-label">Transaction Type</label>
              <div class="checkbox-group" id="paisaSheetTypeGrid">
                <button
                  type="button"
                  class="checkbox-chip active checked"
                  data-type="all"
                  onclick="selectPaisaSheetType('all')"
                >
                  <iconify-icon icon="lucide:list"></iconify-icon>
                  <span>All Types</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip chip-inflow"
                  data-type="received"
                  onclick="selectPaisaSheetType('received')"
                >
                  <iconify-icon icon="lucide:arrow-down-left"></iconify-icon>
                  <span>Inflow</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip chip-outflow"
                  data-type="spent"
                  onclick="selectPaisaSheetType('spent')"
                >
                  <iconify-icon icon="lucide:arrow-up-right"></iconify-icon>
                  <span>Outflow</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip chip-transfer"
                  data-type="personal"
                  onclick="selectPaisaSheetType('personal')"
                >
                  <iconify-icon icon="lucide:rotate-cw"></iconify-icon>
                  <span>Transfers</span>
                </button>
              </div>
            </div>

            <!-- Payment Mode -->
            <div class="form-group">
              <label class="form-label">Payment Mode</label>
              <div class="checkbox-group" id="paisaSheetModeGrid">
                <button
                  type="button"
                  class="checkbox-chip active checked"
                  data-mode="all"
                  onclick="selectPaisaSheetMode('all')"
                >
                  <iconify-icon icon="lucide:layers"></iconify-icon>
                  <span>All Modes</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip"
                  data-mode="cash"
                  onclick="selectPaisaSheetMode('cash')"
                >
                  <iconify-icon icon="lucide:banknote"></iconify-icon>
                  <span>Cash</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip"
                  data-mode="online"
                  onclick="selectPaisaSheetMode('online')"
                >
                  <iconify-icon icon="lucide:credit-card"></iconify-icon>
                  <span>Online</span>
                </button>
              </div>
            </div>

            <!-- Date Filter -->
            <div class="form-group">
              <label class="form-label">Specific Day</label>
              <div class="range-row">
                <button
                  type="button"
                  class="checkbox-chip"
                  id="paisaDateFilterBtn"
                  onclick="triggerPaisaTableDatePicker('virtual')"
                >
                  <span>
                    <iconify-icon icon="lucide:calendar-days"></iconify-icon>
                    <span id="paisaDateFilterBtnText">Specific Day</span>
                  </span>
                  <span>Choose ▾</span>
                </button>
                <button
                  type="button"
                  id="paisaDateFilterClearBtn"
                  class="filter-reset hidden paisa-icon-danger"
                  onclick="clearPaisaDateFilter('virtual')"
                  title="Clear date filter"
                >
                  &times;
                </button>
              </div>
            </div>

            <button type="button" class="filter-apply" id="applyBtn" onclick="closePaisaFilterPopup()">Apply Filters</button>
          </form>
        </div>
      </div>

      <!-- Active Filter Chips Row -->
      <div id="paisaActiveFiltersBar" class="paisa-active-filters-bar hidden">
        <span class="paisa-active-filters-label">Active:</span>
        <div id="paisaActiveChipsContainer" class="paisa-active-chips-container"></div>
        <button
          type="button"
          class="paisa-clear-all-filters-btn"
          onclick="resetAllPaisaFilters('virtual')"
          title="Reset all filters"
        >
          Reset all
        </button>
      </div>

      <!-- Hidden Native Date Input for Date Picker -->
      <input
        type="date"
        id="paisaTableDateInput"
        class="paisa-table-date-input"
        onchange="handlePaisaTableDateChange(this.value, 'virtual')"
        aria-label="Filter by specific date"
      />
    </div>

    <!-- Live Filter Totals Strip (Equal-Width Symmetrical Pills) -->
    <div id="paisaFilteredTotalsStrip" class="paisa-filtered-totals-strip" onclick="toggleAllPaisaDateAccordions('virtual')" role="button" tabindex="0" title="Click to expand/collapse all date groups">
      <div class="paisa-summary-pill pill-earning">
        <span class="pill-label"><span class="desktop-lbl">Total Earning:</span><span class="mobile-lbl">In:</span></span>
        <span id="paisaFilteredEarningVal" class="pill-amount">+₹0</span>
      </div>
      <div class="paisa-summary-pill pill-expense">
        <span class="pill-label"><span class="desktop-lbl">Total Expense:</span><span class="mobile-lbl">Out:</span></span>
        <span id="paisaFilteredExpenseVal" class="pill-amount">−₹0</span>
      </div>
      <div class="paisa-summary-pill pill-balance">
        <span class="pill-label"><span class="desktop-lbl">Remaining Balance:</span><span class="mobile-lbl">Net:</span></span>
        <span id="paisaFilteredBalanceVal" class="pill-amount">₹0</span>
      </div>
    </div>

    <!-- Live Transactions Feed -->
    <div id="paisaTransactionsFeed" class="paisa-tx-feed">
      <!-- Populated dynamically by renderPaisaTransactionsFeed() -->
    </div>
  </div>
</div>

<!-- ==============================================================
     VIEW 2: PERSONAL WALLET VIEW
     ============================================================== -->
<div id="paisaPersonalView" class="paisa-view-container hidden">

  <!-- Master Personal Balance HUD -->
  <div class="paisa-personal-card" id="paisaPersonalCard">
    <div class="paisa-personal-card-header paisa-personal-title-row">
      <div class="paisa-personal-header-left">
        <div class="paisa-account-card-title">
          <iconify-icon icon="lucide:wallet"></iconify-icon>
          <span>Personal Wallet Ledger</span>
        </div>
      </div>
      <div class="paisa-personal-header-right">
        <div
          class="custom-dropdown paisa-period-select-wrapper paisa-period-select-personal"
          id="paisaPersonalTimeRangeDropdown"
          title="Select personal time range"
        >
          <select
            id="paisaPersonalTimeRangeSelect"
            class="paisa-period-dropdown personal-dropdown"
            onchange="handlePaisaPersonalPeriodChange(this.value)"
            aria-label="Select personal time period"
            style="display: none;"
          >
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            <option value="custom_date">Specific Day...</option>
            <option value="week">Weekly</option>
            <option value="month" selected>Monthly</option>
            <option value="all">All Time</option>
          </select>
          <button
            type="button"
            class="custom-dropdown-trigger"
            aria-haspopup="listbox"
            aria-expanded="false"
          >
            <span class="custom-dropdown-label" id="paisaPersonalTimeRangeLabel">Monthly</span>
            <svg class="lucide lucide-chevron-down custom-dropdown-chevron" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="custom-dropdown-menu" id="paisaPersonalTimeRangeMenu">
            <div class="custom-dropdown-search-wrap">
              <div class="custom-dropdown-search-inner">
                <svg class="lucide lucide-search custom-dropdown-search-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="text" class="custom-dropdown-search-input" placeholder="Search range..." autocomplete="off">
              </div>
            </div>
            <ul class="custom-dropdown-list custom-scrollbar" id="paisaPersonalTimeRangeList" role="listbox"></ul>
            <div class="custom-dropdown-empty hidden">No ranges found.</div>
          </div>
          <input
            type="date"
            id="paisaPersonalSpecificDateInput"
            class="paisa-specific-date-picker hidden"
            onchange="handlePaisaPersonalSpecificDateChange(this.value)"
            title="Pick specific day"
          />
        </div>
      </div>
    </div>

    <!-- Main Personal Balance Row -->
    <div class="paisa-personal-main-row">
      <div class="paisa-personal-balance-block">
        <span class="paisa-personal-balance-label">Personal Disposable Balance</span>
        <span id="paisaPersonalBalance" class="paisa-personal-balance-amt">₹0</span>
      </div>
      <div class="paisa-personal-actions">
        <button
          type="button"
          class="paisa-personal-btn paisa-transfer-btn"
          onclick="openPaisaTransferModal()"
          title="Transfer surplus from Practice Account to Personal Wallet"
        >
          <iconify-icon icon="lucide:arrow-down-left"></iconify-icon> <span>Transfer In</span>
        </button>
        <button
          type="button"
          class="paisa-personal-btn paisa-personal-spend-btn"
          onclick="openPaisaPersonalSpendModal()"
          title="Record personal expense"
        >
          <iconify-icon icon="lucide:minus"></iconify-icon> <span>Personal Spent</span>
        </button>
      </div>
    </div>

    <!-- Personal Month Summary Row -->
    <div class="paisa-personal-month-row">
      <div class="paisa-personal-month-item">
        <span class="ppm-dot ppm-dot-in"></span>
        <span class="ppm-label">Transferred In:</span>
        <span id="paisaPersonalTransferredIn" class="ppm-val ppm-in">₹0</span>
      </div>
      <div class="paisa-personal-month-sep">•</div>
      <div class="paisa-personal-month-item">
        <span class="ppm-dot ppm-dot-out"></span>
        <span class="ppm-label">Personal Spent:</span>
        <span id="paisaPersonalSpentThisMonth" class="ppm-val ppm-out">₹0</span>
      </div>
    </div>

    <!-- Hidden compatibility graph container -->
    <div id="paisaPersonalGraphContainer" class="paisa-personal-graph-box hidden" style="display: none;"></div>
  </div>

  <!-- Full-Width Personal Budget Pulse Telemetry -->
  <div class="paisa-stats-section paisa-pulse-card collapsed" id="paisaPersonalBudgetPulseCard">
    <div class="paisa-pulse-header" onclick="togglePaisaPulseCard(this)" role="button" aria-expanded="false">
      <div class="paisa-pulse-title-wrap">
        <div class="paisa-pulse-icon" id="paisaPersonalPulseHeaderIcon">
          <iconify-icon icon="lucide:wallet"></iconify-icon>
        </div>
        <div class="paisa-pulse-title">Personal Budget Pulse</div>
      </div>
      <div class="paisa-pulse-header-right">
        <span class="paisa-status-badge" id="paisaPulseStatusBadge"><span id="paisaPulseStatusText">On Track</span></span>
        <iconify-icon icon="lucide:chevron-down" class="paisa-pulse-chevron"></iconify-icon>
      </div>
    </div>

    <div class="paisa-pulse-grid">
      <!-- Stat 1: Daily Safe Spend -->
      <div class="paisa-pulse-tile">
        <div class="pulse-tile-label">Daily Safe Spend</div>
        <div class="pulse-tile-val text-emerald font-mono" id="paisaPulseDailySafeVal">₹0<span class="pulse-unit">/day</span></div>
        <div class="pulse-tile-sub" id="paisaPulseDaysRemainingVal">0 days left</div>
      </div>

      <!-- Stat 2: Period Outflow & Target -->
      <div class="paisa-pulse-tile">
        <div class="pulse-tile-label">Period Outflow</div>
        <div class="pulse-tile-val font-mono" id="paisaPulseTotalSpentVal">₹0</div>
        <div class="pulse-tile-sub text-muted font-mono" id="paisaPulseCapProgressVal">0% of target</div>
      </div>

      <!-- Stat 3: Target Meter -->
      <div class="paisa-pulse-tile pulse-tile-meter">
        <div class="pulse-meter-header">
          <span>Target Progress</span>
          <span id="paisaPulseCapBoundLabel" onclick="promptSetPersonalBudgetCap()" title="Adjust target" style="cursor: pointer;">Target: ₹30,000 <iconify-icon icon="lucide:pencil"></iconify-icon></span>
        </div>
        <div class="paisa-pulse-meter-track">
          <div class="paisa-pulse-meter-bar" id="paisaPulseProgressBar" style="width: 0%;"></div>
        </div>
      </div>

      <!-- Stat 4: Drains & Reserve -->
      <div class="paisa-pulse-tile">
        <div class="pulse-tile-header">
          <span class="pulse-tile-label">Top Drains</span>
          <span class="pulse-tile-sub" id="paisaPulseDrainsCount">0 active</span>
        </div>
        <div class="paisa-drains-list custom-scrollbar" id="paisaPulseDrainsList"></div>
        <div class="pulse-tile-footer">
          <span class="pulse-reserve-label">Reserve:</span>
          <strong class="font-mono text-emerald" id="paisaPulseReserveVal">₹0</strong>
        </div>
      </div>
    </div>
  </div>

  <!-- Full-Width Personal Docket & Ledger Feed -->
  <div class="paisa-transactions-section">
    <div class="paisa-section-header">
      <div class="paisa-section-title">
        <iconify-icon icon="lucide:receipt"></iconify-icon>
        <span>Personal Wallet Entries</span>
        <span id="paisaPersonalTxnCountBadge" class="paisa-count-badge">0</span>
      </div>
      <div class="paisa-section-tools">
        <button
          type="button"
          class="paisa-tool-btn"
          onclick="exportPaisaStatementAsImage('personal')"
          title="Export personal statement as PNG Image"
        >
          <iconify-icon icon="lucide:download"></iconify-icon> <span>Export Image</span>
        </button>
      </div>
    </div>

    <!-- Personal Search & Filter Bar -->
    <div class="paisa-table-filter-bar">
      <div class="search-container paisa-search-container">
        <div class="search-input-area">
          <iconify-icon icon="lucide:search" class="search-icon paisa-search-icon"></iconify-icon>
          <input
            type="text"
            id="paisaPersonalTxnSearchInput"
            placeholder="Search personal spend, note, ₹..."
            oninput="handlePaisaPersonalTxnSearch(this.value)"
            autocomplete="off"
          />
          <button
            type="button"
            id="paisaPersonalSearchClearBtn"
            class="paisa-search-clear-btn hidden"
            onclick="clearPaisaPersonalTxnSearch()"
            title="Clear search"
          >
            &times;
          </button>
        </div>

        <button
          class="filter-btn"
          id="paisaPersonalFilterBtn"
          type="button"
          aria-haspopup="true"
          aria-expanded="false"
          onclick="togglePaisaPersonalFilterPopup(event)"
          title="Open Filters"
        >
          <iconify-icon icon="lucide:sliders-horizontal"></iconify-icon>
          <span class="btn-text">Filters</span>
          <span class="filter-badge" id="paisaPersonalFilterBadge">0</span>
        </button>

        <!-- Personal Filter Popup -->
        <div class="filter-popup" id="paisaPersonalFilterPopup" onclick="event.stopPropagation()">
          <form class="filter-form" id="paisaPersonalFilterForm" onsubmit="event.preventDefault(); applyPaisaPersonalFilterPopup();">
            <div class="filter-form-header">
              <span class="filter-form-title">Filter Personal Entries</span>
              <button type="button" class="filter-reset" id="paisaPersonalResetBtn" onclick="resetAllPaisaFilters('personal')">Reset</button>
            </div>

            <div class="form-group">
              <label class="form-label">Transaction Type</label>
              <div class="checkbox-group" id="paisaPersonalSheetTypeGrid">
                <button
                  type="button"
                  class="checkbox-chip active checked"
                  data-type="all"
                  onclick="selectPaisaPersonalSheetType('all')"
                >
                  <iconify-icon icon="lucide:list"></iconify-icon>
                  <span>All Entries</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip chip-inflow"
                  data-type="transfer_in"
                  onclick="selectPaisaPersonalSheetType('transfer_in')"
                >
                  <iconify-icon icon="lucide:arrow-down-left"></iconify-icon>
                  <span>Transferred In</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip chip-outflow"
                  data-type="personal_spent"
                  onclick="selectPaisaPersonalSheetType('personal_spent')"
                >
                  <iconify-icon icon="lucide:arrow-up-right"></iconify-icon>
                  <span>Spent</span>
                </button>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Expense Category</label>
              <div class="checkbox-group" id="paisaPersonalSheetCategoryGrid">
                <button
                  type="button"
                  class="checkbox-chip active checked"
                  data-category="all"
                  onclick="selectPaisaPersonalSheetCategory('all')"
                >
                  <iconify-icon icon="lucide:layers"></iconify-icon>
                  <span>All Categories</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip"
                  data-category="food"
                  onclick="selectPaisaPersonalSheetCategory('food')"
                >
                  <span>Food &amp; Dining</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip"
                  data-category="travel"
                  onclick="selectPaisaPersonalSheetCategory('travel')"
                >
                  <span>Travel &amp; Fuel</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip"
                  data-category="bills"
                  onclick="selectPaisaPersonalSheetCategory('bills')"
                >
                  <span>Bills &amp; Utilities</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip"
                  data-category="shopping"
                  onclick="selectPaisaPersonalSheetCategory('shopping')"
                >
                  <span>Shopping</span>
                </button>
                <button
                  type="button"
                  class="checkbox-chip"
                  data-category="general"
                  onclick="selectPaisaPersonalSheetCategory('general')"
                >
                  <span>General</span>
                </button>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Specific Day</label>
              <div class="range-row">
                <button
                  type="button"
                  class="checkbox-chip"
                  id="paisaPersonalDateFilterBtn"
                  onclick="triggerPaisaTableDatePicker('personal')"
                >
                  <span>
                    <iconify-icon icon="lucide:calendar-days"></iconify-icon>
                    <span id="paisaPersonalDateFilterBtnText">Specific Day</span>
                  </span>
                  <span>Choose ▾</span>
                </button>
                <button
                  type="button"
                  id="paisaPersonalDateFilterClearBtn"
                  class="filter-reset hidden paisa-icon-danger"
                  onclick="clearPaisaDateFilter('personal')"
                  title="Clear date filter"
                >
                  &times;
                </button>
              </div>
            </div>

            <button type="button" class="filter-apply" id="paisaPersonalApplyBtn" onclick="closePaisaPersonalFilterPopup()">Apply Filters</button>
          </form>
        </div>
      </div>

      <!-- Active Filters Bar -->
      <div id="paisaPersonalActiveFiltersBar" class="paisa-active-filters-bar hidden">
        <span class="paisa-active-filters-label">Active:</span>
        <div id="paisaPersonalActiveChipsContainer" class="paisa-active-chips-container"></div>
        <button
          type="button"
          class="paisa-clear-all-filters-btn"
          onclick="resetAllPaisaFilters('personal')"
          title="Reset all filters"
        >
          Reset all
        </button>
      </div>

      <!-- Hidden Native Date Input -->
      <input
        type="date"
        id="paisaPersonalTableDateInput"
        class="paisa-table-date-input"
        onchange="handlePaisaTableDateChange(this.value, 'personal')"
        aria-label="Filter by specific date"
      />
    </div>

    <!-- Personal Filter Totals Strip -->
    <div id="paisaPersonalFilteredTotalsStrip" class="paisa-filtered-totals-strip" onclick="toggleAllPaisaDateAccordions('personal')" role="button" tabindex="0" title="Click to expand/collapse all date groups">
      <div class="paisa-summary-pill pill-earning">
        <span class="pill-label"><span class="desktop-lbl">Total Inflow:</span><span class="mobile-lbl">Inflow:</span></span>
        <span id="paisaPersonalFilteredEarningVal" class="pill-amount">+₹0</span>
      </div>
      <div class="paisa-summary-pill pill-expense">
        <span class="pill-label"><span class="desktop-lbl">Personal Spent:</span><span class="mobile-lbl">Spent:</span></span>
        <span id="paisaPersonalFilteredExpenseVal" class="pill-amount">−₹0</span>
      </div>
      <div class="paisa-summary-pill pill-balance">
        <span class="pill-label"><span class="desktop-lbl">Remaining Balance:</span><span class="mobile-lbl">Net:</span></span>
        <span id="paisaPersonalFilteredBalanceVal" class="pill-amount">₹0</span>
      </div>
    </div>

    <!-- Personal Transactions Feed -->
    <div id="paisaPersonalTransactionsFeed" class="paisa-tx-feed">
      <!-- Populated dynamically -->
    </div>
  </div>
</div>

<!-- ==============================================================
     MODAL 1: RECEIVED MONEY MODAL
     ============================================================== -->
<div
  id="paisaReceivedModal"
  class="modal-overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="paisaReceivedModalTitle"
  onclick="if (event.target === this) closePaisaModal('paisaReceivedModal');"
>
  <div class="modal-container paisa-modal-card">
    <div class="modal-header">
      <div class="header-title-area">
        <div class="icon-box paisa-modal-icon-badge icon-recv">
          <iconify-icon icon="lucide:arrow-down-left"></iconify-icon>
        </div>
        <div class="header-text">
          <h2 id="paisaReceivedModalTitle">Record Inflow</h2>
          <p class="paisa-modal-subtitle">Record client fee, retainer, or legal receipt</p>
        </div>
      </div>
      <div class="header-actions">
        <button type="button" class="icon-btn paisa-modal-close-btn" onclick="closePaisaModal('paisaReceivedModal')" aria-label="Close modal">
          <iconify-icon icon="lucide:x"></iconify-icon>
        </button>
      </div>
    </div>

    <form id="paisaReceivedForm" onsubmit="handleSavePaisaReceived(event)">
      <input type="hidden" id="paisaReceivedEditId" value="" />
      <input type="hidden" id="paisaReceivedCategory" value="fee" />

      <div class="modal-body">
        <!-- 1. Category Chips -->
        <div>
          <span class="section-title">Category *</span>
          <div class="category-grid paisa-cat-chips-grid">
            <button type="button" class="cat-btn paisa-cat-chip active" data-cat="fee" onclick="setPaisaReceivedCategory('fee')">
              <iconify-icon icon="lucide:scale" class="cat-icon"></iconify-icon> <span>Fee</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="retainer" onclick="setPaisaReceivedCategory('retainer')">
              <iconify-icon icon="lucide:briefcase" class="cat-icon"></iconify-icon> <span>Retainer</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="consultation" onclick="setPaisaReceivedCategory('consultation')">
              <iconify-icon icon="lucide:messages-square" class="cat-icon"></iconify-icon> <span>Consult</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="advance" onclick="setPaisaReceivedCategory('advance')">
              <iconify-icon icon="lucide:wallet" class="cat-icon"></iconify-icon> <span>Advance</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="reimbursement" onclick="setPaisaReceivedCategory('reimbursement')">
              <iconify-icon icon="lucide:refresh-cw" class="cat-icon"></iconify-icon> <span>Refund</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="other" onclick="setPaisaReceivedCategory('other')">
              <iconify-icon icon="lucide:package" class="cat-icon"></iconify-icon> <span>Other</span>
            </button>
          </div>
        </div>

        <!-- 2. Amount Received -->
        <div class="form-group amount-highlight has-icon">
          <span class="section-title">Amount Received (₹) *</span>
          <div class="input-wrapper paisa-amount-wrapper paisa-amount-recv">
            <span class="input-icon-left paisa-currency-prefix">₹</span>
            <input
              type="number"
              id="paisaReceivedAmount"
              class="form-input paisa-amount-input"
              step="any"
              min="1"
              placeholder="0"
              required
              inputmode="decimal"
            />
          </div>
        </div>

        <!-- 3. Client / Payee -->
        <div class="form-group">
          <span class="section-title">From (Client / Payee) *</span>
          <input
            type="text"
            id="paisaReceivedClientName"
            class="form-input"
            placeholder="Type client or party name..."
            required
            autocomplete="off"
            oninput="handlePaisaClientInput(this.value, 'received')"
            onkeydown="handlePaisaClientKeydown(event, 'received')"
          />
          <div id="paisaReceivedSuggestions" class="account-suggestions-box hidden" role="listbox"></div>
          <div id="paisaReceivedCaseBadge" class="account-suggested-case-badge hidden"></div>
        </div>

        <!-- 4. Link Case & Task -->
        <div class="input-row account-modal-grid-2">
          <div class="form-group">
            <span class="section-title">
              <iconify-icon icon="lucide:scale" class="section-title-icon"></iconify-icon> Link Case (Optional)
            </span>
            <select id="paisaReceivedCaseSelect" class="form-input">
              <option value="">-- No specific case linked --</option>
            </select>
          </div>
          <div class="form-group">
            <span class="section-title">
              <iconify-icon icon="lucide:check-square" class="section-title-icon"></iconify-icon> Link Task (Optional)
            </span>
            <select id="paisaReceivedTaskSelect" class="form-input">
              <option value="">-- No task linked --</option>
            </select>
          </div>
        </div>

        <!-- 5. Date & Note -->
        <div class="input-row">
          <div class="form-group">
            <span class="section-title">
              <iconify-icon icon="lucide:calendar" class="section-title-icon"></iconify-icon> Date *
            </span>
            <input type="date" id="paisaReceivedDate" class="form-input" required />
          </div>
          <div class="form-group">
            <span class="section-title">
              <iconify-icon icon="lucide:file-text" class="section-title-icon"></iconify-icon> Note (Optional)
            </span>
            <input type="text" id="paisaReceivedNote" class="form-input" placeholder="e.g. Advance fee, order copy advance..." />
          </div>
        </div>

        <!-- 6. Payment Mode -->
        <div>
          <span class="section-title">
            <iconify-icon icon="lucide:credit-card" class="section-title-icon"></iconify-icon> Payment Mode
          </span>
          <input type="hidden" id="paisaReceivedMode" value="Cash" />
          <div class="payment-methods paisa-mode-chips" role="radiogroup" aria-label="Payment Mode">
            <button type="button" class="pay-btn paisa-mode-chip active" data-mode="Cash" onclick="setPaisaMode('received', 'Cash')">
              <iconify-icon icon="lucide:banknote" class="mode-icon"></iconify-icon> <span>Cash</span>
            </button>
            <button type="button" class="pay-btn paisa-mode-chip" data-mode="UPI" onclick="setPaisaMode('received', 'UPI')">
              <iconify-icon icon="lucide:smartphone" class="mode-icon"></iconify-icon> <span>UPI</span>
            </button>
            <button type="button" class="pay-btn paisa-mode-chip" data-mode="Bank" onclick="setPaisaMode('received', 'Bank')">
              <iconify-icon icon="lucide:building-2" class="mode-icon"></iconify-icon> <span>Bank</span>
            </button>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button type="button" class="btn btn-cancel paisa-modal-cancel-btn" onclick="closePaisaModal('paisaReceivedModal')">Cancel</button>
        <button type="submit" class="btn btn-save paisa-full-save-btn btn-green">
          <iconify-icon icon="lucide:check"></iconify-icon> <span>Save Received</span>
        </button>
      </div>
    </form>
  </div>
</div>

<!-- ==============================================================
     MODAL 2: SPEND / EXPENSE MODAL
     ============================================================== -->
<div
  id="paisaSpendModal"
  class="modal-overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="paisaSpendModalTitle"
  onclick="if (event.target === this) closePaisaModal('paisaSpendModal');"
>
  <div class="modal-container paisa-modal-card">
    <div class="modal-header">
      <div class="header-title-area">
        <div class="icon-box paisa-modal-icon-badge icon-spend">
          <iconify-icon icon="lucide:arrow-up-right"></iconify-icon>
        </div>
        <div class="header-text">
          <h2 id="paisaSpendModalTitle">Record Outflow</h2>
          <p class="paisa-modal-subtitle">Log court fees, travel, stationery, or practice costs</p>
        </div>
      </div>
      <div class="header-actions">
        <button type="button" class="icon-btn paisa-modal-close-btn" onclick="closePaisaModal('paisaSpendModal')" aria-label="Close modal">
          <iconify-icon icon="lucide:x"></iconify-icon>
        </button>
      </div>
    </div>

    <form id="paisaSpendForm" onsubmit="handleSavePaisaSpend(event)">
      <input type="hidden" id="paisaSpendEditId" value="" />
      <input type="hidden" id="paisaSpendCategory" value="other" />

      <div class="modal-body">
        <!-- 1. Category Chips -->
        <div>
          <span class="section-title">Category *</span>
          <div class="category-grid paisa-cat-chips-grid">
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="ticket" onclick="setPaisaSpendCategory('ticket')">
              <iconify-icon icon="lucide:ticket" class="cat-icon"></iconify-icon> <span>Ticket</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="clerk" onclick="setPaisaSpendCategory('clerk')">
              <iconify-icon icon="lucide:user-check" class="cat-icon"></iconify-icon> <span>Clerk</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="process" onclick="setPaisaSpendCategory('process')">
              <iconify-icon icon="lucide:scroll" class="cat-icon"></iconify-icon> <span>Summons</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="travel" onclick="setPaisaSpendCategory('travel')">
              <iconify-icon icon="lucide:car" class="cat-icon"></iconify-icon> <span>Travel</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="food" onclick="setPaisaSpendCategory('food')">
              <iconify-icon icon="lucide:coffee" class="cat-icon"></iconify-icon> <span>Food</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="chamber" onclick="setPaisaSpendCategory('chamber')">
              <iconify-icon icon="lucide:landmark" class="cat-icon"></iconify-icon> <span>Chamber</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip" data-cat="stationary" onclick="setPaisaSpendCategory('stationary')">
              <iconify-icon icon="lucide:printer" class="cat-icon"></iconify-icon> <span>Print</span>
            </button>
            <button type="button" class="cat-btn paisa-cat-chip active" data-cat="other" onclick="setPaisaSpendCategory('other')">
              <iconify-icon icon="lucide:package" class="cat-icon"></iconify-icon> <span>Other</span>
            </button>
          </div>
        </div>

        <!-- 2. Integrated Court Fee Calculator (when Ticket is selected) -->
        <div id="paisaTicketCalcBox" class="calculator-panel paisa-ticket-calc-box hidden" style="display: none;">
          <div class="panel-header">
            <h3>Court Fee Calculator</h3>
            <span class="rate-tag" id="paisaVendorRateHint">Rate: ₹11 / ticket</span>
          </div>
          <div>
            <span class="section-title">Face Value Preset</span>
            <div class="value-grid paisa-fv-chips-grid" id="fvGrid">
              <button type="button" class="val-btn paisa-fv-chip" data-fv="1" onclick="setPaisaFaceValue(1)">₹1</button>
              <button type="button" class="val-btn paisa-fv-chip" data-fv="2" onclick="setPaisaFaceValue(2)">₹2</button>
              <button type="button" class="val-btn paisa-fv-chip" data-fv="5" onclick="setPaisaFaceValue(5)">₹5</button>
              <button type="button" class="val-btn paisa-fv-chip active" data-fv="10" onclick="setPaisaFaceValue(10)">₹10</button>
              <button type="button" class="val-btn paisa-fv-chip" data-fv="20" onclick="setPaisaFaceValue(20)">₹20</button>
              <button type="button" class="val-btn paisa-fv-chip" data-fv="50" onclick="setPaisaFaceValue(50)">₹50</button>
              <button type="button" class="val-btn paisa-fv-chip" data-fv="100" onclick="setPaisaFaceValue(100)">₹100</button>
              <button type="button" class="val-btn paisa-fv-chip" data-fv="200" onclick="setPaisaFaceValue(200)">₹200</button>
              <button type="button" class="val-btn paisa-fv-chip" data-fv="500" onclick="setPaisaFaceValue(500)">₹500</button>
              <button type="button" class="val-btn paisa-fv-chip" data-fv="1000" onclick="setPaisaFaceValue(1000)">₹1000</button>
            </div>
            <select id="paisaTicketValue" style="display: none;" onchange="calculatePaisaTicketTotal()">
              <option value="1">₹1 Ticket</option>
              <option value="2">₹2 Ticket</option>
              <option value="5">₹5 Ticket</option>
              <option value="10" selected>₹10 Ticket</option>
              <option value="20">₹20 Ticket</option>
              <option value="50">₹50 Ticket</option>
              <option value="100">₹100 Ticket</option>
              <option value="200">₹200 Ticket</option>
              <option value="500">₹500 Ticket</option>
              <option value="1000">₹1000 Ticket</option>
            </select>
          </div>

          <div class="input-row paisa-ticket-calc-grid">
            <div class="form-group">
              <span class="section-title">Vendor</span>
              <select id="paisaTicketVendor" class="form-input" onchange="calculatePaisaTicketTotal()">
                <option value="ajay">Ajay</option>
                <option value="zameer">Zameer</option>
              </select>
            </div>
            <div class="form-group">
              <span class="section-title">Custom Value (₹)</span>
              <input
                type="number"
                id="paisaCustomFaceValue"
                class="form-input"
                min="200"
                max="1000"
                placeholder="200 - 1000 (+₹20)"
                oninput="handlePaisaCustomFaceValue(this.value)"
              />
            </div>
            <div class="form-group">
              <span class="section-title">Qty *</span>
              <input type="number" id="paisaTicketQty" class="form-input" value="1" min="1" oninput="calculatePaisaTicketTotal()" />
            </div>
          </div>

          <div id="paisaCalculatedPriceHint" class="paisa-calc-hint-banner">
            <span>Rate: <strong id="paisaCalcSummaryRate">₹11 / ticket</strong></span>
            <span id="paisaCalcSummaryTotal">₹0</span>
          </div>
        </div>

        <!-- 3. Amount Spent -->
        <div class="form-group amount-highlight has-icon">
          <span class="section-title">Amount Spent (₹) *</span>
          <div class="input-wrapper paisa-amount-wrapper paisa-amount-spend">
            <span class="input-icon-left paisa-currency-prefix">₹</span>
            <input
              type="number"
              id="paisaSpendAmount"
              class="form-input paisa-amount-input"
              step="any"
              min="1"
              placeholder="0"
              required
              inputmode="decimal"
            />
          </div>
        </div>

        <!-- 4. Paid To -->
        <div class="form-group">
          <span class="section-title">Paid To (Payee / Purpose) *</span>
          <input
            type="text"
            id="paisaSpendPayeeName"
            class="form-input"
            placeholder="e.g. Photocopy, Stationery, Clerk, Stamp..."
            autocomplete="off"
            oninput="handlePaisaClientInput(this.value, 'spent')"
            onkeydown="handlePaisaClientKeydown(event, 'spent')"
          />
          <div id="paisaSpendSuggestions" class="account-suggestions-box hidden" role="listbox"></div>
          <div id="paisaSpendCaseBadge" class="account-suggested-case-badge hidden"></div>
        </div>

        <!-- 5. Link Case & Task -->
        <div id="paisaSpendLinkSection" class="input-row account-modal-grid-2">
          <div class="form-group">
            <span class="section-title">
              <iconify-icon icon="lucide:scale" class="section-title-icon"></iconify-icon> Link Case (Optional)
            </span>
            <select id="paisaSpendCaseSelect" class="form-input">
              <option value="">-- No case linked --</option>
            </select>
          </div>
          <div class="form-group">
            <span class="section-title">
              <iconify-icon icon="lucide:check-square" class="section-title-icon"></iconify-icon> Link Task (Optional)
            </span>
            <select id="paisaSpendTaskSelect" class="form-input">
              <option value="">-- No task linked --</option>
            </select>
          </div>
        </div>

        <!-- 6. Date & Note -->
        <div class="input-row">
          <div class="form-group">
            <span class="section-title">
              <iconify-icon icon="lucide:calendar" class="section-title-icon"></iconify-icon> Date *
            </span>
            <input type="date" id="paisaSpendDate" class="form-input" required />
          </div>
          <div class="form-group">
            <span class="section-title">
              <iconify-icon icon="lucide:file-text" class="section-title-icon"></iconify-icon> Note (Optional)
            </span>
            <input type="text" id="paisaSpendNote" class="form-input" placeholder="e.g. Receipt #42, court stamp" />
          </div>
        </div>

        <!-- 7. Payment Mode -->
        <div>
          <span class="section-title">
            <iconify-icon icon="lucide:credit-card" class="section-title-icon"></iconify-icon> Payment Mode
          </span>
          <input type="hidden" id="paisaSpendMode" value="Cash" />
          <div class="payment-methods paisa-mode-chips" role="radiogroup" aria-label="Payment Mode">
            <button type="button" class="pay-btn paisa-mode-chip active" data-mode="Cash" onclick="setPaisaMode('spent', 'Cash')">
              <iconify-icon icon="lucide:banknote" class="mode-icon"></iconify-icon> <span>Cash</span>
            </button>
            <button type="button" class="pay-btn paisa-mode-chip" data-mode="UPI" onclick="setPaisaMode('spent', 'UPI')">
              <iconify-icon icon="lucide:smartphone" class="mode-icon"></iconify-icon> <span>UPI</span>
            </button>
            <button type="button" class="pay-btn paisa-mode-chip" data-mode="Bank" onclick="setPaisaMode('spent', 'Bank')">
              <iconify-icon icon="lucide:building-2" class="mode-icon"></iconify-icon> <span>Bank</span>
            </button>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button type="button" class="btn btn-cancel paisa-modal-cancel-btn" onclick="closePaisaModal('paisaSpendModal')">Cancel</button>
        <button type="submit" class="btn btn-save paisa-full-save-btn btn-red">
          <iconify-icon icon="lucide:check"></iconify-icon> <span>Save Expense</span>
        </button>
      </div>
    </form>
  </div>
</div>

<!-- ==============================================================
     MODAL 3: TRANSACTION DETAIL MODAL
     ============================================================== -->
<div
  id="paisaDetailModal"
  class="modal-overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="paisaDetailTitle"
  onclick="if (event.target === this) closePaisaModal('paisaDetailModal');"
>
  <div class="modal-card paisa-modal-card">
    <div class="modal-header">
      <div class="modal-header-info">
        <div class="modal-icon paisa-detail-modal-icon icon-recv">
          <iconify-icon icon="lucide:receipt"></iconify-icon>
        </div>
        <div>
          <h3 id="paisaDetailTitle" class="modal-title">Transaction Details</h3>
          <p class="modal-subtitle">Full transaction record &amp; ledger breakdown</p>
        </div>
      </div>
      <button
        type="button"
        class="modal-close-btn"
        onclick="closePaisaModal('paisaDetailModal')"
        aria-label="Close"
        title="Close"
      >
        <iconify-icon icon="lucide:x"></iconify-icon>
      </button>
    </div>
    <div class="modal-body" id="paisaDetailBody"></div>
    <div class="modal-footer paisa-detail-modal-footer">
      <button
        type="button"
        class="primary-btn paisa-detail-edit-btn"
        id="paisaDetailEditBtn"
        title="Edit Transaction"
      >
        <iconify-icon icon="lucide:pencil"></iconify-icon>
        <span>Edit<span class="paisa-btn-extra-text"> Transaction</span></span>
      </button>
      <button
        type="button"
        class="paisa-modal-delete-btn"
        id="paisaDetailDeleteBtn"
        title="Delete Transaction"
      >
        <iconify-icon icon="lucide:trash-2"></iconify-icon> <span>Delete</span>
      </button>
      <button
        type="button"
        class="paisa-detail-close-btn"
        id="paisaDetailCloseBtn"
        onclick="closePaisaModal('paisaDetailModal')"
        title="Close"
      >
        <iconify-icon icon="lucide:x"></iconify-icon> <span>Close</span>
      </button>
    </div>
  </div>
</div>

<!-- ==============================================================
     MODAL 4: REPORTS & ANALYTICS MODAL
     ============================================================== -->
<div
  id="paisaReportsModal"
  class="modal-overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="paisaReportsTitle"
  onclick="if (event.target === this) closePaisaModal('paisaReportsModal');"
>
  <div class="modal-card paisa-modal-card">
    <div class="modal-header">
      <div class="modal-header-info">
        <div class="modal-icon icon-recv">
          <iconify-icon icon="lucide:pie-chart"></iconify-icon>
        </div>
        <div>
          <h3 id="paisaReportsTitle" class="paisa-modal-title">Finance Reports &amp; Analytics</h3>
          <p id="paisaReportsPeriodSubtitle" class="paisa-modal-subtitle">Monthly Breakdown &amp; P&amp;L</p>
        </div>
      </div>
      <button type="button" class="modal-close-btn" onclick="closePaisaModal('paisaReportsModal')">
        <iconify-icon icon="lucide:x"></iconify-icon>
      </button>
    </div>
    <div class="modal-body" id="paisaReportsContent"></div>
    <div class="modal-footer paisa-modal-footer">
      <button type="button" class="table-view-btn" onclick="closePaisaModal('paisaReportsModal')">Close</button>
      <button type="button" class="primary-btn paisa-btn-emerald" onclick="sharePaisaWhatsAppReport()">
        <iconify-icon icon="lucide:message-circle"></iconify-icon> <span>Share on WhatsApp</span>
      </button>
    </div>
  </div>
</div>

<!-- ==============================================================
     MODAL 5: TRANSFER TO PERSONAL MODAL
     ============================================================== -->
<div
  id="paisaTransferModal"
  class="modal-overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="paisaTransferModalTitle"
  onclick="if (event.target === this) closePaisaModal('paisaTransferModal');"
>
  <div class="modal-card paisa-modal-card">
    <div class="modal-header">
      <div class="modal-header-info">
        <div class="modal-icon icon-recv">
          <iconify-icon icon="lucide:arrow-right-left"></iconify-icon>
        </div>
        <div>
          <h3 id="paisaTransferModalTitle" class="paisa-modal-title">Transfer to Personal</h3>
          <p class="paisa-modal-subtitle">Move surplus from Practice Account to Personal Wallet</p>
        </div>
      </div>
      <button type="button" class="modal-close-btn" onclick="closePaisaModal('paisaTransferModal')">
        <iconify-icon icon="lucide:x"></iconify-icon>
      </button>
    </div>
    <form id="paisaTransferForm" onsubmit="handlePaisaTransferToPersonal(event)">
      <div class="modal-body">
        <div class="paisa-transfer-info-row">
          <span class="paisa-text-muted-sm">Available Practice Balance:</span>
          <span id="paisaTransferAvailableBalance" class="paisa-amount-emerald">₹0</span>
        </div>
        <div class="form-group">
          <label for="paisaTransferAmount" class="paisa-label-brand">Amount to Transfer (₹) *</label>
          <div class="paisa-amount-wrapper paisa-amount-transfer">
            <span class="paisa-currency-prefix">₹</span>
            <input
              type="number"
              id="paisaTransferAmount"
              class="paisa-amount-input"
              step="any"
              min="1"
              placeholder="0"
              required
              inputmode="decimal"
            />
          </div>
        </div>
        <div class="form-group">
          <label for="paisaTransferNote" class="paisa-label-xs">Note (Optional)</label>
          <input
            type="text"
            id="paisaTransferNote"
            placeholder="e.g. Monthly withdrawal, personal draw..."
            class="form-input"
          />
        </div>
        <div class="form-group">
          <label for="paisaTransferDate" class="paisa-label-xs">Date *</label>
          <input type="date" id="paisaTransferDate" required class="form-input" />
        </div>
      </div>
      <div class="modal-footer paisa-modal-footer-compact">
        <button type="submit" class="paisa-full-save-btn paisa-btn-brand-gradient">
          <iconify-icon icon="lucide:arrow-right-left"></iconify-icon> <span>Transfer to Personal</span>
        </button>
      </div>
    </form>
  </div>
</div>

<!-- ==============================================================
     MODAL 6: PERSONAL SPEND MODAL
     ============================================================== -->
<div
  id="paisaPersonalSpendModal"
  class="modal-overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="paisaPersonalSpendModalTitle"
  onclick="if (event.target === this) closePaisaModal('paisaPersonalSpendModal');"
>
  <div class="modal-card paisa-modal-card">
    <div class="modal-header">
      <div class="modal-header-info">
        <div class="modal-icon icon-spend">
          <iconify-icon icon="lucide:wallet"></iconify-icon>
        </div>
        <div>
          <h3 id="paisaPersonalSpendModalTitle" class="paisa-modal-title">Personal Expense</h3>
          <p class="paisa-modal-subtitle">Deducted from Personal Wallet only — Practice Account untouched</p>
        </div>
      </div>
      <button type="button" class="modal-close-btn" onclick="closePaisaModal('paisaPersonalSpendModal')">
        <iconify-icon icon="lucide:x"></iconify-icon>
      </button>
    </div>
    <form id="paisaPersonalSpendForm" onsubmit="handlePaisaPersonalSpend(event)">
      <div class="modal-body">
        <div class="form-group">
          <label for="paisaPersonalSpendAmount" class="paisa-label-brand">Amount Spent (₹) *</label>
          <div class="paisa-amount-wrapper paisa-amount-transfer">
            <span class="paisa-currency-prefix">₹</span>
            <input
              type="number"
              id="paisaPersonalSpendAmount"
              class="paisa-amount-input"
              step="any"
              min="1"
              placeholder="0"
              required
              inputmode="decimal"
            />
          </div>
        </div>
        <div class="form-group">
          <label for="paisaPersonalSpendNote" class="paisa-label-sm">What was this for? *</label>
          <input
            type="text"
            id="paisaPersonalSpendNote"
            placeholder="e.g. Groceries, fuel, restaurant, medicine..."
            required
            class="form-input"
          />
        </div>
        <div class="form-group">
          <label for="paisaPersonalSpendCategory" class="paisa-label-xs">Category</label>
          <select id="paisaPersonalSpendCategory" class="form-input">
            <option value="groceries">Groceries &amp; Food</option>
            <option value="fuel">Fuel &amp; Travel</option>
            <option value="bills">Bills &amp; Utilities</option>
            <option value="medical">Medical &amp; Health</option>
            <option value="shopping">Shopping &amp; Personal</option>
            <option value="family">Family &amp; Home</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div class="form-group">
          <label for="paisaPersonalSpendDate" class="paisa-label-xs">Date *</label>
          <input type="date" id="paisaPersonalSpendDate" required class="form-input" />
        </div>
      </div>
      <div class="modal-footer paisa-modal-footer-compact">
        <button type="submit" class="paisa-full-save-btn paisa-btn-brand-gradient">
          <iconify-icon icon="lucide:minus"></iconify-icon> <span>Save Personal Expense</span>
        </button>
      </div>
    </form>
  </div>
</div>

<!-- Paisa Undo Toast Notification -->
<div id="paisaToast" class="paisa-toast hidden" aria-live="polite"></div>

`;

// ==============================================================================
// PAISA (EARNING & EXPENSE MANAGER) SUBSYSTEM
// Advocate Personal Finance, Virtual Account & Case/Task Reconciliation
// ==============================================================================

var allAccountRecords = window.allAccountRecords || [];
window.allAccountRecords = allAccountRecords;
var allPaisaTransactions = [];
var paisaSelectedMonth = 'current';
var paisaSelectedPeriod = 'month'; // 'today' | 'yesterday' | 'week' | 'month' | 'all'
var paisaPersonalSelectedPeriod = 'month';
var paisaDeletedItem = null;
var paisaUndoTimer = null;
var paisaSmartSuggestionsCache = [];
var paisaSmartActiveIndex = -1;
var paisaActiveSuggestionFlow = null;

// Personal Account wallet state
var allPersonalTransactions = []; // { id, type: 'transfer_in'|'personal_spent', amount, note, category, date, created_at }
var paisaTxnFilter = 'all'; // 'all' | 'business' | 'personal'

var DEFAULT_PAISA_VENDORS = {
  ajay: { name: 'Ajay', rate: 11 },
  zameer: { name: 'Zameer', rate: 12 }
};

function getPaisaVendors() {
  try {
    const raw = safeStorage.get('paisa_vendors');
    if (raw) {
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (parsed && typeof parsed === 'object') return Object.assign({}, DEFAULT_PAISA_VENDORS, parsed);
    }
  } catch (e) {}
  return Object.assign({}, DEFAULT_PAISA_VENDORS);
}

function savePaisaVendors(vendors) {
  try {
    safeStorage.set('paisa_vendors', JSON.stringify(vendors));
  } catch (e) {}
}

function normalizePaisaDate(rawDate) {
  if (!rawDate) return (typeof getTodayDateString === 'function') ? getTodayDateString() : new Date().toISOString().split('T')[0];
  const str = String(rawDate).trim();
  // If DD/MM/YYYY or DD-MM-YYYY
  if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}/.test(str)) {
    const parts = str.split(/[\/\-]/);
    const day = parts[0].padStart(2, '0');
    const month = parts[1].padStart(2, '0');
    const year = parts[2];
    return `${year}-${month}-${day}`;
  }
  // If ISO YYYY-MM-DD...
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return str.slice(0, 10);
  }
  return str.slice(0, 10);
}

function reconcilePersonalTransactions() {
  if (!Array.isArray(allPersonalTransactions)) {
    allPersonalTransactions = [];
  }

  // 1. Normalize dates on existing personal transactions
  allPersonalTransactions.forEach(pt => {
    pt.date = normalizePaisaDate(pt.date || pt.txn_date || (pt.created_at ? pt.created_at.slice(0, 10) : ''));
  });

  const existingPersonalIds = new Set(allPersonalTransactions.map(t => String(t.id)));

  // 2. Synthesize matching 'transfer_in' for every 'transfer_to_personal' in allPaisaTransactions
  (allPaisaTransactions || []).forEach(vt => {
    const isTransfer = vt.type === 'transfer_to_personal' || 
                       (vt.type === 'transfer' && (String(vt.client_payee || '').toLowerCase().includes('personal') || String(vt.note || '').toLowerCase().includes('personal'))) ||
                       String(vt.note || '').toLowerCase().includes('transfer to personal');
    if (!isTransfer) return;

    const matchingId = `personal_in_${vt.id}`;
    const alreadyExists = existingPersonalIds.has(String(vt.id)) ||
                          existingPersonalIds.has(matchingId) ||
                          allPersonalTransactions.some(pt => 
                            pt.type === 'transfer_in' && 
                            Math.abs(parseFloat(pt.amount) - parseFloat(vt.amount)) < 0.01 && 
                            normalizePaisaDate(pt.date) === normalizePaisaDate(vt.date)
                          );
    if (!alreadyExists) {
      const synthesizedTx = {
        id: matchingId,
        type: 'transfer_in',
        amount: parseFloat(vt.amount) || 0,
        note: vt.note || 'Transfer from Virtual Account',
        category: '',
        date: normalizePaisaDate(vt.date || (vt.created_at ? vt.created_at.slice(0, 10) : '')),
        created_at: vt.created_at || new Date().toISOString()
      };
      allPersonalTransactions.push(synthesizedTx);
      existingPersonalIds.add(matchingId);
    }
  });

  // 3. Sort by date descending
  allPersonalTransactions.sort((a, b) => {
    const dateCmp = (b.date || '').localeCompare(a.date || '');
    if (dateCmp !== 0) return dateCmp;
    return (b.created_at || '').localeCompare(a.created_at || '');
  });
}

var isPaisaFetching = false;

async function fetchPaisaFromSupabase(isManual = false) {
  if (typeof ensureSupabaseClient === 'function') {
    ensureSupabaseClient();
  }
  if (!supabaseClient) {
    if (isManual && typeof showPaisaToast === 'function') {
      showPaisaToast('⚠️ Database not configured or unreachable');
    }
    return;
  }

  if (isPaisaFetching) return;
  isPaisaFetching = true;

  const syncBtn = document.getElementById('paisaSyncBtn');
  const syncText = document.getElementById('paisaSyncStatusText');
  const cloudBadge = document.getElementById('paisaCloudBadge');

  if (syncBtn) syncBtn.classList.add('spinning');
  if (syncText) syncText.textContent = 'Syncing…';

  try {
    // Concurrently fetch business transactions and personal transactions from Supabase
    const [bRes, pRes] = await Promise.allSettled([
      supabaseClient.from('transactions').select('*').order('txn_date', { ascending: false }),
      supabaseClient.from('personal_transactions').select('*').order('txn_date', { ascending: false })
    ]);

    let loadedBusinessCount = 0;
    let loadedPersonalCount = 0;
    let hasSyncError = false;

    if (bRes.status === 'fulfilled' && bRes.value?.error) {
      console.error('Supabase transactions fetch error:', bRes.value.error);
      hasSyncError = true;
    }
    if (pRes.status === 'fulfilled' && pRes.value?.error) {
      console.error('Supabase personal_transactions fetch error:', pRes.value.error);
      hasSyncError = true;
    }

    // 1. Process Business Transactions
    if (bRes.status === 'fulfilled' && bRes.value && !bRes.value.error && Array.isArray(bRes.value.data)) {
      const remoteTxns = bRes.value.data;
      if (remoteTxns.length > 0) {
        allPaisaTransactions = remoteTxns.map(r => ({
          id: String(r.id),
          type: r.type || 'spent',
          amount: parseFloat(r.amount) || 0,
          client_payee: r.client_payee || '',
          case_no: r.case_no || r.case_id || '',
          case_name: r.case_name || '',
          task_id: r.task_id || '',
          task_title: r.task_title || '',
          category: r.category || 'other',
          ticket_details: r.ticket_details || null,
          payment_mode: (r.mode === 'online' || r.payment_mode === 'Online') ? 'Online' : 'Cash',
          date: normalizePaisaDate(r.txn_date || r.date || (r.created_at ? r.created_at.slice(0, 10) : getTodayDateString())),
          note: r.note || '',
          created_at: r.created_at || new Date().toISOString()
        }));
        loadedBusinessCount = allPaisaTransactions.length;
        savePaisaTransactions(false);
      } else {
        allPaisaTransactions = [];
        loadedBusinessCount = 0;
        savePaisaTransactions(false);
      }
    }

    // 2. Process Personal Wallet Transactions
    if (pRes.status === 'fulfilled' && pRes.value && !pRes.value.error && Array.isArray(pRes.value.data)) {
      const remotePersonal = pRes.value.data;
      if (remotePersonal.length > 0) {
        const remoteMapped = remotePersonal.map(p => ({
          id: String(p.id),
          type: p.type || 'personal_spent',
          amount: parseFloat(p.amount) || 0,
          note: p.note || '',
          category: p.category || '',
          date: normalizePaisaDate(p.txn_date || p.date || (p.created_at ? p.created_at.slice(0, 10) : getTodayDateString())),
          created_at: p.created_at || new Date().toISOString()
        }));
        const existingIds = new Set(remoteMapped.map(m => m.id));
        const localUnsynced = (allPersonalTransactions || []).filter(loc => 
          loc.id && (loc.id.startsWith('personal_spent_') || loc.id.startsWith('personal_in_')) && !existingIds.has(loc.id)
        );
        allPersonalTransactions = [...remoteMapped, ...localUnsynced];
        loadedPersonalCount = allPersonalTransactions.length;
      }
    }

    reconcilePersonalTransactions();
    savePersonalData(false);

    updatePaisaBadge();

    // Re-render active UI
    if (currentActiveTabId === 'paisa') {
      renderPaisaTab();
      renderPersonalAccountCard();
      renderPersonalTransactionsFeed();
    }

    const totalLoaded = loadedBusinessCount + loadedPersonalCount;
    if (cloudBadge) {
      if (hasSyncError) {
        cloudBadge.innerHTML = `<span class="dot"></span> Database Error (Check RLS)`;
        cloudBadge.className = 'paisa-cloud-badge offline';
      } else {
        cloudBadge.innerHTML = `<span class="dot"></span> Database Synced (${totalLoaded})`;
        cloudBadge.className = 'paisa-cloud-badge connected';
      }
    }

    if (isManual && typeof showPaisaToast === 'function') {
      if (hasSyncError) {
        showPaisaToast('⚠️ Supabase error: Check permissions / RLS on transactions table');
      } else {
        showPaisaToast(`✓ Fetched ${totalLoaded} transactions from database`);
      }
    }
  } catch (err) {
    console.error('fetchPaisaFromSupabase error:', err);
    if (cloudBadge) {
      cloudBadge.innerHTML = `<span class="dot"></span> Offline Cache (${allPaisaTransactions.length})`;
      cloudBadge.className = 'paisa-cloud-badge offline';
    }
    if (isManual && typeof showPaisaToast === 'function') {
      showPaisaToast('⚠️ Sync error, using local data');
    }
  } finally {
    isPaisaFetching = false;
    if (syncBtn) syncBtn.classList.remove('spinning');
    if (syncText) syncText.textContent = 'Sync';
  }
}

if (typeof fetchPaisaFromSupabase !== 'undefined') window.fetchPaisaFromSupabase = fetchPaisaFromSupabase;

function loadPaisaFromStorage() {
  try {
    const raw = safeStorage.get('paisa_transactions');
    if (raw) {
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (Array.isArray(parsed)) {
        allPaisaTransactions = parsed;
        return;
      }
    }
  } catch (e) {
    allPaisaTransactions = [];
  }
  allPaisaTransactions = [];
  safeStorage.set('paisa_transactions', JSON.stringify([]));
}

function savePaisaTransactions(updateUi = true) {
  try {
    safeStorage.set('paisa_transactions', JSON.stringify(allPaisaTransactions));
  } catch (e) {
    console.error('Failed to save paisa_transactions to storage:', e);
  }
  updatePaisaBadge();
  if (updateUi && currentActiveTabId === 'paisa') {
    renderPaisaTab();
  }
}

function formatPaisaAmount(num) {
  const val = parseFloat(num) || 0;
  return Math.round(val).toLocaleString('en-IN');
}

function updatePaisaBadge() {
  const badge = document.getElementById('paisaNavBadge');
  if (!badge) return;
  const count = allPaisaTransactions.length;
  if (count > 0) {
    badge.textContent = count > 99 ? '99+' : count;
    badge.classList.remove('hidden');
  } else {
    badge.textContent = '0';
  }
}

function getPaisaDateRangeFilter(periodKey) {
  const todayStr = (typeof getTodayDateString === 'function') ? getTodayDateString() : ((typeof window !== 'undefined' && typeof window.getTodayDateString === 'function') ? window.getTodayDateString() : new Date().toISOString().split('T')[0]);
  const yestDate = new Date();
  yestDate.setDate(yestDate.getDate() - 1);
  const yesterdayStr = `${yestDate.getFullYear()}-${String(yestDate.getMonth() + 1).padStart(2, '0')}-${String(yestDate.getDate()).padStart(2, '0')}`;
  
  const weekAgoDate = new Date();
  weekAgoDate.setDate(weekAgoDate.getDate() - 6);
  const weekAgoStr = `${weekAgoDate.getFullYear()}-${String(weekAgoDate.getMonth() + 1).padStart(2, '0')}-${String(weekAgoDate.getDate()).padStart(2, '0')}`;
  
  const currentMonthKey = todayStr.slice(0, 7);

  return function(txn) {
    if (!txn) return false;
    const d = normalizePaisaDate(txn.date || txn.txn_date || (txn.created_at ? txn.created_at.slice(0, 10) : todayStr));
    if (!periodKey || periodKey === 'all') {
      return true;
    } else if (periodKey === 'month' || periodKey === 'monthly' || periodKey === 'current') {
      return d.startsWith(currentMonthKey);
    } else if (periodKey === 'today') {
      return d === todayStr;
    } else if (periodKey === 'yesterday') {
      return d === yesterdayStr;
    } else if (periodKey.startsWith('date:')) {
      const targetDate = periodKey.slice(5);
      return d === targetDate;
    } else if (periodKey.length === 10 && periodKey.includes('-')) {
      return d === periodKey;
    } else if (periodKey === 'week' || periodKey === 'weekly') {
      return d >= weekAgoStr && d <= todayStr;
    } else if (periodKey.length === 7) {
      return d.startsWith(periodKey);
    }
    return d.startsWith(currentMonthKey);
  };
}

function getPaisaPeriodLabel(periodKey) {
  const todayStr = (typeof getTodayDateString === 'function') ? getTodayDateString() : ((typeof window !== 'undefined' && typeof window.getTodayDateString === 'function') ? window.getTodayDateString() : new Date().toISOString().split('T')[0]);
  const yestDate = new Date();
  yestDate.setDate(yestDate.getDate() - 1);
  const yesterdayStr = `${yestDate.getFullYear()}-${String(yestDate.getMonth() + 1).padStart(2, '0')}-${String(yestDate.getDate()).padStart(2, '0')}`;

  if (!periodKey || periodKey === 'month' || periodKey === 'monthly' || periodKey === 'current') {
    try {
      const [y, m] = todayStr.slice(0, 7).split('-');
      const d = new Date(parseInt(y), parseInt(m) - 1, 1);
      return `This Month (${d.toLocaleString('en-IN', { month: 'short', year: 'numeric' })})`;
    } catch (e) {
      return 'This Month';
    }
  }
  if (periodKey === 'today') {
    return `Today (${formatDateDMY(todayStr)})`;
  }
  if (periodKey === 'yesterday') {
    return `Yesterday (${formatDateDMY(yesterdayStr)})`;
  }
  if (periodKey.startsWith('date:')) {
    const dStr = periodKey.slice(5);
    return `${formatDateDMY(dStr)} (Specific Day)`;
  }
  if (periodKey.length === 10 && periodKey.includes('-')) {
    return `${formatDateDMY(periodKey)} (Specific Day)`;
  }
  if (periodKey === 'week' || periodKey === 'weekly') {
    return 'This Week (Last 7 Days)';
  }
  if (periodKey === 'all') {
    return 'All Time';
  }
  if (periodKey && periodKey.length === 7) {
    try {
      const [y, m] = periodKey.split('-');
      const d = new Date(parseInt(y), parseInt(m) - 1, 1);
      return d.toLocaleString('en-IN', { month: 'long', year: 'numeric' });
    } catch (e) { return periodKey; }
  }
  return 'This Month';
}

function populatePaisaMonthFilter() {
  const select = document.getElementById('paisaMonthFilter');
  if (!select) return;

  const currentVal = select.value || paisaSelectedMonth || 'current';
  const monthSet = new Set();
  const currentMonthKey = getTodayDateString().slice(0, 7);
  monthSet.add(currentMonthKey);

  allPaisaTransactions.forEach(t => {
    if (t.date && t.date.length >= 7) {
      monthSet.add(t.date.slice(0, 7));
    }
  });

  const sortedMonths = Array.from(monthSet).sort().reverse();

  let html = `<option value="current"${currentVal === 'current' ? ' selected' : ''}>📆 This Month</option>`;
  html += `<option value="all"${currentVal === 'all' ? ' selected' : ''}>📅 All Time</option>`;

  sortedMonths.forEach(m => {
    const [y, mm] = m.split('-');
    const d = new Date(parseInt(y), parseInt(mm) - 1, 1);
    const label = d.toLocaleString('en-IN', { month: 'short', year: 'numeric' });
    html += `<option value="${m}"${currentVal === m ? ' selected' : ''}>🗓️ ${label}</option>`;
  });

  select.innerHTML = html;
}

function handlePaisaMonthChange(val) {
  paisaSelectedMonth = val;
  if (val === 'current') {
    paisaSelectedPeriod = 'month';
    paisaPersonalSelectedPeriod = 'month';
  } else if (val === 'all') {
    paisaSelectedPeriod = 'all';
    paisaPersonalSelectedPeriod = 'all';
  } else {
    paisaSelectedPeriod = val;
    paisaPersonalSelectedPeriod = val;
  }
  const personalRangeSel = document.getElementById('paisaPersonalTimeRangeSelect');
  if (personalRangeSel) {
    if (paisaPersonalSelectedPeriod === 'month') personalRangeSel.value = 'month';
    else if (paisaPersonalSelectedPeriod === 'all') personalRangeSel.value = 'all';
  }
  renderPaisaTab();
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();
  if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
    updatePaisaPersonalActiveFiltersUI();
  }
}

function syncPaisaTimeRangeDropdownsUI() {
  const periodVal = (paisaSelectedPeriod === 'current') ? 'month' : (paisaSelectedPeriod && paisaSelectedPeriod.startsWith('date:') ? 'custom_date' : (paisaSelectedPeriod || 'month'));

  const virtualSelect = document.getElementById('paisaTimeRangeSelect');
  const personalSelect = document.getElementById('paisaPersonalTimeRangeSelect');
  const virtualLabel = document.getElementById('paisaTimeRangeLabel');
  const personalLabel = document.getElementById('paisaPersonalTimeRangeLabel');

  if (virtualSelect) {
    virtualSelect.value = periodVal;
    const optIdx = Array.from(virtualSelect.options).findIndex(o => o.value === periodVal);
    if (optIdx !== -1) virtualSelect.selectedIndex = optIdx;
    if (virtualLabel && virtualSelect.selectedIndex >= 0 && virtualSelect.options[virtualSelect.selectedIndex]) {
      virtualLabel.textContent = virtualSelect.options[virtualSelect.selectedIndex].textContent;
    }
  }
  if (personalSelect) {
    personalSelect.value = periodVal;
    const optIdx = Array.from(personalSelect.options).findIndex(o => o.value === periodVal);
    if (optIdx !== -1) personalSelect.selectedIndex = optIdx;
    if (personalLabel && personalSelect.selectedIndex >= 0 && personalSelect.options[personalSelect.selectedIndex]) {
      personalLabel.textContent = personalSelect.options[personalSelect.selectedIndex].textContent;
    }
  }

  initPaisaVirtualDropdown();
  const vDrop = document.getElementById('paisaTimeRangeDropdown');
  if (vDrop && typeof vDrop._syncFromSelect === 'function') {
    vDrop._syncFromSelect();
  }

  initPaisaPersonalDropdown();
  const pDrop = document.getElementById('paisaPersonalTimeRangeDropdown');
  if (pDrop && typeof pDrop._syncFromSelect === 'function') {
    pDrop._syncFromSelect();
  }
}

function handlePaisaPeriodChange(val) {
  if (val === 'custom_date') {
    triggerPaisaTableDatePicker('virtual');
    return;
  }
  paisaSelectedPeriod = val || 'month';
  paisaPersonalSelectedPeriod = paisaSelectedPeriod;
  if (typeof window !== 'undefined') {
    window.paisaSelectedPeriod = paisaSelectedPeriod;
    window.paisaPersonalSelectedPeriod = paisaPersonalSelectedPeriod;
  }
  if (val === 'month') paisaSelectedMonth = 'current';
  else if (val === 'all') paisaSelectedMonth = 'all';

  // Clear specific date button text if switching away
  const dateBtnText = document.getElementById('paisaDateFilterBtnText');
  const dateClearBtn = document.getElementById('paisaDateFilterClearBtn');
  const dateInput = document.getElementById('paisaTableDateInput');
  if (dateBtnText) dateBtnText.textContent = 'Specific Day';
  if (dateClearBtn) dateClearBtn.classList.add('hidden');
  if (dateInput) dateInput.value = '';

  const pDateBtnText = document.getElementById('paisaPersonalDateFilterBtnText');
  const pDateClearBtn = document.getElementById('paisaPersonalDateFilterClearBtn');
  const pDateInput = document.getElementById('paisaPersonalTableDateInput');
  if (pDateBtnText) pDateBtnText.textContent = 'Specific Day';
  if (pDateClearBtn) pDateClearBtn.classList.add('hidden');
  if (pDateInput) pDateInput.value = '';

  syncPaisaTimeRangeDropdownsUI();

  renderPaisaTab();
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();
  if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
    updatePaisaPersonalActiveFiltersUI();
  }
}

function handlePaisaPersonalPeriodChange(val) {
  if (val === 'custom_date') {
    triggerPaisaTableDatePicker('personal');
    return;
  }
  paisaPersonalSelectedPeriod = val || 'month';
  paisaSelectedPeriod = paisaPersonalSelectedPeriod;
  if (typeof window !== 'undefined') {
    window.paisaSelectedPeriod = paisaSelectedPeriod;
    window.paisaPersonalSelectedPeriod = paisaPersonalSelectedPeriod;
  }
  if (val === 'month') paisaSelectedMonth = 'current';
  else if (val === 'all') paisaSelectedMonth = 'all';

  const dateBtnText = document.getElementById('paisaPersonalDateFilterBtnText');
  const dateClearBtn = document.getElementById('paisaPersonalDateFilterClearBtn');
  const dateInput = document.getElementById('paisaPersonalTableDateInput');
  if (dateBtnText) dateBtnText.textContent = 'Specific Day';
  if (dateClearBtn) dateClearBtn.classList.add('hidden');
  if (dateInput) dateInput.value = '';

  const vDateBtnText = document.getElementById('paisaDateFilterBtnText');
  const vDateClearBtn = document.getElementById('paisaDateFilterClearBtn');
  const vDateInput = document.getElementById('paisaTableDateInput');
  if (vDateBtnText) vDateBtnText.textContent = 'Specific Day';
  if (vDateClearBtn) vDateClearBtn.classList.add('hidden');
  if (vDateInput) vDateInput.value = '';

  syncPaisaTimeRangeDropdownsUI();

  renderPaisaTab();
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();
  if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
    updatePaisaPersonalActiveFiltersUI();
  }
}

function handlePaisaSpecificDateChange(val) {
  if (!val) {
    clearPaisaDateFilter('virtual');
    return;
  }
  paisaSelectedPeriod = 'date:' + val;
  paisaPersonalSelectedPeriod = 'date:' + val;
  if (typeof window !== 'undefined') {
    window.paisaSelectedPeriod = paisaSelectedPeriod;
    window.paisaPersonalSelectedPeriod = paisaPersonalSelectedPeriod;
  }

  const dateBtnText = document.getElementById('paisaDateFilterBtnText');
  const dateClearBtn = document.getElementById('paisaDateFilterClearBtn');
  const dateInput = document.getElementById('paisaTableDateInput');
  if (dateBtnText) dateBtnText.textContent = formatDateDMY(val);
  if (dateClearBtn) dateClearBtn.classList.remove('hidden');
  if (dateInput) dateInput.value = val;

  const pDateBtnText = document.getElementById('paisaPersonalDateFilterBtnText');
  const pDateClearBtn = document.getElementById('paisaPersonalDateFilterClearBtn');
  const pDateInput = document.getElementById('paisaPersonalTableDateInput');
  if (pDateBtnText) pDateBtnText.textContent = formatDateDMY(val);
  if (pDateClearBtn) pDateClearBtn.classList.remove('hidden');
  if (pDateInput) pDateInput.value = val;

  syncPaisaTimeRangeDropdownsUI();

  renderPaisaTab();
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();
  if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
    updatePaisaPersonalActiveFiltersUI();
  }
}

function handlePaisaPersonalSpecificDateChange(val) {
  handlePaisaSpecificDateChange(val);
}

function triggerPaisaTableDatePicker(accountType = 'virtual') {
  const isPersonal = accountType === 'personal';
  const inputId = isPersonal ? 'paisaPersonalTableDateInput' : 'paisaTableDateInput';
  const btnId = isPersonal ? 'paisaPersonalDateFilterBtn' : 'paisaDateFilterBtn';
  const input = document.getElementById(inputId);
  const btn = document.getElementById(btnId);

  // If custom date picker popup is already open, toggle close it
  const popup = document.getElementById('globalCustomDatePickerPopup');
  if (popup && popup.classList.contains('open') && typeof window.closeGlobalDatePicker === 'function') {
    window.closeGlobalDatePicker();
    return;
  }

  if (typeof window !== 'undefined' && typeof window.openGlobalDatePickerForInput === 'function' && input) {
    window.openGlobalDatePickerForInput(input, btn || input);
    return;
  }

  if (input) {
    input.focus();
    if (typeof input.showPicker === 'function') {
      try { input.showPicker(); } catch (e) {}
    }
  }
}

function handlePaisaTableDateChange(val, accountType = 'virtual') {
  if (accountType === 'personal') {
    handlePaisaPersonalSpecificDateChange(val);
  } else {
    handlePaisaSpecificDateChange(val);
  }
}

function clearPaisaDateFilter(accountType = 'virtual') {
  paisaSelectedPeriod = 'month';
  paisaPersonalSelectedPeriod = 'month';
  if (typeof window !== 'undefined') {
    window.paisaSelectedPeriod = 'month';
    window.paisaPersonalSelectedPeriod = 'month';
  }

  const dateInput = document.getElementById('paisaTableDateInput');
  const dateBtnText = document.getElementById('paisaDateFilterBtnText');
  const dateClearBtn = document.getElementById('paisaDateFilterClearBtn');
  if (dateInput) dateInput.value = '';
  if (dateBtnText) dateBtnText.textContent = 'Specific Day';
  if (dateClearBtn) dateClearBtn.classList.add('hidden');

  const pDateInput = document.getElementById('paisaPersonalTableDateInput');
  const pDateBtnText = document.getElementById('paisaPersonalDateFilterBtnText');
  const pDateClearBtn = document.getElementById('paisaPersonalDateFilterClearBtn');
  if (pDateInput) pDateInput.value = '';
  if (pDateBtnText) pDateBtnText.textContent = 'Specific Day';
  if (pDateClearBtn) pDateClearBtn.classList.add('hidden');

  syncPaisaTimeRangeDropdownsUI();

  renderPaisaTab();
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();
  if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
    updatePaisaPersonalActiveFiltersUI();
  }
}

function renderPaisaTab() {
  portalPaisaOverlaysToBody();
  populatePaisaMonthFilter();

  const filterFn = getPaisaDateRangeFilter(paisaSelectedPeriod);
  const filtered = allPaisaTransactions.filter(filterFn);
  const periodLabel = getPaisaPeriodLabel(paisaSelectedPeriod);

  // Sync range select if element exists
  const rangeSel = document.getElementById('paisaTimeRangeSelect');
  if (rangeSel && rangeSel.value !== paisaSelectedPeriod) {
    rangeSel.value = (paisaSelectedPeriod === 'current') ? 'month' : paisaSelectedPeriod;
  }

  // 1. Math calculations — deduct transfer_to_personal from virtual net balance
  let totalReceived = 0;
  let totalSpent = 0;
  let totalTransferred = 0;

  filtered.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'received') totalReceived += amt;
    else if (t.type === 'spent') totalSpent += amt;
    else if (t.type === 'transfer_to_personal') totalTransferred += amt;
  });

  const netBalance = totalReceived - totalSpent - totalTransferred;

  // 2. Hero Card UI
  const periodBadge = document.getElementById('paisaPeriodBadge');
  const totalRecvEl = document.getElementById('paisaTotalReceived');
  const totalSpentEl = document.getElementById('paisaTotalSpent');
  const netBalEl = document.getElementById('paisaNetBalance');
  const statsPeriodEl = document.getElementById('paisaStatsPeriodText');

  if (periodBadge) periodBadge.textContent = periodLabel;
  if (statsPeriodEl) statsPeriodEl.textContent = `(${periodLabel.toLowerCase()})`;
  if (totalRecvEl) totalRecvEl.textContent = `₹${formatPaisaAmount(totalReceived)}`;
  if (totalSpentEl) totalSpentEl.textContent = `₹${formatPaisaAmount(totalSpent)}`;
  const spentHintEl = document.getElementById('paisaSpentCategoryHint');
  if (spentHintEl) {
    if (totalTransferred > 0) {
      spentHintEl.innerHTML = `<iconify-icon icon="lucide:briefcase"></iconify-icon> Office: ₹${formatPaisaAmount(totalSpent)} • <iconify-icon icon="lucide:wallet"></iconify-icon> Transfer: ₹${formatPaisaAmount(totalTransferred)}`;
    } else {
      spentHintEl.innerHTML = `<iconify-icon icon="lucide:briefcase"></iconify-icon> Court &amp; Office`;
    }
  }
  if (netBalEl) {
    netBalEl.textContent = `${netBalance < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(netBalance))}`;
    netBalEl.classList.toggle('negative', netBalance < 0);
  }

  // 2b. Online / Cash split
  updatePaisaOnlineCashStats(filtered);

  // 2c. Render Virtual Card Mini Graph
  renderPaisaVirtualGraph(filtered);
  initPaisaVirtualDropdown();
  const vDrop = document.getElementById('paisaTimeRangeDropdown');
  if (vDrop && typeof vDrop._syncFromSelect === 'function') vDrop._syncFromSelect();
  const vLabel = document.getElementById('paisaTimeRangeLabel');
  if (vLabel && rangeSel && rangeSel.selectedIndex >= 0 && rangeSel.options[rangeSel.selectedIndex]) {
    vLabel.textContent = rangeSel.options[rangeSel.selectedIndex].textContent;
  }
  renderVirtualCashflowPulse(filtered);

  // 2d. Personal Account card & feed
  reconcilePersonalTransactions();
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();

  // 3. Quick Stats: By Category
  renderPaisaCategoryStats(filtered);

  // 4. Quick Stats: By Case (Top 3)
  renderPaisaCaseStats(filtered);

  // 5. Quick Stats: By Vendor (Tickets)
  renderPaisaVendorStats(filtered);

  // 6. Recent Transactions Feed (respects active filter & period)
  renderPaisaTransactionsFeed(getFilteredPaisaTxns(filtered));

  // 7. Update Pattern B Active Filters & Badges
  if (typeof updatePaisaActiveFiltersUI === 'function') {
    updatePaisaActiveFiltersUI();
  }
}

function renderPaisaVirtualGraph(filtered) {
  const container = document.getElementById('paisaVirtualGraphContainer');
  if (!container) return;

  let totalRecv = 0;
  let totalSpent = 0;
  let totalTrans = 0;

  filtered.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'received') totalRecv += amt;
    else if (t.type === 'spent') totalSpent += amt;
    else if (t.type === 'transfer_to_personal') totalTrans += amt;
  });

  const totalOutflow = totalSpent + totalTrans;
  const totalVolume = totalRecv + totalOutflow;
  const inPct = totalVolume > 0 ? Math.round((totalRecv / totalVolume) * 100) : 50;
  const outPct = totalVolume > 0 ? (100 - inPct) : 50;

  // 7-day daily activity
  const dayBars = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const dayLabel = i === 0 ? 'Today' : (i === 1 ? 'Yest' : d.toLocaleDateString('en-IN', { weekday: 'narrow' }));

    let dayIn = 0;
    let dayOut = 0;
    (allPaisaTransactions || []).forEach(t => {
      if (t.date === dateStr) {
        const amt = parseFloat(t.amount) || 0;
        if (t.type === 'received') dayIn += amt;
        else if (t.type === 'spent' || t.type === 'transfer_to_personal') dayOut += amt;
      }
    });
    dayBars.push({ dateStr, dayLabel, dayIn, dayOut });
  }

  const maxVal = Math.max(...dayBars.map(b => Math.max(b.dayIn, b.dayOut)), 500);

  let barsHtml = '';
  dayBars.forEach(b => {
    const inH = Math.max(Math.round((b.dayIn / maxVal) * 32), b.dayIn > 0 ? 4 : 2);
    const outH = Math.max(Math.round((b.dayOut / maxVal) * 32), b.dayOut > 0 ? 4 : 2);
    const title = `${b.dateStr}: +₹${formatPaisaAmount(b.dayIn)} | −₹${formatPaisaAmount(b.dayOut)}`;

    barsHtml += `
      <div class="paisa-chart-col" title="${escapeHtml(title)}">
        <div class="paisa-chart-bars-wrap">
          <div class="paisa-mini-bar bar-in ${b.dayIn > 0 ? 'has-val' : ''}"  style="height: ${inH}px;"></div>
          <div class="paisa-mini-bar bar-out ${b.dayOut > 0 ? 'has-val' : ''}"  style="height: ${outH}px;"></div>
        </div>
        <span class="paisa-chart-day-lbl">${b.dayLabel}</span>
      </div>
    `;
  });

  const netHintEl = document.getElementById('paisaNetMarginHint');
  if (netHintEl) {
    if (totalRecv > 0) {
      const margin = Math.round(((totalRecv - totalOutflow) / totalRecv) * 100);
      netHintEl.textContent = `${margin >= 0 ? '+' : ''}${margin}% retention margin`;
    } else {
      netHintEl.textContent = 'Cashflow surplus';
    }
  }

  container.innerHTML = `
    <div class="paisa-graph-header">
      <span class="paisa-graph-title"><iconify-icon icon="lucide:line-chart"></iconify-icon> 7-DAY CASHFLOW &amp; VOLUME RATIO</span>
      <div class="paisa-graph-legends">
        <span class="legend-in"><span class="legend-dot"></span> In ${inPct}% (₹${formatPaisaAmount(totalRecv)})</span>
        <span class="legend-out"><span class="legend-dot"></span> Out ${outPct}% (₹${formatPaisaAmount(totalOutflow)})</span>
      </div>
    </div>
    <div class="paisa-ratio-track">
      <div class="paisa-ratio-fill fill-in"  style="width: ${totalVolume > 0 ? inPct : 50}%;"></div>
      <div class="paisa-ratio-fill fill-out"  style="width: ${totalVolume > 0 ? outPct : 50}%;"></div>
    </div>
    <div class="paisa-sparkline-row">
      ${barsHtml}
    </div>
  `;
}

function renderPaisaCategoryStats(filteredTransactions) {
  const container = document.getElementById('paisaCategoryChips');
  if (!container) return;

  const catTotals = {
    ticket: 0,
    travel: 0,
    court: 0,
    food: 0,
    print: 0,
    other: 0
  };

  filteredTransactions.forEach(t => {
    if (t.type === 'spent') {
      const cat = (t.category || 'other').toLowerCase();
      if (catTotals[cat] !== undefined) {
        catTotals[cat] += (parseFloat(t.amount) || 0);
      } else {
        catTotals.other += (parseFloat(t.amount) || 0);
      }
    }
  });

  const meta = [
    { id: 'ticket', icon: '🎫', label: 'Ticket' },
    { id: 'travel', icon: '⛽', label: 'Travel' },
    { id: 'court', icon: '📄', label: 'Court' },
    { id: 'food', icon: '☕', label: 'Food' },
    { id: 'print', icon: '🖨️', label: 'Print' },
    { id: 'other', icon: '📦', label: 'Other' }
  ];

  let html = '';
  meta.forEach(item => {
    const amt = catTotals[item.id] || 0;
    html += `
      <div class="paisa-stat-chip">
        <span class="chip-icon">${item.icon}</span>
        <span class="chip-name">${item.label}</span>
        <span class="chip-amt">₹${formatPaisaAmount(amt)}</span>
      </div>
    `;
  });
  container.innerHTML = html;
}

function renderPaisaCaseStats(filteredTransactions) {
  const container = document.getElementById('paisaTopCasesList');
  if (!container) return;

  const caseMap = {};
  filteredTransactions.forEach(t => {
    if (t.case_no) {
      if (!caseMap[t.case_no]) {
        caseMap[t.case_no] = {
          caseNo: t.case_no,
          caseName: t.case_name || t.case_no,
          received: 0,
          spent: 0
        };
      }
      const amt = parseFloat(t.amount) || 0;
      if (t.type === 'received') caseMap[t.case_no].received += amt;
      else if (t.type === 'spent') caseMap[t.case_no].spent += amt;
    }
  });

  const list = Object.values(caseMap);
  if (list.length === 0) {
    container.innerHTML = `<div>No case-linked transactions for this period</div>`;
    return;
  }

  list.sort((a, b) => (b.received + b.spent) - (a.received + a.spent));
  const top3 = list.slice(0, 3);

  let html = '';
  top3.forEach(c => {
    const net = c.received - c.spent;
    html += `
      <div class="paisa-case-stat-item">
        <div class="case-meta">
          <span class="case-no">${escapeHtml(c.caseNo)}</span>
          <span class="case-name">${escapeHtml(c.caseName)}</span>
        </div>
        <div class="case-figures">
          <span class="c-rec">+₹${formatPaisaAmount(c.received)}</span>
          <span class="c-sep">/</span>
          <span class="c-sp">−₹${formatPaisaAmount(c.spent)}</span>
          <span class="c-net ${net < 0 ? 'neg' : 'pos'}">(Net: ${net < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(net))})</span>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

function renderPaisaVendorStats(filteredTransactions) {
  const container = document.getElementById('paisaVendorStatsRow');
  if (!container) return;

  let ajayCount = 0;
  let ajaySpent = 0;
  let zameerCount = 0;
  let zameerSpent = 0;

  filteredTransactions.forEach(t => {
    if (t.type === 'spent' && t.category === 'ticket') {
      const v = (t.ticket_details?.vendor || '').toLowerCase();
      const amt = parseFloat(t.amount) || 0;
      const qty = parseInt(t.ticket_details?.qty) || (v === 'ajay' ? Math.round(amt / 11) : (v === 'zameer' ? Math.round(amt / 12) : 1));
      if (v === 'zameer' || (t.client_payee || '').toLowerCase().includes('zameer')) {
        zameerCount += qty;
        zameerSpent += amt;
      } else {
        ajayCount += qty;
        ajaySpent += amt;
      }
    }
  });

  container.innerHTML = `
    <div class="paisa-vendor-card">
      <div class="vendor-header">
        <span class="vendor-badge">Vendor</span>
        <span class="vendor-name">Ajay</span>
        <span class="vendor-rate">@₹11</span>
      </div>
      <div class="vendor-body">
        <span class="vendor-qty">${ajayCount} tickets</span>
        <span class="vendor-spent">₹${formatPaisaAmount(ajaySpent)}</span>
      </div>
    </div>
    <div class="paisa-vendor-card">
      <div class="vendor-header">
        <span class="vendor-badge">Vendor</span>
        <span class="vendor-name">Zameer</span>
        <span class="vendor-rate">@₹12</span>
      </div>
      <div class="vendor-body">
        <span class="vendor-qty">${zameerCount} tickets</span>
        <span class="vendor-spent">₹${formatPaisaAmount(zameerSpent)}</span>
      </div>
    </div>
  `;
}


function togglePaisaDateGroup(headerEl) {
  if (!headerEl) return;
  const groupBlock = headerEl.closest('.paisa-date-group-block');
  if (!groupBlock) return;
  const content = groupBlock.querySelector('.table-content');
  const chevron = headerEl.querySelector('.chevron');
  if (!content) return;
  const isOpen = content.classList.contains('open');
  if (isOpen) {
    content.classList.remove('open');
    groupBlock.classList.add('collapsed');
    headerEl.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.style.transform = 'rotate(-90deg)';
  } else {
    content.classList.add('open');
    groupBlock.classList.remove('collapsed');
    headerEl.setAttribute('aria-expanded', 'true');
    if (chevron) chevron.style.transform = 'rotate(0deg)';
  }
}
if (typeof window !== 'undefined') {
  window.togglePaisaDateGroup = togglePaisaDateGroup;
}

function toggleAllPaisaDateAccordions(scope = 'virtual') {
  const containerId = scope === 'personal' ? 'paisaPersonalTransactionsFeed' : 'paisaTransactionsFeed';
  const container = document.getElementById(containerId);
  if (!container) return;
  const blocks = container.querySelectorAll('.paisa-date-group-block');
  if (!blocks || blocks.length === 0) return;

  const hasCollapsed = Array.from(blocks).some(b => b.classList.contains('collapsed'));
  blocks.forEach(block => {
    const content = block.querySelector('.table-content');
    const chevron = block.querySelector('.chevron');
    const header = block.querySelector('.paisa-date-group-header');
    if (hasCollapsed) {
      block.classList.remove('collapsed');
      if (content) content.classList.add('open');
      if (header) header.setAttribute('aria-expanded', 'true');
      if (chevron) chevron.style.transform = 'rotate(0deg)';
    } else {
      block.classList.add('collapsed');
      if (content) content.classList.remove('open');
      if (header) header.setAttribute('aria-expanded', 'false');
      if (chevron) chevron.style.transform = 'rotate(-90deg)';
    }
  });
}
if (typeof window !== 'undefined') {
  window.toggleAllPaisaDateAccordions = toggleAllPaisaDateAccordions;
}

function togglePaisaPulseCard(headerEl) {
  if (!headerEl) return;
  const card = headerEl.closest('.paisa-pulse-card');
  if (!card) return;
  const isCollapsed = card.classList.toggle('collapsed');
  headerEl.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
}
if (typeof window !== 'undefined') {
  window.togglePaisaPulseCard = togglePaisaPulseCard;
}

function renderPaisaTransactionsFeed(transactions) {
  const container = document.getElementById('paisaTransactionsFeed');
  const badge = document.getElementById('paisaTxnCountBadge');
  if (!container) return;

  // Calculate and update Live Filter Totals Strip (Total Earning, Total Expense, Remaining Balance)
  let totalEarning = 0;
  let totalExpense = 0;
  (transactions || []).forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'received') {
      totalEarning += amt;
    } else if (t.type === 'spent' || t.type === 'transfer_to_personal') {
      totalExpense += amt;
    }
  });
  const remainingBalance = totalEarning - totalExpense;

  const earnEl = document.getElementById('paisaFilteredEarningVal');
  const expEl = document.getElementById('paisaFilteredExpenseVal');
  const balEl = document.getElementById('paisaFilteredBalanceVal');
  if (earnEl) earnEl.textContent = `+₹${formatPaisaAmount(totalEarning)}`;
  if (expEl) expEl.textContent = `−₹${formatPaisaAmount(totalExpense)}`;
  if (balEl) {
    balEl.textContent = `${remainingBalance < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(remainingBalance))}`;
    balEl.classList.toggle('is-negative', remainingBalance < 0); balEl.classList.toggle('is-positive', remainingBalance >= 0);
  }

  if (!transactions || transactions.length === 0) {
    container.innerHTML = `
      <div class="paisa-empty-feed">
        <div><iconify-icon icon="lucide:banknote"></iconify-icon></div>
        <div>No transactions recorded for this period</div>
        <div>Start tracking your earnings and court expenses in one tap.</div>
        <div>
          <button type="button" class="paisa-btn-receive" onclick="openPaisaReceivedModal()">+ Received</button>
          <button type="button" class="paisa-btn-spend" onclick="openPaisaSpendModal()">− Spent</button>
        </div>
      </div>
    `;
    if (badge) badge.textContent = '0';
    return;
  }

  const sorted = transactions.slice().sort((a, b) => {
    const dateCmp = (b.date || '').localeCompare(a.date || '');
    if (dateCmp !== 0) return dateCmp;
    return (b.created_at || '').localeCompare(a.created_at || '');
  });

  const displayList = sorted.slice(0, 35);
  if (badge) badge.textContent = transactions.length;

  const todayStr = getTodayDateString();
  const yestDate = new Date();
  yestDate.setDate(yestDate.getDate() - 1);
  const yesterdayStr = `${yestDate.getFullYear()}-${String(yestDate.getMonth() + 1).padStart(2, '0')}-${String(yestDate.getDate()).padStart(2, '0')}`;

  const groups = {};
  displayList.forEach(t => {
    const d = t.date || todayStr;
    if (!groups[d]) groups[d] = [];
    groups[d].push(t);
  });

  let html = '';
  const dateKeys = Object.keys(groups).sort().reverse();

  dateKeys.forEach((dateKey, idx) => {
    const isExpanded = idx === 0;
    let headerLabel = dateKey;
    if (dateKey === todayStr) {
      headerLabel = 'Today';
    } else if (dateKey === yesterdayStr) {
      headerLabel = 'Yesterday';
    } else {
      try {
        const [y, m, day] = dateKey.split('-');
        const parsedD = new Date(parseInt(y), parseInt(m) - 1, parseInt(day));
        headerLabel = parsedD.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      } catch (e) {
        headerLabel = dateKey;
      }
    }

    let dailyRecv = 0;
    let dailySpent = 0;
    groups[dateKey].forEach(t => {
      const amt = parseFloat(t.amount) || 0;
      if (t.type === 'received') {
        dailyRecv += amt;
      } else if (t.type === 'spent' || t.type === 'transfer_to_personal') {
        dailySpent += amt;
      }
    });

    let summaryHtml = '';
    if (dailyRecv > 0 || dailySpent > 0) {
      const parts = [];
      if (dailyRecv > 0) {
        parts.push(`<span class="paisa-daily-pill pill-earning"><iconify-icon icon="lucide:trending-up"></iconify-icon> +₹${formatPaisaAmount(dailyRecv)}</span>`);
      }
      if (dailySpent > 0) {
        parts.push(`<span class="paisa-daily-pill pill-expense"><iconify-icon icon="lucide:trending-down"></iconify-icon> −₹${formatPaisaAmount(dailySpent)}</span>`);
      }
      summaryHtml = `<div class="paisa-daily-summary">${parts.join('')}</div>`;
    }

    let mobileCardsHtml = '';
    let desktopTableRowsHtml = '';

    groups[dateKey].forEach(t => {
      const isRecv = t.type === 'received';
      const isTransfer = t.type === 'transfer_to_personal';
      const amt = parseFloat(t.amount) || 0;

      let iconHtml = '';
      let pillClass = '';
      let pillSign = '';
      let typeBadge = '';
      let payeeLabel = '';
      let subLine = '';

      const catTag = (t.category || (isRecv ? 'fee' : (isTransfer ? 'other' : 'other'))).toUpperCase();

      if (isRecv) {
        iconHtml = `<div class="paisa-tx-icon tx-icon-recv"><iconify-icon icon="lucide:arrow-down"></iconify-icon></div>`;
        pillClass = 'pill-recv';
        pillSign = '+';
        typeBadge = `<span class="table-type-label type-recv"><iconify-icon icon="lucide:arrow-down"></iconify-icon> Inflow</span>`;
        payeeLabel = escapeHtml(t.client_payee || 'Client');
        const subDetails = [];
        if (t.case_no) subDetails.push(`<iconify-icon icon="lucide:scale"></iconify-icon> ${escapeHtml(t.case_no)}`);
        if (t.note) subDetails.push(escapeHtml(t.note));
        subLine = subDetails.join(' • ') || 'Client Earning';
      } else if (isTransfer) {
        iconHtml = `<div class="paisa-tx-icon tx-icon-transfer"><iconify-icon icon="lucide:arrow-left-right"></iconify-icon></div>`;
        pillClass = 'pill-transfer';
        pillSign = '−';
        typeBadge = `<span class="table-type-label type-transfer"><iconify-icon icon="lucide:arrow-left-right"></iconify-icon> Transfer</span>`;
        payeeLabel = '<iconify-icon icon="lucide:user"></iconify-icon>Transfer to Personal';
        subLine = t.note ? escapeHtml(t.note) : 'Earning';
      } else {
        // spent (business)
        iconHtml = `<div class="paisa-tx-icon tx-icon-spend"><iconify-icon icon="lucide:file-text"></iconify-icon></div>`;
        pillClass = 'pill-spend';
        pillSign = '−';
        typeBadge = `<span class="table-type-label type-spend"><iconify-icon icon="lucide:file-text"></iconify-icon> Expense</span>`;
        payeeLabel = escapeHtml(t.client_payee || 'Expense');
        const subDetails = [];
        if (t.case_no) subDetails.push(`<iconify-icon icon="lucide:scale"></iconify-icon> ${escapeHtml(t.case_no)}`);
        if (t.category && !t.note) subDetails.push(t.category.toUpperCase());
        if (t.note) subDetails.push(escapeHtml(t.note));
        subLine = subDetails.join(' • ') || (t.category ? t.category.toUpperCase() : 'OTHER');
      }

      const modeText = isTransfer ? '—' : escapeHtml(t.payment_mode || 'Cash');
      const clickHandler = `onclick="openPaisaDetailModal('${escapeHtml(t.id)}')"`;

      // 1. Mobile card item (iOS settings list item)
      mobileCardsHtml += `
        <div class="paisa-tx-row" ${clickHandler}>
          ${iconHtml}
          <div class="paisa-tx-info">
            <div class="tx-payee-title">${payeeLabel}</div>
            <div class="tx-sub-meta">${subLine}</div>
          </div>
          <div class="paisa-tx-trailing">
            <div class="tx-amt-text ${isRecv ? 'text-green' : (isTransfer ? 'text-purple' : 'text-red')}">
              ${pillSign}₹${formatPaisaAmount(amt)}
            </div>
            ${isTransfer ? '' : `<span class="tx-mode-text">${modeText}</span>`}
          </div>
        </div>
      `;

      const amtClass = isRecv ? 'amt-recv' : (isTransfer ? 'amt-transfer' : 'amt-spend');

      // 2. Desktop table row (iOS settings clean table row: NO pills/chips)
      desktopTableRowsHtml += `
        <tr class="paisa-table-row ${isTransfer ? 'row-transfer' : (isRecv ? 'row-recv' : 'row-spend')}" ${clickHandler}>
          <td>${typeBadge}</td>
          <td>
            <div class="table-payee-name">${payeeLabel}</div>
            <div class="table-sub-cat">${escapeHtml(catTag)}</div>
          </td>
          <td>
            <div class="table-meta-text">${subLine}</div>
          </td>
          <td class="table-mode-cell">${modeText}</td>
          <td>
            <span class="table-amount ${amtClass}">${pillSign}₹${formatPaisaAmount(amt)}</span>
          </td>
        </tr>
      `;
    });

    const dailyNet = dailyRecv - dailySpent;

    html += `
      <div class="paisa-date-group-block${isExpanded ? '' : ' collapsed'}">
        <!-- iOS Settings Style Section Header / Collapsible Trigger -->
        <div class="paisa-date-group-header" onclick="togglePaisaDateGroup(this)" role="button" aria-expanded="${isExpanded ? 'true' : 'false'}">
          <div class="header-left">
            <iconify-icon icon="lucide:calendar-days"></iconify-icon>
            <span>${headerLabel}</span>
          </div>
          <div class="header-right">
            ${dailyRecv > 0 ? `
              <div class="summary-stat in">
                <iconify-icon icon="lucide:trending-up"></iconify-icon>
                +₹${formatPaisaAmount(dailyRecv)}
              </div>` : ''}
            ${dailySpent > 0 ? `
              <div class="summary-stat out">
                <iconify-icon icon="lucide:trending-down"></iconify-icon>
                −₹${formatPaisaAmount(dailySpent)}
              </div>` : ''}
            <iconify-icon icon="lucide:chevron-down" class="chevron"></iconify-icon>
          </div>
        </div>

        <!-- Collapsible Content (Direct Table & Mobile View without extra wrapper) -->
        <div class="table-content${isExpanded ? ' open' : ''}">
          <div class="table-inner">
            <!-- Mobile View: iOS Settings List + Footer -->
            <div class="paisa-mobile-view-wrap">
              <div class="paisa-tx-cards-mobile">
                ${mobileCardsHtml}
              </div>
              <div class="table-footer">
                <div class="footer-stat">
                  <span class="footer-label">Earning</span>
                  <span class="footer-value green">+₹${formatPaisaAmount(dailyRecv)}</span>
                </div>
                <div class="footer-stat">
                  <span class="footer-label">Expense</span>
                  <span class="footer-value red">−₹${formatPaisaAmount(dailySpent)}</span>
                </div>
                <div class="footer-stat">
                  <span class="footer-label">Remaining</span>
                  <span class="footer-value ${dailyNet >= 0 ? 'green' : 'red'}">
                    ${dailyNet < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(dailyNet))}
                  </span>
                </div>
              </div>
            </div>

            <!-- Desktop View: Collapsible iOS Settings Table with Footer in tfoot -->
            <table class="paisa-desktop-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Party / Payee</th>
                  <th>Case &amp; Notes</th>
                  <th>Mode</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                ${desktopTableRowsHtml}
              </tbody>
              <tfoot>
                <tr class="table-footer-row">
                  <td colspan="5">
                    <div class="table-footer">
                      <div class="footer-stat">
                        <span class="footer-label">Earning</span>
                        <span class="footer-value green">+₹${formatPaisaAmount(dailyRecv)}</span>
                      </div>
                      <div class="footer-stat">
                        <span class="footer-label">Expense</span>
                        <span class="footer-value red">−₹${formatPaisaAmount(dailySpent)}</span>
                      </div>
                      <div class="footer-stat">
                        <span class="footer-label">Remaining</span>
                        <span class="footer-value ${dailyNet >= 0 ? 'green' : 'red'}">
                          ${dailyNet < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(dailyNet))}
                        </span>
                      </div>
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function populatePaisaCaseDropdown(selectId, selectedCaseNo = '') {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  let html = `<option value="">-- No specific case linked --</option>`;
  const sorted = [...(allCaseRecords || [])].sort((a, b) => {
    const noA = a.caseNo || a.criminalCaseNumber || '';
    const noB = b.caseNo || b.criminalCaseNumber || '';
    return String(noB).localeCompare(String(noA), undefined, { numeric: true });
  });

  sorted.forEach(c => {
    const no = c.caseNo || c.criminalCaseNumber || '';
    if (!no) return;
    const title = c.caseName || c.title || `${c.plaintiff || ''} vs ${c.defendant || ''}`.trim() || no;
    const client = (c.clientName && c.clientName !== '—') ? ` • Client: ${c.clientName}` : '';
    const court = c.courtName ? ` • ${c.courtName}` : '';
    const isSel = (String(no) === String(selectedCaseNo)) ? ' selected' : '';
    html += `<option value="${escapeHtml(no)}"${isSel}>${escapeHtml(no)} - ${escapeHtml(title.slice(0, 45))}${escapeHtml(client)}${escapeHtml(court.slice(0, 30))}</option>`;
  });
  sel.innerHTML = html;
}

function populatePaisaTaskDropdown(selectId, selectedTaskId = '') {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  let html = `<option value="">-- No task linked --</option>`;
  const tasks = Array.isArray(window.caseTasks) ? window.caseTasks : [];
  tasks.forEach(t => {
    const id = t.id || '';
    const title = t.taskTitle || t.title || 'Task';
    const cNo = t.caseNo ? ` [${t.caseNo}]` : '';
    const isSel = (String(id) === String(selectedTaskId)) ? ' selected' : '';
    html += `<option value="${escapeHtml(id)}"${isSel}>${escapeHtml(title)}${escapeHtml(cNo)}</option>`;
  });
  sel.innerHTML = html;
}

function setPaisaMode(flow, mode) {
  const hiddenId = flow === 'received' ? 'paisaReceivedMode' : 'paisaSpendMode';
  const hidden = document.getElementById(hiddenId);
  if (hidden) hidden.value = mode;

  const modalId = flow === 'received' ? 'paisaReceivedModal' : 'paisaSpendModal';
  const modal = document.getElementById(modalId);
  if (modal) {
    const radioName = flow === 'received' ? 'paisaReceivedPaymentMode' : 'paisaSpendPaymentMode';
    modal.querySelectorAll(`input[name="${radioName}"]`).forEach(radio => {
      const isMatch = (radio.value || '').toLowerCase() === (mode || '').toLowerCase();
      radio.checked = isMatch;
      const label = radio.closest('.paisa-radio-btn-label');
      if (label) {
        label.classList.toggle('active', isMatch);
      }
    });

    modal.querySelectorAll('.paisa-mode-chip').forEach(btn => {
      btn.classList.toggle('active', (btn.getAttribute('data-mode') || '').toLowerCase() === (mode || '').toLowerCase());
    });
  }
}

function setPaisaSpendCategory(cat) {
  const hidden = document.getElementById('paisaSpendCategory');
  if (hidden) hidden.value = cat;

  const modal = document.getElementById('paisaSpendModal');
  if (modal) {
    modal.querySelectorAll('.paisa-cat-chip, .cat-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cat') === cat);
    });
  }

  const calcBox = document.getElementById('paisaTicketCalcBox');
  const linkSection = document.getElementById('paisaSpendLinkSection');
  const payeeInput = document.getElementById('paisaSpendPayeeName');

  if (cat === 'ticket') {
    if (calcBox) {
      calcBox.style.display = 'flex';
      calcBox.classList.remove('hidden');
    }
    if (linkSection) linkSection.style.display = 'none';
    if (payeeInput && !payeeInput.value.trim()) {
      const vendorSel = document.getElementById('paisaTicketVendor');
      const vName = vendorSel && vendorSel.value === 'zameer' ? 'Zameer' : 'Ajay';
      payeeInput.value = `Court Fee Ticket (${vName})`;
    }
    calculatePaisaTicketTotal();
  } else {
    if (calcBox) {
      calcBox.style.display = 'none';
      calcBox.classList.add('hidden');
    }
    if (linkSection) linkSection.style.display = 'grid';
  }
}

function setPaisaReceivedCategory(cat) {
  const hidden = document.getElementById('paisaReceivedCategory');
  if (hidden) hidden.value = cat;

  const modal = document.getElementById('paisaReceivedModal');
  if (modal) {
    modal.querySelectorAll('.paisa-cat-chip, .cat-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cat') === cat);
    });
  }
}

var PAISA_TICKET_PRICE_TABLE = {
  1: 1.25,
  2: 2.50,
  5: 6.00,
  10: 12.00,
  20: 30.00,
  50: 70.00,
  100: 120.00
};

function getTicketUnitPrice(faceValue) {
  const fv = parseFloat(faceValue);
  if (isNaN(fv) || fv <= 0) return 12.00;
  if (PAISA_TICKET_PRICE_TABLE[fv] !== undefined) {
    return PAISA_TICKET_PRICE_TABLE[fv];
  }
  // From 200 to 1000 price will be +20 for each (e.g. 200 -> 220, 500 -> 520, 1000 -> 1020)
  if (fv >= 200 && fv <= 1000) {
    return fv + 20.00;
  }
  if (fv > 1000) {
    return fv + 20.00;
  }
  if (fv > 100) {
    return fv + 20.00;
  }
  return fv;
}

function setPaisaFaceValue(val) {
  const select = document.getElementById('paisaTicketValue');
  if (select) select.value = String(val);

  const customInput = document.getElementById('paisaCustomFaceValue');
  if (customInput) customInput.value = '';

  const modal = document.getElementById('paisaSpendModal');
  if (modal) {
    modal.querySelectorAll('.paisa-fv-chip').forEach(chip => {
      chip.classList.toggle('active', chip.getAttribute('data-fv') === String(val));
    });
  }

  calculatePaisaTicketTotal();
}

function handlePaisaCustomFaceValue(val) {
  const numVal = parseFloat(val) || 0;
  const modal = document.getElementById('paisaSpendModal');
  if (modal) {
    modal.querySelectorAll('.paisa-fv-chip').forEach(chip => {
      chip.classList.toggle('active', chip.getAttribute('data-fv') === String(numVal));
    });
  }

  const select = document.getElementById('paisaTicketValue');
  if (select && numVal > 0) {
    select.value = String(numVal);
  }

  calculatePaisaTicketTotal();
}

function calculatePaisaTicketTotal() {
  const fvSelect = document.getElementById('paisaTicketValue');
  const customFvInput = document.getElementById('paisaCustomFaceValue');
  const vendorSel = document.getElementById('paisaTicketVendor');
  const qtyInput = document.getElementById('paisaTicketQty');
  const rateHint = document.getElementById('paisaVendorRateHint');
  const amtInput = document.getElementById('paisaSpendAmount');
  const summaryRate = document.getElementById('paisaCalcSummaryRate');
  const summaryTotal = document.getElementById('paisaCalcSummaryTotal');
  const payeeInput = document.getElementById('paisaSpendPayeeName');
  if (!qtyInput) return;

  // Determine face value and unit price based on user-configured ticket rates table
  let fv = 10;
  let unitPrice;
  if (customFvInput && parseFloat(customFvInput.value) > 0) {
    fv = parseFloat(customFvInput.value);
    unitPrice = getTicketUnitPrice(fv);
  } else if (fvSelect && parseFloat(fvSelect.value) > 0) {
    fv = parseFloat(fvSelect.value);
    unitPrice = getTicketUnitPrice(fv);
  } else if (vendorSel) {
    const vendors = (typeof getPaisaVendors === 'function') ? getPaisaVendors() : {};
    const vKey = vendorSel.value || 'ajay';
    unitPrice = vendors[vKey]?.rate || 12.00;
  } else {
    unitPrice = getTicketUnitPrice(10);
  }

  const formattedUnitPrice = (unitPrice % 1 === 0) ? unitPrice.toFixed(0) : unitPrice.toFixed(2);

  if (rateHint) {
    rateHint.textContent = `Price: ₹${formattedUnitPrice}/ticket (FV: ₹${fv})`;
  }
  if (summaryRate) {
    summaryRate.textContent = `₹${formattedUnitPrice} / ticket (Face Value: ₹${fv})`;
  }

  // Auto-sync payee name if it matches default Court Fee Ticket pattern
  const vKey = vendorSel ? (vendorSel.value || 'ajay') : 'ajay';
  const vName = vKey === 'zameer' ? 'Zameer' : (vKey === 'ajay' ? 'Ajay' : vKey);
  if (payeeInput && (payeeInput.value.startsWith('Court Fee Ticket') || !payeeInput.value.trim())) {
    payeeInput.value = `Court Fee Ticket - ₹${fv} (${vName})`;
  }

  const qty = parseInt(qtyInput.value) || 0;
  const rawTotal = qty * unitPrice;
  const total = Math.round(rawTotal * 100) / 100;
  const formattedTotal = (total % 1 === 0) ? total.toLocaleString('en-IN') : total.toFixed(2);

  if (summaryTotal) {
    summaryTotal.textContent = `₹${formattedTotal}`;
  }

  if (qty > 0 && amtInput) {
    amtInput.value = (total % 1 === 0) ? total : total.toFixed(2);
  }
}

function handlePaisaClientInput(val, flow) {
  paisaActiveSuggestionFlow = flow;
  const containerId = flow === 'received' ? 'paisaReceivedSuggestions' : 'paisaSpendSuggestions';
  const badgeId = flow === 'received' ? 'paisaReceivedCaseBadge' : 'paisaSpendCaseBadge';
  const container = document.getElementById(containerId);
  const badge = document.getElementById(badgeId);
  if (!container) return;

  if (!val || val.trim().length < 2) {
    container.classList.add('hidden');
    container.innerHTML = '';
    if (badge) badge.classList.add('hidden');
    return;
  }

  const searchFn = (typeof searchSmartCaseSuggestions === 'function')
    ? searchSmartCaseSuggestions
    : ((typeof window !== 'undefined' && typeof window.searchSmartCaseSuggestions === 'function') ? window.searchSmartCaseSuggestions : null);
  const suggestions = searchFn ? searchFn(val) : [];
  paisaSmartSuggestionsCache = suggestions;
  paisaSmartActiveIndex = -1;

  if (suggestions.length === 0) {
    container.classList.add('hidden');
    container.innerHTML = '';
    if (badge) badge.classList.add('hidden');
    return;
  }

  let html = '';
  suggestions.slice(0, 6).forEach((sug, idx) => {
    const isExact = sug.isExact || (sug.tag && sug.tag.includes('Exact'));
    const badgeCls = sug.type === 'client' ? 'client' : (isExact ? 'exact' : 'case');
    const badgeText = isExact ? '✓ Match' : (sug.type === 'client' ? 'Client' : 'Case');

    const primaryName = sug.partyName || sug.name || sug.title || '';
    const caseTitle = sug.title && sug.title !== primaryName ? sug.title : (sug.caseTitle || '');
    const caseNumber = sug.caseNo || '';
    const courtName = sug.courtName || '';
    const phone = sug.phone || '';

    html += `
      <div class="account-suggestion-item" data-index="${idx}" onclick="selectPaisaSuggestion(${idx}, '${flow}')" role="option">
        <div class="account-suggestion-top-row">
          <div class="account-suggestion-main-name">
            <span class="account-sug-name">${escapeHtml(primaryName)}</span>
            ${caseNumber ? `<span class="account-sug-caseno"><iconify-icon icon="lucide:folder-open"></iconify-icon> #${escapeHtml(caseNumber)}</span>` : ''}
          </div>
          <span class="account-match-pill pill-${badgeCls}">${badgeText}</span>
        </div>
        ${caseTitle ? `<div class="account-suggestion-case-title"><iconify-icon icon="lucide:scale"></iconify-icon> ${escapeHtml(caseTitle)}</div>` : ''}
        <div class="account-suggestion-meta-row">
          ${courtName ? `<span class="account-sug-court" title="${escapeHtml(courtName)}"><iconify-icon icon="lucide:landmark"></iconify-icon> ${escapeHtml(courtName)}</span>` : ''}
          ${phone ? `<span class="account-sug-phone"><iconify-icon icon="lucide:phone"></iconify-icon> ${escapeHtml(phone)}</span>` : ''}
          <span class="account-sug-link-hint">Link <iconify-icon icon="lucide:arrow-right"></iconify-icon></span>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  container.classList.remove('hidden');

  // Auto-suggest badge if top match is strong
  const top = suggestions[0];
  if (top && top.caseNo && (top.isExact || top.score >= 75) && badge) {
    const topTitle = top.title || top.name || '';
    badge.innerHTML = `
      <div class="account-suggested-case-badge-left">
        <iconify-icon icon="lucide:folder-open"></iconify-icon>
        <span class="account-suggested-case-badge-text">
          Link Case <strong>#${escapeHtml(top.caseNo)}</strong> (${escapeHtml(topTitle.slice(0, 32))})?
        </span>
      </div>
      <button type="button" class="account-suggested-link-btn" onclick="applyPaisaLinkedCase('${escapeHtml(top.caseNo)}', '${flow}')">
        <iconify-icon icon="lucide:check"></iconify-icon> Link Case
      </button>
    `;
    badge.classList.remove('hidden');
  } else if (badge) {
    badge.classList.add('hidden');
  }
}

function handlePaisaClientKeydown(e, flow) {
  const containerId = flow === 'received' ? 'paisaReceivedSuggestions' : 'paisaSpendSuggestions';
  const container = document.getElementById(containerId);
  if (!container || container.classList.contains('hidden')) return;

  const items = container.querySelectorAll('.account-suggestion-item');
  if (!items || items.length === 0) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    paisaSmartActiveIndex = (paisaSmartActiveIndex + 1) % items.length;
    updatePaisaActiveSuggestion(items);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    paisaSmartActiveIndex = (paisaSmartActiveIndex - 1 + items.length) % items.length;
    updatePaisaActiveSuggestion(items);
  } else if (e.key === 'Enter') {
    if (paisaSmartActiveIndex >= 0 && paisaSmartActiveIndex < paisaSmartSuggestionsCache.length) {
      e.preventDefault();
      selectPaisaSuggestion(paisaSmartActiveIndex, flow);
    }
  } else if (e.key === 'Escape') {
    container.classList.add('hidden');
  }
}

function updatePaisaActiveSuggestion(items) {
  items.forEach((item, idx) => {
    item.classList.toggle('active', idx === paisaSmartActiveIndex);
    if (idx === paisaSmartActiveIndex) {
      item.scrollIntoView({ block: 'nearest' });
    }
  });
}

function selectPaisaSuggestion(idx, flow) {
  const sug = paisaSmartSuggestionsCache[idx];
  if (!sug) return;

  const nameInputId = flow === 'received' ? 'paisaReceivedClientName' : 'paisaSpendPayeeName';
  const input = document.getElementById(nameInputId);
  if (input) {
    input.value = sug.partyName || sug.name || sug.title || '';
  }

  if (sug.caseNo) {
    applyPaisaLinkedCase(sug.caseNo, flow);
  }

  const containerId = flow === 'received' ? 'paisaReceivedSuggestions' : 'paisaSpendSuggestions';
  const container = document.getElementById(containerId);
  if (container) container.classList.add('hidden');
}

function applyPaisaLinkedCase(caseNo, flow) {
  const selectId = flow === 'received' ? 'paisaReceivedCaseSelect' : 'paisaSpendCaseSelect';
  const sel = document.getElementById(selectId);
  if (sel) {
    const target = String(caseNo).trim().toLowerCase();
    let found = false;
    for (let i = 0; i < sel.options.length; i++) {
      const optVal = (sel.options[i].value || '').toLowerCase();
      const optText = (sel.options[i].text || '').toLowerCase();
      if (optVal === target || optVal.includes(target) || optText.includes(target)) {
        sel.selectedIndex = i;
        found = true;
        break;
      }
    }
    if (!found) {
      sel.value = caseNo;
    }
    sel.classList.add('paisa-linked-highlight');
    setTimeout(() => sel.classList.remove('paisa-linked-highlight'), 1200);
    sel.dispatchEvent(new Event('change'));
  }
  const badgeId = flow === 'received' ? 'paisaReceivedCaseBadge' : 'paisaSpendCaseBadge';
  const badge = document.getElementById(badgeId);
  if (badge) {
    badge.innerHTML = `
      <div class="account-suggested-case-badge-left">
        <iconify-icon icon="lucide:check-circle-2"></iconify-icon>
        <span class="account-suggested-case-badge-text">Linked with Case <strong>#${escapeHtml(caseNo)}</strong></span>
      </div>
    `;
    setTimeout(() => badge.classList.add('hidden'), 2500);
  }
}

if (typeof window !== 'undefined' && !window.__paisaSuggestionsClickInit) {
  window.__paisaSuggestionsClickInit = true;
  document.addEventListener('click', function(e) {
    const recvBox = document.getElementById('paisaReceivedSuggestions');
    const recvInput = document.getElementById('paisaReceivedClientName');
    if (recvBox && !recvBox.contains(e.target) && e.target !== recvInput) {
      recvBox.classList.add('hidden');
    }
    const spendBox = document.getElementById('paisaSpendSuggestions');
    const spendInput = document.getElementById('paisaSpendPayeeName');
    if (spendBox && !spendBox.contains(e.target) && e.target !== spendInput) {
      spendBox.classList.add('hidden');
    }
  });
}

function openPaisaReceivedModal(editId = null) {
  const modal = document.getElementById('paisaReceivedModal');
  const form = document.getElementById('paisaReceivedForm');
  if (!modal || !form) return;

  const title = document.getElementById('paisaReceivedModalTitle');
  const editIdInput = document.getElementById('paisaReceivedEditId');
  const amountInput = document.getElementById('paisaReceivedAmount');
  const clientInput = document.getElementById('paisaReceivedClientName');
  const dateInput = document.getElementById('paisaReceivedDate');
  const noteInput = document.getElementById('paisaReceivedNote');
  const badge = document.getElementById('paisaReceivedCaseBadge');
  const sugBox = document.getElementById('paisaReceivedSuggestions');

  if (badge) badge.classList.add('hidden');
  if (sugBox) sugBox.classList.add('hidden');

  let selectedCaseNo = '';
  let selectedTaskId = '';
  let targetDate = getTodayDateString();

  if (editId) {
    const tx = allPaisaTransactions.find(t => t.id === editId);
    if (tx) {
      if (title) title.textContent = 'Edit Received Money';
      if (editIdInput) editIdInput.value = tx.id;
      if (amountInput) amountInput.value = tx.amount;
      if (clientInput) clientInput.value = tx.client_payee || '';
      targetDate = tx.date || getTodayDateString();
      if (noteInput) noteInput.value = tx.note || '';
      setPaisaMode('received', tx.payment_mode || 'Cash');
      selectedCaseNo = tx.case_no || '';
      selectedTaskId = tx.task_id || '';
    }
  } else {
    if (title) title.textContent = 'Received Money';
    if (editIdInput) editIdInput.value = '';
    form.reset();
    targetDate = getTodayDateString();
    setPaisaMode('received', 'Cash');
  }

  const recvCatToSet = (editId && allPaisaTransactions.find(t => t.id === editId)?.category) || 'fee';
  setPaisaReceivedCategory(recvCatToSet);

  if (dateInput) {
    dateInput.value = targetDate;
  }

  populatePaisaCaseDropdown('paisaReceivedCaseSelect', selectedCaseNo);
  populatePaisaTaskDropdown('paisaReceivedTaskSelect', selectedTaskId);

  modal.classList.remove('hidden');
  modal.classList.add('active');

  setTimeout(() => {
    if (amountInput) amountInput.focus();
  }, 150);
}

function openPaisaSpendModal(editId = null) {
  const modal = document.getElementById('paisaSpendModal');
  const form = document.getElementById('paisaSpendForm');
  if (!modal || !form) return;

  const title = document.getElementById('paisaSpendModalTitle');
  const editIdInput = document.getElementById('paisaSpendEditId');
  const amountInput = document.getElementById('paisaSpendAmount');
  const payeeInput = document.getElementById('paisaSpendPayeeName');
  const dateInput = document.getElementById('paisaSpendDate');
  const noteInput = document.getElementById('paisaSpendNote');
  const badge = document.getElementById('paisaSpendCaseBadge');
  const sugBox = document.getElementById('paisaSpendSuggestions');
  const ticketVendor = document.getElementById('paisaTicketVendor');
  const ticketValue = document.getElementById('paisaTicketValue');
  const ticketQty = document.getElementById('paisaTicketQty');

  if (badge) badge.classList.add('hidden');
  if (sugBox) sugBox.classList.add('hidden');

  let selectedCaseNo = '';
  let selectedTaskId = '';
  let catToSet = 'other';
  let targetDate = getTodayDateString();

  if (editId) {
    const tx = allPaisaTransactions.find(t => t.id === editId);
    if (tx) {
      if (title) title.textContent = 'Edit Expense';
      if (editIdInput) editIdInput.value = tx.id;
      catToSet = tx.category || 'other';
      if (amountInput) amountInput.value = tx.amount;
      if (payeeInput) payeeInput.value = tx.client_payee || '';
      targetDate = tx.date || getTodayDateString();
      if (noteInput) noteInput.value = tx.note || '';
      setPaisaMode('spent', tx.payment_mode || 'Cash');
      selectedCaseNo = tx.case_no || '';
      selectedTaskId = tx.task_id || '';

      if (tx.ticket_details) {
        if (ticketVendor) ticketVendor.value = tx.ticket_details.vendor || 'ajay';
        if (ticketValue) ticketValue.value = tx.ticket_details.value || '10';
        if (ticketQty) ticketQty.value = tx.ticket_details.qty || 1;
      }
    }
  } else {
    if (title) title.textContent = 'Record Expense';
    if (editIdInput) editIdInput.value = '';
    form.reset();
    targetDate = getTodayDateString();
    catToSet = 'other';
    setPaisaMode('spent', 'Cash');
    if (ticketVendor) ticketVendor.value = 'ajay';
    if (ticketValue) ticketValue.value = '10';
    if (ticketQty) ticketQty.value = '';
    setPaisaFaceValue(10);
  }

  if (dateInput) {
    dateInput.value = targetDate;
  }

  setPaisaSpendCategory(catToSet);
  populatePaisaCaseDropdown('paisaSpendCaseSelect', selectedCaseNo);
  populatePaisaTaskDropdown('paisaSpendTaskSelect', selectedTaskId);

  modal.classList.remove('hidden');
  modal.classList.add('active');

  setTimeout(() => {
    if (catToSet === 'ticket' && ticketQty) {
      ticketQty.focus();
    } else if (amountInput) {
      amountInput.focus();
    }
  }, 150);
}

function handleSavePaisaReceived(e) {
  if (e && e.preventDefault) e.preventDefault();

  const editId = document.getElementById('paisaReceivedEditId')?.value || '';
  const amount = parseFloat(document.getElementById('paisaReceivedAmount')?.value || 0);
  const clientName = (document.getElementById('paisaReceivedClientName')?.value || '').trim();
  const caseNo = document.getElementById('paisaReceivedCaseSelect')?.value || null;
  const taskId = document.getElementById('paisaReceivedTaskSelect')?.value || null;
  const date = document.getElementById('paisaReceivedDate')?.value || getTodayDateString();
  const mode = document.getElementById('paisaReceivedMode')?.value || 'Cash';
  const note = (document.getElementById('paisaReceivedNote')?.value || '').trim();

  if (!amount || amount <= 0) {
    showPaisaToast('⚠️ Please enter a valid received amount');
    return;
  }
  if (!clientName) {
    showPaisaToast('⚠️ Please enter client or party name');
    return;
  }

  let caseTitle = null;
  if (caseNo) {
    const foundCase = (allCaseRecords || []).find(c => (c.caseNo === caseNo || c.criminalCaseNumber === caseNo));
    if (foundCase) {
      caseTitle = foundCase.caseName || foundCase.title || `${foundCase.plaintiff || ''} vs ${foundCase.defendant || ''}`.trim() || caseNo;
    }
  }

  let taskTitle = null;
  if (taskId) {
    const tasks = Array.isArray(window.caseTasks) ? window.caseTasks : [];
    const foundTask = tasks.find(t => String(t.id) === String(taskId));
    if (foundTask) {
      taskTitle = foundTask.taskTitle || foundTask.title || null;
    }
  }

  if (editId) {
    const idx = allPaisaTransactions.findIndex(t => t.id === editId);
    if (idx !== -1) {
      allPaisaTransactions[idx] = Object.assign({}, allPaisaTransactions[idx], {
        amount,
        client_payee: clientName,
        case_no: caseNo,
        case_name: caseTitle,
        task_id: taskId,
        task_title: taskTitle,
        category: (document.getElementById('paisaReceivedCategory')?.value || 'fee'),
        payment_mode: mode,
        date,
        note,
        updated_at: new Date().toISOString()
      });
    }
  } else {
    const newTx = {
      id: 'tx_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      type: 'received',
      amount,
      client_payee: clientName,
      case_no: caseNo,
      case_name: caseTitle,
      task_id: taskId,
      task_title: taskTitle,
      category: (document.getElementById('paisaReceivedCategory')?.value || 'fee'),
      ticket_details: null,
      payment_mode: mode,
      date,
      note,
      created_at: new Date().toISOString()
    };
    allPaisaTransactions.unshift(newTx);
  }

  savePaisaTransactions(true);
  closePaisaModal('paisaReceivedModal');
  showPaisaToast(`✓ Received ₹${formatPaisaAmount(amount)} recorded successfully`);

  if (typeof ensureSupabaseClient === 'function' && ensureSupabaseClient()) {
    (async () => {
      try {
        const categoryVal = document.getElementById('paisaReceivedCategory')?.value || 'fee';
        const payload = {
          type: 'received',
          amount,
          client_payee: clientName,
          category: categoryVal,
          mode: (mode || '').toLowerCase() === 'online' ? 'online' : 'cash',
          case_id: caseNo || null,
          note: note || '',
          txn_date: date
        };
        if (editId && !editId.startsWith('tx_') && !editId.startsWith('ca_')) {
          const { error: upErr } = await supabaseClient.from('transactions').update(payload).eq('id', editId);
          if (upErr) console.error('Supabase update transactions error:', upErr);
        } else {
          const { data: insData, error: insErr } = await supabaseClient.from('transactions').insert([payload]).select();
          if (insErr) {
            console.error('Supabase insert transactions error:', insErr);
            if (insErr.code === '42501') {
              console.warn('RLS Policy Violation: Please run supabase_paisa_fix_migration.sql in Supabase SQL editor');
            }
          } else if (insData && insData[0]) {
            const targetId = editId || (typeof newTx !== 'undefined' ? newTx.id : null);
            const curIdx = allPaisaTransactions.findIndex(t => t.id === targetId);
            if (curIdx !== -1) {
              allPaisaTransactions[curIdx].id = String(insData[0].id);
              savePaisaTransactions(false);
            }
          }
        }
      } catch (err) {
        console.warn('Supabase sync received note:', err);
      }
    })();
  }
}

function handleSavePaisaSpend(e) {
  if (e && e.preventDefault) e.preventDefault();

  const editId = document.getElementById('paisaSpendEditId')?.value || '';
  const category = document.getElementById('paisaSpendCategory')?.value || 'other';
  const amount = parseFloat(document.getElementById('paisaSpendAmount')?.value || 0);
  const payee = (document.getElementById('paisaSpendPayeeName')?.value || '').trim() || 'Expense';
  const caseNo = document.getElementById('paisaSpendCaseSelect')?.value || null;
  const taskId = document.getElementById('paisaSpendTaskSelect')?.value || null;
  const date = document.getElementById('paisaSpendDate')?.value || getTodayDateString();
  const mode = document.getElementById('paisaSpendMode')?.value || 'Cash';
  const note = (document.getElementById('paisaSpendNote')?.value || '').trim();

  if (!amount || amount <= 0) {
    showPaisaToast('⚠️ Please enter a valid expense amount');
    return;
  }

  let ticketDetails = null;
  if (category === 'ticket') {
    const vendor = document.getElementById('paisaTicketVendor')?.value || 'ajay';
    let val = 10;
    const customFv = parseFloat(document.getElementById('paisaCustomFaceValue')?.value);
    const selectFv = parseFloat(document.getElementById('paisaTicketValue')?.value);
    if (!isNaN(customFv) && customFv > 0) val = customFv;
    else if (!isNaN(selectFv) && selectFv > 0) val = selectFv;
    const qty = parseInt(document.getElementById('paisaTicketQty')?.value) || 1;
    const unitPrice = (typeof getTicketUnitPrice === 'function') ? getTicketUnitPrice(val) : 12;
    ticketDetails = { vendor, value: val, qty, unit_price: unitPrice, rate: unitPrice };
  }

  let caseTitle = null;
  if (caseNo) {
    const foundCase = (allCaseRecords || []).find(c => (c.caseNo === caseNo || c.criminalCaseNumber === caseNo));
    if (foundCase) {
      caseTitle = foundCase.caseName || foundCase.title || `${foundCase.plaintiff || ''} vs ${foundCase.defendant || ''}`.trim() || caseNo;
    }
  }

  let taskTitle = null;
  if (taskId) {
    const tasks = Array.isArray(window.caseTasks) ? window.caseTasks : [];
    const foundTask = tasks.find(t => String(t.id) === String(taskId));
    if (foundTask) {
      taskTitle = foundTask.taskTitle || foundTask.title || null;
    }
  }

  if (editId) {
    const idx = allPaisaTransactions.findIndex(t => t.id === editId);
    if (idx !== -1) {
      allPaisaTransactions[idx] = Object.assign({}, allPaisaTransactions[idx], {
        category,
        amount,
        client_payee: payee,
        case_no: caseNo,
        case_name: caseTitle,
        task_id: taskId,
        task_title: taskTitle,
        ticket_details: ticketDetails,
        payment_mode: mode,
        date,
        note,
        updated_at: new Date().toISOString()
      });
    }
  } else {
    const newTx = {
      id: 'tx_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      type: 'spent',
      amount,
      client_payee: payee,
      case_no: caseNo,
      case_name: caseTitle,
      task_id: taskId,
      task_title: taskTitle,
      category,
      ticket_details: ticketDetails,
      payment_mode: mode,
      date,
      note,
      created_at: new Date().toISOString()
    };
    allPaisaTransactions.unshift(newTx);
  }

  savePaisaTransactions(true);
  closePaisaModal('paisaSpendModal');
  showPaisaToast(`✓ Spent ₹${formatPaisaAmount(amount)} recorded successfully`);

  if (typeof ensureSupabaseClient === 'function' && ensureSupabaseClient()) {
    (async () => {
      try {
        const payload = {
          type: 'spent',
          amount,
          client_payee: payee,
          category: category || 'other',
          mode: (mode || '').toLowerCase() === 'online' ? 'online' : 'cash',
          case_id: caseNo || null,
          note: note || '',
          txn_date: date
        };
        if (editId && !editId.startsWith('tx_') && !editId.startsWith('ca_')) {
          const { error: upErr } = await supabaseClient.from('transactions').update(payload).eq('id', editId);
          if (upErr) console.error('Supabase update spend error:', upErr);
        } else {
          const { data: insData, error: insErr } = await supabaseClient.from('transactions').insert([payload]).select();
          if (insErr) {
            console.error('Supabase insert spend error:', insErr);
            if (insErr.code === '42501') {
              console.warn('RLS Policy Violation: Please run supabase_paisa_fix_migration.sql in Supabase SQL editor');
            }
          } else if (insData && insData[0]) {
            const targetId = editId || (typeof newTx !== 'undefined' ? newTx.id : null);
            const curIdx = allPaisaTransactions.findIndex(t => t.id === targetId);
            if (curIdx !== -1) {
              allPaisaTransactions[curIdx].id = String(insData[0].id);
              savePaisaTransactions(false);
            }
          }
        }
      } catch (err) {
        console.warn('Supabase sync spend note:', err);
      }
    })();
  }
}

function openPaisaDetailModal(id) {
  let tx = (allPaisaTransactions || []).find(t => String(t.id) === String(id));
  let isPersonalTx = false;
  if (!tx) {
    tx = (allPersonalTransactions || []).find(t => String(t.id) === String(id));
    if (tx) isPersonalTx = true;
  }
  if (!tx) return;

  const body = document.getElementById('paisaDetailBody');
  const isRecv = tx.type === 'received' || tx.type === 'transfer_in';
  const isTransfer = tx.type === 'transfer_to_personal' || tx.type === 'transfer_in';
  const amt = parseFloat(tx.amount) || 0;
  const formattedDate = tx.date ? formatDateDMY(tx.date) : '—';
  const modeIcon = (tx.payment_mode || '').toLowerCase().includes('online') || (tx.payment_mode || '').toLowerCase().includes('upi')
    ? '🌐'
    : ((tx.payment_mode || '').toLowerCase().includes('cheque') ? '📜' : '💵');

  // Dynamically update modal header icon
  const modalIcon = document.querySelector('#paisaDetailModal .paisa-detail-modal-icon') || document.querySelector('#paisaDetailModal .modal-icon');
  if (modalIcon) {
    if (tx.type === 'received') {
      modalIcon.className = 'modal-icon paisa-detail-modal-icon icon-recv';
      
      modalIcon.innerHTML = '<iconify-icon icon="lucide:arrow-down"></iconify-icon>';
    } else if (tx.type === 'transfer_to_personal') {
      modalIcon.className = 'modal-icon paisa-detail-modal-icon icon-transfer';
      
      modalIcon.innerHTML = '<iconify-icon icon="lucide:arrow-left-right"></iconify-icon>';
    } else if (tx.type === 'transfer_in') {
      modalIcon.className = 'modal-icon paisa-detail-modal-icon icon-transfer';
      
      modalIcon.innerHTML = '<iconify-icon icon="lucide:arrow-down-left"></iconify-icon>';
    } else if (tx.type === 'personal_spent') {
      modalIcon.className = 'modal-icon paisa-detail-modal-icon icon-spend';
      
      modalIcon.innerHTML = '<iconify-icon icon="lucide:shopping-bag"></iconify-icon>';
    } else {
      modalIcon.className = 'modal-icon paisa-detail-modal-icon icon-spend';
      
      modalIcon.innerHTML = '<iconify-icon icon="lucide:receipt"></iconify-icon>';
    }
  }

  let heroClass = 'hero-recv';
  let heroTag = '🟢 RECEIVED / INFLOW';
  let heroSign = '+';
  if (tx.type === 'transfer_to_personal') {
    heroClass = 'hero-transfer';
    heroTag = '🟣 TRANSFER TO PERSONAL';
    heroSign = '−';
  } else if (tx.type === 'transfer_in') {
    heroClass = 'hero-transfer';
    heroTag = '🟣 TRANSFERRED FROM VIRTUAL';
    heroSign = '+';
  } else if (tx.type === 'personal_spent') {
    heroClass = 'hero-spent';
    heroTag = '🔴 PERSONAL EXPENSE';
    heroSign = '−';
  } else if (!isRecv) {
    heroClass = 'hero-spent';
    heroTag = '🔴 EXPENSE / OUTFLOW';
    heroSign = '−';
  }

  let ticketRow = '';
  if (tx.ticket_details) {
    const td = tx.ticket_details;
    ticketRow = `
      <tr>
        <td class="ios-cell-label">
          <span class="ios-squircle icon-pink"><iconify-icon icon="lucide:ticket"></iconify-icon></span>
          <span class="ios-label-text">Ticket Details</span>
        </td>
        <td class="ios-cell-val">Vendor: <strong>${escapeHtml((td.vendor || '').toUpperCase())}</strong> • Qty: ${td.qty} • Rate: ₹${td.rate}/ticket</td>
      </tr>
    `;
  }

  let caseRow = '';
  if (tx.case_no) {
    caseRow = `
      <tr>
        <td class="ios-cell-label">
          <span class="ios-squircle icon-indigo"><iconify-icon icon="lucide:scale"></iconify-icon></span>
          <span class="ios-label-text">Linked Case</span>
        </td>
        <td class="ios-cell-val">
          <a href="javascript:void(0);" class="todo-case-link" onclick="closePaisaModal('paisaDetailModal'); if (typeof searchCaseInRegister === 'function') { searchCaseInRegister('${escapeHtml(tx.case_no)}'); } else { showTab('all'); const inp = document.getElementById('allCasesSearchInput') || document.getElementById('globalSearch'); if (inp) { inp.value='${escapeHtml(tx.case_no)}'; inp.dispatchEvent(new Event('input', {bubbles:true})); } }" title="View Case">
            ${escapeHtml(tx.case_no)} ↗
          </a>
          ${tx.case_name ? ' <small class="detail-sub-meta">(' + escapeHtml(tx.case_name) + ')</small>' : ''}
        </td>
      </tr>
    `;
  }

  let taskRow = '';
  if (tx.task_title || tx.task_id) {
    taskRow = `
      <tr>
        <td class="ios-cell-label">
          <span class="ios-squircle icon-amber"><iconify-icon icon="lucide:list-checks"></iconify-icon></span>
          <span class="ios-label-text">Linked Task</span>
        </td>
        <td class="ios-cell-val"><strong>${escapeHtml(tx.task_title || tx.task_id)}</strong></td>
      </tr>
    `;
  }

  let noteRow = '';
  if (tx.note) {
    noteRow = `
      <tr>
        <td class="ios-cell-label">
          <span class="ios-squircle icon-slate"><iconify-icon icon="lucide:sticky-note"></iconify-icon></span>
          <span class="ios-label-text">Note / Remarks</span>
        </td>
        <td class="ios-cell-val note-val">${escapeHtml(tx.note)}</td>
      </tr>
    `;
  }

  let payeeLabel = '—';
  let catName = '';
  let paymentModeLabel = 'Cash';
  const accountLabel = (isPersonalTx || tx.type === 'transfer_in' || tx.type === 'personal_spent') ? 'Personal Account' : 'Virtual Account';

  if (tx.type === 'received') {
    payeeLabel = escapeHtml(tx.client_payee || 'Client');
    catName = (tx.category || 'Fee').toUpperCase();
    paymentModeLabel = escapeHtml(tx.payment_mode || 'Cash');
  } else if (tx.type === 'transfer_to_personal') {
    payeeLabel = 'Transfer to Personal Account';
    catName = 'INTERNAL TRANSFER';
    paymentModeLabel = 'Internal';
  } else if (tx.type === 'transfer_in') {
    payeeLabel = 'Transferred from Virtual Account';
    catName = 'INTERNAL TRANSFER';
    paymentModeLabel = 'Internal Transfer';
  } else if (tx.type === 'personal_spent') {
    payeeLabel = escapeHtml(tx.note || tx.client_payee || 'Personal Expense');
    catName = (tx.category || 'Personal Expense').toUpperCase();
    paymentModeLabel = escapeHtml(tx.payment_mode || 'Personal Wallet');
  } else {
    // spent (business)
    payeeLabel = escapeHtml(tx.client_payee || 'Expense');
    catName = (tx.category || 'Expense').toUpperCase();
    paymentModeLabel = escapeHtml(tx.payment_mode || 'Cash');
  }

  if (body) {
    body.innerHTML = `
      <div class="paisa-detail-hero ${heroClass}">
        <div class="detail-hero-tag">${heroTag}</div>
        <div class="detail-hero-amt">${heroSign}₹${formatPaisaAmount(amt)}</div>
      </div>
      <!-- iOS Settings Style Inset Table -->
      <table class="paisa-detail-ios-table">
        <tbody>
          <tr>
            <td class="ios-cell-label">
              <span class="ios-squircle icon-indigo"><iconify-icon icon="lucide:wallet"></iconify-icon></span>
              <span class="ios-label-text">Account Ledger</span>
            </td>
            <td class="ios-cell-val"><strong>${accountLabel}</strong></td>
          </tr>
          <tr>
            <td class="ios-cell-label">
              <span class="ios-squircle icon-blue"><iconify-icon icon="lucide:user"></iconify-icon></span>
              <span class="ios-label-text">Party / Payee</span>
            </td>
            <td class="ios-cell-val"><strong>${payeeLabel}</strong></td>
          </tr>
          <tr>
            <td class="ios-cell-label">
              <span class="ios-squircle icon-orange"><iconify-icon icon="lucide:calendar-days"></iconify-icon></span>
              <span class="ios-label-text">Transaction Date</span>
            </td>
            <td class="ios-cell-val">${escapeHtml(formattedDate)}</td>
          </tr>
          <tr>
            <td class="ios-cell-label">
              <span class="ios-squircle icon-purple"><iconify-icon icon="lucide:tag"></iconify-icon></span>
              <span class="ios-label-text">Category</span>
            </td>
            <td class="ios-cell-val"><span class="ios-val-text">${escapeHtml(catName)}</span></td>
          </tr>
          <tr>
            <td class="ios-cell-label">
              <span class="ios-squircle icon-green"><iconify-icon icon="lucide:banknote"></iconify-icon></span>
              <span class="ios-label-text">Payment Mode</span>
            </td>
            <td class="ios-cell-val">${paymentModeLabel}</td>
          </tr>
          ${ticketRow}
          ${caseRow}
          ${taskRow}
          ${noteRow}
        </tbody>
      </table>
    `;
  }

  const editBtn = document.getElementById('paisaDetailEditBtn');
  if (editBtn) {
    editBtn.style.display = '';
    if (tx.type === 'received') {
      editBtn.onclick = () => {
        closePaisaModal('paisaDetailModal');
        openPaisaReceivedModal(tx.id);
      };
    } else if (tx.type === 'spent') {
      editBtn.onclick = () => {
        closePaisaModal('paisaDetailModal');
        openPaisaSpendModal(tx.id);
      };
    } else if (tx.type === 'personal_spent') {
      editBtn.onclick = () => {
        closePaisaModal('paisaDetailModal');
        openPaisaPersonalSpendModal(tx.id);
      };
    } else {
      editBtn.style.display = 'none';
    }
  }

  const deleteBtn = document.getElementById('paisaDetailDeleteBtn');
  if (deleteBtn) {
    deleteBtn.style.display = '';
    if (tx.type === 'transfer_in') {
      deleteBtn.style.display = 'none';
    } else if (isPersonalTx || tx.type === 'personal_spent') {
      deleteBtn.onclick = () => {
        closePaisaModal('paisaDetailModal');
        deletePersonalTransaction(tx.id);
      };
    } else {
      deleteBtn.onclick = () => {
        deletePaisaTransaction(tx.id);
      };
    }
  }

  // Ensure footer buttons are clean inline siblings even if cached DOM/HTML exists
  const footer = document.querySelector('#paisaDetailModal .paisa-detail-modal-footer') || document.querySelector('#paisaDetailModal .modal-footer');
  if (footer) {
    const sec = footer.querySelector('.paisa-modal-footer-secondary');
    if (sec) {
      while (sec.firstChild) {
        footer.appendChild(sec.firstChild);
      }
      sec.remove();
    }
    footer.style.setProperty('display', 'flex', 'important');
    footer.style.setProperty('flex-direction', 'row', 'important');
    footer.style.setProperty('gap', '8px', 'important');
    footer.style.setProperty('align-items', 'center', 'important');
  }

  const modal = document.getElementById('paisaDetailModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('active');
  }
}

function deletePaisaTransaction(id) {
  const idx = allPaisaTransactions.findIndex(t => t.id === id);
  if (idx === -1) return;

  paisaDeletedItem = {
    index: idx,
    item: allPaisaTransactions[idx]
  };

  allPaisaTransactions.splice(idx, 1);
  savePaisaTransactions(true);
  closePaisaModal('paisaDetailModal');

  if (typeof ensureSupabaseClient === 'function' && ensureSupabaseClient()) {
    (async () => {
      try {
        if (id && !id.startsWith('tx_') && !id.startsWith('ca_')) {
          await supabaseClient.from('transactions').delete().eq('id', id);
        }
      } catch (err) {
        console.warn('Supabase delete error:', err);
      }
    })();
  }

  showPaisaToastWithUndo(`🗑️ Transaction deleted. <button type="button" class="paisa-toast-undo-btn" onclick="undoPaisaDelete()">UNDO (5s)</button>`);
}

function showPaisaToastWithUndo(htmlContent) {
  const toast = document.getElementById('paisaToast');
  if (!toast) return;

  if (paisaUndoTimer) clearTimeout(paisaUndoTimer);

  toast.innerHTML = htmlContent;
  toast.classList.remove('hidden');
  toast.classList.add('active');

  paisaUndoTimer = setTimeout(() => {
    paisaDeletedItem = null;
    hidePaisaToast();
  }, 5000);
}

function undoPaisaDelete() {
  if (!paisaDeletedItem) return;

  if (paisaUndoTimer) clearTimeout(paisaUndoTimer);

  const restoredItem = paisaDeletedItem.item;
  allPaisaTransactions.splice(paisaDeletedItem.index, 0, restoredItem);
  paisaDeletedItem = null;

  savePaisaTransactions(true);
  hidePaisaToast();
  showPaisaToast('✓ Transaction restored');

  if (typeof ensureSupabaseClient === 'function' && ensureSupabaseClient() && restoredItem) {
    (async () => {
      try {
        const payload = {
          type: restoredItem.type || 'spent',
          amount: restoredItem.amount,
          client_payee: restoredItem.client_payee,
          category: restoredItem.category || 'other',
          mode: (restoredItem.payment_mode || '').toLowerCase() === 'online' ? 'online' : 'cash',
          case_id: restoredItem.case_no || null,
          note: restoredItem.note || '',
          txn_date: restoredItem.date || getTodayDateString()
        };
        const { data: insData, error: insErr } = await supabaseClient.from('transactions').insert([payload]).select();
        if (!insErr && insData && insData[0]) {
          restoredItem.id = String(insData[0].id);
          savePaisaTransactions(false);
        }
      } catch (err) {
        console.warn('Supabase restore note:', err);
      }
    })();
  }
}

function showPaisaToast(msg) {
  const toast = document.getElementById('paisaToast');
  if (!toast) return;

  toast.textContent = msg;
  toast.classList.remove('hidden');
  toast.classList.add('active');

  setTimeout(() => {
    hidePaisaToast();
  }, 3000);
}

function hidePaisaToast() {
  const toast = document.getElementById('paisaToast');
  if (toast) {
    toast.classList.remove('active');
    toast.classList.add('hidden');
  }
}

function openPaisaReportsModal() {
  const content = document.getElementById('paisaReportsContent');
  const subtitle = document.getElementById('paisaReportsPeriodSubtitle');
  if (!content) return;

  const currentMonthKey = getTodayDateString().slice(0, 7);
  let filtered = [];
  let periodName = 'This Month';

  if (paisaSelectedMonth === 'current') {
    filtered = allPaisaTransactions.filter(t => (t.date || '').startsWith(currentMonthKey));
    periodName = 'This Month';
  } else if (paisaSelectedMonth === 'all') {
    filtered = allPaisaTransactions.slice();
    periodName = 'All Time';
  } else {
    filtered = allPaisaTransactions.filter(t => (t.date || '').startsWith(paisaSelectedMonth));
    const [y, m] = paisaSelectedMonth.split('-');
    const d = new Date(parseInt(y), parseInt(m) - 1, 1);
    periodName = d.toLocaleString('en-IN', { month: 'long', year: 'numeric' });
  }

  if (subtitle) subtitle.textContent = `Period: ${periodName}`;

  let totalRecv = 0;
  let totalSpent = 0;
  let totalTransferred = 0;
  const catMap = { ticket: 0, travel: 0, court: 0, food: 0, print: 0, other: 0 };
  const caseMap = {};
  let ajaySpent = 0;
  let zameerSpent = 0;

  filtered.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'received') {
      totalRecv += amt;
    } else if (t.type === 'spent') {
      totalSpent += amt;
      const cat = (t.category || 'other').toLowerCase();
      if (catMap[cat] !== undefined) catMap[cat] += amt;
      else catMap.other += amt;

      if (cat === 'ticket') {
        const v = (t.ticket_details?.vendor || '').toLowerCase();
        if (v === 'zameer' || (t.client_payee || '').toLowerCase().includes('zameer')) zameerSpent += amt;
        else ajaySpent += amt;
      }
    } else if (t.type === 'transfer_to_personal') {
      totalTransferred += amt;
    }

    if (t.case_no) {
      if (!caseMap[t.case_no]) {
        caseMap[t.case_no] = {
          caseNo: t.case_no,
          title: t.case_name || t.case_no,
          received: 0,
          spent: 0
        };
      }
      if (t.type === 'received') caseMap[t.case_no].received += amt;
      else if (t.type === 'spent') caseMap[t.case_no].spent += amt;
    }
  });

  const net = totalRecv - totalSpent - totalTransferred;

  let catRows = '';
  Object.keys(catMap).forEach(k => {
    const amt = catMap[k];
    const pct = totalSpent > 0 ? Math.round((amt / totalSpent) * 100) : 0;
    catRows += `
      <div>
        <span>${k.toUpperCase()}</span>
        <span>₹${formatPaisaAmount(amt)} (${pct}%)</span>
      </div>
    `;
  });

  let caseRows = '';
  const caseList = Object.values(caseMap).sort((a, b) => (b.received - b.spent) - (a.received - a.spent));
  if (caseList.length > 0) {
    caseList.slice(0, 5).forEach(c => {
      const cNet = c.received - c.spent;
      caseRows += `
        <div>
          <span>${escapeHtml(c.caseNo)}</span>
          <span class="${cNet >= 0 ? 'is-positive' : 'is-negative'}">${cNet >= 0 ? '+' : '−'}₹${formatPaisaAmount(Math.abs(cNet))}</span>
        </div>
      `;
    });
  } else {
    caseRows = `<div>No case transactions logged</div>`;
  }

  content.innerHTML = `
    <div>
      <div>Summary (${escapeHtml(periodName)})</div>
      <div>
        <span>+₹${formatPaisaAmount(totalRecv)}</span>
        <span>−₹${formatPaisaAmount(totalSpent)}</span>
      </div>
      <div>
        <span>Net Balance:</span>
        <span class="paisa-net-amount ${net >= 0 ? 'is-positive' : 'is-negative'}">${net < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(net))}</span>
      </div>
    </div>

    <div>
      <h4>Category Breakdown</h4>
      <div class="paisa-report-card">
        ${catRows}
      </div>
    </div>

    <div>
      <h4>Top Cases (P&amp;L)</h4>
      <div class="paisa-report-card">
        ${caseRows}
      </div>
    </div>

    <div>
      <h4>Ticket Vendors</h4>
      <div>
        <div class="paisa-report-vendor-card">
          <div class="paisa-report-vendor-name">Ajay</div>
          <div>₹${formatPaisaAmount(ajaySpent)}</div>
        </div>
        <div class="paisa-report-vendor-card">
          <div class="paisa-report-vendor-name">Zameer</div>
          <div>₹${formatPaisaAmount(zameerSpent)}</div>
        </div>
      </div>
    </div>
  `;

  const modal = document.getElementById('paisaReportsModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('active');
  }
}

function sharePaisaWhatsAppReport() {
  const currentMonthKey = getTodayDateString().slice(0, 7);
  let filtered = [];
  let periodName = 'This Month';

  if (paisaSelectedMonth === 'current') {
    filtered = allPaisaTransactions.filter(t => (t.date || '').startsWith(currentMonthKey));
    periodName = 'This Month';
  } else if (paisaSelectedMonth === 'all') {
    filtered = allPaisaTransactions.slice();
    periodName = 'All Time';
  } else {
    filtered = allPaisaTransactions.filter(t => (t.date || '').startsWith(paisaSelectedMonth));
    const [y, m] = paisaSelectedMonth.split('-');
    const d = new Date(parseInt(y), parseInt(m) - 1, 1);
    periodName = d.toLocaleString('en-IN', { month: 'long', year: 'numeric' });
  }

  let totalRecv = 0;
  let totalSpent = 0;
  let totalTransferred = 0;
  const catMap = { ticket: 0, travel: 0, court: 0, food: 0, print: 0, other: 0 };
  const caseMap = {};

  filtered.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'received') totalRecv += amt;
    else if (t.type === 'spent') {
      totalSpent += amt;
      const cat = (t.category || 'other').toLowerCase();
      if (catMap[cat] !== undefined) catMap[cat] += amt;
      else catMap.other += amt;
    } else if (t.type === 'transfer_to_personal') {
      totalTransferred += amt;
    }
    if (t.case_no) {
      if (!caseMap[t.case_no]) caseMap[t.case_no] = { caseNo: t.case_no, received: 0, spent: 0 };
      if (t.type === 'received') caseMap[t.case_no].received += amt;
      else if (t.type === 'spent') caseMap[t.case_no].spent += amt;
    }
  });

  const net = totalRecv - totalSpent - totalTransferred;

  let text = `*📊 ADVOCATE FINANCE REPORT*\n`;
  text += `*Period:* ${periodName}\n`;
  text += `-----------------------------\n`;
  text += `🟢 *Total Received:* ₹${formatPaisaAmount(totalRecv)}\n`;
  text += `🔴 *Total Spent:* ₹${formatPaisaAmount(totalSpent)}\n`;
  if (totalTransferred > 0) {
    text += `🟣 *Transferred to Personal:* ₹${formatPaisaAmount(totalTransferred)}\n`;
  }
  text += `💰 *Net Balance:* ${net < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(net))}\n`;
  text += `-----------------------------\n`;
  text += `*Category Breakdown:*\n`;
  Object.keys(catMap).forEach(k => {
    if (catMap[k] > 0) {
      text += `• ${k.charAt(0).toUpperCase() + k.slice(1)}: ₹${formatPaisaAmount(catMap[k])}\n`;
    }
  });
  text += `-----------------------------\n`;
  const caseList = Object.values(caseMap).sort((a, b) => (b.received - b.spent) - (a.received - a.spent));
  if (caseList.length > 0) {
    text += `*Top Cases (P&L):*\n`;
    caseList.slice(0, 3).forEach((c, idx) => {
      const cNet = c.received - c.spent;
      text += `${idx + 1}. ${c.caseNo}: ${cNet >= 0 ? '+' : '−'}₹${formatPaisaAmount(Math.abs(cNet))}\n`;
    });
    text += `-----------------------------\n`;
  }
  text += `_Generated via CaseBook Chambers_`;

  const encoded = encodeURIComponent(text);
  window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
}

function closePaisaModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    modal.classList.add('hidden');
  }
  if (modalId === 'paisaPersonalSpendModal') {
    paisaPersonalSpendEditId = null;
  }
}

function triggerPaisaDatePicker(inputId) {
  const el = document.getElementById(inputId);
  if (!el) return;
  if (typeof window !== 'undefined' && typeof window.openGlobalDatePickerForInput === 'function') {
    window.openGlobalDatePickerForInput(el);
    return;
  }
  el.focus();
  if (typeof el.showPicker === 'function') {
    try { el.showPicker(); } catch (e) {}
  }
}

function purgeAllDummyStorage() {
  // Legacy stub retained for backward compatibility
}

function clearPaisaLocalStorage() {
  allPaisaTransactions = [];
  allPersonalTransactions = [];
  try {
    safeStorage.set('paisa_transactions', '[]');
    safeStorage.set('paisa_personal_wallet', JSON.stringify({ transactions: [] }));
    safeStorage.set('cmChambersAccounts', '[]');
  } catch (e) {}
  allAccountRecords = [];
  window.allAccountRecords = [];
  updatePaisaBadge();
  if (currentActiveTabId === 'paisa') {
    renderPaisaTab();
    renderPersonalAccountCard();
    renderPersonalTransactionsFeed();
    if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
      updatePaisaPersonalActiveFiltersUI();
    }
  }
  if (typeof showPaisaToast === 'function') {
    showPaisaToast('🧹 All local transactions cleared');
  }
}

function portalPaisaOverlaysToBody() {
  if (typeof document === 'undefined' || !document.body) return;
  const ids = [
    'paisaReceivedModal',
    'paisaSpendModal',
    'paisaDetailModal',
    'paisaReportsModal',
    'paisaTransferModal',
    'paisaPersonalSpendModal',
    'paisaToast'
  ];
  const paisaRoot = document.getElementById('paisa');
  ids.forEach((id) => {
    const inTab = paisaRoot ? paisaRoot.querySelector(`#${id}`) : null;
    const allMatches = Array.from(document.querySelectorAll(`#${id}`));
    allMatches.forEach((el) => {
      if (inTab && el !== inTab && el.parentElement === document.body) {
        el.remove();
      }
    });
    const target = inTab || document.getElementById(id);
    if (target) {
      target.setAttribute('data-paisa-scope', '');
      if (target.parentElement !== document.body) {
        document.body.appendChild(target);
      }
    }
  });
}

function initPaisaTab() {
  portalPaisaOverlaysToBody();
  loadPaisaFromStorage();
  loadPersonalFromStorage();
  updatePaisaBadge();
  if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
    ['paisaVirtualCashflowPulseCard', 'paisaPersonalBudgetPulseCard'].forEach(id => {
      const card = document.getElementById(id);
      if (card) {
        card.classList.remove('collapsed');
        const hdr = card.querySelector('.paisa-pulse-header');
        if (hdr) hdr.setAttribute('aria-expanded', 'true');
      }
    });
  }
  if (currentActiveTabId === 'paisa') {
    renderPaisaTab();
  }
  if (typeof fetchPaisaFromSupabase === 'function') {
    fetchPaisaFromSupabase(false);
  }
}

if (typeof purgeAllDummyStorage !== 'undefined') window.purgeAllDummyStorage = purgeAllDummyStorage;
if (typeof clearPaisaLocalStorage !== 'undefined') window.clearPaisaLocalStorage = clearPaisaLocalStorage;
if (typeof allPaisaTransactions !== 'undefined') window.allPaisaTransactions = allPaisaTransactions;
if (typeof initPaisaTab !== 'undefined') window.initPaisaTab = initPaisaTab;
if (typeof renderPaisaTab !== 'undefined') window.renderPaisaTab = renderPaisaTab;
if (typeof handlePaisaMonthChange !== 'undefined') window.handlePaisaMonthChange = handlePaisaMonthChange;
if (typeof openPaisaReceivedModal !== 'undefined') window.openPaisaReceivedModal = openPaisaReceivedModal;
if (typeof openPaisaSpendModal !== 'undefined') window.openPaisaSpendModal = openPaisaSpendModal;
if (typeof closePaisaModal !== 'undefined') window.closePaisaModal = closePaisaModal;
if (typeof setPaisaMode !== 'undefined') window.setPaisaMode = setPaisaMode;
if (typeof triggerPaisaDatePicker !== 'undefined') window.triggerPaisaDatePicker = triggerPaisaDatePicker;
if (typeof setPaisaSpendCategory !== 'undefined') window.setPaisaSpendCategory = setPaisaSpendCategory;
if (typeof setPaisaReceivedCategory !== 'undefined') window.setPaisaReceivedCategory = setPaisaReceivedCategory;
if (typeof setPaisaFaceValue !== 'undefined') window.setPaisaFaceValue = setPaisaFaceValue;
if (typeof handlePaisaCustomFaceValue !== 'undefined') window.handlePaisaCustomFaceValue = handlePaisaCustomFaceValue;
if (typeof calculatePaisaTicketTotal !== 'undefined') window.calculatePaisaTicketTotal = calculatePaisaTicketTotal;
if (typeof handlePaisaClientInput !== 'undefined') window.handlePaisaClientInput = handlePaisaClientInput;
if (typeof handlePaisaClientKeydown !== 'undefined') window.handlePaisaClientKeydown = handlePaisaClientKeydown;
if (typeof selectPaisaSuggestion !== 'undefined') window.selectPaisaSuggestion = selectPaisaSuggestion;
if (typeof applyPaisaLinkedCase !== 'undefined') window.applyPaisaLinkedCase = applyPaisaLinkedCase;
if (typeof handleSavePaisaReceived !== 'undefined') window.handleSavePaisaReceived = handleSavePaisaReceived;
if (typeof handleSavePaisaSpend !== 'undefined') window.handleSavePaisaSpend = handleSavePaisaSpend;
if (typeof openPaisaDetailModal !== 'undefined') window.openPaisaDetailModal = openPaisaDetailModal;
if (typeof deletePaisaTransaction !== 'undefined') window.deletePaisaTransaction = deletePaisaTransaction;
if (typeof undoPaisaDelete !== 'undefined') window.undoPaisaDelete = undoPaisaDelete;
if (typeof showPaisaToast !== 'undefined') window.showPaisaToast = showPaisaToast;
if (typeof hidePaisaToast !== 'undefined') window.hidePaisaToast = hidePaisaToast;
if (typeof openPaisaReportsModal !== 'undefined') window.openPaisaReportsModal = openPaisaReportsModal;
if (typeof sharePaisaWhatsAppReport !== 'undefined') window.sharePaisaWhatsAppReport = sharePaisaWhatsAppReport;
// New exports
if (typeof openPaisaTransferModal !== 'undefined') window.openPaisaTransferModal = openPaisaTransferModal;
if (typeof handlePaisaTransferToPersonal !== 'undefined') window.handlePaisaTransferToPersonal = handlePaisaTransferToPersonal;
if (typeof openPaisaPersonalSpendModal !== 'undefined') window.openPaisaPersonalSpendModal = openPaisaPersonalSpendModal;
if (typeof handlePaisaPersonalSpend !== 'undefined') window.handlePaisaPersonalSpend = handlePaisaPersonalSpend;
if (typeof setPaisaTxnFilter !== 'undefined') window.setPaisaTxnFilter = setPaisaTxnFilter;
if (typeof handlePaisaPeriodChange !== 'undefined') window.handlePaisaPeriodChange = handlePaisaPeriodChange;
if (typeof handlePaisaPersonalPeriodChange !== 'undefined') window.handlePaisaPersonalPeriodChange = handlePaisaPersonalPeriodChange;
if (typeof initPaisaPersonalDropdown !== 'undefined') window.initPaisaPersonalDropdown = initPaisaPersonalDropdown;
if (typeof paisaSelectedPeriod !== 'undefined') window.paisaSelectedPeriod = paisaSelectedPeriod;
if (typeof paisaPersonalSelectedPeriod !== 'undefined') window.paisaPersonalSelectedPeriod = paisaPersonalSelectedPeriod;

// ==============================================================================
// PAISA: Personal Account — localStorage wallet (Supabase-ready)
// ==============================================================================

function loadPersonalFromStorage() {
  try {
    let raw = safeStorage.get('paisa_personal_wallet');
    if (!raw && typeof localStorage !== 'undefined') {
      raw = localStorage.getItem('paisa_personal_wallet') || localStorage.getItem('paisa_personal_transactions');
    }
    if (raw) {
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (parsed && Array.isArray(parsed.transactions)) {
        allPersonalTransactions = parsed.transactions;
      } else if (Array.isArray(parsed)) {
        allPersonalTransactions = parsed;
      }
    }
  } catch (e) {
    console.warn('loadPersonalFromStorage parse error:', e);
  }
  if (!Array.isArray(allPersonalTransactions)) {
    allPersonalTransactions = [];
  }
  reconcilePersonalTransactions();
}

function savePersonalData(updateUi = true) {
  try {
    safeStorage.set('paisa_personal_wallet', JSON.stringify({ transactions: allPersonalTransactions }));
  } catch (e) {
    console.error('Failed to save personal wallet:', e);
  }
  if (updateUi && currentActiveTabId === 'paisa') {
    renderPersonalAccountCard();
    renderPersonalTransactionsFeed();
    if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
      updatePaisaPersonalActiveFiltersUI();
    }
  }
}

function getPersonalBalance() {
  let balance = 0;
  allPersonalTransactions.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'transfer_in') balance += amt;
    else if (t.type === 'personal_spent') balance -= amt;
  });
  return balance;
}

function getVirtualNetBalance() {
  // Compute current virtual net balance from all paisa transactions
  let recv = 0, spent = 0, transferred = 0;
  allPaisaTransactions.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'received') recv += amt;
    else if (t.type === 'spent') spent += amt;
    else if (t.type === 'transfer_to_personal') transferred += amt;
  });
  return recv - spent - transferred;
}

function initPaisaPersonalDropdown() {
  const container = document.getElementById('paisaPersonalTimeRangeDropdown');
  const select = document.getElementById('paisaPersonalTimeRangeSelect');
  if (!container || !select) return;
  if (container._initialized) return;

  const initFn = (typeof initCustomDropdown === 'function')
    ? initCustomDropdown
    : (typeof window !== 'undefined' && typeof window.initCustomDropdown === 'function')
      ? window.initCustomDropdown
      : null;

  if (initFn) {
    initFn('paisaPersonalTimeRangeDropdown', 'paisaPersonalTimeRangeSelect', (val) => {
      handlePaisaPersonalPeriodChange(val);
    });
  }
}

function renderPersonalAccountCard() {
  const balanceEl = document.getElementById('paisaPersonalBalance');
  const transferredInEl = document.getElementById('paisaPersonalTransferredIn');
  const spentEl = document.getElementById('paisaPersonalSpentThisMonth');
  const recentListEl = document.getElementById('paisaPersonalRecentList');
  const rangeSel = document.getElementById('paisaPersonalTimeRangeSelect');
  if (!balanceEl) return;

  if (rangeSel && rangeSel.value !== paisaPersonalSelectedPeriod) {
    rangeSel.value = (paisaPersonalSelectedPeriod === 'current') ? 'month' : paisaPersonalSelectedPeriod;
  }

  initPaisaPersonalDropdown();
  const personalDropdownEl = document.getElementById('paisaPersonalTimeRangeDropdown');
  if (personalDropdownEl && typeof personalDropdownEl._syncFromSelect === 'function') {
    personalDropdownEl._syncFromSelect();
  }
  const personalLabel = document.getElementById('paisaPersonalTimeRangeLabel');
  if (personalLabel && rangeSel && rangeSel.selectedIndex >= 0 && rangeSel.options[rangeSel.selectedIndex]) {
    personalLabel.textContent = rangeSel.options[rangeSel.selectedIndex].textContent;
  }

  const balance = getPersonalBalance();
  balanceEl.textContent = `${balance < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(balance))}`;
  

  // Period calculations
  const filterFn = getPaisaDateRangeFilter(paisaPersonalSelectedPeriod);
  let periodIn = 0;
  let periodOut = 0;
  allPersonalTransactions.forEach(t => {
    if (filterFn(t)) {
      const amt = parseFloat(t.amount) || 0;
      if (t.type === 'transfer_in') periodIn += amt;
      else if (t.type === 'personal_spent') periodOut += amt;
    }
  });
  if (transferredInEl) transferredInEl.textContent = `₹${formatPaisaAmount(periodIn)}`;
  if (spentEl) spentEl.textContent = `₹${formatPaisaAmount(periodOut)}`;

  // Render personal card mini graph
  renderPaisaPersonalGraph();
  renderPersonalBudgetPulse();

  // Last 3 personal expenses (if recent list exists)
  if (!recentListEl) return;
  const spentOnly = allPersonalTransactions
    .filter(t => t.type === 'personal_spent')
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.created_at || '').localeCompare(a.created_at || ''));
  const last3 = spentOnly.slice(0, 3);

  if (last3.length === 0) {
    recentListEl.innerHTML = `<div class="paisa-personal-empty">No personal expenses yet</div>`;
    return;
  }

  let html = '';
  last3.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    const note = escapeHtml(t.note || 'Personal expense');
    const dateStr = t.date ? (() => {
      try {
        const [y, m, d] = t.date.split('-');
        return new Date(parseInt(y), parseInt(m) - 1, parseInt(d)).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      } catch (e) { return t.date; }
    })() : '';
    html += `
      <div class="paisa-personal-recent-item">
        <div class="paisa-personal-recent-icon"><iconify-icon icon="lucide:minus"></iconify-icon></div>
        <div class="paisa-personal-recent-info">
          <div class="paisa-personal-recent-note">${note}</div>
          <div class="paisa-personal-recent-date">${dateStr}</div>
        </div>
        <div class="paisa-personal-recent-amt">−₹${formatPaisaAmount(amt)}</div>
      </div>
    `;
  });
  recentListEl.innerHTML = html;
}

function renderPaisaPersonalGraph() {
  const container = document.getElementById('paisaPersonalGraphContainer');
  if (!container) return;

  const currentMonthKey = getTodayDateString().slice(0, 7);
  let thisMonthIn = 0;
  let thisMonthOut = 0;
  (allPersonalTransactions || []).forEach(t => {
    if ((t.date || '').startsWith(currentMonthKey)) {
      const amt = parseFloat(t.amount) || 0;
      if (t.type === 'transfer_in') thisMonthIn += amt;
      else if (t.type === 'personal_spent') thisMonthOut += amt;
    }
  });

  const spendPct = thisMonthIn > 0 ? Math.min(Math.round((thisMonthOut / thisMonthIn) * 100), 100) : (thisMonthOut > 0 ? 100 : 0);
  const savePct = Math.max(100 - spendPct, 0);

  // 7-day personal spend activity
  const dayBars = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const dayLabel = i === 0 ? 'Today' : (i === 1 ? 'Yest' : d.toLocaleDateString('en-IN', { weekday: 'narrow' }));

    let daySpent = 0;
    (allPersonalTransactions || []).forEach(t => {
      if (t.date === dateStr && t.type === 'personal_spent') {
        daySpent += (parseFloat(t.amount) || 0);
      }
    });
    dayBars.push({ dateStr, dayLabel, daySpent });
  }

  const maxSpend = Math.max(...dayBars.map(b => b.daySpent), 300);

  let barsHtml = '';
  dayBars.forEach(b => {
    const h = Math.max(Math.round((b.daySpent / maxSpend) * 30), b.daySpent > 0 ? 5 : 2);
    const title = `${b.dateStr}: −₹${formatPaisaAmount(b.daySpent)}`;

    barsHtml += `
      <div class="paisa-chart-col" title="${escapeHtml(title)}">
        <div class="paisa-chart-bars-wrap">
          <div class="paisa-mini-bar bar-personal ${b.daySpent > 0 ? 'has-val' : ''}"  style="height: ${h}px; width: 8px;"></div>
        </div>
        <span class="paisa-chart-day-lbl">${b.dayLabel}</span>
      </div>
    `;
  });

  container.innerHTML = `
    <div class="paisa-graph-header">
      <span class="paisa-graph-title"><iconify-icon icon="lucide:gauge"></iconify-icon> WALLET RETENTION &amp; DAILY SPENDING</span>
      <div class="paisa-graph-legends">
        <span class="legend-in"><span class="legend-dot"></span> Avail ${savePct}%</span>
        <span class="legend-out"><span class="legend-dot"></span> Spent ${spendPct}%</span>
      </div>
    </div>
    <div class="paisa-ratio-track">
      <div class="paisa-ratio-fill fill-in"  style="width: ${savePct}%;"></div>
      <div class="paisa-ratio-fill fill-out"  style="width: ${spendPct}%;"></div>
    </div>
    <div class="paisa-sparkline-row">
      ${barsHtml}
    </div>
  `;
}

// --- Transfer to Personal Modal ---

function openPaisaTransferModal() {
  const modal = document.getElementById('paisaTransferModal');
  if (!modal) return;
  const form = document.getElementById('paisaTransferForm');
  if (form) form.reset();
  const dateInput = document.getElementById('paisaTransferDate');
  if (dateInput) {
    dateInput.value = getTodayDateString();
  }
  const availEl = document.getElementById('paisaTransferAvailableBalance');
  if (availEl) {
    const net = getVirtualNetBalance();
    availEl.textContent = `₹${formatPaisaAmount(net)}`;
    availEl.classList.toggle('is-negative', net < 0); availEl.classList.toggle('is-positive', net >= 0);
  }
  modal.classList.remove('hidden');
  modal.classList.add('active');
  const amtInput = document.getElementById('paisaTransferAmount');
  if (amtInput) setTimeout(() => amtInput.focus(), 100);
}

function handlePaisaTransferToPersonal(e) {
  e.preventDefault();
  const amount = parseFloat(document.getElementById('paisaTransferAmount')?.value || 0);
  const note = (document.getElementById('paisaTransferNote')?.value || '').trim();
  const date = document.getElementById('paisaTransferDate')?.value || getTodayDateString();

  if (!amount || amount <= 0) {
    showPaisaToast('⚠️ Please enter a valid amount');
    return;
  }

  const virtualNet = getVirtualNetBalance();
  if (amount > virtualNet) {
    showPaisaToast('⚠️ Insufficient balance in Virtual Account');
    return;
  }

  const txId = `paisa_transfer_${Date.now()}`;
  const personalTxId = `personal_in_${Date.now()}`;
  const now = new Date().toISOString();

  // Record deduction in business transactions as type 'transfer_to_personal' (Virtual DEBIT)
  const businessTx = {
    id: txId,
    type: 'transfer_to_personal',
    amount,
    note: note || 'Transfer to Personal',
    date,
    payment_mode: 'Cash',
    client_payee: '👤 Personal Wallet',
    created_at: now
  };
  allPaisaTransactions.unshift(businessTx);
  savePaisaTransactions(false);

  // Record receipt in personal wallet (Personal CREDIT)
  const personalTx = {
    id: personalTxId,
    type: 'transfer_in',
    amount,
    note: note || 'Transfer from Virtual',
    category: '',
    date,
    created_at: now
  };
  allPersonalTransactions.unshift(personalTx);
  savePersonalData(false);

  // Attempt atomic Supabase sync if connected
  if (typeof ensureSupabaseClient === 'function' && ensureSupabaseClient()) {
    (async () => {
      try {
        const results = await Promise.allSettled([
          supabaseClient.from('transactions').insert([{
            type: 'transfer_to_personal',
            amount,
            mode: 'cash',
            client_payee: 'Personal Wallet',
            note: note || 'Transfer to Personal',
            txn_date: date
          }]).select(),
          supabaseClient.from('personal_transactions').insert([{
            type: 'transfer_in',
            amount,
            note: note || 'Transfer from Virtual',
            txn_date: date
          }]).select()
        ]);
        results.forEach((r, idx) => {
          if (r.status === 'fulfilled' && r.value?.error) {
            console.error(`Supabase transfer sync [${idx === 0 ? 'transactions' : 'personal_transactions'}] error:`, r.value.error);
          }
        });
        if (results[0].status === 'fulfilled' && results[0].value?.data?.[0]) {
          const bIdx = allPaisaTransactions.findIndex(t => t.id === txId);
          if (bIdx !== -1) {
            allPaisaTransactions[bIdx].id = String(results[0].value.data[0].id);
            savePaisaTransactions(false);
          }
        }
        if (results[1].status === 'fulfilled' && results[1].value?.data?.[0]) {
          const pIdx = allPersonalTransactions.findIndex(t => t.id === personalTxId);
          if (pIdx !== -1) {
            allPersonalTransactions[pIdx].id = String(results[1].value.data[0].id);
            savePersonalData(false);
          }
        }
      } catch (err) {
        console.warn('Supabase transfer sync:', err);
      }
    })();
  }

  closePaisaModal('paisaTransferModal');
  showPaisaToast(`✅ ₹${formatPaisaAmount(amount)} transferred to Personal Account`);
  reconcilePersonalTransactions();
  renderPaisaTab();
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();
  if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
    updatePaisaPersonalActiveFiltersUI();
  }
}

// --- Personal Spend Modal ---

var paisaPersonalSpendEditId = null;

function openPaisaPersonalSpendModal(editId = null) {
  paisaPersonalSpendEditId = editId || null;
  const modal = document.getElementById('paisaPersonalSpendModal');
  if (!modal) return;
  const form = document.getElementById('paisaPersonalSpendForm');
  if (form) form.reset();

  const titleEl = document.getElementById('paisaPersonalSpendModalTitle');
  const submitBtn = modal.querySelector('button[type="submit"]');

  if (editId) {
    const ptx = (allPersonalTransactions || []).find(t => String(t.id) === String(editId));
    if (ptx) {
      if (titleEl) titleEl.textContent = 'Edit Personal Expense';
      if (submitBtn) submitBtn.innerHTML = '<iconify-icon icon="lucide:pencil"></iconify-icon> Update Personal Expense';
      const amtInput = document.getElementById('paisaPersonalSpendAmount');
      if (amtInput) amtInput.value = ptx.amount || '';
      const noteInput = document.getElementById('paisaPersonalSpendNote');
      if (noteInput) noteInput.value = ptx.note || '';
      const catSelect = document.getElementById('paisaPersonalSpendCategory');
      if (catSelect) catSelect.value = ptx.category || 'other';
      const dateInput = document.getElementById('paisaPersonalSpendDate');
      if (dateInput) dateInput.value = ptx.date || getTodayDateString();
    }
  } else {
    if (titleEl) titleEl.textContent = 'Personal Expense';
    if (submitBtn) submitBtn.innerHTML = '<iconify-icon icon="lucide:minus-circle"></iconify-icon> Save Personal Expense';
    const dateInput = document.getElementById('paisaPersonalSpendDate');
    if (dateInput) {
      dateInput.value = getTodayDateString();
    }
  }

  modal.classList.remove('hidden');
  modal.classList.add('active');
  const amtInput = document.getElementById('paisaPersonalSpendAmount');
  if (amtInput) setTimeout(() => amtInput.focus(), 100);
}

function handlePaisaPersonalSpend(e) {
  e.preventDefault();
  const amount = parseFloat(document.getElementById('paisaPersonalSpendAmount')?.value || 0);
  const note = (document.getElementById('paisaPersonalSpendNote')?.value || '').trim();
  const category = document.getElementById('paisaPersonalSpendCategory')?.value || '';
  const date = document.getElementById('paisaPersonalSpendDate')?.value || getTodayDateString();

  if (!amount || amount <= 0) {
    showPaisaToast('⚠️ Please enter a valid amount');
    return;
  }
  if (!note) {
    showPaisaToast('⚠️ Please describe what you spent on');
    return;
  }

  const editId = paisaPersonalSpendEditId;
  paisaPersonalSpendEditId = null;

  if (editId) {
    const curIdx = (allPersonalTransactions || []).findIndex(t => String(t.id) === String(editId));
    if (curIdx !== -1) {
      allPersonalTransactions[curIdx] = Object.assign({}, allPersonalTransactions[curIdx], {
        amount,
        note,
        category,
        date,
        updated_at: new Date().toISOString()
      });
      savePersonalData(false);
    }

    if (typeof ensureSupabaseClient === 'function' && ensureSupabaseClient()) {
      (async () => {
        try {
          if (editId && !editId.startsWith('personal_spent_') && !editId.startsWith('personal_in_')) {
            await supabaseClient.from('personal_transactions').update({
              amount,
              note,
              category,
              txn_date: date
            }).eq('id', editId);
          }
        } catch (err) {
          console.warn('Supabase personal update error:', err);
        }
      })();
    }

    closePaisaModal('paisaPersonalSpendModal');
    showPaisaToast(`✅ Personal expense ₹${formatPaisaAmount(amount)} updated`);
    renderPersonalAccountCard();
    renderPersonalTransactionsFeed();
    if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
      updatePaisaPersonalActiveFiltersUI();
    }
    return;
  }

  const newPersonalId = `personal_spent_${Date.now()}`;
  const personalTx = {
    id: newPersonalId,
    type: 'personal_spent',
    amount,
    note,
    category,
    date,
    created_at: new Date().toISOString()
  };
  allPersonalTransactions.unshift(personalTx);
  savePersonalData(false);

  // Attempt atomic Supabase sync if connected
  if (typeof ensureSupabaseClient === 'function' && ensureSupabaseClient()) {
    (async () => {
      try {
        const { data: insData, error: insErr } = await supabaseClient.from('personal_transactions').insert([{
          type: 'personal_spent',
          amount,
          note,
          category,
          txn_date: date
        }]).select();
        if (insErr) {
          console.error('Supabase personal_spent insert error:', insErr);
        } else if (insData && insData[0]) {
          const curIdx = allPersonalTransactions.findIndex(t => t.id === newPersonalId);
          if (curIdx !== -1) {
            allPersonalTransactions[curIdx].id = String(insData[0].id);
            savePersonalData(false);
          }
        }
      } catch (err) {
        console.warn('Supabase personal spend sync:', err);
      }
    })();
  }

  closePaisaModal('paisaPersonalSpendModal');
  showPaisaToast(`✅ Personal expense ₹${formatPaisaAmount(amount)} saved`);
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();
  if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
    updatePaisaPersonalActiveFiltersUI();
  }
}

// --- Online / Cash split helper ---

function updatePaisaOnlineCashStats(filteredTransactions) {
  const onlineEl = document.getElementById('paisaRecvOnline');
  const cashEl = document.getElementById('paisaRecvCash');
  if (!onlineEl || !cashEl) return;

  let onlineTotal = 0;
  let cashTotal = 0;

  filteredTransactions.forEach(t => {
    if (t.type !== 'received') return;
    const amt = parseFloat(t.amount) || 0;
    const mode = (t.payment_mode || 'Cash').toLowerCase();
    // 'cash' → Cash; anything else (upi, bank, online, transfer) → Online
    if (mode === 'cash') cashTotal += amt;
    else onlineTotal += amt;
  });

  onlineEl.textContent = `₹${formatPaisaAmount(onlineTotal)}`;
  cashEl.textContent = `₹${formatPaisaAmount(cashTotal)}`;
}

// --- Transaction Multi-Filter & Search State ---
var paisaTxnSearchQuery = '';
var paisaTxnModeFilter = 'all'; // 'all' | 'cash' | 'online'
var paisaPersonalTxnSearchQuery = '';

function handlePaisaTxnSearch(val) {
  paisaTxnSearchQuery = (val || '').trim().toLowerCase();
  const clearBtn = document.getElementById('paisaSearchClearBtn');
  if (clearBtn) clearBtn.classList.toggle('hidden', !paisaTxnSearchQuery);
  const filterFn = getPaisaDateRangeFilter(paisaSelectedPeriod);
  const filtered = allPaisaTransactions.filter(filterFn);
  renderPaisaTransactionsFeed(getFilteredPaisaTxns(filtered));
}

function clearPaisaTxnSearch() {
  paisaTxnSearchQuery = '';
  const input = document.getElementById('paisaTxnSearchInput');
  const clearBtn = document.getElementById('paisaSearchClearBtn');
  if (input) input.value = '';
  if (clearBtn) clearBtn.classList.add('hidden');
  const filterFn = getPaisaDateRangeFilter(paisaSelectedPeriod);
  const filtered = allPaisaTransactions.filter(filterFn);
  renderPaisaTransactionsFeed(getFilteredPaisaTxns(filtered));
}

function handlePaisaModeFilterChange(val, btn) {
  paisaTxnModeFilter = val || 'all';
  const row = document.getElementById('paisaModeFilterRow');
  if (row) {
    row.querySelectorAll('.paisa-txn-chip').forEach(c => c.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }
  const filterFn = getPaisaDateRangeFilter(paisaSelectedPeriod);
  const filtered = allPaisaTransactions.filter(filterFn);
  renderPaisaTransactionsFeed(getFilteredPaisaTxns(filtered));
  if (typeof updatePaisaActiveFiltersUI === 'function') {
    updatePaisaActiveFiltersUI();
  }
}

function handlePaisaPersonalTxnSearch(val) {
  paisaPersonalTxnSearchQuery = (val || '').trim().toLowerCase();
  const clearBtn = document.getElementById('paisaPersonalSearchClearBtn');
  if (clearBtn) clearBtn.classList.toggle('hidden', !paisaPersonalTxnSearchQuery);
  renderPersonalTransactionsFeed();
}

function clearPaisaPersonalTxnSearch() {
  paisaPersonalTxnSearchQuery = '';
  const input = document.getElementById('paisaPersonalTxnSearchInput');
  const clearBtn = document.getElementById('paisaPersonalSearchClearBtn');
  if (input) input.value = '';
  if (clearBtn) clearBtn.classList.add('hidden');
  renderPersonalTransactionsFeed();
}

function getFilteredPaisaTxns(baseList) {
  let list = baseList || allPaisaTransactions.filter(getPaisaDateRangeFilter(paisaSelectedPeriod));

  // 1. Type filter
  if (paisaTxnFilter === 'business') {
    list = list.filter(t => t.type === 'received' || t.type === 'spent');
  } else if (paisaTxnFilter === 'received') {
    list = list.filter(t => t.type === 'received');
  } else if (paisaTxnFilter === 'spent') {
    list = list.filter(t => t.type === 'spent');
  } else if (paisaTxnFilter === 'personal') {
    list = list.filter(t => t.type === 'transfer_to_personal');
  }

  // 2. Mode filter (Cash vs Online)
  if (paisaTxnModeFilter === 'cash') {
    list = list.filter(t => (t.payment_mode || 'Cash').toLowerCase().includes('cash'));
  } else if (paisaTxnModeFilter === 'online') {
    list = list.filter(t => {
      const m = (t.payment_mode || '').toLowerCase();
      return m.includes('online') || m.includes('upi') || m.includes('bank') || m.includes('cheque');
    });
  }

  // 3. Search query filter
  if (paisaTxnSearchQuery) {
    const q = paisaTxnSearchQuery;
    list = list.filter(t => {
      const payee = (t.client_payee || '').toLowerCase();
      const caseNo = (t.case_no || '').toLowerCase();
      const caseName = (t.case_name || '').toLowerCase();
      const note = (t.note || '').toLowerCase();
      const cat = (t.category || '').toLowerCase();
      const amt = String(t.amount || '');
      return payee.includes(q) || caseNo.includes(q) || caseName.includes(q) || note.includes(q) || cat.includes(q) || amt.includes(q);
    });
  }

  return list;
}

function setPaisaTxnFilter(filter, btn) {
  paisaTxnFilter = filter;
  const row = document.getElementById('paisaTxnFilterRow');
  if (row) {
    row.querySelectorAll('.paisa-txn-chip').forEach(c => c.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }
  const filterFn = getPaisaDateRangeFilter(paisaSelectedPeriod);
  const filtered = allPaisaTransactions.filter(filterFn);
  renderPaisaTransactionsFeed(getFilteredPaisaTxns(filtered));
  if (typeof updatePaisaActiveFiltersUI === 'function') {
    updatePaisaActiveFiltersUI();
  }
}

// --- Search Container & Integrated Filter Popup Management ---

function openPaisaFilterPopup() {
  const popup = document.getElementById('filterPopup') || document.getElementById('paisaFilterPopup');
  const btn = document.getElementById('filterBtn') || document.getElementById('paisaFilterBtn');
  if (popup) popup.classList.add('open');
  if (btn) {
    btn.classList.add('active');
    btn.setAttribute('aria-expanded', 'true');
  }
  updatePaisaActiveFiltersUI();
}

function closePaisaFilterPopup() {
  const popup = document.getElementById('filterPopup') || document.getElementById('paisaFilterPopup');
  const btn = document.getElementById('filterBtn') || document.getElementById('paisaFilterBtn');
  if (popup) popup.classList.remove('open');
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
  }
  updatePaisaActiveFiltersUI();
}

function togglePaisaFilterPopup(event) {
  if (event) {
    event.stopPropagation();
  }
  const popup = document.getElementById('filterPopup') || document.getElementById('paisaFilterPopup');
  if (popup && popup.classList.contains('open')) {
    closePaisaFilterPopup();
  } else {
    openPaisaFilterPopup();
  }
}

function applyPaisaFilterPopup() {
  closePaisaFilterPopup();
}

// Aliases for compatibility
function openPaisaFilterSheet(accountType = 'virtual') {
  openPaisaFilterPopup();
}

function closePaisaFilterSheet() {
  closePaisaFilterPopup();
}

function handlePaisaFilterBackdropClick(event) {
  closePaisaFilterPopup();
}

function selectPaisaSheetType(type) {
  setPaisaTxnFilter(type);
}

function selectPaisaSheetMode(mode) {
  handlePaisaModeFilterChange(mode);
}

function resetAllPaisaFilters(accountType = 'virtual') {
  if (accountType === 'personal') {
    paisaPersonalTxnFilter = 'all';
    paisaPersonalCategoryFilter = 'all';
    if (paisaPersonalSelectedPeriod && paisaPersonalSelectedPeriod.startsWith('date:')) {
      paisaPersonalSelectedPeriod = 'month';
      paisaSelectedPeriod = 'month';
      if (typeof window !== 'undefined') {
        window.paisaSelectedPeriod = 'month';
        window.paisaPersonalSelectedPeriod = 'month';
      }
      const dateInput = document.getElementById('paisaPersonalTableDateInput');
      const dateBtnText = document.getElementById('paisaPersonalDateFilterBtnText');
      const dateClearBtn = document.getElementById('paisaPersonalDateFilterClearBtn');
      const rangeSel = document.getElementById('paisaPersonalTimeRangeSelect');
      if (dateInput) dateInput.value = '';
      if (dateBtnText) dateBtnText.textContent = 'Specific Day';
      if (dateClearBtn) dateClearBtn.classList.add('hidden');
      if (rangeSel) rangeSel.value = 'month';

      const vDateInput = document.getElementById('paisaTableDateInput');
      const vDateBtnText = document.getElementById('paisaDateFilterBtnText');
      const vDateClearBtn = document.getElementById('paisaDateFilterClearBtn');
      const vRangeSel = document.getElementById('paisaTimeRangeSelect');
      if (vDateInput) vDateInput.value = '';
      if (vDateBtnText) vDateBtnText.textContent = 'Specific Day';
      if (vDateClearBtn) vDateClearBtn.classList.add('hidden');
      if (vRangeSel) vRangeSel.value = 'month';

      initPaisaVirtualDropdown();
      const vDrop = document.getElementById('paisaTimeRangeDropdown');
      if (vDrop && typeof vDrop._syncFromSelect === 'function') vDrop._syncFromSelect();
      initPaisaPersonalDropdown();
      const pDrop = document.getElementById('paisaPersonalTimeRangeDropdown');
      if (pDrop && typeof pDrop._syncFromSelect === 'function') pDrop._syncFromSelect();
    }
    renderPaisaTab();
    renderPersonalAccountCard();
    renderPersonalTransactionsFeed();
    if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
      updatePaisaPersonalActiveFiltersUI();
    }
    return;
  }
  paisaTxnFilter = 'all';
  paisaTxnModeFilter = 'all';
  if (paisaSelectedPeriod && paisaSelectedPeriod.startsWith('date:')) {
    paisaSelectedPeriod = 'month';
    paisaPersonalSelectedPeriod = 'month';
    if (typeof window !== 'undefined') {
      window.paisaSelectedPeriod = 'month';
      window.paisaPersonalSelectedPeriod = 'month';
    }
    const dateInput = document.getElementById('paisaTableDateInput');
    const dateBtnText = document.getElementById('paisaDateFilterBtnText');
    const dateClearBtn = document.getElementById('paisaDateFilterClearBtn');
    const rangeSel = document.getElementById('paisaTimeRangeSelect');
    if (dateInput) dateInput.value = '';
    if (dateBtnText) dateBtnText.textContent = 'Specific Day';
    if (dateClearBtn) dateClearBtn.classList.add('hidden');
    if (rangeSel) rangeSel.value = 'month';

    const pDateInput = document.getElementById('paisaPersonalTableDateInput');
    const pDateBtnText = document.getElementById('paisaPersonalDateFilterBtnText');
    const pDateClearBtn = document.getElementById('paisaPersonalDateFilterClearBtn');
    const pRangeSel = document.getElementById('paisaPersonalTimeRangeSelect');
    if (pDateInput) pDateInput.value = '';
    if (pDateBtnText) pDateBtnText.textContent = 'Specific Day';
    if (pDateClearBtn) pDateClearBtn.classList.add('hidden');
    if (pRangeSel) pRangeSel.value = 'month';

    initPaisaVirtualDropdown();
    const vDrop = document.getElementById('paisaTimeRangeDropdown');
    if (vDrop && typeof vDrop._syncFromSelect === 'function') vDrop._syncFromSelect();
    initPaisaPersonalDropdown();
    const pDrop = document.getElementById('paisaPersonalTimeRangeDropdown');
    if (pDrop && typeof pDrop._syncFromSelect === 'function') pDrop._syncFromSelect();
  }
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();
  const filterFn = getPaisaDateRangeFilter(paisaSelectedPeriod);
  const filtered = allPaisaTransactions.filter(filterFn);
  renderPaisaTransactionsFeed(getFilteredPaisaTxns(filtered));
  updatePaisaActiveFiltersUI();
}

function openPaisaPersonalFilterPopup() {
  const popup = document.getElementById('paisaPersonalFilterPopup');
  const btn = document.getElementById('paisaPersonalFilterBtn');
  if (popup) popup.classList.add('open');
  if (btn) {
    btn.classList.add('active');
    btn.setAttribute('aria-expanded', 'true');
  }
  updatePaisaPersonalActiveFiltersUI();
}

function closePaisaPersonalFilterPopup() {
  const popup = document.getElementById('paisaPersonalFilterPopup');
  const btn = document.getElementById('paisaPersonalFilterBtn');
  if (popup) popup.classList.remove('open');
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
  }
  updatePaisaPersonalActiveFiltersUI();
}

function togglePaisaPersonalFilterPopup(event) {
  if (event) {
    event.stopPropagation();
  }
  const popup = document.getElementById('paisaPersonalFilterPopup');
  if (popup && popup.classList.contains('open')) {
    closePaisaPersonalFilterPopup();
  } else {
    openPaisaPersonalFilterPopup();
  }
}

function applyPaisaPersonalFilterPopup() {
  closePaisaPersonalFilterPopup();
}

function selectPaisaPersonalSheetType(type) {
  paisaPersonalTxnFilter = type || 'all';
  renderPersonalTransactionsFeed();
  updatePaisaPersonalActiveFiltersUI();
}

function selectPaisaPersonalSheetCategory(cat) {
  paisaPersonalCategoryFilter = cat || 'all';
  renderPersonalTransactionsFeed();
  updatePaisaPersonalActiveFiltersUI();
}

function updatePaisaPersonalActiveFiltersUI() {
  // 1. Sync Popup Type chips / buttons
  const typeGrid = document.getElementById('paisaPersonalSheetTypeGrid');
  if (typeGrid) {
    typeGrid.querySelectorAll('[data-type]').forEach(btn => {
      const match = btn.getAttribute('data-type') === (paisaPersonalTxnFilter || 'all');
      btn.classList.toggle('active', match);
      btn.classList.toggle('checked', match);
    });
  }

  // 2. Sync Popup Category chips / buttons
  const catGrid = document.getElementById('paisaPersonalSheetCategoryGrid');
  if (catGrid) {
    catGrid.querySelectorAll('[data-category]').forEach(btn => {
      const match = btn.getAttribute('data-category') === (paisaPersonalCategoryFilter || 'all');
      btn.classList.toggle('active', match);
      btn.classList.toggle('checked', match);
    });
  }

  // 3. Sync Date Filter display
  const isDateActive = Boolean(paisaPersonalSelectedPeriod && paisaPersonalSelectedPeriod.startsWith('date:'));
  const activeDateVal = isDateActive ? paisaPersonalSelectedPeriod.replace('date:', '') : '';
  const dateBtnText = document.getElementById('paisaPersonalDateFilterBtnText');
  const dateClearBtn = document.getElementById('paisaPersonalDateFilterClearBtn');
  if (dateBtnText) {
    dateBtnText.textContent = isDateActive && activeDateVal ? formatDateDMY(activeDateVal) : 'Specific Day';
  }
  if (dateClearBtn) {
    dateClearBtn.classList.toggle('hidden', !isDateActive);
  }

  // 4. Calculate active filter count and chips
  let count = 0;
  const chips = [];

  if (paisaPersonalTxnFilter && paisaPersonalTxnFilter !== 'all') {
    count++;
    let label = 'Transferred In';
    let chipClass = 'chip-inflow';
    let iconLucide = 'lucide:arrow-down-left';
    if (paisaPersonalTxnFilter === 'personal_spent') {
      label = 'Spent';
      chipClass = 'chip-outflow';
      iconLucide = 'lucide:arrow-up-right';
    }
    chips.push(
      '<span class="paisa-active-chip ' + chipClass + '">' +
        '<iconify-icon icon="' + iconLucide + '"></iconify-icon> ' +
        '<span>' + label + '</span>' +
        '<button type="button" class="paisa-active-chip-close" onclick="selectPaisaPersonalSheetType(\'all\')" aria-label="Remove filter">&times;</button>' +
      '</span>'
    );
  }

  if (paisaPersonalCategoryFilter && paisaPersonalCategoryFilter !== 'all') {
    count++;
    const catLabels = {
      food: '🍔 Food & Dining',
      travel: '🚗 Travel & Fuel',
      bills: '⚡ Bills & Utilities',
      shopping: '🛍️ Shopping',
      general: '🏷️ General'
    };
    const label = catLabels[paisaPersonalCategoryFilter] || paisaPersonalCategoryFilter;
    chips.push(
      '<span class="paisa-active-chip chip-category">' +
        '<iconify-icon icon="lucide:tag"></iconify-icon> ' +
        '<span>' + label + '</span>' +
        '<button type="button" class="paisa-active-chip-close" onclick="selectPaisaPersonalSheetCategory(\'all\')" aria-label="Remove filter">&times;</button>' +
      '</span>'
    );
  }

  if (isDateActive) {
    count++;
    chips.push(
      '<span class="paisa-active-chip chip-date" onclick="triggerPaisaTableDatePicker(\'personal\')" title="Change date">' +
        '<iconify-icon icon="lucide:calendar-days"></iconify-icon> ' +
        '<span>' + formatDateDMY(activeDateVal) + '</span>' +
        '<button type="button" class="paisa-active-chip-close" onclick="event.stopPropagation(); clearPaisaDateFilter(\'personal\')" aria-label="Remove filter">&times;</button>' +
      '</span>'
    );
  }

  // 5. Update Filter Button & Badges
  const filterBtn = document.getElementById('paisaPersonalFilterBtn');
  const filterBadge = document.getElementById('paisaPersonalFilterBadge');
  const popup = document.getElementById('paisaPersonalFilterPopup');
  const isPopupOpen = popup && popup.classList.contains('open');

  if (filterBtn) {
    filterBtn.classList.toggle('active', count > 0 || isPopupOpen);
    filterBtn.classList.toggle('has-active', count > 0);
  }

  if (filterBadge) {
    filterBadge.textContent = String(count);
    filterBadge.classList.toggle('show', count > 0);
    filterBadge.classList.toggle('hidden', count === 0);
  }

  // 6. Update Active Chips Row
  const bar = document.getElementById('paisaPersonalActiveFiltersBar');
  const container = document.getElementById('paisaPersonalActiveChipsContainer');
  if (bar && container) {
    if (chips.length > 0) {
      container.innerHTML = chips.join('');
      bar.classList.remove('hidden');
    } else {
      container.innerHTML = '';
      bar.classList.add('hidden');
    }
  }
}

function updatePaisaActiveFiltersUI() {
  // 1. Sync Popup Type chips / buttons
  const typeGrid = document.getElementById('paisaSheetTypeGrid');
  if (typeGrid) {
    typeGrid.querySelectorAll('[data-type]').forEach(btn => {
      const match = btn.getAttribute('data-type') === paisaTxnFilter;
      btn.classList.toggle('active', match);
      btn.classList.toggle('checked', match);
    });
  }

  // 2. Sync Popup Mode chips / buttons
  const modeGrid = document.getElementById('paisaSheetModeGrid');
  if (modeGrid) {
    modeGrid.querySelectorAll('[data-mode]').forEach(btn => {
      const match = btn.getAttribute('data-mode') === paisaTxnModeFilter;
      btn.classList.toggle('active', match);
      btn.classList.toggle('checked', match);
    });
  }

  // 3. Sync Date Filter display
  const isDateActive = Boolean(paisaSelectedPeriod && paisaSelectedPeriod.startsWith('date:'));
  const activeDateVal = isDateActive ? paisaSelectedPeriod.replace('date:', '') : '';
  const dateBtnText = document.getElementById('paisaDateFilterBtnText');
  const dateClearBtn = document.getElementById('paisaDateFilterClearBtn');
  if (dateBtnText) {
    dateBtnText.textContent = isDateActive && activeDateVal ? formatDateDMY(activeDateVal) : 'Specific Day';
  }
  if (dateClearBtn) {
    dateClearBtn.classList.toggle('hidden', !isDateActive);
  }

  // 4. Calculate active filter count and chips
  let count = 0;
  const chips = [];

  if (paisaTxnFilter !== 'all') {
    count++;
    let label = 'Inflow';
    let chipClass = 'chip-inflow';
    let iconLucide = 'lucide:arrow-down-left';
    if (paisaTxnFilter === 'spent') {
      label = 'Outflow';
      chipClass = 'chip-outflow';
      iconLucide = 'lucide:arrow-up-right';
    } else if (paisaTxnFilter === 'personal') {
      label = 'Transfers';
      chipClass = 'chip-transfer';
      iconLucide = 'lucide:rotate-cw';
    }
    chips.push(
      '<span class="paisa-active-chip ' + chipClass + '">' +
        '<iconify-icon icon="' + iconLucide + '"></iconify-icon> ' +
        '<span>' + label + '</span>' +
        '<button type="button" class="paisa-active-chip-close" onclick="setPaisaTxnFilter(\'all\')" aria-label="Remove filter">&times;</button>' +
      '</span>'
    );
  }

  if (paisaTxnModeFilter !== 'all') {
    count++;
    const isCash = paisaTxnModeFilter === 'cash';
    chips.push(
      '<span class="paisa-active-chip chip-mode">' +
        '<iconify-icon icon="' + (isCash ? 'lucide:banknote' : 'lucide:credit-card') + '"></iconify-icon> ' +
        '<span>' + (isCash ? 'Cash' : 'Online') + '</span>' +
        '<button type="button" class="paisa-active-chip-close" onclick="handlePaisaModeFilterChange(\'all\')" aria-label="Remove filter">&times;</button>' +
      '</span>'
    );
  }

  if (isDateActive) {
    count++;
    chips.push(
      '<span class="paisa-active-chip chip-date" onclick="triggerPaisaTableDatePicker(\'virtual\')" title="Change date">' +
        '<iconify-icon icon="lucide:calendar-days"></iconify-icon> ' +
        '<span>' + formatDateDMY(activeDateVal) + '</span>' +
        '<button type="button" class="paisa-active-chip-close" onclick="event.stopPropagation(); clearPaisaDateFilter(\'virtual\')" aria-label="Remove filter">&times;</button>' +
      '</span>'
    );
  }

  // 5. Update Filter Button & Badges
  const filterBtn = document.getElementById('filterBtn') || document.getElementById('paisaFilterBtn') || document.getElementById('paisaFilterTriggerBtn');
  const filterBadge = document.getElementById('filterBadge') || document.getElementById('paisaFilterBadge') || document.getElementById('paisaActiveFilterBadge');
  const popup = document.getElementById('filterPopup') || document.getElementById('paisaFilterPopup');
  const isPopupOpen = popup && popup.classList.contains('open');

  if (filterBtn) {
    filterBtn.classList.toggle('active', count > 0 || isPopupOpen);
    filterBtn.classList.toggle('has-active', count > 0);
  }

  if (filterBadge) {
    filterBadge.textContent = String(count);
    filterBadge.classList.toggle('show', count > 0);
    filterBadge.classList.toggle('hidden', count === 0);
  }

  // 6. Update Active Chips Row
  const bar = document.getElementById('paisaActiveFiltersBar');
  const container = document.getElementById('paisaActiveChipsContainer');
  if (bar && container) {
    if (chips.length > 0) {
      container.innerHTML = chips.join('');
      bar.classList.remove('hidden');
    } else {
      container.innerHTML = '';
      bar.classList.add('hidden');
    }
  }
}

// Global outside click & Escape listener for Filter Popup
if (typeof window !== 'undefined' && !window.__paisaFilterPopupBound) {
  window.__paisaFilterPopupBound = true;
  document.addEventListener('click', function(e) {
    const popup = document.getElementById('filterPopup') || document.getElementById('paisaFilterPopup');
    const btn = document.getElementById('filterBtn') || document.getElementById('paisaFilterBtn');
    const personalPopup = document.getElementById('paisaPersonalFilterPopup');
    const personalBtn = document.getElementById('paisaPersonalFilterBtn');
    const cdp = document.getElementById('globalCustomDatePickerPopup');
    if (popup && popup.classList.contains('open')) {
      if (cdp && cdp.contains(e.target)) return;
      if (!popup.contains(e.target) && e.target !== btn && !(btn && btn.contains(e.target))) {
        closePaisaFilterPopup();
      }
    }
    if (personalPopup && personalPopup.classList.contains('open')) {
      if (cdp && cdp.contains(e.target)) return;
      if (!personalPopup.contains(e.target) && e.target !== personalBtn && !(personalBtn && personalBtn.contains(e.target))) {
        closePaisaPersonalFilterPopup();
      }
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closePaisaFilterPopup();
      closePaisaPersonalFilterPopup();
    }
  });
}

// --- Paisa Account Tab Switcher (Virtual vs Personal) ---

var currentPaisaAccountTab = 'virtual';
var paisaPersonalTxnFilter = 'all';
var paisaPersonalCategoryFilter = 'all';

function setPaisaPersonalTxnFilter(filter, btn) {
  paisaPersonalTxnFilter = filter;
  const row = document.getElementById('paisaPersonalTxnFilterRow');
  if (row) {
    row.querySelectorAll('.paisa-txn-chip').forEach(c => c.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }
  renderPersonalTransactionsFeed();
}

function switchPaisaAccountTab(tab) {
  currentPaisaAccountTab = tab || 'virtual';
  const virtualView = document.getElementById('paisaVirtualView');
  const personalView = document.getElementById('paisaPersonalView');
  const virtualBtn = document.getElementById('paisaTabVirtualBtn');
  const personalBtn = document.getElementById('paisaTabPersonalBtn');

  if (currentPaisaAccountTab === 'personal') {
    if (virtualView) virtualView.classList.add('hidden');
    if (personalView) personalView.classList.remove('hidden');
    if (virtualBtn) {
      virtualBtn.classList.remove('active');
      virtualBtn.setAttribute('aria-selected', 'false');
    }
    if (personalBtn) {
      personalBtn.classList.add('active');
      personalBtn.setAttribute('aria-selected', 'true');
    }
    reconcilePersonalTransactions();
    renderPersonalAccountCard();
    renderPersonalTransactionsFeed();
    if (typeof updatePaisaPersonalActiveFiltersUI === 'function') {
      updatePaisaPersonalActiveFiltersUI();
    }
  } else {
    if (virtualView) virtualView.classList.remove('hidden');
    if (personalView) personalView.classList.add('hidden');
    if (virtualBtn) {
      virtualBtn.classList.add('active');
      virtualBtn.setAttribute('aria-selected', 'true');
    }
    if (personalBtn) {
      personalBtn.classList.remove('active');
      personalBtn.setAttribute('aria-selected', 'false');
    }
    renderPaisaTab();
  }
}

function getFilteredPersonalTxns(baseList) {
  const filterFn = getPaisaDateRangeFilter(paisaPersonalSelectedPeriod);
  let list = baseList || (allPersonalTransactions || []).filter(filterFn);

  // 1. Type filter for Personal
  if (paisaPersonalTxnFilter === 'transfer_in') {
    list = list.filter(t => t.type === 'transfer_in');
  } else if (paisaPersonalTxnFilter === 'personal_spent') {
    list = list.filter(t => t.type === 'personal_spent');
  }

  // 1b. Category filter for Personal
  if (paisaPersonalCategoryFilter && paisaPersonalCategoryFilter !== 'all') {
    list = list.filter(t => (t.category || '').toLowerCase() === paisaPersonalCategoryFilter.toLowerCase());
  }

  // 2. Search query filter
  if (paisaPersonalTxnSearchQuery) {
    const q = paisaPersonalTxnSearchQuery;
    list = list.filter(t => {
      const note = (t.note || '').toLowerCase();
      const cat = (t.category || '').toLowerCase();
      const amt = String(t.amount || '');
      return note.includes(q) || cat.includes(q) || amt.includes(q);
    });
  }

  return list;
}

function renderPersonalTransactionsFeed() {
  const container = document.getElementById('paisaPersonalTransactionsFeed');
  const badge = document.getElementById('paisaPersonalTxnCountBadge');
  if (!container) return;

  const list = getFilteredPersonalTxns();

  // Calculate and update Live Filter Totals Strip for Personal (Transferred In, Spent, Balance)
  let totalIn = 0;
  let totalOut = 0;
  (list || []).forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'transfer_in') totalIn += amt;
    else if (t.type === 'personal_spent') totalOut += amt;
  });
  const net = totalIn - totalOut;

  const pEarnEl = document.getElementById('paisaPersonalFilteredEarningVal');
  const pExpEl = document.getElementById('paisaPersonalFilteredExpenseVal');
  const pBalEl = document.getElementById('paisaPersonalFilteredBalanceVal');
  if (pEarnEl) pEarnEl.textContent = `+₹${formatPaisaAmount(totalIn)}`;
  if (pExpEl) pExpEl.textContent = `−₹${formatPaisaAmount(totalOut)}`;
  if (pBalEl) {
    pBalEl.textContent = `${net < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(net))}`;
    pBalEl.classList.toggle('is-negative', net < 0);
  }

  if (badge) badge.textContent = list.length;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="paisa-empty-feed">
        <div><iconify-icon icon="lucide:wallet"></iconify-icon></div>
        <div>No personal transactions found for this filter</div>
        <div>Transfer money from Virtual Account or record personal spendings.</div>
        <div>
          <button type="button" class="paisa-personal-btn paisa-transfer-btn" onclick="openPaisaTransferModal()"><iconify-icon icon="lucide:upload"></iconify-icon> Transfer In</button>
          <button type="button" class="paisa-personal-btn paisa-personal-spend-btn" onclick="openPaisaPersonalSpendModal()"><iconify-icon icon="lucide:minus-circle"></iconify-icon> Personal Spent</button>
        </div>
      </div>
    `;
    return;
  }

  const sorted = list.slice().sort((a, b) => {
    const dateCmp = (b.date || '').localeCompare(a.date || '');
    if (dateCmp !== 0) return dateCmp;
    return (b.created_at || '').localeCompare(a.created_at || '');
  });

  const displayList = sorted.slice(0, 35);
  const todayStr = getTodayDateString();
  const yestDate = new Date();
  yestDate.setDate(yestDate.getDate() - 1);
  const yesterdayStr = `${yestDate.getFullYear()}-${String(yestDate.getMonth() + 1).padStart(2, '0')}-${String(yestDate.getDate()).padStart(2, '0')}`;

  const groups = {};
  displayList.forEach(t => {
    const d = t.date || todayStr;
    if (!groups[d]) groups[d] = [];
    groups[d].push(t);
  });

  let html = '';
  const dateKeys = Object.keys(groups).sort().reverse();

  dateKeys.forEach((dateKey, idx) => {
    const isExpanded = idx === 0;
    let headerLabel = dateKey;
    if (dateKey === todayStr) {
      headerLabel = 'Today';
    } else if (dateKey === yesterdayStr) {
      headerLabel = 'Yesterday';
    } else {
      try {
        const [y, m, day] = dateKey.split('-');
        const parsedD = new Date(parseInt(y), parseInt(m) - 1, parseInt(day));
        headerLabel = parsedD.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      } catch (e) {
        headerLabel = dateKey;
      }
    }

    let dailyIn = 0;
    let dailyOut = 0;
    groups[dateKey].forEach(t => {
      const amt = parseFloat(t.amount) || 0;
      if (t.type === 'transfer_in') dailyIn += amt;
      else if (t.type === 'personal_spent') dailyOut += amt;
    });

    let summaryHtml = '';
    if (dailyIn > 0 || dailyOut > 0) {
      const parts = [];
      if (dailyIn > 0) parts.push(`<span class="paisa-daily-pill pill-earning"><iconify-icon icon="lucide:trending-up"></iconify-icon> +₹${formatPaisaAmount(dailyIn)}</span>`);
      if (dailyOut > 0) parts.push(`<span class="paisa-daily-pill pill-expense"><iconify-icon icon="lucide:trending-down"></iconify-icon> −₹${formatPaisaAmount(dailyOut)}</span>`);
      summaryHtml = `<div class="paisa-daily-summary">${parts.join('')}</div>`;
    }

    let mobileCardsHtml = '';
    let desktopTableRowsHtml = '';

    groups[dateKey].forEach(t => {
      const isIn = t.type === 'transfer_in';
      const amt = parseFloat(t.amount) || 0;
      const iconHtml = isIn
        ? `<div class="paisa-tx-icon tx-icon-recv"><iconify-icon icon="lucide:arrow-down-left"></iconify-icon></div>`
        : `<div class="paisa-tx-icon tx-icon-spend"><iconify-icon icon="lucide:shopping-bag"></iconify-icon></div>`;
      const pillSign = isIn ? '+' : '−';
      const typeBadge = isIn
        ? `<span class="table-type-label type-recv"><iconify-icon icon="lucide:arrow-down-left"></iconify-icon> Transferred In</span>`
        : `<span class="table-type-label type-spend"><iconify-icon icon="lucide:shopping-bag"></iconify-icon> Spent</span>`;
      const payeeLabel = isIn ? 'Transferred from Virtual' : escapeHtml(t.note || 'Personal Expense');
      const subLine = isIn ? (t.note ? escapeHtml(t.note) : 'Wallet Inflow') : (t.category ? escapeHtml(t.category.toUpperCase()) : 'Personal Outflow');

      const clickHandler = `onclick="openPaisaDetailModal('${escapeHtml(t.id)}')"`;

      // 1. Mobile card
      mobileCardsHtml += `
        <div class="paisa-tx-row" ${clickHandler}>
          ${iconHtml}
          <div class="paisa-tx-info">
            <div class="tx-payee-title">${payeeLabel}</div>
            <div class="tx-sub-meta">${subLine}</div>
          </div>
          <div class="paisa-tx-trailing">
            <div class="tx-amt-text ${isIn ? 'text-green' : 'text-red'}">
              ${pillSign}₹${formatPaisaAmount(amt)}
            </div>
            ${t.type === 'personal_spent' ? `<button type="button" class="paisa-del-mini-btn" onclick="event.stopPropagation(); deletePersonalTransaction('${escapeHtml(t.id)}')" title="Delete entry"><iconify-icon icon="lucide:trash-2"></iconify-icon></button>` : ''}
          </div>
        </div>
      `;

      // 2. Desktop table row
      desktopTableRowsHtml += `
        <tr class="paisa-table-row ${isIn ? 'row-recv' : 'row-spend'}" ${clickHandler}>
          <td>${typeBadge}</td>
          <td>
            <div class="table-payee-name">${payeeLabel}</div>
          </td>
          <td>
            <div class="table-meta-text">${subLine}</div>
          </td>
          <td>
            <span class="table-amount ${isIn ? 'amt-recv' : 'amt-spend'}">${pillSign}₹${formatPaisaAmount(amt)}</span>
            ${t.type === 'personal_spent' ? `<button type="button" class="paisa-del-mini-btn" onclick="event.stopPropagation(); deletePersonalTransaction('${escapeHtml(t.id)}')" title="Delete entry"><iconify-icon icon="lucide:trash-2"></iconify-icon></button>` : ''}
          </td>
        </tr>
      `;
    });

    const dailyNet = dailyIn - dailyOut;

    html += `
      <div class="paisa-date-group-block${isExpanded ? '' : ' collapsed'}">
        <!-- iOS Settings Style Header -->
        <div class="paisa-date-group-header" onclick="togglePaisaDateGroup(this)" role="button" aria-expanded="${isExpanded ? 'true' : 'false'}">
          <div class="header-left">
            <iconify-icon icon="lucide:calendar-days"></iconify-icon>
            <span>${headerLabel}</span>
          </div>
          <div class="header-right">
            ${dailyIn > 0 ? `
              <div class="summary-stat in">
                <iconify-icon icon="lucide:trending-up"></iconify-icon>
                +₹${formatPaisaAmount(dailyIn)}
              </div>` : ''}
            ${dailyOut > 0 ? `
              <div class="summary-stat out">
                <iconify-icon icon="lucide:trending-down"></iconify-icon>
                −₹${formatPaisaAmount(dailyOut)}
              </div>` : ''}
            <iconify-icon icon="lucide:chevron-down" class="chevron"></iconify-icon>
          </div>
        </div>

        <!-- Collapsible Content -->
        <div class="table-content${isExpanded ? ' open' : ''}">
          <div class="table-inner">
            <!-- Mobile View: List + Footer -->
            <div class="paisa-mobile-view-wrap">
              <div class="paisa-tx-cards-mobile">
                ${mobileCardsHtml}
              </div>
              <div class="table-footer">
                <div class="footer-stat">
                  <span class="footer-label">Transferred In</span>
                  <span class="footer-value green">+₹${formatPaisaAmount(dailyIn)}</span>
                </div>
                <div class="footer-stat">
                  <span class="footer-label">Spent</span>
                  <span class="footer-value red">−₹${formatPaisaAmount(dailyOut)}</span>
                </div>
                <div class="footer-stat">
                  <span class="footer-label">Net Remaining</span>
                  <span class="footer-value ${dailyNet >= 0 ? 'green' : 'red'}">
                    ${dailyNet < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(dailyNet))}
                  </span>
                </div>
              </div>
            </div>

            <!-- Desktop View: Direct Table with Footer in tfoot -->
            <table class="paisa-desktop-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Description / Payee</th>
                  <th>Category &amp; Remarks</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                ${desktopTableRowsHtml}
              </tbody>
              <tfoot>
                <tr class="table-footer-row">
                  <td colspan="4">
                    <div class="table-footer">
                      <div class="footer-stat">
                        <span class="footer-label">Transferred In</span>
                        <span class="footer-value green">+₹${formatPaisaAmount(dailyIn)}</span>
                      </div>
                      <div class="footer-stat">
                        <span class="footer-label">Spent</span>
                        <span class="footer-value red">−₹${formatPaisaAmount(dailyOut)}</span>
                      </div>
                      <div class="footer-stat">
                        <span class="footer-label">Net Remaining</span>
                        <span class="footer-value ${dailyNet >= 0 ? 'green' : 'red'}">
                          ${dailyNet < 0 ? '−' : ''}₹${formatPaisaAmount(Math.abs(dailyNet))}
                        </span>
                      </div>
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function deletePersonalTransaction(id) {
  if (!confirm('Are you sure you want to delete this personal expense?')) return;
  const idx = (allPersonalTransactions || []).findIndex(t => String(t.id) === String(id));
  if (idx === -1) return;

  allPersonalTransactions.splice(idx, 1);
  savePersonalData(false);
  closePaisaModal('paisaDetailModal');
  renderPersonalAccountCard();
  renderPersonalTransactionsFeed();

  if (typeof ensureSupabaseClient === 'function' && ensureSupabaseClient()) {
    (async () => {
      try {
        if (id && !id.startsWith('personal_spent_') && !id.startsWith('personal_in_')) {
          await supabaseClient.from('personal_transactions').delete().eq('id', id);
        }
      } catch (err) {
        console.warn('Supabase personal delete error:', err);
      }
    })();
  }
  showPaisaToast('🗑️ Personal transaction removed');
}

if (typeof deletePersonalTransaction !== 'undefined') window.deletePersonalTransaction = deletePersonalTransaction;

// ==============================================================================
// PAISA: Export Statement as Image (High-DPI Retina PNG)
// ==============================================================================

function exportPaisaStatementAsImage(accountType = 'virtual') {
  try {
    const isPersonal = accountType === 'personal';
    const periodKey = isPersonal ? (paisaPersonalSelectedPeriod || 'month') : (paisaSelectedPeriod || 'month');
    const periodLabel = getPaisaPeriodLabel(periodKey);
    const filterFn = getPaisaDateRangeFilter(periodKey);
    
    let rawList = isPersonal
      ? getFilteredPersonalTxns((allPersonalTransactions || []).filter(filterFn))
      : getFilteredPaisaTxns(allPaisaTransactions.filter(filterFn));

    // Sort by date descending
    const sortedList = rawList.slice().sort((a, b) => {
      const dateCmp = (b.date || '').localeCompare(a.date || '');
      if (dateCmp !== 0) return dateCmp;
      return (b.created_at || '').localeCompare(a.created_at || '');
    }).slice(0, 45); // up to 45 entries for statement export

    // Compute totals for this exact filtered statement
    let totalIn = 0;
    let totalOut = 0;
    rawList.forEach(t => {
      const amt = parseFloat(t.amount) || 0;
      if (isPersonal) {
        if (t.type === 'transfer_in') totalIn += amt;
        else if (t.type === 'personal_spent') totalOut += amt;
      } else {
        if (t.type === 'received') totalIn += amt;
        else if (t.type === 'spent' || t.type === 'transfer_to_personal') totalOut += amt;
      }
    });
    const net = totalIn - totalOut;

    // High-DPI canvas setup (2x resolution for crystal clear print & sharing)
    const scale = 2;
    const width = 880;
    const headerHeight = 205;
    const rowHeight = 40;
    const tableHeaderHeight = 38;
    const footerHeight = 65;
    const tableHeight = Math.max(sortedList.length, 1) * rowHeight + tableHeaderHeight;
    const height = headerHeight + tableHeight + footerHeight;

    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);

    // 1. Background — Clean white canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Top Brand Gold & Emerald Border Line
    const brandGold = '#d97706';
    const brandEmerald = '#059669';
    const brandViolet = '#7c3aed';
    const accentColor = isPersonal ? brandViolet : brandEmerald;

    ctx.fillStyle = accentColor;
    ctx.fillRect(0, 0, width, 5);

    // 2. Official Chambers Crest & Header Branding
    // Crest Emblem Badge
    const crestX = 52;
    const crestY = 52;
    const crestR = 22;

    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(crestX, crestY, crestR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = brandGold;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Scales of Justice Emblem in Crest
    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚖', crestX, crestY);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';

    // Chambers Identity
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif, -apple-system';
    ctx.fillText('CHAMBERS OF ADVOCATE ATUL KUMAR MISHRA', 86, 46);

    ctx.fillStyle = '#64748b';
    ctx.font = '500 11.5px sans-serif';
    ctx.fillText('High Court & Civil Courts • Fiduciary Ledger & Statement of Accounts', 86, 64);

    // Statement title & Category sub-badge
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 16px sans-serif';
    const stmtTitle = isPersonal ? 'PERSONAL WALLET STATEMENT' : 'PRACTICE ACCOUNT FIDUCIARY LEDGER';
    ctx.fillText(stmtTitle, 30, 102);

    // Period pill badge (Right aligned)
    ctx.font = 'bold 11px sans-serif';
    const badgeText = 'Period: ' + periodLabel;
    const badgeTextWidth = ctx.measureText(badgeText).width;
    const badgeW = Math.max(180, badgeTextWidth + 32);
    const badgeX = width - 30 - badgeW;

    ctx.fillStyle = isPersonal ? '#f5f3ff' : '#f0fdf4';
    ctx.beginPath();
    ctx.roundRect(badgeX, 36, badgeW, 28, 14);
    ctx.fill();
    ctx.strokeStyle = isPersonal ? '#c4b5fd' : '#86efac';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = isPersonal ? '#6d28d9' : '#15803d';
    ctx.textAlign = 'center';
    ctx.fillText(badgeText, badgeX + (badgeW / 2), 54);
    ctx.textAlign = 'left';

    // 3. Summary Metric Cards
    const boxY = 124;
    const boxW = (width - 60 - 24) / 3;
    const boxH = 58;

    // Card 1: Total Inflow
    ctx.fillStyle = '#f0fdf4';
    ctx.beginPath();
    ctx.roundRect(30, boxY, boxW, boxH, 8);
    ctx.fill();
    ctx.strokeStyle = '#bbf7d0';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#64748b';
    ctx.font = '700 9.5px sans-serif';
    ctx.fillText(isPersonal ? 'TOTAL TRANSFERRED IN' : 'TOTAL PRACTICE INFLOW', 42, boxY + 22);
    ctx.fillStyle = '#15803d';
    ctx.font = 'bold 18px monospace, sans-serif';
    ctx.fillText('+₹' + formatPaisaAmount(totalIn), 42, boxY + 45);

    // Card 2: Total Outflow
    ctx.fillStyle = '#fef2f2';
    ctx.beginPath();
    ctx.roundRect(30 + boxW + 12, boxY, boxW, boxH, 8);
    ctx.fill();
    ctx.strokeStyle = '#fecaca';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#64748b';
    ctx.font = '700 9.5px sans-serif';
    ctx.fillText(isPersonal ? 'TOTAL PERSONAL SPENT' : 'TOTAL PRACTICE OUTFLOW', 42 + boxW + 12, boxY + 22);
    ctx.fillStyle = '#dc2626';
    ctx.font = 'bold 18px monospace, sans-serif';
    ctx.fillText('−₹' + formatPaisaAmount(totalOut), 42 + boxW + 12, boxY + 45);

    // Card 3: Remaining Balance / Net
    ctx.fillStyle = isPersonal ? '#faf5ff' : '#eff6ff';
    ctx.beginPath();
    ctx.roundRect(30 + (boxW + 12) * 2, boxY, boxW, boxH, 8);
    ctx.fill();
    ctx.strokeStyle = isPersonal ? '#e9d5ff' : '#bfdbfe';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#64748b';
    ctx.font = '700 9.5px sans-serif';
    ctx.fillText(isPersonal ? 'DISPOSABLE BALANCE' : 'NET OPERATING BALANCE', 42 + (boxW + 12) * 2, boxY + 22);
    ctx.fillStyle = net >= 0 ? '#1d4ed8' : '#dc2626';
    ctx.font = 'bold 18px monospace, sans-serif';
    ctx.fillText((net < 0 ? '−' : '') + '₹' + formatPaisaAmount(Math.abs(net)), 42 + (boxW + 12) * 2, boxY + 45);

    // 4. Subtle Background Fiduciary Seal Watermark
    ctx.save();
    ctx.globalAlpha = 0.035;
    const wmCenterX = width / 2;
    const wmCenterY = headerHeight + (tableHeight / 2);
    const wmRadius = 130;

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(wmCenterX, wmCenterY, wmRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(wmCenterX, wmCenterY, wmRadius - 10, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 95px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚖', wmCenterX, wmCenterY - 10);

    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('CHAMBERS OF ADVOCATE ATUL KUMAR MISHRA', wmCenterX, wmCenterY + 65);
    ctx.fillText('OFFICIAL AUDIT TRAIL • VERIFIED FIDUCIARY LEDGER', wmCenterX, wmCenterY + 82);
    ctx.restore();

    // 5. Ledger Table Header
    const tableStartY = headerHeight + 8;
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(30, tableStartY, width - 60, tableHeaderHeight, [6, 6, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(30, tableStartY + tableHeaderHeight - 1, width - 60, 1);

    ctx.fillStyle = '#475569';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('DATE', 44, tableStartY + 24);
    ctx.fillText('NATURE', 130, tableStartY + 24);
    ctx.fillText('PARTY / PAYEE & PURPOSE', 230, tableStartY + 24);
    ctx.fillText('CASE & NOTE', 480, tableStartY + 24);
    ctx.fillText('MODE', 690, tableStartY + 24);
    ctx.textAlign = 'right';
    ctx.fillText('AMOUNT (₹)', width - 44, tableStartY + 24);
    ctx.textAlign = 'left';

    // 6. Ledger Table Rows
    let curY = tableStartY + tableHeaderHeight;
    if (sortedList.length === 0) {
      ctx.fillStyle = '#f9fafb';
      ctx.fillRect(30, curY, width - 60, rowHeight);
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'italic 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('No recorded transactions found for this period.', width / 2, curY + 25);
      ctx.textAlign = 'left';
      curY += rowHeight;
    } else {
      sortedList.forEach((t, idx) => {
        const isEven = idx % 2 === 0;
        ctx.fillStyle = isEven ? '#ffffff' : '#f8fafc';
        ctx.fillRect(30, curY, width - 60, rowHeight);

        // Hairline bottom border
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(30, curY + rowHeight - 1, width - 60, 1);

        const isRecv = isPersonal ? (t.type === 'transfer_in') : (t.type === 'received');
        const isTransfer = !isPersonal && t.type === 'transfer_to_personal';
        const amt = parseFloat(t.amount) || 0;

        // Date
        ctx.fillStyle = '#334155';
        ctx.font = '11px monospace, sans-serif';
        const dateText = t.date || '—';
        ctx.fillText(dateText, 44, curY + 25);

        // Nature Badge (No emojis, crisp typography)
        const typePillX = 130;
        const typePillY = curY + 10;
        const typePillW = 76;
        const typePillH = 20;

        ctx.beginPath();
        ctx.roundRect(typePillX, typePillY, typePillW, typePillH, 4);

        if (isRecv) {
          ctx.fillStyle = '#dcfce7';
          ctx.fill();
          ctx.fillStyle = '#15803d';
          ctx.font = 'bold 9.5px sans-serif';
          ctx.fillText(isPersonal ? 'INFLOW' : 'INFLOW', typePillX + 16, typePillY + 14);
        } else if (isTransfer) {
          ctx.fillStyle = '#f3e8ff';
          ctx.fill();
          ctx.fillStyle = '#7c3aed';
          ctx.font = 'bold 9.5px sans-serif';
          ctx.fillText('TRANSFER', typePillX + 11, typePillY + 14);
        } else {
          ctx.fillStyle = '#fee2e2';
          ctx.fill();
          ctx.fillStyle = '#b91c1c';
          ctx.font = 'bold 9.5px sans-serif';
          ctx.fillText('OUTFLOW', typePillX + 13, typePillY + 14);
        }

        // Party / Payee
        ctx.fillStyle = '#0f172a';
        ctx.font = '600 11.5px sans-serif';
        const payeeText = (t.client_payee || (isPersonal ? (t.type === 'transfer_in' ? 'Practice Account' : 'Personal Spend') : 'Expense'));
        ctx.fillText(payeeText.length > 27 ? payeeText.slice(0, 25) + '…' : payeeText, 230, curY + 25);

        // Case & Note
        ctx.fillStyle = '#64748b';
        ctx.font = '11px sans-serif';
        const noteText = [t.case_no ? '[' + t.case_no + ']' : '', t.note || t.category || ''].filter(Boolean).join(' ');
        ctx.fillText(noteText.length > 28 ? noteText.slice(0, 26) + '…' : (noteText || '—'), 480, curY + 25);

        // Payment Mode
        ctx.fillStyle = '#475569';
        ctx.font = '10.5px sans-serif';
        ctx.fillText(isTransfer ? 'Internal' : (t.payment_mode || 'Cash'), 690, curY + 25);

        // Monospace Tabular Amount
        ctx.textAlign = 'right';
        ctx.font = 'bold 12.5px monospace, sans-serif';
        ctx.fillStyle = isRecv ? '#15803d' : '#dc2626';
        ctx.fillText((isRecv ? '+' : '−') + '₹' + formatPaisaAmount(amt), width - 44, curY + 25);
        ctx.textAlign = 'left';

        curY += rowHeight;
      });
    }

    // 7. Certified Statement Footer
    const footerY = curY + 15;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(30, footerY, width - 60, 1);

    ctx.fillStyle = '#64748b';
    ctx.font = '10px sans-serif';
    const timeNow = new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const auditId = 'CB-AUDIT-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    ctx.fillText('Generated on ' + timeNow + ' • Ref: ' + auditId + ' • Entries: ' + rawList.length, 30, footerY + 22);

    ctx.textAlign = 'right';
    ctx.font = '600 10px sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText('Digitally Verified Fiduciary Audit Record • CaseBook Legal OS', width - 30, footerY + 22);
    ctx.textAlign = 'left';

    // 8. Trigger PNG Download
    const downloadDate = periodKey.startsWith('date:') ? periodKey.replace('date:', '') : getTodayDateString();
    const fileName = (isPersonal ? 'Personal_Wallet_Statement_' : 'Practice_Fiduciary_Statement_') + downloadDate + '.png';

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = fileName;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showPaisaToast('Statement exported successfully as verified image.');
  } catch (err) {
    console.error('Failed to export statement image:', err);
    showPaisaToast('Failed to export statement image.');
  }
}

if (typeof switchPaisaAccountTab !== 'undefined') window.switchPaisaAccountTab = switchPaisaAccountTab;
if (typeof setPaisaPersonalTxnFilter !== 'undefined') window.setPaisaPersonalTxnFilter = setPaisaPersonalTxnFilter;

function promptSetPersonalBudgetCap() {
  const currentCap = localStorage.getItem('casebook_personal_budget_cap') || '30000';
  const newCap = prompt('Set Monthly Personal Spend Target (₹):', currentCap);
  if (newCap !== null) {
    const parsed = parseFloat(newCap.replace(/,/g, ''));
    if (!isNaN(parsed) && parsed > 0) {
      localStorage.setItem('casebook_personal_budget_cap', parsed);
      renderPersonalBudgetPulse();
      if (typeof showPaisaToast === 'function') {
        showPaisaToast('🎯 Personal spend target set to ₹' + formatPaisaAmount(parsed));
      }
    }
  }
}

function renderPersonalBudgetPulse() {
  const card = document.getElementById('paisaPersonalBudgetPulseCard');
  if (!card) return;

  const now = new Date();
  const totalDaysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const currentDay = now.getDate();
  const daysRemaining = Math.max(1, totalDaysInMonth - currentDay + 1);

  const activePeriod = (typeof window !== 'undefined' && window.paisaPersonalSelectedPeriod)
    ? window.paisaPersonalSelectedPeriod
    : (typeof paisaPersonalSelectedPeriod !== 'undefined' ? paisaPersonalSelectedPeriod : 'month');
  const filterFn = (typeof getPaisaDateRangeFilter === 'function')
    ? getPaisaDateRangeFilter(activePeriod)
    : () => true;

  let periodSpent = 0;
  let periodIn = 0;
  const catTotals = {};

  const catMeta = {
    groceries: { name: 'Food & Dining', icon: '<iconify-icon icon="lucide:utensils"></iconify-icon>', tintClass: 'icon-amber' },
    fuel: { name: 'Fuel & Travel', icon: '<iconify-icon icon="lucide:car"></iconify-icon>', tintClass: 'icon-blue' },
    bills: { name: 'Bills & Utilities', icon: '<iconify-icon icon="lucide:lightbulb"></iconify-icon>', tintClass: 'icon-purple' },
    medical: { name: 'Health & Medical', icon: '<iconify-icon icon="lucide:activity"></iconify-icon>', tintClass: 'icon-pink' },
    shopping: { name: 'Shopping & Misc', icon: '<iconify-icon icon="lucide:shopping-bag"></iconify-icon>', tintClass: 'icon-green' },
    family: { name: 'Family & Home', icon: '<iconify-icon icon="lucide:home"></iconify-icon>', tintClass: 'icon-indigo' },
    other: { name: 'Other Expenses', icon: '<iconify-icon icon="lucide:archive"></iconify-icon>', tintClass: 'icon-slate' }
  };

  (allPersonalTransactions || []).forEach(t => {
    if (filterFn(t)) {
      const amt = parseFloat(t.amount) || 0;
      if (t.type === 'personal_spent') {
        periodSpent += amt;
        let catKey = (t.category || '').toLowerCase();
        if (!catKey || !catMeta[catKey]) {
          const noteLower = (t.note || '').toLowerCase();
          if (noteLower.includes('food') || noteLower.includes('lunch') || noteLower.includes('dinner') || noteLower.includes('grocer') || noteLower.includes('tea') || noteLower.includes('cafe')) catKey = 'groceries';
          else if (noteLower.includes('fuel') || noteLower.includes('petrol') || noteLower.includes('diesel') || noteLower.includes('travel') || noteLower.includes('uber') || noteLower.includes('ola') || noteLower.includes('cab')) catKey = 'fuel';
          else if (noteLower.includes('bill') || noteLower.includes('electric') || noteLower.includes('wifi') || noteLower.includes('recharge') || noteLower.includes('rent')) catKey = 'bills';
          else if (noteLower.includes('med') || noteLower.includes('doctor') || noteLower.includes('pharm') || noteLower.includes('hospital')) catKey = 'medical';
          else if (noteLower.includes('shop') || noteLower.includes('cloth') || noteLower.includes('amazon') || noteLower.includes('flipkart')) catKey = 'shopping';
          else catKey = 'other';
        }
        catTotals[catKey] = (catTotals[catKey] || 0) + amt;
      } else if (t.type === 'transfer_in') {
        periodIn += amt;
      }
    }
  });

  const customCap = parseFloat(localStorage.getItem('casebook_personal_budget_cap'));
  const targetCap = (!isNaN(customCap) && customCap > 0) ? customCap : (periodIn > 0 ? periodIn : 30000);

  const remainingBudget = Math.max(0, targetCap - periodSpent);
  const safeDailySpend = Math.round(remainingBudget / daysRemaining);
  const spendPct = targetCap > 0 ? Math.min(100, Math.round((periodSpent / targetCap) * 100)) : 0;

  // Elements
  const statusBadge = document.getElementById('paisaPulseStatusBadge');
  const statusText = document.getElementById('paisaPulseStatusText');
  const dailySafeEl = document.getElementById('paisaPulseDailySafeVal');
  const daysRemEl = document.getElementById('paisaPulseDaysRemainingVal');
  const totalSpentEl = document.getElementById('paisaPulseTotalSpentVal');
  const capProgressEl = document.getElementById('paisaPulseCapProgressVal');
  const progressBar = document.getElementById('paisaPulseProgressBar');
  const capBoundLabel = document.getElementById('paisaPulseCapBoundLabel');
  const drainsCountEl = document.getElementById('paisaPulseDrainsCount');
  const drainsListEl = document.getElementById('paisaPulseDrainsList');
  const reserveValEl = document.getElementById('paisaPulseReserveVal');

  // Status Badge & Header Squircle Tint Logic (No border on icon)
  const headerIcon = document.getElementById('paisaPersonalPulseHeaderIcon');
  let healthState = 'safe';
  if (periodSpent === 0 || spendPct < 70) {
    healthState = 'safe';
  } else if (spendPct <= 90) {
    healthState = 'warning';
  } else {
    healthState = 'danger';
  }

  if (headerIcon) {
    
    if (healthState === 'safe') {
      headerIcon.className = 'paisa-header-icon is-success';
    } else if (healthState === 'warning') {
      headerIcon.className = 'paisa-header-icon is-warning';
    } else {
      headerIcon.className = 'paisa-header-icon is-danger';
    }
  }

  if (statusBadge && statusText) {
    statusBadge.className = 'paisa-pulse-badge';
    if (healthState === 'safe') {
      statusBadge.classList.add('pulse-badge-safe');
      statusText.textContent = 'On Track';
    } else if (healthState === 'warning') {
      statusBadge.classList.add('pulse-badge-warning');
      statusText.textContent = 'Pacing Fast';
    } else {
      statusBadge.classList.add('pulse-badge-danger');
      statusText.textContent = 'High Burn';
    }
  }

  if (dailySafeEl) {
    dailySafeEl.innerHTML = '₹' + formatPaisaAmount(safeDailySpend) + '<span class="paisa-pulse-stat-unit">/day</span>';
  }
  if (daysRemEl) {
    daysRemEl.textContent = daysRemaining + ' days left';
  }
  if (totalSpentEl) {
    totalSpentEl.textContent = '₹' + formatPaisaAmount(periodSpent);
  }
  if (capProgressEl) {
    capProgressEl.textContent = spendPct + '% of ₹' + formatPaisaAmount(targetCap);
  }
  if (progressBar) {
    progressBar.style.width = Math.min(100, spendPct) + '%';
  }
  if (capBoundLabel) {
    capBoundLabel.innerHTML = 'Target: ₹' + formatPaisaAmount(targetCap) + ' <iconify-icon icon="lucide:pencil"></iconify-icon>';
  }

  // Categories Breakdown (iOS Settings Style Table)
  if (drainsListEl) {
    const sortedCats = Object.keys(catTotals).sort((a, b) => catTotals[b] - catTotals[a]);
    if (drainsCountEl) drainsCountEl.textContent = sortedCats.length + ' active';

    if (sortedCats.length === 0) {
      drainsListEl.innerHTML = '<div class="paisa-pulse-empty-drains"><iconify-icon icon="lucide:receipt"></iconify-icon> No expenses in this period</div>';
    } else {
      const topCats = sortedCats.slice(0, 3);
      let drainsHtml = '<table class="paisa-pulse-ios-table"><tbody>';
      topCats.forEach(catKey => {
        const amt = catTotals[catKey];
        const meta = catMeta[catKey] || { name: catKey, icon: '<iconify-icon icon="lucide:archive"></iconify-icon>', tintClass: 'icon-slate' };
        const catShare = periodSpent > 0 ? Math.round((amt / periodSpent) * 100) : 0;
        drainsHtml += '<tr>' +
          '<td class="paisa-pulse-ios-cell-label">' +
            '<div class="paisa-pulse-drain-label">' +
              '<span class="paisa-pulse-drain-squircle ' + meta.tintClass + '">' + meta.icon + '</span>' +
              '<span class="paisa-pulse-drain-name">' + meta.name + '</span>' +
            '</div>' +
          '</td>' +
          '<td class="paisa-pulse-ios-cell-val">' +
            '<span class="paisa-pulse-drain-amt font-mono">' +
              '₹' + formatPaisaAmount(amt) + ' <span class="paisa-pulse-drain-pct">(' + catShare + '%)</span>' +
            '</span>' +
          '</td>' +
        '</tr>';
      });

      // Rollup if more than 3 categories
      if (sortedCats.length > 3) {
        let otherAmt = 0;
        for (let i = 3; i < sortedCats.length; i++) {
          otherAmt += catTotals[sortedCats[i]];
        }
        const otherShare = periodSpent > 0 ? Math.round((otherAmt / periodSpent) * 100) : 0;
        drainsHtml += '<tr>' +
          '<td class="paisa-pulse-ios-cell-label">' +
            '<div class="paisa-pulse-drain-label">' +
              '<span class="paisa-pulse-drain-squircle icon-slate"><iconify-icon icon="lucide:more-horizontal"></iconify-icon></span>' +
              '<span class="paisa-pulse-drain-name">+' + (sortedCats.length - 3) + ' more categories</span>' +
            '</div>' +
          '</td>' +
          '<td class="paisa-pulse-ios-cell-val">' +
            '<span class="paisa-pulse-drain-amt font-mono">' +
              '₹' + formatPaisaAmount(otherAmt) + ' <span class="paisa-pulse-drain-pct">(' + otherShare + '%)</span>' +
            '</span>' +
          '</td>' +
        '</tr>';
      }

      drainsHtml += '</tbody></table>';
      drainsListEl.innerHTML = drainsHtml;
    }
  }

  // Personal Reserve
  if (reserveValEl) {
    const balance = typeof getPersonalBalance === 'function' ? getPersonalBalance() : 0;
    reserveValEl.textContent = (balance < 0 ? '−' : '') + '₹' + formatPaisaAmount(Math.abs(balance));
    reserveValEl.classList.toggle('is-negative', balance < 0);
  }
}


function initPaisaVirtualDropdown() {
  const container = document.getElementById('paisaTimeRangeDropdown');
  const select = document.getElementById('paisaTimeRangeSelect');
  if (!container || !select) return;
  if (container._initialized) return;

  const initFn = (typeof initCustomDropdown === 'function')
    ? initCustomDropdown
    : (typeof window !== 'undefined' && typeof window.initCustomDropdown === 'function')
      ? window.initCustomDropdown
      : null;

  if (initFn) {
    initFn('paisaTimeRangeDropdown', 'paisaTimeRangeSelect', (val) => {
      handlePaisaPeriodChange(val);
    });
    if (typeof window !== 'undefined' && !window._customDropdownGlobalListenerAdded) {
      window._customDropdownGlobalListenerAdded = true;
      document.addEventListener('click', (e) => {
        if (!e.target.closest || !e.target.closest('.custom-dropdown')) {
          document.querySelectorAll('.custom-dropdown-menu.open').forEach((m) => {
            m.classList.remove('open');
            const parent = m.closest('.custom-dropdown');
            const c = parent?.querySelector('.custom-dropdown-chevron');
            if (c) c.classList.remove('rotate-180');
            const t = parent?.querySelector('.custom-dropdown-trigger');
            if (t) t.setAttribute('aria-expanded', 'false');
          });
        }
      });
    }
  }
}

function renderVirtualCashflowPulse(filteredTransactions) {
  const card = document.getElementById('paisaVirtualCashflowPulseCard');
  if (!card) return;

  const txns = filteredTransactions || [];
  let totalRecv = 0;
  let totalSpent = 0;
  let totalTrans = 0;
  let onlineRecv = 0;
  let cashRecv = 0;
  let recvCount = 0;
  let spendCount = 0;

  const catTotals = {
    court: 0,
    ticket: 0,
    travel: 0,
    food: 0,
    print: 0,
    other: 0
  };

  const catMeta = {
    court: { name: 'Court & Advocate Fees', icon: '<iconify-icon icon="lucide:scale"></iconify-icon>', tintClass: 'icon-indigo' },
    ticket: { name: 'Court Tickets', icon: '<iconify-icon icon="lucide:ticket"></iconify-icon>', tintClass: 'icon-amber' },
    travel: { name: 'Travel & Commute', icon: '<iconify-icon icon="lucide:car"></iconify-icon>', tintClass: 'icon-blue' },
    food: { name: 'Office Refreshment', icon: '<iconify-icon icon="lucide:coffee"></iconify-icon>', tintClass: 'icon-green' },
    print: { name: 'Printing & Xerox', icon: '<iconify-icon icon="lucide:printer"></iconify-icon>', tintClass: 'icon-purple' },
    other: { name: 'Misc Office Spend', icon: '<iconify-icon icon="lucide:archive"></iconify-icon>', tintClass: 'icon-slate' }
  };

  txns.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'received') {
      totalRecv += amt;
      recvCount++;
      const mode = (t.mode || t.payment_mode || 'online').toLowerCase();
      if (mode === 'cash') cashRecv += amt;
      else onlineRecv += amt;
    } else if (t.type === 'spent') {
      totalSpent += amt;
      spendCount++;
      const cat = (t.category || '').toLowerCase();
      if (catTotals[cat] !== undefined) {
        catTotals[cat] += amt;
      } else {
        catTotals.other += amt;
      }
    } else if (t.type === 'transfer_to_personal') {
      totalTrans += amt;
    }
  });

  const netBalance = totalRecv - totalSpent - totalTrans;
  const marginPct = totalRecv > 0 ? Math.round((netBalance / totalRecv) * 100) : 0;
  const avgReceipt = recvCount > 0 ? Math.round(totalRecv / recvCount) : 0;

  // 1. Status Badge & Header Squircle Tint (No border on icon)
  const statusBadge = document.getElementById('paisaVirtualStatusBadge');
  const statusText = document.getElementById('paisaVirtualStatusText');
  const headerIcon = document.getElementById('paisaVirtualPulseHeaderIcon');

  let healthState = 'safe';
  if (netBalance >= 0 && (totalRecv === 0 || marginPct >= 35)) {
    healthState = 'safe';
  } else if (netBalance >= 0) {
    healthState = 'warning';
  } else {
    healthState = 'danger';
  }

  if (headerIcon) {
    
    if (healthState === 'safe') {
      headerIcon.className = 'paisa-header-icon is-success';
    } else if (healthState === 'warning') {
      headerIcon.className = 'paisa-header-icon is-warning';
    } else {
      headerIcon.className = 'paisa-header-icon is-danger';
    }
  }

  if (statusBadge && statusText) {
    statusBadge.className = 'paisa-pulse-badge';
    if (healthState === 'safe') {
      statusBadge.classList.add('pulse-badge-safe');
      statusText.textContent = 'Healthy Margin';
    } else if (healthState === 'warning') {
      statusBadge.classList.add('pulse-badge-warning');
      statusText.textContent = 'Narrow Surplus';
    } else {
      statusBadge.classList.add('pulse-badge-danger');
      statusText.textContent = 'Operating Deficit';
    }
  }

  // 2. Metrics
  const marginValEl = document.getElementById('paisaVirtualMarginVal');
  const surplusValEl = document.getElementById('paisaVirtualSurplusVal');
  const avgReceiptValEl = document.getElementById('paisaVirtualAvgReceiptVal');
  const receiptCountEl = document.getElementById('paisaVirtualReceiptCount');
  if (marginValEl) {
    marginValEl.textContent = marginPct + '%';
    marginValEl.classList.toggle('is-positive', marginPct >= 0); marginValEl.classList.toggle('is-negative', marginPct < 0);
  }
  if (surplusValEl) {
    surplusValEl.textContent = (netBalance < 0 ? 'Deficit −' : 'Surplus +') + '₹' + formatPaisaAmount(Math.abs(netBalance));
  }
  if (avgReceiptValEl) {
    avgReceiptValEl.textContent = '₹' + formatPaisaAmount(avgReceipt);
  }
  if (receiptCountEl) {
    receiptCountEl.textContent = recvCount + ' receipts';
  }

  // 3. Online vs Cash Split with Associated Amounts
  const onlinePct = totalRecv > 0 ? Math.round((onlineRecv / totalRecv) * 100) : 50;
  const cashPct = totalRecv > 0 ? 100 - onlinePct : 50;

  const onlinePctEl = document.getElementById('paisaVirtualOnlinePct');
  const cashPctEl = document.getElementById('paisaVirtualCashPct');
  const onlineBarEl = document.getElementById('paisaVirtualOnlineBar');
  const cashBarEl = document.getElementById('paisaVirtualCashBar');
  const onlineAmtLbl = document.getElementById('paisaVirtualOnlineAmtLbl');
  const cashAmtLbl = document.getElementById('paisaVirtualCashAmtLbl');

  if (onlinePctEl) onlinePctEl.textContent = onlinePct + '%';
  if (cashPctEl) cashPctEl.textContent = cashPct + '%';
  if (onlineBarEl) onlineBarEl.style.width = onlinePct + '%';
  if (cashBarEl) cashBarEl.style.width = cashPct + '%';
  if (onlineAmtLbl) onlineAmtLbl.textContent = '₹' + formatPaisaAmount(onlineRecv);
  if (cashAmtLbl) cashAmtLbl.textContent = '₹' + formatPaisaAmount(cashRecv);

  // 4. Top Office Spend Categories (Scalable with Vector Squircles)
  const drainsListEl = document.getElementById('paisaVirtualDrainsList');
  const expenseCountEl = document.getElementById('paisaVirtualExpenseCount');
  if (drainsListEl) {
    const activeCats = Object.keys(catTotals)
      .filter(c => catTotals[c] > 0)
      .sort((a, b) => catTotals[b] - catTotals[a]);

    if (expenseCountEl) expenseCountEl.textContent = activeCats.length + ' active';

    if (activeCats.length === 0) {
      drainsListEl.innerHTML = '<div class="paisa-pulse-empty-drains"><iconify-icon icon="lucide:receipt"></iconify-icon> No office expenses in this period</div>';
    } else {
      let drainsHtml = '<table class="paisa-pulse-ios-table"><tbody>';
      const displayCats = activeCats.slice(0, 3);
      displayCats.forEach(catKey => {
        const amt = catTotals[catKey];
        const meta = catMeta[catKey] || { name: catKey, icon: '<iconify-icon icon="lucide:archive"></iconify-icon>', tintClass: 'icon-slate' };
        const share = totalSpent > 0 ? Math.round((amt / totalSpent) * 100) : 0;
        drainsHtml += '<tr>' +
          '<td class="paisa-pulse-ios-cell-label">' +
            '<div class="paisa-pulse-drain-label">' +
              '<span class="paisa-pulse-drain-squircle ' + meta.tintClass + '">' + meta.icon + '</span>' +
              '<span class="paisa-pulse-drain-name">' + meta.name + '</span>' +
            '</div>' +
          '</td>' +
          '<td class="paisa-pulse-ios-cell-val">' +
            '<span class="paisa-pulse-drain-amt font-mono">' +
              '₹' + formatPaisaAmount(amt) + ' <span class="paisa-pulse-drain-pct">(' + share + '%)</span>' +
            '</span>' +
          '</td>' +
        '</tr>';
      });

      // Rollup if more than 3 categories
      if (activeCats.length > 3) {
        let otherAmt = 0;
        for (let i = 3; i < activeCats.length; i++) {
          otherAmt += catTotals[activeCats[i]];
        }
        const otherShare = totalSpent > 0 ? Math.round((otherAmt / totalSpent) * 100) : 0;
        drainsHtml += '<tr>' +
          '<td class="paisa-pulse-ios-cell-label">' +
            '<div class="paisa-pulse-drain-label">' +
              '<span class="paisa-pulse-drain-squircle icon-slate"><iconify-icon icon="lucide:more-horizontal"></iconify-icon></span>' +
              '<span class="paisa-pulse-drain-name">+' + (activeCats.length - 3) + ' more categories</span>' +
            '</div>' +
          '</td>' +
          '<td class="paisa-pulse-ios-cell-val">' +
            '<span class="paisa-pulse-drain-amt font-mono">' +
              '₹' + formatPaisaAmount(otherAmt) + ' <span class="paisa-pulse-drain-pct">(' + otherShare + '%)</span>' +
            '</span>' +
          '</td>' +
        '</tr>';
      }
      drainsHtml += '</tbody></table>';
      drainsListEl.innerHTML = drainsHtml;
    }
  }

  // 5. Available to Transfer
  const availTransferEl = document.getElementById('paisaVirtualAvailableTransferVal');
  if (availTransferEl) {
    const avail = Math.max(0, netBalance);
    availTransferEl.textContent = '₹' + formatPaisaAmount(avail);
  }
}

if (typeof renderPersonalTransactionsFeed !== 'undefined') window.renderPersonalTransactionsFeed = renderPersonalTransactionsFeed;
window.initPaisaVirtualDropdown = initPaisaVirtualDropdown;
window.renderVirtualCashflowPulse = renderVirtualCashflowPulse;
window.renderPersonalBudgetPulse = renderPersonalBudgetPulse;
window.promptSetPersonalBudgetCap = promptSetPersonalBudgetCap;
if (typeof renderPersonalAccountCard !== 'undefined') window.renderPersonalAccountCard = renderPersonalAccountCard;
if (typeof handlePaisaTxnSearch !== 'undefined') window.handlePaisaTxnSearch = handlePaisaTxnSearch;
if (typeof clearPaisaTxnSearch !== 'undefined') window.clearPaisaTxnSearch = clearPaisaTxnSearch;
if (typeof handlePaisaModeFilterChange !== 'undefined') window.handlePaisaModeFilterChange = handlePaisaModeFilterChange;
if (typeof handlePaisaPersonalTxnSearch !== 'undefined') window.handlePaisaPersonalTxnSearch = handlePaisaPersonalTxnSearch;
if (typeof clearPaisaPersonalTxnSearch !== 'undefined') window.clearPaisaPersonalTxnSearch = clearPaisaPersonalTxnSearch;
if (typeof exportPaisaStatementAsImage !== 'undefined') window.exportPaisaStatementAsImage = exportPaisaStatementAsImage;
if (typeof handlePaisaSpecificDateChange !== 'undefined') window.handlePaisaSpecificDateChange = handlePaisaSpecificDateChange;
if (typeof handlePaisaPersonalSpecificDateChange !== 'undefined') window.handlePaisaPersonalSpecificDateChange = handlePaisaPersonalSpecificDateChange;
if (typeof triggerPaisaTableDatePicker !== 'undefined') window.triggerPaisaTableDatePicker = triggerPaisaTableDatePicker;
if (typeof handlePaisaTableDateChange !== 'undefined') window.handlePaisaTableDateChange = handlePaisaTableDateChange;
if (typeof clearPaisaDateFilter !== 'undefined') window.clearPaisaDateFilter = clearPaisaDateFilter;
if (typeof formatPaisaAmount !== 'undefined') window.formatPaisaAmount = formatPaisaAmount;
if (typeof getPersonalBalance !== 'undefined') window.getPersonalBalance = getPersonalBalance;
if (typeof getVirtualNetBalance !== 'undefined') window.getVirtualNetBalance = getVirtualNetBalance;
if (typeof getPaisaDateRangeFilter !== 'undefined') window.getPaisaDateRangeFilter = getPaisaDateRangeFilter;
if (typeof calculatePaisaTicketTotal !== 'undefined') window.calculatePaisaTicketTotal = calculatePaisaTicketTotal;
if (typeof getTicketUnitPrice !== 'undefined') window.getTicketUnitPrice = getTicketUnitPrice;
if (typeof PAISA_TICKET_PRICE_TABLE !== 'undefined') window.PAISA_TICKET_PRICE_TABLE = PAISA_TICKET_PRICE_TABLE;
if (typeof getPaisaVendors !== 'undefined') window.getPaisaVendors = getPaisaVendors;
if (typeof savePaisaVendors !== 'undefined') window.savePaisaVendors = savePaisaVendors;
if (typeof allPaisaTransactions !== 'undefined') window.allPaisaTransactions = allPaisaTransactions;
if (typeof allPersonalTransactions !== 'undefined') window.allPersonalTransactions = allPersonalTransactions;
if (typeof reconcilePersonalTransactions !== 'undefined') window.reconcilePersonalTransactions = reconcilePersonalTransactions;
if (typeof normalizePaisaDate !== 'undefined') window.normalizePaisaDate = normalizePaisaDate;
if (typeof openPaisaFilterSheet !== 'undefined') window.openPaisaFilterSheet = openPaisaFilterSheet;
if (typeof closePaisaFilterSheet !== 'undefined') window.closePaisaFilterSheet = closePaisaFilterSheet;
if (typeof handlePaisaFilterBackdropClick !== 'undefined') window.handlePaisaFilterBackdropClick = handlePaisaFilterBackdropClick;
if (typeof selectPaisaSheetType !== 'undefined') window.selectPaisaSheetType = selectPaisaSheetType;
if (typeof selectPaisaSheetMode !== 'undefined') window.selectPaisaSheetMode = selectPaisaSheetMode;
if (typeof resetAllPaisaFilters !== 'undefined') window.resetAllPaisaFilters = resetAllPaisaFilters;
if (typeof updatePaisaActiveFiltersUI !== 'undefined') window.updatePaisaActiveFiltersUI = updatePaisaActiveFiltersUI;
if (typeof togglePaisaFilterPopup !== 'undefined') window.togglePaisaFilterPopup = togglePaisaFilterPopup;
if (typeof openPaisaFilterPopup !== 'undefined') window.openPaisaFilterPopup = openPaisaFilterPopup;
if (typeof closePaisaFilterPopup !== 'undefined') window.closePaisaFilterPopup = closePaisaFilterPopup;
if (typeof applyPaisaFilterPopup !== 'undefined') window.applyPaisaFilterPopup = applyPaisaFilterPopup;
if (typeof togglePaisaPersonalFilterPopup !== 'undefined') window.togglePaisaPersonalFilterPopup = togglePaisaPersonalFilterPopup;
if (typeof openPaisaPersonalFilterPopup !== 'undefined') window.openPaisaPersonalFilterPopup = openPaisaPersonalFilterPopup;
if (typeof closePaisaPersonalFilterPopup !== 'undefined') window.closePaisaPersonalFilterPopup = closePaisaPersonalFilterPopup;
if (typeof applyPaisaPersonalFilterPopup !== 'undefined') window.applyPaisaPersonalFilterPopup = applyPaisaPersonalFilterPopup;
if (typeof selectPaisaPersonalSheetType !== 'undefined') window.selectPaisaPersonalSheetType = selectPaisaPersonalSheetType;
if (typeof selectPaisaPersonalSheetCategory !== 'undefined') window.selectPaisaPersonalSheetCategory = selectPaisaPersonalSheetCategory;
if (typeof updatePaisaPersonalActiveFiltersUI !== 'undefined') window.updatePaisaPersonalActiveFiltersUI = updatePaisaPersonalActiveFiltersUI;
if (typeof populatePaisaCaseDropdown !== 'undefined') window.populatePaisaCaseDropdown = populatePaisaCaseDropdown;
if (typeof populatePaisaTaskDropdown !== 'undefined') window.populatePaisaTaskDropdown = populatePaisaTaskDropdown;
if (typeof handlePaisaClientInput !== 'undefined') window.handlePaisaClientInput = handlePaisaClientInput;
if (typeof selectPaisaSuggestion !== 'undefined') window.selectPaisaSuggestion = selectPaisaSuggestion;
if (typeof applyPaisaLinkedCase !== 'undefined') window.applyPaisaLinkedCase = applyPaisaLinkedCase;
if (typeof openPaisaReceivedModal !== 'undefined') window.openPaisaReceivedModal = openPaisaReceivedModal;
if (typeof openPaisaSpendModal !== 'undefined') window.openPaisaSpendModal = openPaisaSpendModal;
