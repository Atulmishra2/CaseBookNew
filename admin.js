// Disable automatic browser scroll restoration so active tab always begins at top
if (typeof history !== 'undefined' && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

// Timing-safe string comparison to mitigate side-channel timing attacks
function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}
if (typeof timingSafeEqual !== 'undefined') window.timingSafeEqual = timingSafeEqual;

// FIPS 180-2 compliant pure JavaScript SHA-256 (synchronous & self-contained)
function sha256Sync(ascii) {
  function rightRotate(v, amount) { return (v >>> amount) | (v << (32 - amount)); }
  var bytes = [];
  for (var i = 0; i < ascii.length; i++) {
    var code = ascii.charCodeAt(i);
    if (code < 0x80) bytes.push(code);
    else if (code < 0x800) { bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f)); }
    else if (code < 0xd800 || code >= 0xe000) {
      bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    } else {
      i++;
      code = 0x10000 + (((code & 0x3ff) << 10) | (ascii.charCodeAt(i) & 0x3ff));
      bytes.push(0xf0 | (code >> 18), 0x80 | ((code >> 12) & 0x3f), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    }
  }
  var bitLength = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);
  bytes.push(0, 0, 0, 0);
  bytes.push((bitLength >>> 24) & 0xff, (bitLength >>> 16) & 0xff, (bitLength >>> 8) & 0xff, bitLength & 0xff);

  var words = [];
  for (var i = 0; i < bytes.length; i += 4) {
    words.push((bytes[i] << 24) | (bytes[i + 1] << 16) | (bytes[i + 2] << 8) | bytes[i + 3]);
  }

  var h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  var k = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  for (var chunk = 0; chunk < words.length; chunk += 16) {
    var w = new Array(64);
    for (var i = 0; i < 16; i++) w[i] = words[chunk + i];
    for (var i = 16; i < 64; i++) {
      var s0 = rightRotate(w[i - 15], 7) ^ rightRotate(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      var s1 = rightRotate(w[i - 2], 17) ^ rightRotate(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hVal = h[7];
    for (var i = 0; i < 64; i++) {
      var S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
      var ch = (e & f) ^ ((~e) & g);
      var temp1 = (hVal + S1 + ch + k[i] + w[i]) | 0;
      var S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
      var maj = (a & b) ^ (a & c) ^ (b & c);
      var temp2 = (S0 + maj) | 0;

      hVal = g;
      g = f;
      f = e;
      e = (d + temp1) | 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) | 0;
    }
    h[0] = (h[0] + a) | 0;
    h[1] = (h[1] + b) | 0;
    h[2] = (h[2] + c) | 0;
    h[3] = (h[3] + d) | 0;
    h[4] = (h[4] + e) | 0;
    h[5] = (h[5] + f) | 0;
    h[6] = (h[6] + g) | 0;
    h[7] = (h[7] + hVal) | 0;
  }

  var res = '';
  for (var i = 0; i < 8; i++) {
    res += (h[i] >>> 0).toString(16).padStart(8, '0');
  }
  return res;
}
if (typeof sha256Sync !== 'undefined') window.sha256Sync = sha256Sync;

// Generate random cryptographic salt
function generateSecureSalt(byteLength = 16) {
  try {
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint8Array(byteLength);
      window.crypto.getRandomValues(arr);
      return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (e) {}
  let s = '';
  for (let i = 0; i < byteLength; i++) {
    s += Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  }
  return s;
}
if (typeof generateSecureSalt !== 'undefined') window.generateSecureSalt = generateSecureSalt;

// Hash password with salt using SHA-256
function hashPassword(password, salt) {
  return sha256Sync(String(password || '') + ':' + String(salt || ''));
}
if (typeof hashPassword !== 'undefined') window.hashPassword = hashPassword;

// Robust HTML escape helper (available globally across entire application)
function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
if (typeof escapeHtml !== 'undefined') window.escapeHtml = escapeHtml;

// Validate URLs to prevent javascript: / data: URI based XSS
function safeUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed) || /^\/[^/\\]/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return '';
}
if (typeof safeUrl !== 'undefined') window.safeUrl = safeUrl;

// Precomputed Salted SHA-256 Hashes for Default Accounts (Zero plaintext credentials in code)
var DEFAULT_ADMIN_SALT = 'cms_salt_atul_2026';
var DEFAULT_ADMIN_HASH = 'b3b8334bf292bd8ccd8f2a69644cec239e71dec289508ac83c2e77ac03dc2c44';
var DEFAULT_DEMO_SALT = 'cms_salt_demo_2026';
var DEFAULT_DEMO_HASH = '2305ceca56a0e2f55f0e16db4b5deb4f9f4dcdab135b760347e746c659fa9dfd';

var currentSelectedCase = null;

var safeStorage = {
  get(key) {
    try {
      const sessionVal = window.sessionStorage ? window.sessionStorage.getItem(key) : null;
      if (sessionVal) return sessionVal;
      const localVal = window.localStorage ? window.localStorage.getItem(key) : null;
      if (localVal) {
        if (window.sessionStorage) {
          try { window.sessionStorage.setItem(key, localVal); } catch (e) {}
        }
        return localVal;
      }
      return window.__storageFallback?.[key] || null;
    } catch (e) {
      return window.__storageFallback?.[key] || null;
    }
  },
  set(key, value, persistent = true) {
    try {
      if (persistent && window.localStorage) {
        window.localStorage.setItem(key, value);
      } else if (!persistent && window.localStorage) {
        window.localStorage.removeItem(key);
      }
      if (window.sessionStorage) {
        window.sessionStorage.setItem(key, value);
      }
    } catch (e) {
      window.__storageFallback = window.__storageFallback || {};
      window.__storageFallback[key] = String(value);
    }
  },
  remove(key) {
    try {
      if (window.localStorage) window.localStorage.removeItem(key);
      if (window.sessionStorage) window.sessionStorage.removeItem(key);
    } catch (e) {}
    if (window.__storageFallback) delete window.__storageFallback[key];
  }
};
if (typeof safeStorage !== 'undefined') window.safeStorage = safeStorage;

function getActiveAdminUsername() {
  return safeStorage.get('cmAdminUser') || 'AtulMishra';
}

function getActiveAdminSalt() {
  return safeStorage.get('cmAdminSalt') || DEFAULT_ADMIN_SALT;
}

function getActiveAdminPassHash() {
  // Legacy plaintext migration check: if unhashed cmAdminPass exists, migrate it immediately and purge plaintext
  const legacyPass = safeStorage.get('cmAdminPass');
  if (legacyPass) {
    const newSalt = generateSecureSalt(16);
    const newHash = hashPassword(legacyPass, newSalt);
    safeStorage.set('cmAdminSalt', newSalt, true);
    safeStorage.set('cmAdminPassHash', newHash, true);
    safeStorage.remove('cmAdminPass');
    return newHash;
  }
  return safeStorage.get('cmAdminPassHash') || DEFAULT_ADMIN_HASH;
}

function isValidAdminLogin(username, password) {
  const cleanUsername = String(username || '').trim().toLowerCase();
  const cleanPassword = String(password || '').trim();
  if (!cleanUsername || !cleanPassword) return false;

  const activeUser = getActiveAdminUsername().toLowerCase();
  const activeSalt = getActiveAdminSalt();
  const activeHash = getActiveAdminPassHash();

  const inputHash = hashPassword(cleanPassword, activeSalt);

  // Check custom active admin
  if (cleanUsername === activeUser && timingSafeEqual(inputHash, activeHash)) {
    return true;
  }

  // Check default master admin
  const defaultHash = hashPassword(cleanPassword, DEFAULT_ADMIN_SALT);
  if (cleanUsername === 'atulmishra' && timingSafeEqual(defaultHash, DEFAULT_ADMIN_HASH)) {
    return true;
  }

  // Check demo admin
  const demoHash = hashPassword(cleanPassword, DEFAULT_DEMO_SALT);
  if (cleanUsername === 'admin' && timingSafeEqual(demoHash, DEFAULT_DEMO_HASH)) {
    return true;
  }

  return false;
}

// Session Token Creation & Cryptographic Verification
function createAdminSession(username, isPersistent = true) {
  const nonce = generateSecureSalt(16);
  const issuedAt = Date.now();
  const ttl = isPersistent ? 7 * 24 * 60 * 60 * 1000 : 8 * 60 * 60 * 1000;
  const expiresAt = issuedAt + ttl;
  const activeHash = getActiveAdminPassHash();
  const signature = sha256Sync(`admin:${username}:${issuedAt}:${expiresAt}:${nonce}:${activeHash}`);

  const sessionObj = {
    user: username,
    role: 'admin',
    issuedAt: issuedAt,
    expiresAt: expiresAt,
    nonce: nonce,
    sig: signature
  };

  const tokenStr = btoa(JSON.stringify(sessionObj));
  safeStorage.set('cmSessionToken', tokenStr, isPersistent);
  safeStorage.set('cmUser', 'admin', isPersistent);
  resetInactivityTimer();
  return tokenStr;
}

function validateAdminSession() {
  const tokenStr = safeStorage.get('cmSessionToken');
  const user = safeStorage.get('cmUser');
  if (!tokenStr || user !== 'admin') return false;

  try {
    const payload = JSON.parse(atob(tokenStr));
    if (payload.role !== 'admin') return false;
    if (Date.now() > payload.expiresAt) {
      console.warn('CMS: Admin session expired.');
      clearAdminSession();
      return false;
    }
    const activeHash = getActiveAdminPassHash();
    const expectedSig = sha256Sync(`admin:${payload.user}:${payload.issuedAt}:${payload.expiresAt}:${payload.nonce}:${activeHash}`);
    if (!timingSafeEqual(payload.sig, expectedSig)) {
      console.warn('CMS: Invalid session signature; possible tampering detected.');
      clearAdminSession();
      return false;
    }
    return true;
  } catch (e) {
    clearAdminSession();
    return false;
  }
}

function clearAdminSession() {
  safeStorage.remove('cmSessionToken');
  safeStorage.remove('cmUser');
}

// Rate Limiting & Brute Force Lockout
var RATE_LIMIT_MAX_ATTEMPTS = 5;
var RATE_LIMIT_LOCKOUT_MS = 60000; // 60s cooldown

function checkLoginRateLimit() {
  try {
    const raw = safeStorage.get('cmRateLimit');
    if (!raw) return { locked: false, remainingSeconds: 0 };
    const data = JSON.parse(raw);
    const now = Date.now();
    if (data.lockedUntil && now < data.lockedUntil) {
      const remainingSeconds = Math.ceil((data.lockedUntil - now) / 1000);
      return { locked: true, remainingSeconds };
    }
    return { locked: false, remainingSeconds: 0 };
  } catch (e) {
    return { locked: false, remainingSeconds: 0 };
  }
}

function recordFailedLoginAttempt() {
  try {
    const raw = safeStorage.get('cmRateLimit');
    const data = raw ? JSON.parse(raw) : { count: 0, lockedUntil: 0 };
    const now = Date.now();
    if (data.lockedUntil && now >= data.lockedUntil) {
      data.count = 0;
      data.lockedUntil = 0;
    }
    data.count = (data.count || 0) + 1;
    if (data.count >= RATE_LIMIT_MAX_ATTEMPTS) {
      data.lockedUntil = now + RATE_LIMIT_LOCKOUT_MS;
    }
    safeStorage.set('cmRateLimit', JSON.stringify(data), true);
    return data;
  } catch (e) {
    return { count: 1, lockedUntil: 0 };
  }
}

function resetLoginRateLimit() {
  safeStorage.remove('cmRateLimit');
}

// Inactivity Auto-Logout Tracker (30 minutes)
var INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000;
var inactivityTimerId = null;
var lastActivityTime = Date.now();

function handleUserActivity() {
  const now = Date.now();
  if (now - lastActivityTime > 10000) {
    lastActivityTime = now;
    resetInactivityTimer();
  }
}

function resetInactivityTimer() {
  if (inactivityTimerId) clearTimeout(inactivityTimerId);
  const currentUser = safeStorage.get('cmUser');
  if (currentUser === 'admin') {
    inactivityTimerId = setTimeout(() => {
      onSessionInactivityTimeout();
    }, INACTIVITY_TIMEOUT_MS);
  }
}

function onSessionInactivityTimeout() {
  const currentUser = safeStorage.get('cmUser');
  if (currentUser === 'admin') {
    handleAdminLogout();
    const errorBox = document.getElementById('loginError');
    if (errorBox) {
      errorBox.textContent = '⏱️ Session timed out due to 30 minutes of inactivity for security. Please log in again.';
      errorBox.classList.add('is-warning');
    }
    if (typeof showToastNotification === 'function') {
      showToastNotification('Session timed out due to inactivity for security.', 'info');
    }
  }
}

function initActivityListeners() {
  ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'].forEach(evt => {
    window.addEventListener(evt, handleUserActivity, { passive: true });
  });
  resetInactivityTimer();
}

// ==============================================================================
// Supabase Client Bridge
// Full initialization is handled by services/supabaseClient.js (loaded before admin.js).
// This module-level variable mirrors window.supabaseClient so existing call sites
// (supabaseClient.from(...)) keep working without changes.
var supabaseClient = (typeof window !== 'undefined' && window.supabaseClient) ? window.supabaseClient : null;
var isSupabaseConfigured = (typeof window !== 'undefined' && typeof window.isSupabaseConfigured !== 'undefined') ? window.isSupabaseConfigured : false;

// Dataset arrays (hydrated live from Supabase or user entries)
var defaultFallbackCases = [];

// Master 24 Audited Lakhimpur Kheri Courts with Dual Naming & Cadres
var auditedCourtsData = [
  { id: 11, court_name: "District and Sessions Judge, Lakhimpur Kheri", short_code: "DJ", civil_title: "District and Sessions Judge", criminal_title: "Sessions Judge", cadre: "District Judge", status: "ACTIVE", remarks: "" },
  { id: 12, court_name: "Addl. District and Sessions Judge Court No. 1", short_code: "ADJ-1", civil_title: "Addl. District and Sessions Judge Court No. 1", criminal_title: "Addl. Sessions Judge Court No. 1", cadre: "ADJ / Sessions", status: "ACTIVE", remarks: "" },
  { id: 13, court_name: "Special Judge (E.C. Act) / Addl. District Judge", short_code: "ADJ-EC", civil_title: "Special Judge (E.C. Act) / Addl. District Judge", criminal_title: "Special Judge (E.C. Act) / Addl. Sessions Judge", cadre: "ADJ / Sessions", status: "ACTIVE", remarks: "" },
  { id: 14, court_name: "Addl. District and Sessions Judge Court No. 2", short_code: "ADJ-2", civil_title: "Addl. District and Sessions Judge Court No. 2", criminal_title: "Addl. Sessions Judge Court No. 2", cadre: "ADJ / Sessions", status: "ACTIVE", remarks: "" },
  { id: 15, court_name: "Exclusive Special Judge SC/ST Act", short_code: "ADJ-SC/ST", civil_title: "Exclusive Special Judge SC/ST Act", criminal_title: "Special Judge SC/ST (P.A.) Act", cadre: "ADJ / Sessions", status: "ACTIVE", remarks: "" },
  { id: 17, court_name: "Addl. District and Sessions Judge (FTC-1)", short_code: "ADJ-FTC-1", civil_title: "Addl. District and Sessions Judge (FTC)", criminal_title: "Addl. Sessions Judge (FTC)", cadre: "ADJ / Sessions", status: "ACTIVE", remarks: "Addl. District and Sessions Judge (FTC)" },
  { id: 19, court_name: "Addl. District and Sessions Judge / FTC-2 (14th Finance Commission)", short_code: "ADJ-FTC-2", civil_title: "Addl. District and Sessions Judge / FTC-New", criminal_title: "Addl. Sessions Judge / FTC-New", cadre: "ADJ / Sessions", status: "ACTIVE", remarks: "Addl. District and Sessions Judge / FTC-New" },
  { id: 24, court_name: "Addl. District and Sessions Judge Court No. 12", short_code: "ADJ-12", civil_title: "Addl. District and Sessions Judge Court No. 12", criminal_title: "Addl. Sessions Judge Court No. 12", cadre: "ADJ / Sessions", status: "ACTIVE", remarks: "" },
  { id: 25, court_name: "Addl. District and Sessions Judge Court No. 13", short_code: "ADJ-13", civil_title: "Addl. District and Sessions Judge Court No. 13", criminal_title: "Addl. Sessions Judge Court No. 13", cadre: "ADJ / Sessions", status: "ACTIVE", remarks: "" },
  { id: 28, court_name: "Chief Judicial Magistrate (CJM Court)", short_code: "CJM", civil_title: "Chief Judicial Magistrate", criminal_title: "Chief Judicial Magistrate (CJM Court)", cadre: "Senior Division", status: "ACTIVE", remarks: "" },
  { id: 1, court_name: "A.C.J.M-FTC/ A.C.J. Sd/FTC", short_code: "ACJM-FTC", civil_title: "Add. Civil Judge Senior Division (FTC)", criminal_title: "ACJM-FTC / Addl. Chief Judicial Magistrate FTC", cadre: "Senior Division / FTC", status: "ACTIVE", remarks: "" },
  { id: 8, court_name: "Add. Civil Judge Senior Division Court No.1/ACJM-1st", short_code: "A.C.J.S.D. - 1", criminal_short_code: "ACJM-1st", civil_title: "Add. Civil Judge Senior Division Court No. 1", criminal_title: "ACJM-1st / Addl. Chief Judicial Magistrate 1st", cadre: "Senior Division", status: "ACTIVE", remarks: "" },
  { id: 9, court_name: "Add. Civil Judge Senior Division Court No.2", short_code: "A.C.J.S.D. - 2", civil_title: "Add. Civil Judge Senior Division Court No. 2", criminal_title: "Add. Civil Judge Senior Division Court No. 2", cadre: "Senior Division", status: "ACTIVE", remarks: "" },
  { id: 10, court_name: "Add. Civil Judge Senior Division Court No.3", short_code: "A.C.J.S.D. - 3", civil_title: "Add. Civil Judge Senior Division Court No. 3", criminal_title: "Add. Civil Judge Senior Division Court No. 3", cadre: "Senior Division", status: "ACTIVE", remarks: "" },
  { id: 3, court_name: "ACJM-5 / Add. Civil Judge Senior Division Court No. 5", short_code: "A.C.J.S.D. - 5", criminal_short_code: "ACJM-5", civil_title: "Add. Civil Judge Senior Division Court No. 5", criminal_title: "ACJM-5 / Addl. Chief Judicial Magistrate 5th", cadre: "Senior Division", status: "ACTIVE", remarks: "" },
  { id: 4, court_name: "ACJM-Add. Civil Judge Senior Division", short_code: "ACJSD-Main", criminal_short_code: "ACJM-Main", civil_title: "Add. Civil Judge Senior Division", criminal_title: "ACJM / Addl. Chief Judicial Magistrate", cadre: "Senior Division", status: "ACTIVE", remarks: "" },
  { id: 29, court_name: "Addl. Civil Judge Junior Division Court No. 1 / AJM 1st", short_code: "ACJJD-1st", criminal_short_code: "AJM-1st", civil_title: "Addl. Civil Judge Junior Division Court No. 1", criminal_title: "AJM-1st / Addl. Judicial Magistrate 1st", cadre: "Junior Division", status: "VACANT", remarks: "" },
  { id: 30, court_name: "Addl. Civil Judge Junior Division Court No. 2 / AJM 2nd", short_code: "ACJJD-2nd", criminal_short_code: "AJM-2nd", civil_title: "Addl. Civil Judge Junior Division Court No. 2", criminal_title: "AJM-2nd / Addl. Judicial Magistrate 2nd", cadre: "Junior Division", status: "VACANT", remarks: "" },
  { id: 6, court_name: "Add. Civil Judge Junior Division-3rd /AJM-3rd Lakhimpur Kheri", short_code: "ACJJD-3rd", criminal_short_code: "AJM-3rd", civil_title: "Add. Civil Judge Junior Division-3rd", criminal_title: "AJM-3rd / Addl. Judicial Magistrate 3rd", cadre: "Junior Division", status: "VACANT", remarks: "" },
  { id: 5, court_name: "Add. Civil Judge Junior Division Court No. 4/AJM-4", short_code: "ACJJD-4th", criminal_short_code: "AJM-4th", civil_title: "Add. Civil Judge Junior Division Court No. 4", criminal_title: "AJM-4th / Addl. Judicial Magistrate 4th", cadre: "Junior Division", status: "ACTIVE", remarks: "" },
  { id: 7, court_name: "Add. Civil Judge Junior Division/FTC", short_code: "ACJJD-FTC", criminal_short_code: "AJM-FTC", civil_title: "Add. Civil Judge Junior Division (FTC)", criminal_title: "AJM-FTC / Addl. Judicial Magistrate (FTC)", cadre: "Junior Division / FTC", status: "ACTIVE", remarks: "" },
  { id: 2, court_name: "A.J.M. - F.T.C. - New / Add. Civil Judge Jr. Div. FTC-New", short_code: "ACJJD-FTC-New", criminal_short_code: "AJM-FTC-New", civil_title: "Add. Civil Judge Junior Division (FTC-New)", criminal_title: "AJM-FTC-New / Addl. Judicial Magistrate FTC-New", cadre: "Junior Division / FTC", status: "ACTIVE", remarks: "" },
  { id: 31, court_name: "Principal Judge, Family Court, Lakhimpur Kheri", short_code: "Family-Court", civil_title: "Principal Judge, Family Court, Lakhimpur Kheri", criminal_title: "Principal Judge, Family Court, Lakhimpur Kheri", cadre: "Family Court", status: "ACTIVE", remarks: "" },
  { id: 32, court_name: "1st Addl. Principal Judge, Family Court", short_code: "Family-1st-Addl", civil_title: "1st Addl. Principal Judge, Family Court", criminal_title: "1st Addl. Principal Judge, Family Court", cadre: "Family Court", status: "ACTIVE", remarks: "" },
  { id: 33, court_name: "District Magistrate / Collector, Lakhimpur Kheri", short_code: "DM-Collector", civil_title: "District Magistrate / Collector, Lakhimpur Kheri", criminal_title: "District Magistrate / Collector, Lakhimpur Kheri", cadre: "Revenue / Collectorate", status: "ACTIVE", remarks: "" },
  { id: 34, court_name: "Additional District Magistrate (ADM), Lakhimpur Kheri", short_code: "ADM", civil_title: "Additional District Magistrate (ADM), Lakhimpur Kheri", criminal_title: "Additional District Magistrate (ADM), Lakhimpur Kheri", cadre: "Revenue / Collectorate", status: "ACTIVE", remarks: "" },
  { id: 35, court_name: "Sub-Divisional Magistrate (SDM), Lakhimpur Kheri", short_code: "SDM", civil_title: "Sub-Divisional Magistrate (SDM), Lakhimpur Kheri", criminal_title: "Sub-Divisional Magistrate (SDM), Lakhimpur Kheri", cadre: "Revenue / Collectorate", status: "ACTIVE", remarks: "" },
  { id: 36, court_name: "Court of Tehsildar, Lakhimpur Kheri", short_code: "Tehsildar", civil_title: "Court of Tehsildar, Lakhimpur Kheri", criminal_title: "Court of Tehsildar, Lakhimpur Kheri", cadre: "Revenue / Collectorate", status: "ACTIVE", remarks: "" },
  { id: 37, court_name: "Court of Naib Tehsildar, Lakhimpur Kheri", short_code: "Naib-Tehsildar", civil_title: "Court of Naib Tehsildar, Lakhimpur Kheri", criminal_title: "Court of Naib Tehsildar, Lakhimpur Kheri", cadre: "Revenue / Collectorate", status: "ACTIVE", remarks: "" },
  { id: 38, court_name: "Consolidation Officer (CO), Lakhimpur Kheri", short_code: "CO", civil_title: "Consolidation Officer (CO), Lakhimpur Kheri", criminal_title: "Consolidation Officer (CO), Lakhimpur Kheri", cadre: "Revenue / Collectorate", status: "ACTIVE", remarks: "" }
];

var initialDeletedCourts = [
  "Addl. District & Sessions Judge Court No. 4 / Spl. Judge POCSO Act",
  "Addl. District Judge / Exclusive Court of Cases of Crime Against Women",
  "Addl. District and Sessions Judge Court No. 5",
  "Addl. District and Sessions Judge Court No. 8",
  "Addl. District and Sessions Judge Court No. 9",
  "Addl. District and Sessions Judge Court No. 10",
  "2nd Addl. District Judge / Spl Judge POCSO-2 (Court No. 15)",
  "Addl. District and Sessions Judge Court No. 16",
  "Add. Civil Judge Junior Division Court No. 5",
  "Civil Judge Junior Division Lakhimpur Kheri",
  "Civil Judge Senior Division Lakhimpur Kheri",
  "Gram Nyayalaya Gola",
  "Gram Nyayalaya Gola Tehsil Gola",
  "S.O.C. Lakhimpur Kheri",
  "Sub Divisional Magistrate/SDM Lakhimpur Kheri",
  "Tehsildar Lakhimpur",
  "Add. Sub Divisional Magistrate/ASDM Lakhimpur Kheri",
  "Add. District Magistrate Judicial (ADM-J)",
  "Add. District Magistrate Revenue (ADM-Rev)"
];

var defaultCourts = auditedCourtsData.map(c => c.court_name);
var courtsList = [...auditedCourtsData];
window.auditedCourtsData = auditedCourtsData;
window.courtsList = courtsList;

function getDeletedCourtsSet() {
  try {
    let list = JSON.parse(localStorage.getItem('cmDeletedCourts') || 'null');
    if (!list) {
      list = [...initialDeletedCourts];
      localStorage.setItem('cmDeletedCourts', JSON.stringify(list));
    }
    if (Array.isArray(list)) {
      return new Set(list.map(c => (c || '').trim().toLowerCase()).filter(Boolean));
    }
  } catch (e) {}
  return new Set();
}

function markCourtAsDeleted(courtName) {
  const trimmed = (courtName || '').trim();
  if (!trimmed) return;
  try {
    const list = JSON.parse(localStorage.getItem('cmDeletedCourts') || '[]');
    const lower = trimmed.toLowerCase();
    if (!list.some(c => (c || '').trim().toLowerCase() === lower)) {
      list.push(trimmed);
      localStorage.setItem('cmDeletedCourts', JSON.stringify(list));
    }
  } catch (e) {}
  defaultCourts = defaultCourts.filter(c => (c || '').trim().toLowerCase() !== trimmed.toLowerCase());
  courtsList = courtsList.filter(c => (c.court_name || '').trim().toLowerCase() !== trimmed.toLowerCase());
  window.courtsList = courtsList;
}

function unmarkCourtAsDeleted(courtName) {
  const trimmed = (courtName || '').trim();
  if (!trimmed) return;
  try {
    let list = JSON.parse(localStorage.getItem('cmDeletedCourts') || '[]');
    if (Array.isArray(list)) {
      list = list.filter(c => (c || '').trim().toLowerCase() !== trimmed.toLowerCase());
      localStorage.setItem('cmDeletedCourts', JSON.stringify(list));
    }
  } catch (e) {}
}

function saveCourtsToBackup() {
  try {
    courts.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    localStorage.setItem('cmCourts_backup', JSON.stringify(courts));
    if (Array.isArray(courtsList)) {
      localStorage.setItem('cmCourtsList_backup', JSON.stringify(courtsList));
    }
  } catch (e) {}
}

var courts = [];
try {
  const cachedCourts = JSON.parse(localStorage.getItem('cmCourts_backup') || '[]');
  const cachedCourtsList = JSON.parse(localStorage.getItem('cmCourtsList_backup') || '[]');
  const deletedSet = getDeletedCourtsSet();
  if (Array.isArray(cachedCourts) && cachedCourts.length > 0) {
    courts = cachedCourts.filter(c => c && !deletedSet.has(c.trim().toLowerCase()));
  }
  if (Array.isArray(cachedCourtsList) && cachedCourtsList.length > 0) {
    courtsList = cachedCourtsList.filter(c => c && c.court_name && !deletedSet.has(c.court_name.trim().toLowerCase()) && c.status !== 'DELETED');
    window.courtsList = courtsList;
  } else {
    courtsList = [];
    window.courtsList = courtsList;
  }
} catch (e) {}
var allCaseRecords = (typeof window !== 'undefined' && Array.isArray(window.allCaseRecords) && window.allCaseRecords.length > 0) ? window.allCaseRecords : [];
var caseCardsFilteredList = [];
var caseCardsExpandedIndex = -1;
var guestCases = [];
var defaultFallbackHearings = [];
var allHearingRecords = (typeof window !== 'undefined' && Array.isArray(window.allHearingRecords) && window.allHearingRecords.length > 0) ? window.allHearingRecords : [];
var allCaseTransfers = [];
var allAccountRecords = window.allAccountRecords || [];
if (typeof allCaseTransfers !== 'undefined') window.allCaseTransfers = allCaseTransfers;
if (typeof allCaseRecords !== 'undefined' && (!window.allCaseRecords || window.allCaseRecords.length === 0 || allCaseRecords.length > 0)) window.allCaseRecords = allCaseRecords;
if (typeof allHearingRecords !== 'undefined') window.allHearingRecords = allHearingRecords;
if (typeof allAccountRecords !== 'undefined') window.allAccountRecords = allAccountRecords;
if (typeof courts !== 'undefined') window.courts = courts;
if (typeof getDeletedCourtsSet !== 'undefined') window.getDeletedCourtsSet = getDeletedCourtsSet;

function isCaseWaitingForInitialFiling(c) {
  if (!c) return false;
  const isDisposed = (typeof isCaseDisposed === 'function')
    ? isCaseDisposed(c)
    : (typeof window !== 'undefined' && typeof window.isCaseDisposed === 'function'
      ? window.isCaseDisposed(c)
      : (String(c.caseStatus || c.status || '').toLowerCase().includes('dispose') ||
         String(c.caseStatus || c.status || '').toLowerCase().includes('decid') ||
         Boolean(c.disposalComment || c.disposal_comment || c.disposalDate || c.disposal_date)));
  if (isDisposed || (typeof isCaseArchived === 'function' && isCaseArchived(c))) return false;

  // Explicit status match
  const status = String(c.caseStatus || c.status || '').trim().toLowerCase();
  if (
    status.includes('waiting for initial filing') ||
    status.includes('awaiting first hearing') ||
    status.includes('awaiting 1st hearing') ||
    status.includes('waiting for first hearing')
  ) {
    return true;
  }

  // 1. Must be filed (has a valid filing date)
  const fd = c.filingDate || c.crimeFilingDate || c.filing_date || '';
  const strFd = String(fd).trim().toLowerCase();
  const hasFilingDate = Boolean(
    strFd &&
    strFd !== '—' &&
    strFd !== '-' &&
    strFd !== 'null' &&
    strFd !== 'undefined' &&
    strFd !== 'invalid date'
  );
  if (!hasFilingDate) return false;

  // 2. No next hearing date assigned yet (pahli hearing date nhi mili hai)
  const nh = c.nextHearing || c.next_hearing || '';
  const strNh = String(nh).trim().toLowerCase();
  const hasNoNextHearing = (
    !strNh ||
    strNh === '—' ||
    strNh === '-' ||
    strNh === 'null' ||
    strNh === 'undefined' ||
    strNh === 'undated'
  );
  if (!hasNoNextHearing) return false;

  // 3. No previous hearing (never had any hearing before)
  const ph = c.previousHearing || c.previous_hearing || '';
  const strPh = String(ph).trim().toLowerCase();
  const hasNoPreviousHearing = (
    !strPh ||
    strPh === '—' ||
    strPh === '-' ||
    strPh === 'null' ||
    strPh === 'undefined'
  );
  if (!hasNoPreviousHearing) return false;

  // 4. No hearings recorded in allHearingRecords or attached to case object
  if (Array.isArray(c.hearings) && c.hearings.length > 0) return false;

  const cNo = String(c.caseNo || c.criminalCaseNumber || '').trim().toLowerCase();
  const hearingsList = (typeof window !== 'undefined' && Array.isArray(window.allHearingRecords))
    ? window.allHearingRecords
    : (typeof allHearingRecords !== 'undefined' && Array.isArray(allHearingRecords) ? allHearingRecords : []);

  if (cNo && hearingsList.length > 0) {
    const hasHistory = hearingsList.some(h => {
      const hNo = String(h.case_number || h.caseNo || '').trim().toLowerCase();
      return hNo && hNo === cNo;
    });
    if (hasHistory) return false;
  }

  return true;
}
if (typeof window !== 'undefined') window.isCaseWaitingForInitialFiling = isCaseWaitingForInitialFiling;

function getSafeValue(value, fallback = '—') {
  if (value === null || value === undefined || value === '') return fallback;
  return value;
}

function formatDateDMY(dateInput) {
  if (!dateInput || dateInput === '—' || dateInput === 'null' || dateInput === 'undefined') {
    return '—';
  }

  const str = String(dateInput).trim();
  if (!str || str === '—') return '—';

  // If already in DD/MM/YYYY format (e.g. 15/09/2026 or 15-09-2026)
  const dmyMatch = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmyMatch) {
    const day = dmyMatch[1].padStart(2, '0');
    const month = dmyMatch[2].padStart(2, '0');
    const year = dmyMatch[3];
    return `${day}/${month}/${year}`;
  }

  // If in YYYY-MM-DD format (e.g. 2026-09-15)
  const ymdMatch = str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
  if (ymdMatch) {
    const year = ymdMatch[1];
    const month = ymdMatch[2].padStart(2, '0');
    const day = ymdMatch[3].padStart(2, '0');
    return `${day}/${month}/${year}`;
  }

  // Otherwise try Date constructor
  const d = new Date(str);
  if (!isNaN(d.getTime())) {
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  return str;
}

if (typeof formatDateDMY !== 'undefined') window.formatDateDMY = formatDateDMY;

function parseDateString(dateInput) {
  if (!dateInput || dateInput === '—' || dateInput === 'null' || dateInput === 'undefined') return null;
  const str = String(dateInput).trim();
  const ymdMatch = str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
  if (ymdMatch) {
    return new Date(parseInt(ymdMatch[1], 10), parseInt(ymdMatch[2], 10) - 1, parseInt(ymdMatch[3], 10));
  }
  const dmyMatch = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
  if (dmyMatch) {
    return new Date(parseInt(dmyMatch[3], 10), parseInt(dmyMatch[2], 10) - 1, parseInt(dmyMatch[1], 10));
  }
  const d = new Date(str);
  return isNaN(d.getTime()) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

if (typeof parseDateString !== 'undefined') window.parseDateString = parseDateString;

// Normalizes any date-ish value (YYYY-MM-DD, ISO timestamp, DD/MM/YYYY) to a plain 'YYYY-MM-DD'
// string, or null if unparseable. Use for all date equality comparisons.
function toISODate(dateInput) {
  if (dateInput === null || dateInput === undefined) return null;
  const str = String(dateInput).trim();
  if (!str || str === '—' || str === 'null' || str === 'undefined') return null;
  const ymdMatch = str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
  if (ymdMatch) {
    return `${ymdMatch[1]}-${ymdMatch[2].padStart(2, '0')}-${ymdMatch[3].padStart(2, '0')}`;
  }
  const dmyMatch = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
  if (dmyMatch) {
    return `${dmyMatch[3]}-${dmyMatch[2].padStart(2, '0')}-${dmyMatch[1].padStart(2, '0')}`;
  }
  const d = new Date(str);
  if (!isNaN(d.getTime())) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
  return null;
}

if (typeof toISODate !== 'undefined') window.toISODate = toISODate;

function getDaysUntilHearing(dateStr) {
  if (!dateStr || dateStr === '—' || dateStr === 'null' || !String(dateStr).trim() || String(dateStr).toLowerCase() === 'undated') return null;
  const target = new Date(dateStr);
  if (isNaN(target.getTime())) return null;
  const now = new Date();
  const dTarget = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  const dNow = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((dTarget.getTime() - dNow.getTime()) / (1000 * 60 * 60 * 24));
}
if (typeof getDaysUntilHearing !== 'undefined') window.getDaysUntilHearing = getDaysUntilHearing;

function getCaseCardDisplayData(c) {
  if (!c) return {};
  const caseType = (c.caseType || 'civil').toLowerCase();
  const caseNumber = c.caseNo || c.criminalCaseNumber || c.case_number || '—';
  const courtName = c.courtName || c.criminalCourtName || c.court || 'District Court';

  // Sanitize case name and avoid bare 'vs'
  let caseName = (c.caseName || c.title || '').trim();
  if (!caseName || caseName.toLowerCase() === 'vs' || caseName.toLowerCase() === 'vs.') {
    if (c.plaintiff && c.defendant) caseName = `${c.plaintiff} vs ${c.defendant}`;
    else if (c.petitioner && c.respondent) caseName = `${c.petitioner} vs ${c.respondent}`;
    else if (c.applicant && c.respondent) caseName = `${c.applicant} vs ${c.respondent}`;
    else if (c.plaintiff) caseName = `${c.plaintiff} vs Opposite`;
    else if (c.accusedName) caseName = `State vs ${c.accusedName}`;
    else if (c.victimName) caseName = `${c.victimName} vs Accused`;
    else caseName = 'Untitled Matter';
  }

  const isDisposed = (typeof isCaseDisposed === 'function')
    ? isCaseDisposed(c)
    : ((c.caseStatus || c.status || '').toLowerCase().includes('dispose') || Boolean(c.disposalComment || c.disposal_comment));
  const isUndated = (typeof isCaseUndated === 'function')
    ? isCaseUndated(c)
    : (!isDisposed && (!c.nextHearing || c.nextHearing === '—' || c.nextHearing === 'null' || !String(c.nextHearing).trim() || String(c.nextHearing).toLowerCase() === 'undated'));

  let statusText = 'Pending';
  let statusColor = '#ea580c';
  if (isDisposed) {
    statusText = (c.caseStatus && String(c.caseStatus).toLowerCase().includes('decid')) ? 'Decided' : 'Disposed Off';
    statusColor = '#059669';
  } else if (isUndated) {
    statusText = 'Undated';
    statusColor = '#d97706';
  }

  let nextDateText = '—';
  if (isDisposed) {
    const dispDate = c.disposalDate || c.disposal_date;
    nextDateText = dispDate ? (typeof formatDateDMY === 'function' ? formatDateDMY(dispDate) : dispDate) : 'Decided / Disposed';
  } else if (isUndated) {
    nextDateText = 'Undated';
  } else if (c.nextHearing) {
    nextDateText = typeof formatDateDMY === 'function' ? formatDateDMY(c.nextHearing) : c.nextHearing;
  }

  const isCriminalSide = ['criminal', 'state', 'complaint', 'misc_criminal', 'misccriminal'].includes(caseType);
  const appRole = isCriminalSide ? 'Complainant / State' : (caseType === 'family' ? 'Petitioner' : (caseType === 'revenue' ? 'Applicant' : 'Plaintiff'));
  const resRole = isCriminalSide ? 'Accused' : (caseType === 'family' ? 'Respondent' : (caseType === 'revenue' ? 'Opposite Party' : 'Defendant'));
  const appName = (c.plaintiff || c.petitioner || c.applicant || c.firstParty || c.victimName || '').trim() || 'Not Specified';
  const resName = (c.defendant || c.respondent || c.oppositeParty || c.accusedName || '').trim() || 'Not Specified';

  const daysUntil = typeof getDaysUntilHearing === 'function' ? getDaysUntilHearing(c.nextHearing) : null;
  const isUrgent = !isDisposed && !isUndated && daysUntil !== null && daysUntil >= 0 && daysUntil <= 7;
  const urgentBadgeHtml = isUrgent ? '<span class="badge urgent">⚠️ Hearing Soon</span>' : '';

  return {
    caseType,
    caseNumber,
    courtName,
    caseName,
    isDisposed,
    isUndated,
    statusText,
    statusColor,
    nextDateText,
    appRole,
    appName,
    resRole,
    resName,
    isUrgent,
    urgentBadgeHtml,
    daysUntil
  };
}
if (typeof getCaseCardDisplayData !== 'undefined') window.getCaseCardDisplayData = getCaseCardDisplayData;

function formatDateHindi(dateInput) {
  if (!dateInput || dateInput === '—' || dateInput === 'null' || dateInput === 'undefined') {
    return 'तय नहीं';
  }

  const str = String(dateInput).trim();
  if (!str || str === '—') return 'तय नहीं';

  const hindiMonths = [
    'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितम्बर', 'अक्टूबर', 'नवम्बर', 'दिसम्बर'
  ];

  const dmyMatch = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmyMatch) {
    const day = parseInt(dmyMatch[1], 10);
    const monthIdx = parseInt(dmyMatch[2], 10) - 1;
    const year = dmyMatch[3];
    if (monthIdx >= 0 && monthIdx < 12) {
      return `${day} ${hindiMonths[monthIdx]} ${year}`;
    }
    return `${day}/${dmyMatch[2]}/${year}`;
  }

  const ymdMatch = str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
  if (ymdMatch) {
    const year = ymdMatch[1];
    const monthIdx = parseInt(ymdMatch[2], 10) - 1;
    const day = parseInt(ymdMatch[3], 10);
    if (monthIdx >= 0 && monthIdx < 12) {
      return `${day} ${hindiMonths[monthIdx]} ${year}`;
    }
    return `${day}/${ymdMatch[2]}/${year}`;
  }

  const d = new Date(str);
  if (!isNaN(d.getTime())) {
    const day = d.getDate();
    const monthIdx = d.getMonth();
    const year = d.getFullYear();
    return `${day} ${hindiMonths[monthIdx]} ${year}`;
  }

  return str;
}

if (typeof formatDateHindi !== 'undefined') window.formatDateHindi = formatDateHindi;

function extractCaseParties(raw, baseParties = []) {
  let list = [];
  if (raw && Array.isArray(raw.parties)) {
    list = list.concat(raw.parties);
  } else if (raw && typeof raw.parties === 'string' && raw.parties.trim()) {
    try {
      const parsed = JSON.parse(raw.parties);
      if (Array.isArray(parsed)) list = list.concat(parsed);
      else list.push(raw.parties.trim());
    } catch (e) {
      raw.parties.split(',').forEach(p => {
        if (p.trim()) list.push(p.trim());
      });
    }
  }

  if (Array.isArray(baseParties)) {
    list = list.concat(baseParties);
  }

  const cleanList = [];
  const seen = new Set();
  list.forEach(item => {
    if (!item) return;
    const s = String(item).trim();
    if (!s || s === '—' || s === 'null' || s === 'undefined' || s.toLowerCase() === 'none') return;
    const lower = s.toLowerCase();
    if (!seen.has(lower)) {
      seen.add(lower);
      cleanList.push(s);
    }
  });
  return cleanList;
}
if (typeof extractCaseParties !== 'undefined') window.extractCaseParties = extractCaseParties;

// Normalizes raw data from Supabase tables or local state into consistent case structure
function normalizeCaseRecord(raw, defaultType = 'civil') {
  const rec = normalizeCaseRecordRaw(raw, defaultType);
  // Preserve the stored previous hearing (written by updateHearingInSupabase) so it
  // survives reloads instead of being re-derived from history every time.
  rec.previousHearing = raw.previous_hearing || raw.previousHearing || rec.previousHearing || '—';
  rec.previousProcess = raw.previous_process || raw.previousProcess || rec.previousProcess || '—';

  // Extract parties (from raw.parties or candidate party attributes)
  const candidateParties = [
    rec.clientName,
    rec.plaintiff,
    rec.defendant,
    rec.firstParty,
    rec.accusedName,
    rec.victimName,
    rec.petitioner,
    rec.respondent,
    rec.applicant,
    rec.oppositeParty,
    rec.complainant
  ];
  if (rec.caseName) {
    const parts = rec.caseName.split(/\s+(?:vs\.?|v\.?|versus|and|&)\s+/i);
    parts.forEach(p => {
      if (p.trim()) candidateParties.push(p.trim());
    });
  }
  rec.parties = extractCaseParties(raw, candidateParties);
  rec.additionalClients = (typeof parseAdditionalClients === 'function')
    ? parseAdditionalClients(raw.additional_clients || raw.additionalClients)
    : [];
  rec.title = rec.caseName || rec.caseNo || '';
  rec.case_number = rec.caseNo;
  rec.court_name = rec.courtName;
  rec.next_hearing_date = rec.nextHearing;
  rec.nextHearingDate = rec.nextHearing;

  return rec;
}
if (typeof normalizeCaseRecord !== 'undefined') window.normalizeCaseRecord = normalizeCaseRecord;

function normalizeCaseRecordRaw(raw, defaultType = 'civil') {
  const caseType = String(raw.case_type || raw.caseType || defaultType).toLowerCase();
  const rawCaseNo = raw.case_number || raw.caseNo || raw.criminalCaseNumber || raw.case_no || '';
  const caseNo = String(rawCaseNo).trim().toUpperCase();
  const caseYear = String(raw.case_year || raw.crime_year || raw.caseYear || raw.year || '2026');
  const filingDate = raw.filing_date || raw.crime_filing_date || raw.filingDate || '';
  const nextHearing = raw.next_hearing || raw.nextHearing || '—';
  const courtName = raw.court_name || raw.criminal_court_name || raw.courtName || 'District Court';
  const clientName = raw.client_name || raw.criminal_client_name || raw.clientName || '—';
  const clientNumber = raw.client_number || raw.criminal_client_number || raw.clientNumber || '';
  const hearingProcess = raw.hearing_process || raw.process || raw.hearingProcess || '';
  const caseStatus = raw.case_status || raw.status || raw.caseStatus || 'Pending';
  const remark = raw.remark || raw.remarks || raw.case_remark || '';
  const disposalComment = raw.disposal_comment || raw.disposalComment || raw.disposal_remark || raw.disposalRemark || raw.disposal_notes || '';
  const docLink = raw.doc_link || raw.document_link || raw.docLink || raw.doc_url || raw.documentUrl || '';

  // 1. State Cases & Criminal Cases
  if (caseType === 'state' || caseType === 'criminal') {
    const firstParty = raw.first_party || raw.victim_name || raw.victimName || 'State of U.P.';
    const accusedName = raw.accused_name || raw.accusedName || raw.party_name || 'Accused';
    const policeStation = raw.police_station || raw.policeStation || 'Police Station';
    const crimeSection = raw.crime_section || raw.crimeSection || 'IPC';
    const crimeNumber = String(raw.crime_number || raw.crimeNumber || caseNo).trim().toUpperCase();
    const caseName = raw.case_name || `${firstParty} vs ${accusedName}`;

    return {
      id: raw.id,
      caseType: 'state',
      caseNo,
      caseYear,
      criminalCaseNumber: caseNo,
      crimeYear: caseYear,
      filingDate,
      crimeFilingDate: filingDate,
      courtName,
      criminalCourtName: courtName,
      clientName,
      criminalClientName: clientName,
      clientNumber,
      criminalClientNumber: clientNumber,
      nextHearing,
      hearingProcess,
      caseStatus,
      remark,
      disposalComment,
      disposal_comment: disposalComment,
      docLink,
      policeStation,
      crimeSection,
      crimeNumber,
      firstParty,
      victimName: firstParty,
      accusedName,
      caseName,
      partyName: accusedName
    };
  }

  // 2. Family Cases (Matrimonial / Maintenance 125)
  if (caseType === 'family') {
    const petitioner = raw.petitioner || raw.applicant || raw.plaintiff || 'Petitioner';
    const respondent = raw.respondent || raw.opposite_party || raw.defendant || 'Respondent';
    const matterType = raw.matter_type || raw.matterType || 'Maintenance (Sec 125 CrPC)';
    const marriageDate = raw.marriage_date || raw.marriageDate || '';
    const maintenanceDetail = raw.maintenance_detail || raw.maintenanceDetail || '';
    const caseName = raw.case_name || `${petitioner} vs ${respondent}`;

    return {
      id: raw.id,
      caseType: 'family',
      caseNo,
      caseYear,
      filingDate,
      courtName,
      clientName,
      clientNumber,
      nextHearing,
      hearingProcess,
      caseStatus,
      remark,
      disposalComment,
      disposal_comment: disposalComment,
      docLink,
      petitioner,
      respondent,
      matterType,
      marriageDate,
      maintenanceDetail,
      caseName,
      partyName: respondent
    };
  }

  // 3. Revenue Cases (Land / Tehsil / UP Revenue Code)
  if (caseType === 'revenue') {
    const applicant = raw.applicant || raw.plaintiff || 'Applicant';
    const oppositeParty = raw.opposite_party || raw.defendant || 'Gaon Sabha';
    const revenueActSection = raw.revenue_act_section || raw.revenueActSection || 'Sec 34 (Mutation)';
    const villageMauja = raw.village_mauja || raw.villageMauja || '';
    const parganaTehsil = raw.pargana_tehsil || raw.parganaTehsil || '';
    const gataKhataNo = raw.gata_khata_no || raw.gataKhataNo || '';
    const caseName = raw.case_name || `${applicant} vs ${oppositeParty}`;

    return {
      id: raw.id,
      caseType: 'revenue',
      caseNo,
      caseYear,
      filingDate,
      courtName,
      clientName,
      clientNumber,
      nextHearing,
      hearingProcess,
      caseStatus,
      remark,
      disposalComment,
      disposal_comment: disposalComment,
      docLink,
      applicant,
      oppositeParty,
      revenueActSection,
      villageMauja,
      parganaTehsil,
      gataKhataNo,
      caseName,
      partyName: oppositeParty
    };
  }

  // 4. Misc Civil Cases (Appeals, Revisions, Injunctions, Restorations)
  if (caseType === 'misc_civil') {
    const applicant = raw.applicant || raw.appellant || raw.plaintiff || 'Applicant';
    const oppositeParty = raw.opposite_party || raw.respondent || raw.defendant || 'Opposite Party';
    const originalCaseNumber = String(raw.original_case_number || raw.originalCase || '').trim().toUpperCase();
    const proceedingType = raw.proceeding_type || raw.proceedingType || 'Misc Application';
    const caseName = raw.case_name || `${applicant} vs ${oppositeParty}`;

    return {
      id: raw.id,
      caseType: 'misc_civil',
      caseNo,
      caseYear,
      filingDate,
      courtName,
      clientName,
      clientNumber,
      nextHearing,
      hearingProcess,
      caseStatus,
      remark,
      disposalComment,
      disposal_comment: disposalComment,
      docLink,
      applicant,
      oppositeParty,
      originalCaseNumber,
      originalCase: originalCaseNumber,
      proceedingType,
      caseName,
      partyName: oppositeParty
    };
  }

  // 5. Misc Criminal Cases (Bails, Criminal Appeals, Revisions, Sec 156(3))
  if (caseType === 'misc_criminal') {
    const applicant = raw.applicant || raw.accused_name || raw.appellant || 'Applicant';
    const oppositeParty = raw.opposite_party || raw.first_party || 'State of U.P.';
    const originalCaseNumber = String(raw.original_case_number || raw.crime_number || '').trim().toUpperCase();
    const proceedingType = raw.proceeding_type || raw.proceedingType || 'Bail Application (Sec 439 CrPC)';
    const policeStation = raw.police_station || raw.policeStation || '';
    const crimeSection = raw.crime_section || raw.crimeSection || '';
    const caseName = raw.case_name || `${applicant} vs ${oppositeParty}`;

    return {
      id: raw.id,
      caseType: 'misc_criminal',
      caseNo,
      caseYear,
      filingDate,
      courtName,
      clientName,
      clientNumber,
      nextHearing,
      hearingProcess,
      caseStatus,
      remark,
      disposalComment,
      disposal_comment: disposalComment,
      docLink,
      applicant,
      oppositeParty,
      originalCaseNumber,
      originalCase: originalCaseNumber,
      proceedingType,
      policeStation,
      crimeSection,
      caseName,
      partyName: applicant
    };
  }

  // 6. Complaint Cases (Cheque Bounce Sec 138 NI Act, Sec 200 CrPC, Defamation)
  if (caseType === 'complaint') {
    const complainant = raw.complainant || raw.plaintiff || raw.applicant || 'Complainant';
    const accusedName = raw.accused_name || raw.accused || raw.defendant || raw.opposite_party || 'Accused';
    const complaintType = raw.complaint_type || raw.complaintType || 'Cheque Bounce (Sec 138 NI Act)';
    const sectionAct = raw.section_act || raw.sectionAct || '';
    const policeStation = raw.police_station || raw.policeStation || '';
    const caseName = raw.case_name || `${complainant} vs ${accusedName}`;

    return {
      id: raw.id,
      caseType: 'complaint',
      caseNo,
      caseYear,
      filingDate,
      courtName,
      clientName,
      clientNumber,
      nextHearing,
      hearingProcess,
      caseStatus,
      remark,
      disposalComment,
      disposal_comment: disposalComment,
      docLink,
      complainant,
      accusedName,
      defendant: accusedName,
      plaintiff: complainant,
      complaintType,
      sectionAct,
      policeStation,
      caseName,
      partyName: accusedName
    };
  }

  // 7. Default: Civil Cases
  const plaintiff = raw.plaintiff || raw.party_name || 'Plaintiff';
  const defendant = raw.defendant || 'Defendant';
  const caseName = raw.case_name || `${plaintiff} vs ${defendant}`;

  return {
    id: raw.id,
    caseType: 'civil',
    caseNo,
    caseYear,
    filingDate,
    courtName,
    clientName,
    clientNumber,
    nextHearing,
    hearingProcess,
    caseStatus,
    remark,
    disposalComment,
    disposal_comment: disposalComment,
    docLink,
    plaintiff,
    defendant,
    caseName,
    partyName: defendant || plaintiff
  };
}

// ==============================================================================
// Global Case Tables & Live Dashboards Refresh Pipeline
// ==============================================================================
function refreshAllCaseTables() {
  if (typeof filterCaseTables === 'function') filterCaseTables();
  if (typeof renderHomeDashboard === 'function') renderHomeDashboard();
  if (typeof renderNewHomeDashboard === 'function') renderNewHomeDashboard();
  if (typeof renderCauseListTable === 'function') renderCauseListTable();
  if (typeof renderUpcomingHearings === 'function') renderUpcomingHearings();
  if (typeof renderCalendarView === 'function') {
    const yr = (typeof currentCalendarYear === 'number') ? currentCalendarYear : (typeof window !== 'undefined' && typeof window.currentCalendarYear === 'number' ? window.currentCalendarYear : new Date().getFullYear());
    const mo = (typeof currentCalendarMonth === 'number') ? currentCalendarMonth : (typeof window !== 'undefined' && typeof window.currentCalendarMonth === 'number' ? window.currentCalendarMonth : new Date().getMonth());
    renderCalendarView(yr, mo);
  }
  if (typeof updateTopnavUndatedCount === 'function') updateTopnavUndatedCount();
  if (typeof renderUndatedCasesTab === 'function') renderUndatedCasesTab();
  if (typeof renderIncompleteCasesTab === 'function') renderIncompleteCasesTab();
  if (typeof renderDisposedCasesTable === 'function') renderDisposedCasesTable();
  if (typeof renderArchivedCasesTable === 'function') renderArchivedCasesTable();
  if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent('casebook:data-synced', {
        detail: { count: (window.allCaseRecords || []).length, timestamp: Date.now() }
      }));
    } catch (e) {}
  }
}
if (typeof refreshAllCaseTables !== 'undefined') window.refreshAllCaseTables = refreshAllCaseTables;

// ==============================================================================
// Supabase Live Data Fetching & Sync (Cases, Hearings, and Courts)
// ==============================================================================

async function fetchAllDataFromSupabase() {
  if (typeof window !== 'undefined') window.__supabaseInitialFetchInFlight = true;
  // Sync local var from window (set by services/supabaseClient.js)
  supabaseClient = (typeof window !== 'undefined' && window.ensureSupabaseClient)
    ? window.ensureSupabaseClient()
    : window.supabaseClient || null;
  if (!supabaseClient && typeof window !== 'undefined') {
    for (let i = 0; i < 20; i++) {
      await new Promise(r => setTimeout(r, 100));
      supabaseClient = window.ensureSupabaseClient ? window.ensureSupabaseClient() : window.supabaseClient || null;
      if (supabaseClient) break;
    }
  }

  if (!supabaseClient) {
    console.log('Using local fallback data (Supabase not configured or CDN unreachable)');
    if (typeof updateSupabaseStatusIndicator === 'function') updateSupabaseStatusIndicator(false);
    if (typeof renderCourtOptions === 'function') renderCourtOptions();
    if (typeof renderCriminalCourtOptions === 'function') renderCriminalCourtOptions();
    if (typeof renderCourtsTable === 'function') renderCourtsTable();
    if (typeof refreshAllCaseTables === 'function') refreshAllCaseTables();
    return;
  }

  try {
        const safeFetch = async (queryPromise, fallbackPromise = null) => {
      try {
        const res = await queryPromise;
        if (res && res.error) {
          console.warn('[safeFetch] Primary query error:', res.error);
          if (fallbackPromise) {
            const fallbackRes = await fallbackPromise;
            if (fallbackRes && fallbackRes.error) {
              console.warn('[safeFetch] Fallback query error:', fallbackRes.error);
            }
            return fallbackRes || { data: null, error: null };
          }
        }
        return res || { data: null, error: null };
      } catch (err) {
        console.warn('Supabase query exception:', err);
        if (fallbackPromise) {
          try { 
            const fRes = await fallbackPromise;
            if(fRes && fRes.error) console.warn('[safeFetch] Fallback err:', fRes.error);
            return fRes;
          } catch (e) { console.warn('Fallback exception:', e); }
        }
        return { data: null, error: err };
      }
    };

    // 1. Fetch from all_cases_unified_view (fast consolidated query) alongside shared metadata tables.
    // If the unified view is not yet created in Supabase, safeFetch will return null and fall back gracefully.
    const [unifiedRes, hearingsRes, courtsRes, todosRes, transfersRes, helpersRes] = await Promise.all([
      safeFetch(supabaseClient.from('all_cases_unified_view').select('*').order('created_at', { ascending: false })),
      safeFetch(supabaseClient.from('hearings').select('*').order('hearing_date', { ascending: false }), supabaseClient.from('hearings').select('*')),
      safeFetch(supabaseClient.from('courts').select('*').order('court_name'), supabaseClient.from('courts').select('*')),
      safeFetch(supabaseClient.from('case_todos').select('*').order('deadline_date', { ascending: true }), supabaseClient.from('case_todos').select('*')),
      safeFetch(supabaseClient.from('case_transfers').select('*').order('transfer_date', { ascending: false }), supabaseClient.from('case_transfers').select('*')),
      safeFetch(supabaseClient.from('court_helpers').select('*').order('created_at', { ascending: false }), supabaseClient.from('helpers').select('*'))
    ]);

    // 1. Sync Courts (Deduplicated)
    const deletedSet = getDeletedCourtsSet();
    const seenCourtNames = new Set();
    courts = [];
    if (courtsRes.data && courtsRes.data.length > 0) {
      courtsRes.data.forEach(c => {
        const name = (c.court_name || '').trim();
        const status = (c.status || 'ACTIVE').toUpperCase();
        if (name && status !== 'DELETED' && !seenCourtNames.has(name.toLowerCase()) && !deletedSet.has(name.toLowerCase())) {
          seenCourtNames.add(name.toLowerCase());
          courts.push(name);
        }
      });
      console.log(`Loaded ${courts.length} unique courts from Supabase.`);
    }
    saveCourtsToBackup();
    renderCourtOptions();
    renderCriminalCourtOptions();
    renderCourtsTable();

    // 2. Sync Cases
    let loadedCases = [];

    if (unifiedRes && unifiedRes.data && Array.isArray(unifiedRes.data) && unifiedRes.data.length > 0) {
      // High-speed path: all cases retrieved in 1 single unified query
      loadedCases = unifiedRes.data.map(r => normalizeCaseRecord(r, r.case_type || 'civil'));
      console.log(`[FAST LOAD] Loaded ${loadedCases.length} cases via all_cases_unified_view.`);
    } else {
      // Graceful fallback: Fetch from individual case tables concurrently if unified view is not yet created
      const [civilRes, stateRes, criminalRes, familyRes, revenueRes, miscCivilRes, miscCriminalRes, complaintRes] = await Promise.all([
        safeFetch(supabaseClient.from('civilcases').select('*').order('created_at', { ascending: false }), supabaseClient.from('civilcases').select('*')),
        safeFetch(supabaseClient.from('statecases').select('*').order('created_at', { ascending: false }), supabaseClient.from('statecases').select('*')),
        safeFetch(supabaseClient.from('criminalcases').select('*').order('created_at', { ascending: false }), supabaseClient.from('criminalcases').select('*')),
        safeFetch(supabaseClient.from('familycases').select('*').order('created_at', { ascending: false }), supabaseClient.from('familycases').select('*')),
        safeFetch(supabaseClient.from('revenuecases').select('*').order('created_at', { ascending: false }), supabaseClient.from('revenuecases').select('*')),
        safeFetch(supabaseClient.from('misccivilcases').select('*').order('created_at', { ascending: false }), supabaseClient.from('misccivilcases').select('*')),
        safeFetch(supabaseClient.from('misccriminalcases').select('*').order('created_at', { ascending: false }), supabaseClient.from('misccriminalcases').select('*')),
        safeFetch(supabaseClient.from('complaintcases').select('*').order('created_at', { ascending: false }), supabaseClient.from('complaintcases').select('*'))
      ]);

      if (civilRes.data && civilRes.data.length > 0) {
        const normalizedCivil = civilRes.data.map(r => normalizeCaseRecord(r, r.case_type || 'civil'));
        loadedCases = loadedCases.concat(normalizedCivil);
      }

      if (stateRes.data && stateRes.data.length > 0) {
        const normalizedState = stateRes.data.map(r => normalizeCaseRecord(r, 'state'));
        loadedCases = loadedCases.concat(normalizedState);
      }

      if (criminalRes.data && criminalRes.data.length > 0) {
        const normalizedCriminal = criminalRes.data.map(r => normalizeCaseRecord(r, 'state'));
        loadedCases = loadedCases.concat(normalizedCriminal);
      }

      if (familyRes.data && familyRes.data.length > 0) {
        const normalizedFamily = familyRes.data.map(r => normalizeCaseRecord(r, 'family'));
        loadedCases = loadedCases.concat(normalizedFamily);
      }

      if (revenueRes.data && revenueRes.data.length > 0) {
        const normalizedRevenue = revenueRes.data.map(r => normalizeCaseRecord(r, 'revenue'));
        loadedCases = loadedCases.concat(normalizedRevenue);
      }

      if (miscCivilRes.data && miscCivilRes.data.length > 0) {
        const normalizedMiscCivil = miscCivilRes.data.map(r => normalizeCaseRecord(r, 'misc_civil'));
        loadedCases = loadedCases.concat(normalizedMiscCivil);
      }

      if (miscCriminalRes.data && miscCriminalRes.data.length > 0) {
        const normalizedMiscCriminal = miscCriminalRes.data.map(r => normalizeCaseRecord(r, 'misc_criminal'));
        loadedCases = loadedCases.concat(normalizedMiscCriminal);
      }

      if (complaintRes && complaintRes.data && complaintRes.data.length > 0) {
        const normalizedComplaint = complaintRes.data.map(r => normalizeCaseRecord(r, 'complaint'));
        loadedCases = loadedCases.concat(normalizedComplaint);
      }
    }

    // Deduplicate loaded cases safely: compound key (case_type + case_no) or id so Civil 40/2026 vs State 40/2026 are NEVER dropped!
    const seenCaseKeys = new Set();
    const uniqueLoadedCases = [];
    for (const item of loadedCases) {
      const cType = String(item.caseType || 'civil').toLowerCase();
      const rawNum = String(item.caseNo || item.criminalCaseNumber || '').trim().toLowerCase();
      const compoundKey = item.id ? `id_${item.id}` : `${cType}_${rawNum}`;
      if (!rawNum && !item.id) {
        uniqueLoadedCases.push(item);
        continue;
      }
      if (!seenCaseKeys.has(compoundKey)) {
        seenCaseKeys.add(compoundKey);
        uniqueLoadedCases.push(item);
      }
    }
    loadedCases = uniqueLoadedCases;

    // 3. Attach latest hearing dates from hearings table if available & store all hearing history (Deduplicated)
    if (hearingsRes.data && hearingsRes.data.length > 0) {
      // Deduplicate hearings from Supabase on load to prevent duplicate rows in UI
      const seenHearingKeys = new Set();
      const dedupedHearings = [];
      hearingsRes.data.forEach(h => {
        const cNum = String(h.case_number || '').trim().toLowerCase();
        const dStr = toISODate(h.hearing_date || h.next_hearing_date);
        const key = `${cNum}_${dStr}`;
        if (cNum && dStr) {
          if (!seenHearingKeys.has(key)) {
            seenHearingKeys.add(key);
            dedupedHearings.push(h);
          }
        } else {
          dedupedHearings.push(h);
        }
      });
      allHearingRecords = dedupedHearings;

      // Auto-heal orphaned "Cri-Rev-" hearing records by re-linking them to "Cr.Rev./129/2026"
      const orphanedCriRevHearings = allHearingRecords.filter(h => (h.case_number || '').trim().toLowerCase() === 'cri-rev-');
      if (orphanedCriRevHearings.length > 0) {
        const targetCase = loadedCases.find(c => {
          const num = (c.caseNo || c.criminalCaseNumber || '').toLowerCase();
          return num === 'cr.rev./129/2026' || num.includes('129/2026');
        });

        if (targetCase) {
          console.log('[AUTO-HEAL] Re-linking ' + orphanedCriRevHearings.length + ' orphaned "Cri-Rev-" hearings to case "' + targetCase.caseNo + '"...');
          orphanedCriRevHearings.forEach(h => {
            h.case_number = targetCase.caseNo;
            h.case_type = 'misc_criminal';
          });

          // Heal database records in background
          if (supabaseClient) {
            supabaseClient.from('hearings')
              .update({ case_number: targetCase.caseNo, case_type: 'misc_criminal' })
              .eq('case_number', 'Cri-Rev-')
              .then(() => console.log('[AUTO-HEAL] Supabase hearings table successfully updated.'))
              .catch(err => console.warn('[AUTO-HEAL] Supabase hearings update notice:', err));

            supabaseClient.from('misccriminalcases')
              .update({ previous_hearing: '2026-09-03', next_hearing: '2026-09-29', hearing_process: 'Summon' })
              .eq('case_number', targetCase.caseNo)
              .then(() => console.log('[AUTO-HEAL] Supabase misccriminalcases table successfully updated.'))
              .catch(err => console.warn('[AUTO-HEAL] Supabase misccriminalcases update notice:', err));
          }
        }
      }

      // Sort newest hearing date first so the latest scheduled hearing takes precedence
      const sortedHearings = [...allHearingRecords].sort((a, b) => {
        const da = new Date(a.hearing_date || a.created_at || 0);
        const db = new Date(b.hearing_date || b.created_at || 0);
        return db - da;
      });

      sortedHearings.forEach(h => {
        const hNum = (h.case_number || '').trim().toLowerCase();
        const hClean = hNum.replace(/[^a-z0-9]/g, '');
        if (!hNum) return;

        const matchingCase = loadedCases.find(c => {
          const cNum = (c.caseNo || c.criminalCaseNumber || '').trim().toLowerCase();
          if (cNum === hNum) return true;
          if (hClean && cNum.replace(/[^a-z0-9]/g, '') === hClean) return true;
          return false;
        });

        if (matchingCase) {
          // If the case is already marked as Disposed, Decided, or Archived, do not let old hearing records revive next_hearing!
          if (isCaseDisposed(matchingCase) || (typeof isCaseArchived === 'function' && isCaseArchived(matchingCase))) return;

          const nextHDate = toISODate(h.next_hearing_date);
          const sessDate = toISODate(h.hearing_date);
          const todayISO = toISODate(new Date());

          if (sessDate && sessDate <= todayISO) {
            if (!matchingCase.previousHearing || matchingCase.previousHearing === '—' || toISODate(matchingCase.previousHearing) < sessDate) {
              matchingCase.previousHearing = sessDate;
              if (h.process) matchingCase.previousProcess = h.process;
            }
          }

          const hCandidate = nextHDate || (sessDate && sessDate >= todayISO ? sessDate : null);
          if (hCandidate) {
            const currentISO = toISODate(matchingCase.nextHearing);
            const isMissing = !currentISO;
            // Case row's next_hearing is today or in the past — a newer future hearing
            // record means the case was forwarded, so the record should take over
            const isStale = !!currentISO && currentISO <= todayISO;

            if (isMissing || (isStale && hCandidate >= todayISO)) {
              if (currentISO && currentISO !== hCandidate && (!matchingCase.previousHearing || matchingCase.previousHearing === '—')) {
                matchingCase.previousHearing = currentISO;
                matchingCase.previousProcess = matchingCase.hearingProcess || '—';
              }
              matchingCase.nextHearing = hCandidate;
              matchingCase.hearingProcess = h.process || matchingCase.hearingProcess;
            }
          }
        }
      });
    } else {
      allHearingRecords = [];
    }

    // Auto-heal any decided/disposed case records: if marked as decided/disposed, ensure nextHearing is closed and disposalDate preserved
    loadedCases.forEach(c => {
      if (isCaseDisposed(c)) {
        if (!c.disposalDate && c.nextHearing && c.nextHearing !== '—') {
          c.disposalDate = toISODate(c.nextHearing) || c.nextHearing;
        }
        c.nextHearing = '—';
        if (!c.hearingProcess || c.hearingProcess === '—') {
          c.hearingProcess = c.caseStatus ? `Decided (${c.caseStatus})` : 'Disposed Off';
        }
      }
    });

    allCaseRecords = loadedCases;
    if (typeof window !== 'undefined') {
      try { window.allCaseRecords = allCaseRecords; } catch (e) {}
    }
    console.log(`Loaded ${allCaseRecords.length} unique cases from Supabase.`);

    // 4. Sync To-Do Tasks from case_todos (Deduplicated)
    if (todosRes && todosRes.data && !todosRes.error) {
      const seenTaskKeys = new Set();
      const uniqueTasks = [];
      todosRes.data.forEach(t => {
        const key = t.id ? `id_${t.id}` : `${(t.case_number || '').toLowerCase()}_${(t.task_title || '').toLowerCase()}_${t.deadline_date}`;
        if (!seenTaskKeys.has(key)) {
          seenTaskKeys.add(key);
          let parsedSteps = [];
          if (Array.isArray(t.steps)) {
            parsedSteps = t.steps;
          } else if (typeof t.steps === 'string') {
            try { parsedSteps = JSON.parse(t.steps); } catch (e) { parsedSteps = []; }
          }
          uniqueTasks.push({
            id: t.id,
            caseNo: t.case_number,
            caseName: t.case_name || '—',
            taskTitle: t.task_title,
            hearingDate: t.hearing_date,
            deadlineDate: t.deadline_date,
            priority: t.priority || 'medium',
            status: t.status || 'pending',
            steps: parsedSteps,
            copyNumber: t.copy_number || '',
            createdAt: t.created_at
          });
        }
      });
      caseTasks = uniqueTasks;
      window.caseTasks = caseTasks;
      saveCaseTasksLocally();
      updateTodoSyncIndicator(true);
      console.log(`Loaded ${caseTasks.length} unique case tasks from Supabase.`);
    } else {
      updateTodoSyncIndicator(false);
    }

    // 5. Sync Case Transfers from case_transfers
    if (transfersRes && transfersRes.data && !transfersRes.error) {
      if (transfersRes.data.length > 0) {
        allCaseTransfers = transfersRes.data;
        window.allCaseTransfers = allCaseTransfers;
        try {
          localStorage.setItem('case_transfers_backup', JSON.stringify(allCaseTransfers));
        } catch (e) {}
        console.log(`Loaded ${allCaseTransfers.length} court transfers from Supabase.`);
      } else {
        try {
          const localBackup = localStorage.getItem('case_transfers_backup');
          const localTransfers = localBackup ? JSON.parse(localBackup) : [];
          if (Array.isArray(localTransfers) && localTransfers.length > 0) {
            allCaseTransfers = localTransfers;
            window.allCaseTransfers = allCaseTransfers;
            const payload = localTransfers.map(t => ({
              case_number: t.case_number || t.caseNo || '',
              case_type: t.case_type || t.caseType || 'civil',
              case_title: t.case_title || t.caseName || '',
              from_court: t.from_court || t.fromCourt || '',
              to_court: t.to_court || t.toCourt || '',
              transfer_date: t.transfer_date || t.transferDate || getTodayDateString(),
              order_number: t.order_number || t.orderNo || '',
              order_date: t.order_date || t.orderDate || null,
              transferred_by: t.transferred_by || t.authority || '',
              transfer_reason: t.transfer_reason || t.reason || '',
              doc_link: t.doc_link || t.docLink || '',
              remarks: t.remarks || ''
            }));
            supabaseClient.from('case_transfers').insert(payload).select().then(({ data, error }) => {
              if (!error && Array.isArray(data) && data.length > 0) {
                allCaseTransfers = data;
                window.allCaseTransfers = allCaseTransfers;
                try {
                  localStorage.setItem('case_transfers_backup', JSON.stringify(allCaseTransfers));
                } catch (e) {}
                console.log(`Auto-seeded ${data.length} case transfers to Supabase.`);
              }
            }).catch(() => {});
          }
        } catch (e) {}
      }
    } else {
      try {
        const localBackup = localStorage.getItem('case_transfers_backup');
        if (localBackup) {
          allCaseTransfers = JSON.parse(localBackup);
          window.allCaseTransfers = allCaseTransfers;
        }
      } catch (e) {}
    }
    if (typeof renderRecentTransfersTable === 'function') renderRecentTransfersTable();
    if (typeof updateTransfersCountBadge === 'function') updateTransfersCountBadge();

    // 6. Sync Court Helpers from court_helpers table
    if (helpersRes && helpersRes.data && !helpersRes.error) {
      const mappedHelpers = helpersRes.data.map(h => ({
        id: String(h.id || ('helper_' + Date.now())),
        name: h.name || '',
        court: h.court || '',
        position: h.position || '',
        mobile: h.mobile || '',
        createdAt: h.created_at || new Date().toISOString()
      }));
      courtHelpersList = mappedHelpers;
      try {
        localStorage.setItem(COURT_HELPERS_STORAGE_KEY, JSON.stringify(courtHelpersList));
      } catch (e) {}
      updateHelpersBadges();
      if (typeof updateHelpersCloudSyncIndicator === 'function') updateHelpersCloudSyncIndicator(true);
      if (typeof renderHelpersTable === 'function') renderHelpersTable();
      console.log(`Loaded ${courtHelpersList.length} court staff members from Supabase.`);
    } else {
      if (typeof updateHelpersCloudSyncIndicator === 'function') updateHelpersCloudSyncIndicator(false);
    }

    // Ensure all courts mentioned in case records are merged into courts directory (skipping deleted courts)
    if (Array.isArray(allCaseRecords)) {
      const deletedSet = getDeletedCourtsSet();
      let courtsUpdated = false;
      allCaseRecords.forEach(item => {
        const cName = (item.courtName || item.criminalCourtName || '').trim();
        if (cName && cName !== '—' && !deletedSet.has(cName.toLowerCase()) && !courts.some(c => c.trim().toLowerCase() === cName.toLowerCase())) {
          courts.push(cName);
          courtsUpdated = true;
        }
      });
      if (courtsUpdated) {
        saveCourtsToBackup();
        renderCourtOptions();
        renderCriminalCourtOptions();
        renderCourtsTable();
      }
    }

    const hasCivilError = typeof civilRes !== 'undefined' && civilRes && civilRes.error;
    if (hasCivilError) { alert('Supabase Error: ' + JSON.stringify(civilRes.error)); }
    if (typeof updateSupabaseStatusIndicator === 'function') updateSupabaseStatusIndicator(!hasCivilError);
    if (typeof refreshAllCaseTables === 'function') refreshAllCaseTables();
    if (typeof renderHomeDashboard === 'function') renderHomeDashboard();
    if (typeof renderNewHomeDashboard === 'function') renderNewHomeDashboard();
    if (typeof syncAccountsWithSupabase === 'function') syncAccountsWithSupabase();
    if (typeof fetchPaisaFromSupabase === 'function') fetchPaisaFromSupabase(false);
  } catch (error) {
    console.error('Supabase live fetch error:', error);
    if (typeof updateSupabaseStatusIndicator === 'function') updateSupabaseStatusIndicator(false);
    saveCourtsToBackup();
    renderCourtOptions();
    renderCriminalCourtOptions();
    renderCourtsTable();
    if (typeof refreshAllCaseTables === 'function') refreshAllCaseTables();
    if (typeof renderHomeDashboard === 'function') renderHomeDashboard();
    if (typeof renderNewHomeDashboard === 'function') renderNewHomeDashboard();
  } finally {
    if (typeof window !== 'undefined') window.__supabaseInitialFetchInFlight = false;
  }
}

// ==============================================================================
// Centralized Post-CRUD Auto-Refresh Pipeline
// Automatically re-syncs database and refreshes all views after any CRUD action
// ==============================================================================

async function performPostCrudRefresh(options = {}) {
  try {
    // 1. Fetch fresh data from Supabase (or local fallback)
    if (typeof fetchAllDataFromSupabase === 'function') {
      await fetchAllDataFromSupabase();
    }

    // 2. Refresh all case tables, registers, dashboards, and schedules
    if (typeof refreshAllCaseTables === 'function') {
      refreshAllCaseTables();
    }
    if (typeof renderHomeDashboard === 'function') renderHomeDashboard();
    if (typeof renderNewHomeDashboard === 'function') renderNewHomeDashboard();
    if (typeof renderUndatedCasesTab === 'function') renderUndatedCasesTab();
  if (typeof renderIncompleteCasesTab === 'function') renderIncompleteCasesTab();
    if (typeof updateTopnavUndatedCount === 'function') updateTopnavUndatedCount();

    // 3. If a specific case was currently open in Dossier, keep it updated
    if (currentSelectedCase && typeof renderSelectedCaseDetails === 'function') {
      const targetNo = (options.caseNumber || currentSelectedCase.caseNo || currentSelectedCase.criminalCaseNumber || '').trim().toLowerCase();
      if (targetNo) {
        const refreshedCase = allCaseRecords.find(c =>
          (c.caseNo || '').trim().toLowerCase() === targetNo ||
          (c.criminalCaseNumber || '').trim().toLowerCase() === targetNo
        );
        if (refreshedCase) {
          currentSelectedCase = refreshedCase;
          renderSelectedCaseDetails(refreshedCase);
        }
      }
    }

    // 4. If in Tasks/Todo tab, ensure tasks list is re-rendered
    if (typeof renderCaseTasks === 'function') {
      const activeFilter = typeof currentTodoFilter !== 'undefined' ? currentTodoFilter : 'all';
      renderCaseTasks(activeFilter);
    }

    // 5. If in Courts tab, ensure courts table is re-rendered
    if (typeof renderCourtsTable === 'function') {
      renderCourtsTable();
    }

    // 6. Refresh Forward Date calendar & Master calendar
    if (typeof renderHearingTabCalendar === 'function') {
      renderHearingTabCalendar();
    }
    if (typeof populateHearingCaseDropdown === 'function') {
      populateHearingCaseDropdown('');
    }
    if (typeof renderCalendarView === 'function') {
      const calM = typeof currentCalendarMonth !== 'undefined' ? currentCalendarMonth : new Date().getMonth();
      const calY = typeof currentCalendarYear !== 'undefined' ? currentCalendarYear : new Date().getFullYear();
      renderCalendarView(calY, calM);
    }

    // 6. If in Court Helpers tab, ensure helpers table is re-rendered
    if (typeof renderHelpersTable === 'function') {
      renderHelpersTable();
    }

    // 7. If in Transfers tab, ensure recent transfers table is re-rendered
    if (typeof renderRecentTransfersTable === 'function') {
      renderRecentTransfersTable();
    }

    // 8. Optional toast notification
    if (options.toast) {
      if (typeof showToast === 'function') {
        showToast(options.toast, 'success');
      } else if (typeof showToastNotification === 'function') {
        showToastNotification(options.toast, 'success');
      } else if (typeof showCaseBookToast === 'function') {
        showCaseBookToast(options.toast);
      }
    }
  } catch (err) {
    console.warn('Post-CRUD auto-refresh notice:', err);
    if (typeof refreshAllCaseTables === 'function') {
      refreshAllCaseTables();
    }
  }
}
if (typeof performPostCrudRefresh !== 'undefined') window.performPostCrudRefresh = performPostCrudRefresh;

// ==============================================================================
// Automatic Uppercase Conversion for Case Number Inputs
// ==============================================================================


function isCaseNumberInputElement(el) {
  if (!el || el.tagName !== 'INPUT') return false;
  const type = (el.type || 'text').toLowerCase();
  if (type !== 'text' && type !== 'search') return false;

  const idLower = (el.id || '').trim().toLowerCase();
  if (typeof CASE_NUMBER_INPUT_IDS !== 'undefined' && CASE_NUMBER_INPUT_IDS && CASE_NUMBER_INPUT_IDS.has(idLower)) return true;

  if (el.classList && (el.classList.contains('case-number-input') || el.classList.contains('uppercase-input'))) {
    return true;
  }

  if (el.getAttribute('data-uppercase') === 'true') {
    return true;
  }

  // Check name or placeholder pattern, excluding generic search inputs
  if (!idLower.includes('search') && !idLower.includes('filter')) {
    if (idLower.includes('caseno') || idLower.includes('casenumber') || idLower.includes('case_number') || idLower.includes('crimenumber') || idLower.includes('originalcase')) {
      return true;
    }
  }

  return false;
}

function convertInputToUppercase(inputEl) {
  if (!inputEl || !isCaseNumberInputElement(inputEl)) return;
  const val = inputEl.value;
  if (!val) return;
  const upper = val.toUpperCase();
  if (val !== upper) {
    const start = inputEl.selectionStart;
    const end = inputEl.selectionEnd;
    inputEl.value = upper;
    if (start !== null && end !== null && typeof inputEl.setSelectionRange === 'function') {
      try {
        inputEl.setSelectionRange(start, end);
      } catch (e) {}
    }
  }
}

// Global delegated event listeners for real-time uppercase conversion
document.addEventListener('input', (e) => convertInputToUppercase(e.target), true);
document.addEventListener('change', (e) => convertInputToUppercase(e.target), true);
document.addEventListener('blur', (e) => convertInputToUppercase(e.target), true);
document.addEventListener('paste', (e) => {
  setTimeout(() => convertInputToUppercase(e.target), 0);
}, true);

if (typeof isCaseNumberInputElement !== 'undefined') window.isCaseNumberInputElement = isCaseNumberInputElement;
if (typeof convertInputToUppercase !== 'undefined') window.convertInputToUppercase = convertInputToUppercase;

// ==============================================================================
// Centralized Database Duplicate Prevention Suite
// ==============================================================================

async function checkCaseNumberExists(rawCaseNo, excludeCaseNo = null) {
  if (!rawCaseNo) return { exists: false };
  const cleanNo = String(rawCaseNo).trim().replace(/\s+/g, ' ');
  if (!cleanNo) return { exists: false };

  const cleanLower = cleanNo.toLowerCase();
  const excludeLower = excludeCaseNo ? String(excludeCaseNo).trim().toLowerCase() : null;

  // 1. Check local in-memory records first (instant feedback)
  if (Array.isArray(allCaseRecords)) {
    const localMatch = allCaseRecords.find(c => {
      const cNo1 = (c.caseNo || '').trim().toLowerCase();
      const cNo2 = (c.criminalCaseNumber || '').trim().toLowerCase();
      if (excludeLower && (cNo1 === excludeLower || cNo2 === excludeLower)) {
        return false;
      }
      return cNo1 === cleanLower || cNo2 === cleanLower;
    });

    if (localMatch) {
      return {
        exists: true,
        source: 'local',
        caseNumber: localMatch.caseNo || localMatch.criminalCaseNumber,
        caseName: localMatch.caseName || 'Existing Case',
        caseType: localMatch.caseType || 'civil'
      };
    }
  }

  // 2. Query live Supabase database across all case tables
  if (supabaseClient) {
    try {
      const tablesToCheck = [
        'civilcases',
        'statecases',
        'criminalcases',
        'familycases',
        'revenuecases',
        'misccivilcases',
        'misccriminalcases',
        'complaintcases'
      ];

      const queries = tablesToCheck.map(tbl =>
        supabaseClient
          .from(tbl)
          .select('id, case_number, case_name')
          .ilike('case_number', cleanNo)
          .limit(2)
      );

      const results = await Promise.all(queries);

      for (let i = 0; i < tablesToCheck.length; i++) {
        const { data, error } = results[i];
        if (!error && Array.isArray(data) && data.length > 0) {
          const match = data.find(row => {
            const rowNo = (row.case_number || '').trim().toLowerCase();
            if (excludeLower && rowNo === excludeLower) return false;
            return rowNo === cleanLower;
          });
          if (match) {
            return {
              exists: true,
              source: 'database',
              table: tablesToCheck[i],
              caseNumber: match.case_number,
              caseName: match.case_name || 'Existing Case'
            };
          }
        }
      }
    } catch (supaErr) {
      console.warn('Supabase duplicate check query error:', supaErr);
    }
  }

  return { exists: false };
}
if (typeof checkCaseNumberExists !== 'undefined') window.checkCaseNumberExists = checkCaseNumberExists;

function clearCaseNumberValidationBadges() {
  document.querySelectorAll('.case-dup-warning, .case-dup-ok').forEach(el => el.remove());
  document.querySelectorAll('.input-dup-error').forEach(el => el.classList.remove('input-dup-error'));
}
if (typeof clearCaseNumberValidationBadges !== 'undefined') window.clearCaseNumberValidationBadges = clearCaseNumberValidationBadges;

function attachCaseNumberDuplicateListeners() {
  const caseNumberInputIds = [
    'caseNo',
    'stateCaseNumber',
    'familyCaseNumber',
    'revenueCaseNumber',
    'miscCivilCaseNumber',
    'miscCriminalCaseNumber',
    'complaintCaseNumber'
  ];

  let debounceTimer = null;

  caseNumberInputIds.forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;

    const validateInput = async () => {
      const val = input.value.trim();
      const parent = input.parentElement;
      if (!parent) return;
      parent.querySelectorAll('.case-dup-warning, .case-dup-ok').forEach(el => el.remove());
      input.classList.remove('input-dup-error');

      if (!val) return;

      const dup = await checkCaseNumberExists(val);
      if (dup.exists) {
        input.classList.add('input-dup-error');
        const badge = document.createElement('div');
        badge.className = 'case-dup-warning';
        badge.innerHTML = `<iconify-icon icon="lucide:alert-triangle"></iconify-icon> <span><strong>Duplicate Warning:</strong> Case Number "${val}" is already registered in ${dup.source === 'database' ? 'table ' + dup.table : 'records'}!</span>`;
        parent.appendChild(badge);
      } else {
        const badge = document.createElement('div');
        badge.className = 'case-dup-ok';
        badge.innerHTML = `<iconify-icon icon="lucide:check-circle-2"></iconify-icon> <span>Case Number is unique & available.</span>`;
        parent.appendChild(badge);
      }
    };

    input.addEventListener('blur', validateInput);
    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(validateInput, 400);
    });
  });
}
if (typeof attachCaseNumberDuplicateListeners !== 'undefined') window.attachCaseNumberDuplicateListeners = attachCaseNumberDuplicateListeners;

// Add Case to Supabase (or local fallback) with Strict Duplicate Prevention
async function addCaseToSupabase(newCase) {
  let dbInsertFailed = false;

  // Clean and normalize case number
  const cleanCaseNo = (newCase.caseNo || '').trim().replace(/\s+/g, ' ').toUpperCase();
  newCase.caseNo = cleanCaseNo;
  if (newCase.criminalCaseNumber) newCase.criminalCaseNumber = cleanCaseNo;
  if (newCase.originalCaseNumber) newCase.originalCaseNumber = (newCase.originalCaseNumber || '').trim().toUpperCase();
  if (newCase.originalCase) newCase.originalCase = (newCase.originalCase || '').trim().toUpperCase();
  if (newCase.crimeNumber) newCase.crimeNumber = (newCase.crimeNumber || '').trim().toUpperCase();

  // Pre-check database for duplicate before attempting insert
  if (cleanCaseNo) {
    const dupCheck = await checkCaseNumberExists(cleanCaseNo);
    if (dupCheck && dupCheck.exists) {
      console.warn(`[Duplicate Blocked] Case ${cleanCaseNo} already exists in ${dupCheck.source} (${dupCheck.table || 'records'}).`);
      alert(`❌ Duplicate Entry Blocked!\n\nCase Number "${cleanCaseNo}" is already registered in the database (${dupCheck.source === 'database' ? 'Table: ' + dupCheck.table : 'Case Register'}).\n\nRepeated entry is blocked to preserve database integrity.`);
      return { success: false, duplicate: true };
    }
  }

  if (supabaseClient) {
    try {
      if (newCase.caseType === 'state' || newCase.caseType === 'criminal') {
        const payload = {
          case_number: newCase.caseNo,
          crime_year: parseInt(newCase.caseYear, 10) || 2026,
          case_type: 'state',
          case_name: newCase.caseName,
          police_station: newCase.policeStation,
          crime_section: newCase.crimeSection,
          crime_number: newCase.crimeNumber,
          filing_date: newCase.filingDate || new Date().toISOString().split('T')[0],
          first_party: newCase.firstParty || 'State of U.P.',
          accused_name: newCase.accusedName,
          court_name: newCase.courtName,
          client_name: newCase.clientName,
          client_number: newCase.clientNumber,
          next_hearing: null,
          case_status: 'Pending',
          remark: newCase.remark || ''
        };
        let insertObj = { ...payload, doc_link: newCase.docLink || '' };
        // Try statecases table first
        let { error } = await supabaseClient.from('statecases').insert([insertObj]);
        if (error && (error.code === '42P01' || error.message?.includes('does not exist') || error.code === 'PGRST204')) {
          // Fallback to legacy criminalcases table
          const crimPayload = {
            case_number: newCase.caseNo,
            crime_year: parseInt(newCase.caseYear, 10) || 2026,
            case_type: 'criminal',
            case_name: newCase.caseName,
            police_station: newCase.policeStation,
            crime_section: newCase.crimeSection,
            crime_number: newCase.crimeNumber,
            filing_date: newCase.filingDate,
            victim_name: newCase.firstParty || 'State of U.P.',
            accused_name: newCase.accusedName,
            court_name: newCase.courtName,
            client_name: newCase.clientName,
            client_number: newCase.clientNumber,
            next_hearing: null,
            case_status: 'Pending',
            remark: newCase.remark || ''
          };
          const crimRes = await supabaseClient.from('criminalcases').insert([crimPayload]);
          error = crimRes.error;
        }
        if (error) {
          console.error('Supabase add state case error:', error);
          if (error.code === '23505' || error.message?.includes('duplicate') || error.message?.includes('unique')) {
            alert(`❌ Case Number "${newCase.caseNo}" already exists in the database! Cannot add duplicate.`);
          } else {
            alert(`⚠️ Failed to add case to database: ${error.message || 'Unknown error'}`);
          }
          dbInsertFailed = true;
        }
      } else if (newCase.caseType === 'family') {
        const payload = {
          case_number: newCase.caseNo,
          case_year: parseInt(newCase.caseYear, 10) || 2026,
          case_type: 'family',
          case_name: newCase.caseName,
          matter_type: newCase.matterType,
          petitioner: newCase.petitioner,
          respondent: newCase.respondent,
          marriage_date: newCase.marriageDate || null,
          maintenance_detail: newCase.maintenanceDetail || '',
          filing_date: newCase.filingDate || new Date().toISOString().split('T')[0],
          court_name: newCase.courtName,
          client_name: newCase.clientName,
          client_number: newCase.clientNumber,
          next_hearing: null,
          case_status: 'Pending',
          remark: newCase.remark || ''
        };
        let insertObj = { ...payload, doc_link: newCase.docLink || '' };
        let { error } = await supabaseClient.from('familycases').insert([insertObj]);
        if (error && (error.code === '42P01' || error.message?.includes('does not exist'))) {
          // Fallback to civilcases
          const civRes = await supabaseClient.from('civilcases').insert([{
            case_number: newCase.caseNo,
            case_year: parseInt(newCase.caseYear, 10) || 2026,
            case_type: 'family',
            case_name: newCase.caseName,
            filing_date: newCase.filingDate,
            plaintiff: newCase.petitioner,
            defendant: newCase.respondent,
            court_name: newCase.courtName,
            client_name: newCase.clientName,
            client_number: newCase.clientNumber,
            remark: `[${newCase.matterType}] ${newCase.remark || ''}`
          }]);
          error = civRes.error;
        }
        if (error) {
          console.error('Supabase add family case error:', error);
          if (error.code === '23505' || error.message?.includes('duplicate') || error.message?.includes('unique')) {
            alert(`❌ Case Number "${newCase.caseNo}" already exists in the database! Cannot add duplicate.`);
          } else {
            alert(`⚠️ Failed to add case to database: ${error.message || 'Unknown error'}`);
          }
          dbInsertFailed = true;
        }
      } else if (newCase.caseType === 'revenue') {
        const payload = {
          case_number: newCase.caseNo,
          case_year: parseInt(newCase.caseYear, 10) || 2026,
          case_type: 'revenue',
          case_name: newCase.caseName,
          revenue_act_section: newCase.revenueActSection || newCase.actSection || 'Sec 34 (Mutation / दाखिल खारिज)',
          village_mauja: newCase.villageMauja || newCase.village || '',
          pargana_tehsil: newCase.parganaTehsil || newCase.tehsil || '',
          gata_khata_no: newCase.gataKhataNo || newCase.gataNo || '',
          filing_date: newCase.filingDate || new Date().toISOString().split('T')[0],
          applicant: newCase.applicant,
          opposite_party: newCase.oppositeParty,
          court_name: newCase.courtName,
          client_name: newCase.clientName,
          client_number: newCase.clientNumber,
          next_hearing: null,
          case_status: 'Pending',
          remark: newCase.remark || ''
        };
        let insertObj = { ...payload, doc_link: newCase.docLink || '' };
        let { error } = await supabaseClient.from('revenuecases').insert([insertObj]);
        if (error && (error.code === '42P01' || error.message?.includes('does not exist'))) {
          // Fallback to civilcases
          const civRes = await supabaseClient.from('civilcases').insert([{
            case_number: newCase.caseNo,
            case_year: parseInt(newCase.caseYear, 10) || 2026,
            case_type: 'revenue',
            case_name: newCase.caseName,
            filing_date: newCase.filingDate,
            plaintiff: newCase.applicant,
            defendant: newCase.oppositeParty,
            court_name: newCase.courtName,
            client_name: newCase.clientName,
            client_number: newCase.clientNumber,
            remark: `[${newCase.revenueActSection} - ${newCase.villageMauja}] ${newCase.remark || ''}`
          }]);
          error = civRes.error;
        }
        if (error) {
          console.error('Supabase add revenue case error:', error);
          if (error.code === '23505' || error.message?.includes('duplicate') || error.message?.includes('unique')) {
            alert(`❌ Case Number "${newCase.caseNo}" already exists in the database! Cannot add duplicate.`);
          } else {
            alert(`⚠️ Failed to add case to database: ${error.message || 'Unknown error'}`);
          }
          dbInsertFailed = true;
        }
      } else if (newCase.caseType === 'misc_civil') {
        const payload = {
          case_number: newCase.caseNo,
          case_year: parseInt(newCase.caseYear, 10) || 2026,
          case_type: 'misc_civil',
          case_name: newCase.caseName,
          original_case_number: newCase.originalCaseNumber || '',
          proceeding_type: newCase.proceedingType || 'Misc Application',
          filing_date: newCase.filingDate || new Date().toISOString().split('T')[0],
          applicant: newCase.applicant,
          opposite_party: newCase.oppositeParty,
          court_name: newCase.courtName,
          client_name: newCase.clientName,
          client_number: newCase.clientNumber,
          next_hearing: null,
          case_status: 'Pending',
          remark: newCase.remark || ''
        };
        let insertObj = { ...payload, doc_link: newCase.docLink || '' };
        let { error } = await supabaseClient.from('misccivilcases').insert([insertObj]);
        if (error && (error.code === '42P01' || error.message?.includes('does not exist'))) {
          // Fallback to civilcases
          const civRes = await supabaseClient.from('civilcases').insert([{
            case_number: newCase.caseNo,
            case_year: parseInt(newCase.caseYear, 10) || 2026,
            case_type: 'misc_civil',
            case_name: newCase.caseName,
            filing_date: newCase.filingDate,
            plaintiff: newCase.applicant,
            defendant: newCase.oppositeParty,
            court_name: newCase.courtName,
            client_name: newCase.clientName,
            client_number: newCase.clientNumber,
            remark: `[${newCase.proceedingType}] ${newCase.remark || ''}`
          }]);
          error = civRes.error;
        }
        if (error) {
          console.error('Supabase add misc civil case error:', error);
          if (error.code === '23505' || error.message?.includes('duplicate') || error.message?.includes('unique')) {
            alert(`❌ Case Number "${newCase.caseNo}" already exists in the database! Cannot add duplicate.`);
          } else {
            alert(`⚠️ Failed to add case to database: ${error.message || 'Unknown error'}`);
          }
          dbInsertFailed = true;
        }
      } else if (newCase.caseType === 'misc_criminal') {
        const payload = {
          case_number: newCase.caseNo,
          crime_year: parseInt(newCase.caseYear, 10) || 2026,
          case_type: 'misc_criminal',
          case_name: newCase.caseName,
          original_case_number: newCase.originalCaseNumber || '',
          proceeding_type: newCase.proceedingType || 'Bail Application (Sec 439 CrPC)',
          police_station: newCase.policeStation || '',
          crime_section: newCase.crimeSection || '',
          filing_date: newCase.filingDate || new Date().toISOString().split('T')[0],
          applicant: newCase.applicant,
          opposite_party: newCase.oppositeParty || 'State of U.P.',
          court_name: newCase.courtName,
          client_name: newCase.clientName,
          client_number: newCase.clientNumber,
          next_hearing: null,
          case_status: 'Pending',
          remark: newCase.remark || ''
        };
        let insertObj = { ...payload, doc_link: newCase.docLink || '' };
        let { error } = await supabaseClient.from('misccriminalcases').insert([insertObj]);
        if (error && (error.code === '42P01' || error.message?.includes('does not exist'))) {
          // Fallback to criminalcases
          const crimRes = await supabaseClient.from('criminalcases').insert([{
            case_number: newCase.caseNo,
            crime_year: parseInt(newCase.caseYear, 10) || 2026,
            case_type: 'misc_criminal',
            case_name: newCase.caseName,
            police_station: newCase.policeStation || 'Police Station',
            crime_section: newCase.crimeSection || 'IPC',
            crime_number: newCase.originalCaseNumber || newCase.caseNo,
            filing_date: newCase.filingDate,
            victim_name: newCase.oppositeParty || 'State of U.P.',
            accused_name: newCase.applicant,
            court_name: newCase.courtName,
            client_name: newCase.clientName,
            client_number: newCase.clientNumber,
            next_hearing: null,
            case_status: 'Pending',
            remark: `[${newCase.proceedingType}] ${newCase.remark || ''}`
          }]);
          error = crimRes.error;
        }
        if (error) {
          console.error('Supabase add misc criminal case error:', error);
          if (error.code === '23505' || error.message?.includes('duplicate') || error.message?.includes('unique')) {
            alert(`❌ Case Number "${newCase.caseNo}" already exists in the database! Cannot add duplicate.`);
          } else {
            alert(`⚠️ Failed to add case to database: ${error.message || 'Unknown error'}`);
          }
          dbInsertFailed = true;
        }
      } else if (newCase.caseType === 'complaint') {
        const payload = {
          case_number: newCase.caseNo,
          case_year: parseInt(newCase.caseYear, 10) || 2026,
          case_type: 'complaint',
          complaint_type: newCase.complaintType || 'Cheque Bounce (Sec 138 NI Act)',
          complainant: newCase.complainant || newCase.plaintiff || 'Complainant',
          accused_name: newCase.accusedName || newCase.defendant || 'Accused',
          section_act: newCase.sectionAct || '',
          police_station: newCase.policeStation || '',
          case_name: newCase.caseName,
          court_name: newCase.courtName,
          filing_date: newCase.filingDate || new Date().toISOString().split('T')[0],
          client_name: newCase.clientName,
          client_number: newCase.clientNumber,
          next_hearing: null,
          case_status: 'Pending',
          remark: newCase.remark || ''
        };
        let insertObj = { ...payload, doc_link: newCase.docLink || '' };
        let { error } = await supabaseClient.from('complaintcases').insert([insertObj]);
        if (error && (error.code === '42P01' || error.message?.includes('does not exist'))) {
          // Fallback to criminalcases
          const crimRes = await supabaseClient.from('criminalcases').insert([{
            case_number: newCase.caseNo,
            crime_year: parseInt(newCase.caseYear, 10) || 2026,
            case_type: 'complaint',
            case_name: newCase.caseName,
            police_station: newCase.policeStation || 'Complaint',
            crime_section: newCase.sectionAct || 'Sec 138 NI Act',
            crime_number: newCase.caseNo,
            filing_date: newCase.filingDate,
            victim_name: newCase.complainant,
            accused_name: newCase.accusedName,
            court_name: newCase.courtName,
            client_name: newCase.clientName,
            client_number: newCase.clientNumber,
            next_hearing: null,
            case_status: 'Pending',
            remark: `[${newCase.complaintType}] ${newCase.remark || ''}`
          }]);
          error = crimRes.error;
        }
        if (error) {
          console.error('Supabase add complaint case error:', error);
          if (error.code === '23505' || error.message?.includes('duplicate') || error.message?.includes('unique')) {
            alert(`❌ Case Number "${newCase.caseNo}" already exists in the database! Cannot add duplicate.`);
          } else {
            alert(`⚠️ Failed to add case to database: ${error.message || 'Unknown error'}`);
          }
          dbInsertFailed = true;
        }
      } else {
        const payload = {
          case_number: newCase.caseNo,
          case_year: parseInt(newCase.caseYear, 10) || 2026,
          case_type: newCase.caseType || 'civil',
          case_name: newCase.caseName,
          filing_date: newCase.filingDate || new Date().toISOString().split('T')[0],
          plaintiff: newCase.plaintiff,
          defendant: newCase.defendant,
          court_name: newCase.courtName,
          client_name: newCase.clientName,
          client_number: newCase.clientNumber,
          next_hearing: null,
          case_status: 'Pending',
          remark: newCase.remark || ''
        };
        let insertObj = { ...payload, doc_link: newCase.docLink || '' };
        let { error } = await supabaseClient.from('civilcases').insert([insertObj]);
        // Fallback: retry without optional columns if column doesn't exist in older Supabase schema
        if (error && (error.message?.includes('doc_link') || error.message?.includes('remark') || error.code === 'PGRST204')) {
          delete insertObj.doc_link;
          let retry1 = await supabaseClient.from('civilcases').insert([insertObj]);
          if (!retry1.error) {
            error = null;
          } else if (retry1.error.message?.includes('remark') || retry1.error.code === 'PGRST204') {
            delete insertObj.remark;
            let retry2 = await supabaseClient.from('civilcases').insert([insertObj]);
            error = retry2.error;
          } else {
            error = retry1.error;
          }
        }
        // Check for unique constraint violation (duplicate case number)
        if (error) {
          console.error('Supabase add civil case error:', error);
          if (error.code === '23505' || error.message?.includes('duplicate') || error.message?.includes('unique')) {
            alert(`❌ Case Number "${newCase.caseNo}" already exists in the database! Cannot add duplicate.`);
          } else {
            alert(`⚠️ Failed to add case to database: ${error.message || 'Unknown error'}`);
          }
          dbInsertFailed = true;
        }
      }
    } catch (e) {
      console.error('Supabase add error:', e);
      dbInsertFailed = true;
    }
  }

  // Only add to in-memory records if DB insert succeeded (or DB not available) AND not already in records
  if (!dbInsertFailed) {
    const alreadyLocal = allCaseRecords.some(c =>
      (c.caseNo || '').trim().toLowerCase() === cleanCaseNo.toLowerCase() ||
      (c.criminalCaseNumber || '').trim().toLowerCase() === cleanCaseNo.toLowerCase()
    );
    if (!alreadyLocal) {
      allCaseRecords.unshift(newCase);
    }
    await performPostCrudRefresh({ caseNumber: cleanCaseNo });
    return { success: true };
  }
  return { success: false, error: 'Database insert failed' };
}

// Update Case in Supabase (or local fallback)
async function updateCaseInSupabase(originalCaseNumber, newCaseNumberOrType, caseTypeOrTarget, maybeTarget) {
  let originalNo = originalCaseNumber;
  let newCaseNumber = originalCaseNumber;
  let caseType = 'civil';
  let targetCase = null;

  if (typeof maybeTarget === 'object' && maybeTarget !== null) {
    newCaseNumber = newCaseNumberOrType;
    caseType = caseTypeOrTarget;
    targetCase = maybeTarget;
  } else {
    caseType = newCaseNumberOrType;
    targetCase = caseTypeOrTarget;
    newCaseNumber = targetCase?.caseNo || targetCase?.criminalCaseNumber || originalCaseNumber;
  }

  newCaseNumber = String(newCaseNumber || '').trim().toUpperCase();
  if (targetCase) {
    targetCase.caseNo = newCaseNumber;
    if (targetCase.criminalCaseNumber) targetCase.criminalCaseNumber = newCaseNumber;
    if (targetCase.originalCaseNumber) targetCase.originalCaseNumber = String(targetCase.originalCaseNumber || '').trim().toUpperCase();
    if (targetCase.originalCase) targetCase.originalCase = String(targetCase.originalCase || '').trim().toUpperCase();
  }

  if (supabaseClient) {
    try {
      const safeTableUpdate = async (tableName, payload, caseNumber) => {
        let res = await supabaseClient.from(tableName).update(payload).ilike('case_number', caseNumber).select('id');
        if (res.error && (res.error.message || '').toLowerCase().includes('disposal_comment')) {
          const fallback = { ...payload };
          delete fallback.disposal_comment;
          res = await supabaseClient.from(tableName).update(fallback).ilike('case_number', caseNumber).select('id');
        }
        return res;
      };

      if (caseType === 'state' || caseType === 'criminal') {
        const statePayload = {
          case_number: newCaseNumber,
          crime_year: parseInt(targetCase.caseYear || targetCase.crimeYear, 10) || 2026,
          police_station: targetCase.policeStation,
          crime_section: targetCase.crimeSection,
          crime_number: targetCase.crimeNumber,
          filing_date: targetCase.crimeFilingDate || targetCase.filingDate || null,
          first_party: targetCase.firstParty || targetCase.plaintiff || 'State of U.P.',
          accused_name: targetCase.accusedName || targetCase.defendant || '',
          court_name: targetCase.courtName,
          client_name: targetCase.clientName,
          client_number: targetCase.clientNumber,
          case_name: targetCase.caseName,
          party_name: targetCase.partyName || targetCase.accusedName || targetCase.defendant || '',
          case_status: targetCase.caseStatus || 'Pending',
          remark: targetCase.remark || '',
          disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
          doc_link: targetCase.docLink || '',
          updated_at: new Date().toISOString()
        };
        if (targetCase.nextHearing && targetCase.nextHearing !== '—') {
          statePayload.next_hearing = targetCase.nextHearing;
        }
        let { data, error } = await safeTableUpdate('statecases', statePayload, originalNo);
        if (error || !data || data.length === 0) {
          const criminalPayload = { ...statePayload, victim_name: statePayload.first_party };
          delete criminalPayload.first_party;
          await safeTableUpdate('criminalcases', criminalPayload, originalNo);
        }
      } else if (caseType === 'family') {
        const basePayload = {
          case_number: newCaseNumber,
          case_year: parseInt(targetCase.caseYear, 10) || 2026,
          matter_type: targetCase.matterType,
          petitioner: targetCase.petitioner,
          respondent: targetCase.respondent,
          court_name: targetCase.courtName,
          client_name: targetCase.clientName,
          client_number: targetCase.clientNumber,
          case_name: targetCase.caseName,
          party_name: targetCase.respondent,
          case_status: targetCase.caseStatus || 'Pending',
          remark: targetCase.remark || '',
          disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
          doc_link: targetCase.docLink || '',
          updated_at: new Date().toISOString()
        };
        if (targetCase.filingDate) basePayload.filing_date = targetCase.filingDate;
        if (targetCase.marriageDate) basePayload.marriage_date = targetCase.marriageDate;
        if (targetCase.maintenanceDetail) basePayload.maintenance_detail = targetCase.maintenanceDetail;
        if (targetCase.nextHearing && targetCase.nextHearing !== '—') {
          basePayload.next_hearing = targetCase.nextHearing;
        }
        let { data, error } = await safeTableUpdate('familycases', basePayload, originalNo);
        if (error || !data || data.length === 0) {
          await safeTableUpdate('civilcases', {
            case_number: newCaseNumber,
            case_status: targetCase.caseStatus,
            remark: targetCase.remark,
            disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
            updated_at: new Date().toISOString()
          }, originalNo);
        }
      } else if (caseType === 'revenue') {
        const basePayload = {
          case_number: newCaseNumber,
          case_year: parseInt(targetCase.caseYear, 10) || 2026,
          revenue_act_section: targetCase.revenueActSection || targetCase.actSection || 'Sec 34 (Mutation / दाखिल खारिज)',
          village_mauja: targetCase.villageMauja || targetCase.village || '',
          pargana_tehsil: targetCase.parganaTehsil || targetCase.tehsil || '',
          gata_khata_no: targetCase.gataKhataNo || targetCase.gataNo || '',
          applicant: targetCase.applicant,
          opposite_party: targetCase.oppositeParty,
          court_name: targetCase.courtName,
          client_name: targetCase.clientName,
          client_number: targetCase.clientNumber,
          case_name: targetCase.caseName,
          party_name: targetCase.oppositeParty,
          case_status: targetCase.caseStatus || 'Pending',
          remark: targetCase.remark || '',
          disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
          doc_link: targetCase.docLink || '',
          updated_at: new Date().toISOString()
        };
        if (targetCase.filingDate) basePayload.filing_date = targetCase.filingDate;
        if (targetCase.nextHearing && targetCase.nextHearing !== '—') {
          basePayload.next_hearing = targetCase.nextHearing;
        }
        let { data, error } = await safeTableUpdate('revenuecases', basePayload, originalNo);
        if (error || !data || data.length === 0) {
          await safeTableUpdate('civilcases', {
            case_number: newCaseNumber,
            case_status: targetCase.caseStatus,
            remark: targetCase.remark,
            disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
            updated_at: new Date().toISOString()
          }, originalNo);
        }
      } else if (caseType === 'misc_civil') {
        const basePayload = {
          case_number: newCaseNumber,
          case_year: parseInt(targetCase.caseYear, 10) || 2026,
          original_case_number: targetCase.originalCaseNumber || targetCase.originalCase || '',
          proceeding_type: targetCase.proceedingType || 'Misc Application',
          applicant: targetCase.applicant,
          opposite_party: targetCase.oppositeParty,
          court_name: targetCase.courtName,
          client_name: targetCase.clientName,
          client_number: targetCase.clientNumber,
          case_name: targetCase.caseName,
          party_name: targetCase.oppositeParty,
          case_status: targetCase.caseStatus || 'Pending',
          remark: targetCase.remark || '',
          disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
          doc_link: targetCase.docLink || '',
          updated_at: new Date().toISOString()
        };
        if (targetCase.filingDate) basePayload.filing_date = targetCase.filingDate;
        if (targetCase.nextHearing && targetCase.nextHearing !== '—') {
          basePayload.next_hearing = targetCase.nextHearing;
        }
        let { data, error } = await safeTableUpdate('misccivilcases', basePayload, originalNo);
        if (error || !data || data.length === 0) {
          await safeTableUpdate('civilcases', {
            case_number: newCaseNumber,
            case_status: targetCase.caseStatus,
            remark: targetCase.remark,
            disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
            updated_at: new Date().toISOString()
          }, originalNo);
        }
      } else if (caseType === 'misc_criminal') {
        const basePayload = {
          case_number: newCaseNumber,
          crime_year: parseInt(targetCase.caseYear || targetCase.crimeYear, 10) || 2026,
          original_case_number: targetCase.originalCaseNumber || targetCase.originalCase || '',
          proceeding_type: targetCase.proceedingType || 'Bail Application (Sec 439 CrPC)',
          police_station: targetCase.policeStation || '',
          crime_section: targetCase.crimeSection || '',
          filing_date: targetCase.filingDate || targetCase.crimeFilingDate || null,
          applicant: targetCase.applicant,
          opposite_party: targetCase.oppositeParty || 'State of U.P.',
          court_name: targetCase.courtName,
          client_name: targetCase.clientName,
          client_number: targetCase.clientNumber,
          case_name: targetCase.caseName,
          party_name: targetCase.applicant,
          case_status: targetCase.caseStatus || 'Pending',
          remark: targetCase.remark || '',
          disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
          doc_link: targetCase.docLink || '',
          updated_at: new Date().toISOString()
        };
        if (targetCase.nextHearing && targetCase.nextHearing !== '—') {
          basePayload.next_hearing = targetCase.nextHearing;
        }
        let { data, error } = await safeTableUpdate('misccriminalcases', basePayload, originalNo);
        if (error || !data || data.length === 0) {
          await safeTableUpdate('criminalcases', {
            case_number: newCaseNumber,
            case_status: targetCase.caseStatus,
            remark: targetCase.remark,
            disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
            updated_at: new Date().toISOString()
          }, originalNo);
        }
      } else if (caseType === 'complaint') {
        const basePayload = {
          case_number: newCaseNumber,
          case_year: parseInt(targetCase.caseYear, 10) || 2026,
          complaint_type: targetCase.complaintType || 'Cheque Bounce (Sec 138 NI Act)',
          complainant: targetCase.complainant || targetCase.plaintiff || 'Complainant',
          accused_name: targetCase.accusedName || targetCase.defendant || 'Accused',
          section_act: targetCase.sectionAct || '',
          police_station: targetCase.policeStation || '',
          filing_date: targetCase.filingDate || null,
          court_name: targetCase.courtName,
          client_name: targetCase.clientName,
          client_number: targetCase.clientNumber,
          case_name: targetCase.caseName,
          party_name: targetCase.accusedName,
          case_status: targetCase.caseStatus || 'Pending',
          remark: targetCase.remark || '',
          disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
          doc_link: targetCase.docLink || '',
          updated_at: new Date().toISOString()
        };
        if (targetCase.nextHearing && targetCase.nextHearing !== '—') {
          basePayload.next_hearing = targetCase.nextHearing;
        }
        let { data, error } = await safeTableUpdate('complaintcases', basePayload, originalNo);
        if (error || !data || data.length === 0) {
          await safeTableUpdate('criminalcases', {
            case_number: newCaseNumber,
            case_status: targetCase.caseStatus,
            remark: targetCase.remark,
            disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
            updated_at: new Date().toISOString()
          }, originalNo);
        }
      } else {
        const basePayload = {
          case_number: newCaseNumber,
          case_year: parseInt(targetCase.caseYear, 10) || 2026,
          filing_date: targetCase.filingDate || null,
          plaintiff: targetCase.plaintiff,
          defendant: targetCase.defendant,
          court_name: targetCase.courtName,
          client_name: targetCase.clientName,
          client_number: targetCase.clientNumber,
          case_name: targetCase.caseName,
          party_name: targetCase.partyName,
          case_status: targetCase.caseStatus || 'Pending',
          remark: targetCase.remark || '',
          disposal_comment: targetCase.disposalComment || targetCase.disposal_comment || null,
          doc_link: targetCase.docLink || '',
          updated_at: new Date().toISOString()
        };
        if (targetCase.nextHearing && targetCase.nextHearing !== '—') {
          basePayload.next_hearing = targetCase.nextHearing;
        }
        let { error } = await safeTableUpdate('civilcases', basePayload, originalNo);
        if (error) {
          delete basePayload.doc_link;
          delete basePayload.remark;
          delete basePayload.disposal_comment;
          await supabaseClient.from('civilcases').update(basePayload).eq('case_number', originalNo);
        }
      }

      // If next hearing date is provided, update or record in hearings table
      if (targetCase.nextHearing && targetCase.nextHearing !== '—') {
        const hearingPayload = {
          case_number: newCaseNumber,
          next_hearing_date: targetCase.nextHearing,
          hearing_process: targetCase.hearingProcess || 'Listed Hearing',
          updated_at: new Date().toISOString()
        };
        const { data: hData, error: hErr } = await supabaseClient
          .from('hearings')
          .update(hearingPayload)
          .eq('case_number', originalNo)
          .select('id');
        if (hErr || !hData || hData.length === 0) {
          await supabaseClient.from('hearings').insert([{
            case_number: newCaseNumber,
            hearing_date: targetCase.nextHearing,
            next_hearing_date: targetCase.nextHearing,
            hearing_process: targetCase.hearingProcess || 'Listed Hearing',
            created_at: new Date().toISOString()
          }]);
        }
      }

      // If case number changed, cascade to hearings and tasks
      if (originalNo.toLowerCase() !== newCaseNumber.toLowerCase()) {
        if (typeof cascadeUpdateCaseNumber === 'function') {
          await cascadeUpdateCaseNumber(originalNo, newCaseNumber);
        } else {
          const { error: hError } = await supabaseClient.from('hearings')
            .update({ case_number: newCaseNumber })
            .eq('case_number', originalNo);
          if (hError) console.error('Supabase update hearings case_number error:', hError);
        }
      }
    } catch (e) {
      console.error('Supabase update error:', e);
    }
  }

  await performPostCrudRefresh({ caseNumber: newCaseNumber });
}

// Delete Case in Supabase (or local fallback)
async function deleteCaseFromSupabase(caseNumber) {
  if (!caseNumber) return;
  const targetNo = caseNumber.trim();

  if (supabaseClient) {
    try {
      const caseTables = [
        'civilcases',
        'statecases',
        'criminalcases',
        'familycases',
        'revenuecases',
        'misccivilcases',
        'misccriminalcases',
        'complaintcases'
      ];
      await Promise.all([
        ...caseTables.map(tbl => supabaseClient.from(tbl).delete().ilike('case_number', targetNo)),
        supabaseClient.from('hearings').delete().ilike('case_number', targetNo),
        supabaseClient.from('case_todos').delete().ilike('case_number', targetNo),
        supabaseClient.from('case_transfers').delete().ilike('case_number', targetNo)
      ]);
    } catch (e) {
      console.error('Supabase delete error:', e);
    }
  }

  const idx = allCaseRecords.findIndex(c => 
    (c.caseNo || '').trim().toLowerCase() === targetNo.toLowerCase() || 
    (c.criminalCaseNumber || '').trim().toLowerCase() === targetNo.toLowerCase()
  );
  if (idx !== -1) {
    allCaseRecords.splice(idx, 1);
  }

  // Cascade in-memory deletion to hearings
  if (Array.isArray(allHearingRecords)) {
    allHearingRecords = allHearingRecords.filter(h => 
      (h.case_number || '').trim().toLowerCase() !== targetNo.toLowerCase()
    );
  }

  // Cascade in-memory deletion to tasks
  if (Array.isArray(caseTasks)) {
    caseTasks = caseTasks.filter(t => 
      (t.caseNo || '').trim().toLowerCase() !== targetNo.toLowerCase()
    );
    if (typeof saveCaseTasksLocally === 'function') saveCaseTasksLocally();
    if (typeof renderCaseTasks === 'function') renderCaseTasks(currentTodoFilter);
  }

  // Cascade in-memory deletion to court transfers
  if (Array.isArray(allCaseTransfers)) {
    allCaseTransfers = allCaseTransfers.filter(t => 
      (t.case_number || '').trim().toLowerCase() !== targetNo.toLowerCase()
    );
    try { localStorage.setItem('case_transfers_backup', JSON.stringify(allCaseTransfers)); } catch(e) {}
    if (typeof renderRecentTransfersTable === 'function') renderRecentTransfersTable();
    if (typeof updateTransfersCountBadge === 'function') updateTransfersCountBadge();
  }

  await performPostCrudRefresh();
  if (typeof populateTodoCaseDropdown === 'function') populateTodoCaseDropdown();
  if (typeof renderCalendarView === 'function' && typeof currentCalendarMonth !== 'undefined') {
    renderCalendarView(currentCalendarYear, currentCalendarMonth);
  }
}

// Update Hearing in Supabase (or local fallback)
// Update a case row's hearing fields in one table, matched case-insensitively.
// If the full payload (which may include previous_hearing/previous_process) is
// rejected — e.g. a table without those columns — retry with the minimal
// next_hearing/hearing_process payload so the forward date still lands.
async function updateCaseTableHearing(tbl, variant, payload) {
  let res = await supabaseClient.from(tbl).update(payload).ilike('case_number', variant).select('id');
  if (res && res.error && (payload.previous_hearing || payload.previous_process)) {
    const minimal = { next_hearing: payload.next_hearing, hearing_process: payload.hearing_process };
    const retry = await supabaseClient.from(tbl).update(minimal).ilike('case_number', variant).select('id');
    if (!retry || !retry.error) {
      console.warn(`Hearing update on "${tbl}" needed the minimal payload (full payload rejected: ${res.error.message}).`);
      return retry || { data: [], error: null };
    }
  }
  return res;
}

async function updateHearingInSupabase(caseNumber, hearingDate, process, actionTaken = '') {
  // Determine case type from allCaseRecords for proper tagging
  const cleanKey = (caseNumber || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const matchedCase = allCaseRecords.find(c => {
    const num1 = (c.caseNo || '').toLowerCase();
    const num2 = (c.criminalCaseNumber || '').toLowerCase();
    if (num1 === caseNumber.toLowerCase() || num2 === caseNumber.toLowerCase()) return true;
    if (cleanKey && (num1.replace(/[^a-z0-9]/g, '') === cleanKey || num2.replace(/[^a-z0-9]/g, '') === cleanKey)) return true;
    return false;
  });

  const caseType = matchedCase?.caseType || 'civil';
  const resolvedCaseNumber = String(matchedCase ? (matchedCase.caseNo || matchedCase.criminalCaseNumber || caseNumber) : caseNumber).trim().toUpperCase();
  const resolvedAction = actionTaken && actionTaken.trim() ? actionTaken.trim() : '';

  const hearingPayload = {
    case_number: resolvedCaseNumber,
    case_type: caseType,
    hearing_date: hearingDate,
    process: process,
    action_taken: resolvedAction
  };

  // --- Supabase: upsert (update existing or insert new) ---
  if (supabaseClient) {
    try {
      // Check if a hearing already exists for this case + date
      const { data: existing, error: fetchErr } = await supabaseClient
        .from('hearings')
        .select('id')
        .eq('case_number', resolvedCaseNumber)
        .eq('hearing_date', hearingDate)
        .limit(1);

      if (fetchErr) {
        console.error('Supabase hearing lookup error:', fetchErr);
      }

      let dbError = null;
      if (existing && existing.length > 0) {
        // UPDATE existing hearing row
        const { error } = await supabaseClient.from('hearings')
          .update({ process: process, action_taken: resolvedAction })
          .eq('id', existing[0].id);
        dbError = error;
      } else {
        // INSERT new hearing row
        const { error } = await supabaseClient.from('hearings')
          .insert([hearingPayload]);
        dbError = error;
      }

      if (dbError) {
        console.error('Supabase hearing save error:', dbError);
        alert('⚠️ Failed to save hearing to database: ' + (dbError.message || 'Unknown error') + '. Changes saved locally only.');
      } else {
        // Update next_hearing and hearing_process across all relevant case tables
        const allCaseTables = [
          'civilcases',
          'statecases',
          'criminalcases',
          'familycases',
          'revenuecases',
          'misccivilcases',
          'misccriminalcases',
          'complaintcases'
        ];

        const tableMap = {
          'civil': 'civilcases',
          'state': 'statecases',
          'criminal': 'criminalcases',
          'family': 'familycases',
          'revenue': 'revenuecases',
          'misc_civil': 'misccivilcases',
          'misc_criminal': 'misccriminalcases',
          'complaint': 'complaintcases'
        };

        const targetTable = tableMap[caseType];
        const updatePayload = { next_hearing: hearingDate, hearing_process: process };

        if (matchedCase && matchedCase.nextHearing && matchedCase.nextHearing !== '—' && toISODate(matchedCase.nextHearing) !== toISODate(hearingDate)) {
          updatePayload.previous_hearing = matchedCase.nextHearing;
          updatePayload.previous_process = matchedCase.hearingProcess || '—';
        }

        // Update the case row in every table it might live in; .select() makes each
        // update return its affected rows so failures and 0-row matches are visible.
        // Candidate match patterns: the resolved number, the raw stored variants from
        // the matched local record, and a fuzzy pattern where punctuation runs become
        // single-char wildcards (DB may store "CSCR/123/2024" vs "CSCR 123 2024").
        const matchVariants = [resolvedCaseNumber];
        if (matchedCase) {
          [matchedCase.caseNo, matchedCase.criminalCaseNumber].forEach(v => {
            const s = String(v || '').trim();
            if (s && s.toUpperCase() !== resolvedCaseNumber) matchVariants.push(s.toUpperCase());
          });
        }
        if (String(caseNumber).trim().toUpperCase() !== resolvedCaseNumber) {
          matchVariants.push(String(caseNumber).trim().toUpperCase());
        }
        const fuzzy = resolvedCaseNumber.replace(/[^A-Z0-9]+/g, '_');
        if (fuzzy !== resolvedCaseNumber) matchVariants.push(fuzzy);

        let updateResults = [];
        for (const variant of matchVariants) {
          updateResults = await Promise.allSettled(
            allCaseTables.map(tbl => updateCaseTableHearing(tbl, variant, updatePayload))
          );
          if (updateResults.some(res =>
            res.status === 'fulfilled' && res.value && !res.value.error &&
            Array.isArray(res.value.data) && res.value.data.length > 0
          )) break; // matched — stop trying variants
        }

        let anyError = false;
        let anyRowUpdated = false;
        updateResults.forEach((res, idx) => {
          const tbl = allCaseTables[idx];
          if (res.status === 'rejected') {
            anyError = true;
            console.error(`Hearing case-table update failed on "${tbl}":`, res.reason);
          } else if (res.value && res.value.error) {
            anyError = true;
            console.error(`Hearing case-table update failed on "${tbl}":`, res.value.error);
          } else if (Array.isArray(res.value && res.value.data) && res.value.data.length > 0) {
            anyRowUpdated = true;
          }
        });

        // Only a genuine failure to update the case row anywhere is user-facing;
        // errors on unrelated tables (which matched no row anyway) are just logged.
        if (!anyRowUpdated) {
          const detail = anyError
            ? 'One or more case tables rejected the update (see console for details).'
            : `No case row matched case number "${resolvedCaseNumber}" in any table.`;
          console.error('Hearing case-table update problem:', detail);
          alert('⚠️ Hearing saved, but the case record was NOT updated in the database: ' + detail +
                '\n\nThe next hearing date may show incorrectly after reload. Please check the case number and try again.');
        } else if (anyError) {
          console.warn('Hearing case-table update: case row updated, but some unrelated tables rejected the update (see console).');
        }
      }
    } catch (e) {
      console.error('Supabase hearing update error:', e);
      alert('⚠️ Hearing update encountered an error. Changes saved locally only.');
    }
  }

  // --- Local in-memory: prevent duplicate entries ---
  const newDateISO = toISODate(hearingDate);
  const existingLocalIdx = allHearingRecords.findIndex(h =>
    (h.case_number || '').toLowerCase() === resolvedCaseNumber.toLowerCase() &&
    toISODate(h.hearing_date) === newDateISO
  );
  if (existingLocalIdx !== -1) {
    // Update existing local entry
    allHearingRecords[existingLocalIdx].process = process;
    allHearingRecords[existingLocalIdx].action_taken = resolvedAction;
    allHearingRecords[existingLocalIdx].case_type = caseType;
    allHearingRecords[existingLocalIdx].case_number = resolvedCaseNumber;
  } else {
    // Add new local entry
    allHearingRecords.unshift({
      ...hearingPayload,
      created_at: new Date().toISOString()
    });
  }

  // Update in-memory case record
  if (matchedCase) {
    if (matchedCase.nextHearing && matchedCase.nextHearing !== '—' && toISODate(matchedCase.nextHearing) !== newDateISO) {
      matchedCase.previousHearing = matchedCase.nextHearing;
      matchedCase.previousProcess = matchedCase.hearingProcess || '—';
    }
    matchedCase.nextHearing = hearingDate;
    matchedCase.hearingProcess = process;
  }

  await performPostCrudRefresh({ caseNumber: resolvedCaseNumber });
}

// ==============================================================================
// Referential Integrity & Cascading Updates Suite
// ==============================================================================

async function cascadeUpdateCourtName(oldCourtName, newCourtName, updatedMetadata = null) {
  const oldName = (oldCourtName || '').trim();
  const newName = (newCourtName || '').trim();
  if (!oldName || !newName || oldName.toLowerCase() === newName.toLowerCase()) return 0;

  console.log(`[CASCADE] Updating court name from "${oldName}" to "${newName}" across cases and database...`);

  unmarkCourtAsDeleted(newName);
  markCourtAsDeleted(oldName);

  // 1. Update in-memory courts array
  const cIdx = courts.findIndex(c => c.trim().toLowerCase() === oldName.toLowerCase());
  if (cIdx !== -1) {
    courts[cIdx] = newName;
  } else if (!courts.some(c => c.trim().toLowerCase() === newName.toLowerCase())) {
    courts.push(newName);
  }

  // Update defaultCourts in-memory array
  const dIdx = defaultCourts.findIndex(c => c.trim().toLowerCase() === oldName.toLowerCase());
  if (dIdx !== -1) {
    defaultCourts[dIdx] = newName;
  } else if (!defaultCourts.some(c => c.trim().toLowerCase() === newName.toLowerCase())) {
    defaultCourts.push(newName);
  }

  // 2. Update in-memory allCaseRecords
  let affectedCaseCount = 0;
  if (Array.isArray(allCaseRecords)) {
    allCaseRecords.forEach(c => {
      let changed = false;
      if ((c.courtName || '').trim().toLowerCase() === oldName.toLowerCase()) {
        c.courtName = newName;
        changed = true;
      }
      if ((c.criminalCourtName || '').trim().toLowerCase() === oldName.toLowerCase()) {
        c.criminalCourtName = newName;
        changed = true;
      }
      if (changed) affectedCaseCount++;
    });
  }

  // Update in-memory allCaseTransfers
  if (Array.isArray(allCaseTransfers)) {
    allCaseTransfers.forEach(t => {
      if ((t.fromCourt || '').trim().toLowerCase() === oldName.toLowerCase()) {
        t.fromCourt = newName;
      }
      if ((t.toCourt || '').trim().toLowerCase() === oldName.toLowerCase()) {
        t.toCourt = newName;
      }
    });
    try { localStorage.setItem('case_transfers_backup', JSON.stringify(allCaseTransfers)); } catch(e) {}
  }

  // 3. Update Supabase database across all tables
  if (supabaseClient) {
    const caseTables = [
      'civilcases',
      'statecases',
      'criminalcases',
      'familycases',
      'revenuecases',
      'misccivilcases',
      'misccriminalcases',
      'complaintcases'
    ];

    try {
      // Check if oldName existed in courts table
      const { data: existingCourt } = await supabaseClient
        .from('courts')
        .select('id')
        .ilike('court_name', oldName)
        .limit(1);

      if (existingCourt && existingCourt.length > 0) {
        await supabaseClient
          .from('courts')
          .update({ court_name: newName, updated_at: new Date().toISOString() })
          .eq('id', existingCourt[0].id);
      } else {
        await supabaseClient
          .from('courts')
          .insert([{ court_name: newName, court_type: 'District Court' }]);
      }

      // Update all case tables where court_name = oldName
      const tableUpdates = caseTables.map(async (table) => {
        try {
          const { error } = await supabaseClient
            .from(table)
            .update({ court_name: newName, updated_at: new Date().toISOString() })
            .ilike('court_name', oldName);
          if (error && !error.message?.includes('column')) {
            console.warn(`[CASCADE] Note on table ${table}:`, error.message);
          }
        } catch (tblErr) {
          console.warn(`[CASCADE] Exception on table ${table}:`, tblErr);
        }
      });

      // Also check criminal_court_name column on criminalcases if exists
      tableUpdates.push((async () => {
        try {
          await supabaseClient
            .from('criminalcases')
            .update({ criminal_court_name: newName, updated_at: new Date().toISOString() })
            .ilike('criminal_court_name', oldName);
        } catch (e) {}
      })());

      // Update case_transfers
      tableUpdates.push((async () => {
        try {
          await supabaseClient
            .from('case_transfers')
            .update({ from_court: newName })
            .ilike('from_court', oldName);
        } catch (e) {}
      })());
      tableUpdates.push((async () => {
        try {
          await supabaseClient
            .from('case_transfers')
            .update({ to_court: newName })
            .ilike('to_court', oldName);
        } catch (e) {}
      })());

      await Promise.all(tableUpdates);
      console.log(`[CASCADE] Database cascading court update completed: "${oldName}" -> "${newName}".`);
    } catch (supaErr) {
      console.error('[CASCADE] Supabase cascading court update error:', supaErr);
    }
  }

  // Update in-memory courtsList
  if (typeof courtsList !== 'undefined' && Array.isArray(courtsList)) {
    const listIdx = courtsList.findIndex(c => (c.court_name || '').trim().toLowerCase() === oldName.toLowerCase());
    if (listIdx >= 0) {
      courtsList[listIdx].court_name = newName;
      courtsList[listIdx].civil_title = newName;
      if (updatedMetadata) {
        if (updatedMetadata.short_code !== undefined) courtsList[listIdx].short_code = updatedMetadata.short_code;
        if (updatedMetadata.cadre !== undefined) courtsList[listIdx].cadre = updatedMetadata.cadre;
        if (updatedMetadata.criminal_title !== undefined) courtsList[listIdx].criminal_title = updatedMetadata.criminal_title;
      }
    } else {
      courtsList.push({
        court_name: newName,
        civil_title: newName,
        short_code: (updatedMetadata && updatedMetadata.short_code) || newName.substring(0, 10).toUpperCase(),
        cadre: (updatedMetadata && updatedMetadata.cadre) || 'General',
        criminal_title: (updatedMetadata && updatedMetadata.criminal_title) || newName,
        status: 'ACTIVE'
      });
    }
    window.courtsList = courtsList;
  }

  saveCourtsToBackup();

  // 4. Re-render UI components to reflect updated court name
  if (typeof renderCourtOptions === 'function') renderCourtOptions();
  if (typeof renderCriminalCourtOptions === 'function') renderCriminalCourtOptions();
  if (typeof renderSearchCourtFilterOptions === 'function') renderSearchCourtFilterOptions();
  if (typeof renderCourtsTable === 'function') renderCourtsTable();
  if (typeof refreshAllCaseTables === 'function') refreshAllCaseTables();
  if (typeof filterCaseTables === 'function') filterCaseTables();
  if (typeof renderRecentTransfersTable === 'function') renderRecentTransfersTable();
  if (typeof renderCalendarView === 'function' && typeof currentCalendarMonth !== 'undefined') {
    renderCalendarView(currentCalendarYear, currentCalendarMonth);
  }
  if (typeof populateTodoCaseDropdown === 'function') populateTodoCaseDropdown();

  return affectedCaseCount;
}
if (typeof cascadeUpdateCourtName !== 'undefined') window.cascadeUpdateCourtName = cascadeUpdateCourtName;

async function cascadeUpdateCaseNumber(oldCaseNo, newCaseNo) {
  const oldNo = (oldCaseNo || '').trim();
  const newNo = (newCaseNo || '').trim();
  if (!oldNo || !newNo || oldNo.toLowerCase() === newNo.toLowerCase()) return;

  console.log(`[CASCADE] Cascading case number change from "${oldNo}" to "${newNo}"...`);

  // 1. In-memory allHearingRecords
  if (Array.isArray(allHearingRecords)) {
    allHearingRecords.forEach(h => {
      if ((h.case_number || '').trim().toLowerCase() === oldNo.toLowerCase()) {
        h.case_number = newNo;
      }
    });
  }

  // 2. In-memory caseTasks (To-Do items)
  let tasksUpdated = 0;
  if (Array.isArray(caseTasks)) {
    caseTasks.forEach(t => {
      if ((t.caseNo || '').trim().toLowerCase() === oldNo.toLowerCase()) {
        t.caseNo = newNo;
        tasksUpdated++;
      }
    });
    if (tasksUpdated > 0 && typeof saveCaseTasksLocally === 'function') {
      saveCaseTasksLocally();
      if (typeof renderCaseTasks === 'function') renderCaseTasks(currentTodoFilter);
    }
  }

  // 2.5 In-memory allCaseTransfers
  if (Array.isArray(allCaseTransfers)) {
    allCaseTransfers.forEach(t => {
      if ((t.case_number || '').trim().toLowerCase() === oldNo.toLowerCase()) {
        t.case_number = newNo;
      }
    });
    try { localStorage.setItem('case_transfers_backup', JSON.stringify(allCaseTransfers)); } catch(e) {}
    if (typeof renderRecentTransfersTable === 'function') renderRecentTransfersTable();
  }

  // 3. Supabase updates on hearings, case_todos and case_transfers
  if (supabaseClient) {
    try {
      await Promise.all([
        supabaseClient.from('hearings').update({ case_number: newNo }).ilike('case_number', oldNo),
        supabaseClient.from('case_todos').update({ case_number: newNo }).ilike('case_number', oldNo),
        supabaseClient.from('case_transfers').update({ case_number: newNo }).ilike('case_number', oldNo)
      ]);
      console.log(`[CASCADE] Supabase hearings, case_todos, and case_transfers updated for case number "${oldNo}" -> "${newNo}".`);
    } catch (err) {
      console.error('[CASCADE] Supabase error cascading case number change:', err);
    }
  }

  // 4. Update UI dropdowns & views
  if (typeof populateTodoCaseDropdown === 'function') populateTodoCaseDropdown(newNo);
  if (typeof renderCalendarView === 'function' && typeof currentCalendarMonth !== 'undefined') {
    renderCalendarView(currentCalendarYear, currentCalendarMonth);
  }
}
if (typeof cascadeUpdateCaseNumber !== 'undefined') window.cascadeUpdateCaseNumber = cascadeUpdateCaseNumber;

// ==============================================================================
// Courts Supabase Management (Live Sync & Cascading Updates)
// ==============================================================================

async function addCourtToSupabase(courtInput) {
  const isObj = typeof courtInput === 'object' && courtInput !== null;
  const rawName = isObj ? (courtInput.court_name || '') : (courtInput || '');
  const trimmed = rawName.trim();
  if (!trimmed) return false;

  unmarkCourtAsDeleted(trimmed);

  const alreadyInMemory = courts.some(c => c.trim().toLowerCase() === trimmed.toLowerCase());
  const auditedMaster = (typeof auditedCourtsData !== 'undefined' && Array.isArray(auditedCourtsData)) ? auditedCourtsData : [];
  const auditedMatch = auditedMaster.find(ac => ac.court_name.toLowerCase() === trimmed.toLowerCase());

  const courtRecord = {
    court_name: trimmed,
    short_code: (isObj && courtInput.short_code) || (auditedMatch ? auditedMatch.short_code : trimmed.substring(0, 10).toUpperCase()),
    civil_title: (isObj && courtInput.civil_title) || (auditedMatch ? auditedMatch.civil_title : trimmed),
    criminal_title: (isObj && courtInput.criminal_title) || (auditedMatch ? auditedMatch.criminal_title : trimmed),
    cadre: (isObj && courtInput.cadre) || (auditedMatch ? auditedMatch.cadre : 'General'),
    status: (isObj && courtInput.status) || (auditedMatch ? auditedMatch.status : 'ACTIVE'),
    remarks: (isObj && courtInput.remarks) || (auditedMatch ? auditedMatch.remarks : ''),
    court_type: 'District Court'
  };

  if (supabaseClient) {
    try {
      const { data: existing } = await supabaseClient
        .from('courts')
        .select('id, court_name, status')
        .ilike('court_name', trimmed)
        .limit(1);

      if (existing && existing.length > 0) {
        console.warn(`Court "${trimmed}" already exists in Supabase courts table. Reactivating...`);
        try {
          await supabaseClient.from('courts').update(courtRecord).ilike('court_name', trimmed);
        } catch (updErr) {
          await supabaseClient.from('courts').update({ status: courtRecord.status }).ilike('court_name', trimmed);
        }
        courtRecord.id = existing[0].id;
      } else {
        const { data: insData, error } = await supabaseClient.from('courts').insert([courtRecord]).select('id');
        if (error) {
          const { error: fbErr } = await supabaseClient.from('courts').insert([{ court_name: trimmed, court_type: 'District Court' }]);
          if (fbErr) console.error('Supabase add court fallback error:', fbErr);
        } else if (insData && insData[0]) {
          courtRecord.id = insData[0].id;
        }
      }
    } catch (e) {
      console.error('Supabase add court exception:', e);
    }
  }

  if (!alreadyInMemory) {
    courts.push(trimmed);
  }
  if (!defaultCourts.some(c => c.trim().toLowerCase() === trimmed.toLowerCase())) {
    defaultCourts.push(trimmed);
  }

  if (typeof courtsList !== 'undefined' && Array.isArray(courtsList)) {
    const listIdx = courtsList.findIndex(c => (c.court_name || '').trim().toLowerCase() === trimmed.toLowerCase());
    if (listIdx >= 0) {
      courtsList[listIdx] = courtRecord;
    } else {
      courtsList.push(courtRecord);
    }
    window.courtsList = courtsList;
  }

  saveCourtsToBackup();
  renderCourtOptions();
  renderCriminalCourtOptions();
  renderSearchCourtFilterOptions();
  renderCourtsTable();
  await performPostCrudRefresh();
  return true;
}

async function editCourtInSupabase(oldName, newName) {
  return await cascadeUpdateCourtName(oldName, newName);
}

async function deleteCourtFromSupabase(courtName) {
  const trimmed = (courtName || '').trim();
  if (!trimmed) return false;

  markCourtAsDeleted(trimmed);

  const caseTables = [
    'civilcases',
    'statecases',
    'criminalcases',
    'familycases',
    'revenuecases',
    'misccivilcases',
    'misccriminalcases',
    'complaintcases'
  ];

  if (supabaseClient) {
    try {
      // 1. Delete court record from courts table
      const { error: delErr } = await supabaseClient.from('courts').delete().ilike('court_name', trimmed);
      if (delErr) console.error('Supabase delete court error:', delErr);

      // 2. Unlink all cases in Supabase that belonged to this court
      const unlinks = caseTables.map(async (table) => {
        try {
          await supabaseClient
            .from(table)
            .update({ court_name: '—', updated_at: new Date().toISOString() })
            .ilike('court_name', trimmed);
        } catch (e) {}
      });
      unlinks.push((async () => {
        try {
          await supabaseClient
            .from('criminalcases')
            .update({ criminal_court_name: '—', updated_at: new Date().toISOString() })
            .ilike('criminal_court_name', trimmed);
        } catch (e) {}
      })());
      await Promise.all(unlinks);
    } catch (e) {
      console.error('Supabase delete court exception:', e);
    }
  }

  // 3. Remove from in-memory courts & defaultCourts
  courts = courts.filter(c => c.trim().toLowerCase() !== trimmed.toLowerCase());
  defaultCourts = defaultCourts.filter(c => c.trim().toLowerCase() !== trimmed.toLowerCase());

  // 4. Update in-memory cases that belonged to this court
  if (Array.isArray(allCaseRecords)) {
    allCaseRecords.forEach(c => {
      if ((c.courtName || '').trim().toLowerCase() === trimmed.toLowerCase()) {
        c.courtName = '—';
      }
      if ((c.criminalCourtName || '').trim().toLowerCase() === trimmed.toLowerCase()) {
        c.criminalCourtName = '—';
      }
    });
  }

  saveCourtsToBackup();
  renderCourtOptions();
  renderCriminalCourtOptions();
  renderSearchCourtFilterOptions();
  renderCourtsTable();
  refreshAllCaseTables();
  return true;
}

// ==============================================================================
// Authentication & Screens
// ==============================================================================

// ===== Interactive Orbiting Stars Background Engine =====
let orbitAnimFrameId = null;
let orbitInitialized = false;

function initOrbitBackground() {
  const container = document.getElementById('loginScreen');
  const svg = document.getElementById('orbitSvg');
  const spotlight = document.getElementById('orbitSpotlight');
  if (!container || !svg || orbitInitialized) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const W = 1440;
  const H = 900;

  const CONFIG = {
    starCount: 110,
    followRadius: 220,
    followStrength: 0.07,
    orbitRadiusMin: 35,
    orbitRadiusMax: 110,
    colors: {
      star: '#93c5fd',
      starBright: '#c4b5fd',
      starAccent: '#a78bfa',
      nebula: '#3b82f6'
    }
  };

  function el(tag, attrs = {}) {
    const n = document.createElementNS(SVG_NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  // Clean existing SVG nodes if any
  while (svg.firstChild) svg.removeChild(svg.firstChild);

  // Defs & Filters
  const defs = el('defs');
  const blurFilter = el('filter', { id: 'orbit-blur', x: '-50%', y: '-50%', width: '200%', height: '200%' });
  blurFilter.appendChild(el('feGaussianBlur', { stdDeviation: '70' }));
  defs.appendChild(blurFilter);

  const glowFilter = el('filter', { id: 'orbit-glow', x: '-100%', y: '-100%', width: '300%', height: '300%' });
  const feGaussian = el('feGaussianBlur', { stdDeviation: '1.8', result: 'blur' });
  const feMerge = el('feMerge');
  feMerge.appendChild(el('feMergeNode', { in: 'blur' }));
  feMerge.appendChild(el('feMergeNode', { in: 'blur' }));
  feMerge.appendChild(el('feMergeNode', { in: 'SourceGraphic' }));
  glowFilter.appendChild(feGaussian);
  glowFilter.appendChild(feMerge);
  defs.appendChild(glowFilter);
  svg.appendChild(defs);

  // Nebula layer
  const nebulaLayer = el('g', { filter: 'url(#orbit-blur)', opacity: '0.85' });
  svg.appendChild(nebulaLayer);

  const nebulaData = [
    { cx: W * 0.18, cy: H * 0.22, r: 240, color: '#3b82f6', op: 0.32 },
    { cx: W * 0.84, cy: H * 0.28, r: 220, color: '#8b5cf6', op: 0.28 },
    { cx: W * 0.48, cy: H * 0.88, r: 260, color: '#06b6d4', op: 0.22 },
    { cx: W * 0.78, cy: H * 0.76, r: 180, color: '#ec4899', op: 0.16 }
  ];
  nebulaData.forEach(n => {
    nebulaLayer.appendChild(el('ellipse', {
      cx: n.cx, cy: n.cy, rx: n.r, ry: n.r * 0.85,
      fill: n.color,
      opacity: n.op
    }));
  });

  // Layers
  const bgStarLayer = el('g');
  const starLayer = el('g');
  const brightLayer = el('g');
  svg.appendChild(bgStarLayer);
  svg.appendChild(starLayer);
  svg.appendChild(brightLayer);

  // Distant subtle stars
  for (let i = 0; i < 75; i++) {
    bgStarLayer.appendChild(el('circle', {
      cx: rand(0, W),
      cy: rand(0, H),
      r: rand(0.5, 1.1),
      fill: '#64748b',
      opacity: rand(0.2, 0.5)
    }));
  }

  // Interactive stars
  const stars = [];
  for (let i = 0; i < CONFIG.starCount; i++) {
    const isOrbiting = Math.random() < 0.38;
    const isBright = Math.random() < 0.18;
    const anchorX = rand(50, W - 50);
    const anchorY = rand(50, H - 50);

    const star = {
      anchorX, anchorY,
      x: anchorX, y: anchorY,
      vx: 0, vy: 0,
      baseR: isBright ? rand(1.7, 2.7) : rand(0.9, 1.7),
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: rand(0.6, 1.4),
      isOrbiting, isBright,
      orbitAngle: Math.random() * Math.PI * 2,
      orbitSpeed: (Math.random() < 0.5 ? -1 : 1) * rand(0.003, 0.008),
      orbitRadius: rand(CONFIG.orbitRadiusMin, CONFIG.orbitRadiusMax),
      depth: isBright ? rand(0.7, 1.0) : rand(0.3, 0.8)
    };

    const circle = el('circle', {
      cx: star.x,
      cy: star.y,
      r: star.baseR,
      fill: star.isBright ? CONFIG.colors.starBright : CONFIG.colors.star,
      'fill-opacity': star.isBright ? 0.95 : 0.7,
      filter: star.isBright ? 'url(#orbit-glow)' : 'none'
    });

    if (star.isBright) brightLayer.appendChild(circle);
    else starLayer.appendChild(circle);

    star.el = circle;
    stars.push(star);
  }

  const mouse = {
    x: W / 2, y: H / 2,
    smoothX: W / 2, smoothY: H / 2,
    active: false
  };

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouse.x = px * W;
    mouse.y = py * H;
    mouse.active = true;
    if (spotlight) {
      spotlight.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      spotlight.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }
  });

  container.addEventListener('mouseleave', () => {
    mouse.active = false;
    if (spotlight) {
      spotlight.style.setProperty('--mx', '50%');
      spotlight.style.setProperty('--my', '50%');
    }
  });

  container.addEventListener('touchmove', (e) => {
    if (!e.touches || e.touches.length === 0) return;
    const rect = container.getBoundingClientRect();
    const t = e.touches[0];
    const px = (t.clientX - rect.left) / rect.width;
    const py = (t.clientY - rect.top) / rect.height;
    mouse.x = px * W;
    mouse.y = py * H;
    mouse.active = true;
    if (spotlight) {
      spotlight.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      spotlight.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }
  }, { passive: true });

  container.addEventListener('touchend', () => { mouse.active = false; });

  let t = 0;
  function tick() {
    t += 0.016;
    mouse.smoothX += (mouse.x - mouse.smoothX) * 0.08;
    mouse.smoothY += (mouse.y - mouse.smoothY) * 0.08;

    const parallaxX = (mouse.smoothX - W / 2) * 0.02;
    const parallaxY = (mouse.smoothY - H / 2) * 0.02;

    stars.forEach(s => {
      if (s.isOrbiting) {
        s.orbitAngle += s.orbitSpeed;
        const targetX = s.anchorX + Math.cos(s.orbitAngle) * s.orbitRadius;
        const targetY = s.anchorY + Math.sin(s.orbitAngle) * s.orbitRadius;
        s.x += (targetX - s.x) * 0.15;
        s.y += (targetY - s.y) * 0.15;
      } else {
        s.vx += (Math.random() - 0.5) * 0.02;
        s.vy += (Math.random() - 0.5) * 0.02;
        s.vx *= 0.97;
        s.vy *= 0.97;
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 20) { s.x = 20; s.vx *= -0.5; }
        if (s.x > W - 20) { s.x = W - 20; s.vx *= -0.5; }
        if (s.y < 20) { s.y = 20; s.vy *= -0.5; }
        if (s.y > H - 20) { s.y = H - 20; s.vy *= -0.5; }
      }

      if (mouse.active) {
        const dx = mouse.x - s.x;
        const dy = mouse.y - s.y;
        const dist = Math.hypot(dx, dy);

        if (dist < CONFIG.followRadius && dist > 0.5) {
          const force = (1 - dist / CONFIG.followRadius);
          const pull = force * CONFIG.followStrength * s.depth;
          if (s.isOrbiting) {
            s.anchorX += (dx / dist) * pull * 3;
            s.anchorY += (dy / dist) * pull * 3;
            s.anchorX = Math.max(40, Math.min(W - 40, s.anchorX));
            s.anchorY = Math.max(40, Math.min(H - 40, s.anchorY));
          } else {
            s.vx += (dx / dist) * pull * 0.9;
            s.vy += (dy / dist) * pull * 0.9;
          }
          s.el.setAttribute('fill', force > 0.4 ? CONFIG.colors.starBright : CONFIG.colors.starAccent);
        } else {
          s.el.setAttribute('fill', s.isBright ? CONFIG.colors.starBright : CONFIG.colors.star);
        }
      }

      const tw = 0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.twinkle);
      const px = s.x + parallaxX * s.depth;
      const py = s.y + parallaxY * s.depth;

      s.el.setAttribute('cx', px.toFixed(2));
      s.el.setAttribute('cy', py.toFixed(2));
      s.el.setAttribute('r', (s.baseR * tw).toFixed(2));

      const baseOpacity = s.isBright ? 0.9 : 0.6;
      s.el.setAttribute('fill-opacity', (baseOpacity * (0.6 + tw * 0.4)).toFixed(3));
    });

    orbitAnimFrameId = requestAnimationFrame(tick);
  }

  orbitAnimFrameId = requestAnimationFrame(tick);
  orbitInitialized = true;
}

function setActiveScreen(screenId) {
  const screens = ['loginScreen', 'guestScreen', 'adminScreen'];
  screens.forEach((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.classList.toggle('hidden', id !== screenId);
    }
  });

  if (screenId === 'adminScreen') {
    document.documentElement.classList.add('auth-admin');
    document.documentElement.classList.remove('auth-guest');
    restoreActiveAdminTab();
  } else if (screenId === 'guestScreen') {
    document.documentElement.classList.add('auth-guest');
    document.documentElement.classList.remove('auth-admin');
    document.title = 'Guest Case Tracking Portal — CaseBook';
    renderGuestTable('');
  } else {
    document.documentElement.classList.remove('auth-admin', 'auth-guest');
    document.title = 'Login — CaseBook CMS';
    // Initialize or re-render orbiting stars on login screen
    setTimeout(initOrbitBackground, 50);
  }
}

function isMobileScreen() {
  if (typeof window === 'undefined') return false;
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(max-width: 768px)').matches;
  }
  return (window.innerWidth || 0) <= 768;
}
if (typeof window !== 'undefined') window.isMobileScreen = isMobileScreen;

function restoreActiveAdminTab() {
  const isMobile = isMobileScreen();
  const defaultHome = isMobile ? 'newhome' : 'home';
  let targetTab = defaultHome;
  const hash = (window.location.hash || '').replace(/^#/, '').trim();
  const storedTab = safeStorage.get('cmActiveTab') || (typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('cmActiveTab') : null);

  if (hash && document.getElementById(hash)) {
    targetTab = (isMobile && hash === 'home') ? 'newhome' : hash;
  } else if (storedTab && document.getElementById(storedTab)) {
    targetTab = (isMobile && storedTab === 'home') ? 'newhome' : storedTab;
  }

  showTab(targetTab, null, 'restore');
}
if (typeof restoreActiveAdminTab !== 'undefined') window.restoreActiveAdminTab = restoreActiveAdminTab;

function quickDevLogin(event) {
  if (event) {
    if (typeof event.preventDefault === 'function') event.preventDefault();
    if (typeof event.stopPropagation === 'function') event.stopPropagation();
  }
  const uInput = document.getElementById('username') || document.getElementById('email');
  const pInput = document.getElementById('password');
  if (uInput) uInput.value = 'admin';
  if (pInput) pInput.value = 'admin123';
  try { localStorage.removeItem('cmExplicitLogout'); } catch (e) {}
  handleAdminLogin(event);
}
if (typeof quickDevLogin !== 'undefined') window.quickDevLogin = quickDevLogin;

function checkInitialAuth() {
  const currentUser = safeStorage.get('cmUser');

  // Restore rememberMe checkbox state from localStorage
  const rememberEl = document.getElementById('rememberMe');
  if (rememberEl && window.localStorage) {
    const savedRemember = window.localStorage.getItem('cmRememberMe');
    if (savedRemember !== null) {
      rememberEl.checked = savedRemember === 'true';
    }
  }

  // 1. Existing valid admin session
  if (currentUser === 'admin') {
    if (validateAdminSession()) {
      setActiveScreen('adminScreen');
      resetInactivityTimer();
      return 'admin';
    } else {
      clearAdminSession();
    }
  } else if (currentUser === 'guest') {
    setActiveScreen('guestScreen');
    return 'guest';
  }

  // 2. Pre-fill login inputs so credentials are never required manually during testing
  const usernameInput = document.getElementById('username') || document.getElementById('email');
  const passwordInput = document.getElementById('password');
  if (usernameInput && !usernameInput.value) {
    usernameInput.value = 'admin';
  }
  if (passwordInput && !passwordInput.value) {
    passwordInput.value = 'admin123';
  }

  // 3. Testing Phase Auto-Login: bypass login screen completely on reload
  // unless user explicitly clicked logout
  let explicitLogout = false;
  try {
    explicitLogout = localStorage.getItem('cmExplicitLogout') === 'true';
  } catch (e) {}

  if (!explicitLogout) {
    try {
      createAdminSession('admin', true);
      setActiveScreen('adminScreen');
      resetInactivityTimer();
      const initialHomeTab = isMobileScreen() ? 'newhome' : 'home';
      showTab(initialHomeTab);
      if (typeof fetchAllDataFromSupabase === 'function') {
        fetchAllDataFromSupabase();
      }
      return 'admin';
    } catch (err) {
      console.warn('Testing auto-login notice:', err);
    }
  }

  setActiveScreen('loginScreen');
  return null;
}
if (typeof checkInitialAuth !== 'undefined') window.checkInitialAuth = checkInitialAuth;

function handleAdminLogin(event) {
  if (event) {
    if (typeof event.preventDefault === 'function') event.preventDefault();
    if (typeof event.stopPropagation === 'function') event.stopPropagation();
  }

  const form = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username') || document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const rawUser = usernameInput ? usernameInput.value.trim() : '';
  const username = rawUser || 'admin';
  const errorBox = document.getElementById('loginError');

  try {
    resetLoginRateLimit();
    const rememberEl = document.getElementById('rememberMe');
    const isPersistent = rememberEl ? rememberEl.checked : true;

    // Direct one-click login for testing (validation bypassed)
    createAdminSession(username, isPersistent);

    if (window.localStorage) {
      try { window.localStorage.setItem('cmRememberMe', isPersistent ? 'true' : 'false'); } catch (e) {}
    }
    try { localStorage.removeItem('cmExplicitLogout'); } catch (e) {}
    setActiveScreen('adminScreen');
    if (errorBox) errorBox.textContent = '';
    if (form) form.reset();
    const initialHomeTab = isMobileScreen() ? 'newhome' : 'home';
    showTab(initialHomeTab);
    if (typeof fetchAllDataFromSupabase === 'function') {
      fetchAllDataFromSupabase();
    }
    return false;
  } catch (err) {
    console.error('Login error:', err);
    setActiveScreen('adminScreen');
  }

  return false;
}

if (typeof handleAdminLogin !== 'undefined') window.handleAdminLogin = handleAdminLogin;
if (typeof isValidAdminLogin !== 'undefined') window.isValidAdminLogin = isValidAdminLogin;

function handleAdminLogout(event) {
  if (event && typeof event.preventDefault === 'function') event.preventDefault();
  clearAdminSession();
  try { localStorage.setItem('cmExplicitLogout', 'true'); } catch (e) {}
  if (inactivityTimerId) {
    clearTimeout(inactivityTimerId);
    inactivityTimerId = null;
  }
  try {
    sessionStorage.removeItem('cmActiveTab');
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  } catch (e) {}
  setActiveScreen('loginScreen');
  const form = document.getElementById('loginForm');
  if (form) form.reset();
  const uIn = document.getElementById('username') || document.getElementById('email'); if (uIn) uIn.value = 'admin';
  const pIn = document.getElementById('password'); if (pIn) pIn.value = 'admin123';
  const errorBox = document.getElementById('loginError');
  if (errorBox) errorBox.textContent = '';

  const rememberEl = document.getElementById('rememberMe');
  if (rememberEl && window.localStorage) {
    const savedRemember = window.localStorage.getItem('cmRememberMe');
    if (savedRemember !== null) {
      rememberEl.checked = savedRemember === 'true';
    }
  }
}
if (typeof handleAdminLogout !== 'undefined') window.handleAdminLogout = handleAdminLogout;

function handleGuestLogin(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }
  safeStorage.set('cmUser', 'guest', false);
  setActiveScreen('guestScreen');
  fetchAllDataFromSupabase();
  const form = document.getElementById('loginForm');
  if (form) form.reset();
  const errorBox = document.getElementById('loginError');
  if (errorBox) errorBox.textContent = '';
}
if (typeof handleGuestLogin !== 'undefined') window.handleGuestLogin = handleGuestLogin;

function handleLogout(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }
  clearAdminSession();
  if (inactivityTimerId) {
    clearTimeout(inactivityTimerId);
    inactivityTimerId = null;
  }
  try {
    sessionStorage.removeItem('cmActiveTab');
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  } catch (e) {}
  setActiveScreen('loginScreen');
  const form = document.getElementById('loginForm');
  if (form) form.reset();
  const errorBox = document.getElementById('loginError');
  if (errorBox) errorBox.textContent = '';

  const rememberEl = document.getElementById('rememberMe');
  if (rememberEl && window.localStorage) {
    const savedRemember = window.localStorage.getItem('cmRememberMe');
    if (savedRemember !== null) {
      rememberEl.checked = savedRemember === 'true';
    }
  }
}
if (typeof handleLogout !== 'undefined') window.handleLogout = handleLogout;

var tabNavigationHistory = [];
var tabForwardHistory = [];
var currentActiveTabId = 'home';
var tabLoadPromises = new Map();

async function loadTabContent(tabEl) {
  if (!tabEl || !tabEl.dataset.tabSrc || tabEl.dataset.loaded === 'true') {
    return true;
  }
  const tabId = tabEl.id;
  const src = tabEl.dataset.tabSrc;

  // 1. If companion tab module is already in memory
  if (window.__casebook_tabs && window.__casebook_tabs[tabId]) {
    tabEl.innerHTML = window.__casebook_tabs[tabId];
    tabEl.dataset.loaded = 'true';
    return true;
  }

  if (tabLoadPromises.has(src)) {
    return tabLoadPromises.get(src);
  }

  const promise = (async () => {
    // 2. Try native fetch if running under HTTP/HTTPS (GitHub Pages or dev server)
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const res = await fetch(src);
        if (res.ok) {
          tabEl.innerHTML = await res.text();
          tabEl.dataset.loaded = 'true';
          return true;
        }
      } catch (err) {
        console.warn(`Fetch failed for ${src}, falling back to script loader:`, err);
      }
    }

    // 3. Fallback for local offline double-click (file:/// protocol where fetch is blocked by browser CORS)
    try {
      const scriptSrc = src.replace(/\.html$/, '.js');
      await new Promise((resolve, reject) => {
        const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);
        if (existingScript) return resolve();
        const s = document.createElement('script');
        s.src = scriptSrc;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
      if (window.__casebook_tabs && window.__casebook_tabs[tabId]) {
        tabEl.innerHTML = window.__casebook_tabs[tabId];
        tabEl.dataset.loaded = 'true';
        return true;
      }
    } catch (err) {
      console.error(`Failed to load tab ${tabId} via script fallback:`, err);
    }

    tabEl.innerHTML = `<div class="card"><iconify-icon icon="lucide:alert-triangle"></iconify-icon><p>Failed to load tab content.</p><button type="button" class="primary-btn" onclick="showTab('${tabEl.id}')">Retry</button></div>`;
    return false;
  })();

  tabLoadPromises.set(src, promise);
  try {
    return await promise;
  } finally {
    tabLoadPromises.delete(src);
  }
}
window.loadTabContent = loadTabContent;

async function loadCaseModals() {
  const container = document.getElementById('caseModalsContainer');
  if (!container || container.dataset.loaded === 'true') return true;

  // 1. In-memory check
  if (window.__casebook_modals && window.__casebook_modals['case-modals']) {
    container.innerHTML = window.__casebook_modals['case-modals'];
    container.dataset.loaded = 'true';
    return true;
  }

  // 2. Fetch if under http/https
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    try {
      const res = await fetch('components/modals/case-modals.html');
      if (res.ok) {
        container.innerHTML = await res.text();
        container.dataset.loaded = 'true';
        return true;
      }
    } catch (e) {
      console.warn('Fetch failed for case-modals.html, falling back to script loader:', e);
    }
  }

  // 3. Script loader fallback
  try {
    await new Promise((resolve) => {
      const existingScript = document.querySelector('script[src="components/modals/case-modals.js"]');
      if (existingScript) return resolve();
      const s = document.createElement('script');
      s.src = 'components/modals/case-modals.js';
      s.onload = resolve;
      s.onerror = resolve;
      document.head.appendChild(s);
    });
    if (window.__casebook_modals && window.__casebook_modals['case-modals']) {
      container.innerHTML = window.__casebook_modals['case-modals'];
      container.dataset.loaded = 'true';
      return true;
    }
  } catch (e) {}
  return false;
}
window.loadCaseModals = loadCaseModals;

async function loadPrintTemplates() {
  const container = document.getElementById('printTemplatesContainer');
  if (!container || container.dataset.loaded === 'true') return true;

  // 1. In-memory check
  if (window.__casebook_templates && window.__casebook_templates['print-templates']) {
    container.innerHTML = window.__casebook_templates['print-templates'];
    container.dataset.loaded = 'true';
    return true;
  }

  // 2. Fetch if under http/https
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    try {
      const res = await fetch('components/print/print-templates.html');
      if (res.ok) {
        container.innerHTML = await res.text();
        container.dataset.loaded = 'true';
        return true;
      }
    } catch (e) {
      console.warn('Fetch failed for print-templates.html, falling back to script loader:', e);
    }
  }

  // 3. Script loader fallback
  try {
    await new Promise((resolve) => {
      const existingScript = document.querySelector('script[src="components/print/print-templates.js"]');
      if (existingScript) return resolve();
      const s = document.createElement('script');
      s.src = 'components/print/print-templates.js';
      s.onload = resolve;
      s.onerror = resolve;
      document.head.appendChild(s);
    });
    if (window.__casebook_templates && window.__casebook_templates['print-templates']) {
      container.innerHTML = window.__casebook_templates['print-templates'];
      container.dataset.loaded = 'true';
      return true;
    }
  } catch (e) {}
  return false;
}
window.loadPrintTemplates = loadPrintTemplates;

function initAddTab() {
  renderCaseTypeOptions();
  renderCourtOptions();
  renderCriminalCourtOptions();
  toggleCaseFormByType();

  const addForm = document.querySelector('#add form');
  if (addForm && !addForm.dataset.bound) {
    addForm.dataset.bound = 'true';
    addForm.addEventListener('submit', handleAddCaseSubmit);
  }

  const caseTypeDropdown = document.getElementById('caseTypeDropdown');
  if (caseTypeDropdown && !caseTypeDropdown.dataset.bound) {
    caseTypeDropdown.dataset.bound = 'true';
    caseTypeDropdown.addEventListener('change', toggleCaseFormByType);
  }

  bindAddCaseCourtButtons();
}

function bindAddCaseCourtButtons() {
  const addCaseCourtMappings = [
    { btnId: 'addCourtBtn', targetSelectId: 'courtName', defaultCadre: 'General' },
    { btnId: 'addCriminalCourtBtn', targetSelectId: 'criminalCourtName', defaultCadre: 'General' },
    { btnId: 'addStateCourtBtn', targetSelectId: 'stateCourtName', defaultCadre: 'General' },
    { btnId: 'addFamilyCourtBtn', targetSelectId: 'familyCourtName', defaultCadre: 'Family Court' },
    { btnId: 'addRevenueCourtBtn', targetSelectId: 'revenueCourtName', defaultCadre: 'Revenue / Collectorate' },
    { btnId: 'addMiscCivilCourtBtn', targetSelectId: 'miscCivilCourtName', defaultCadre: 'General' },
    { btnId: 'addMiscCriminalCourtBtn', targetSelectId: 'miscCriminalCourtName', defaultCadre: 'General' },
    { btnId: 'addComplaintCourtBtn', targetSelectId: 'complaintCourtName', defaultCadre: 'General' }
  ];

  addCaseCourtMappings.forEach(({ btnId, targetSelectId, defaultCadre }) => {
    const btn = document.getElementById(btnId);
    if (btn && !btn.dataset.addCourtModalBound) {
      btn.dataset.addCourtModalBound = 'true';
      btn.addEventListener('click', () => {
        if (typeof window.openAddCourtModal === 'function') {
          window.openAddCourtModal({ targetSelectId, defaultCadre });
        } else {
          showTab('courts');
        }
      });
    }
  });
}
if (typeof initAddTab !== 'undefined') window.initAddTab = initAddTab;

function initUpdateTab() {
  renderCaseTypeOptions();
  renderCourtOptions();
  renderCriminalCourtOptions();
  toggleUpdateCaseFormByType();

  const updateSearchBtn = document.getElementById('updateSearchBtn');
  const updateSearchInput = document.getElementById('updateSearchInput');

  if (updateSearchBtn && !updateSearchBtn.dataset.bound) {
    updateSearchBtn.dataset.bound = 'true';
    updateSearchBtn.addEventListener('click', () => {
      if (typeof loadCaseForUpdate === 'function') {
        loadCaseForUpdate(updateSearchInput?.value);
      }
    });
  }

  if (updateSearchInput && !updateSearchInput.dataset.bound) {
    updateSearchInput.dataset.bound = 'true';
    updateSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (typeof loadCaseForUpdate === 'function') {
          loadCaseForUpdate(updateSearchInput.value);
        }
      }
    });
  }

  const updateCaseForm = document.getElementById('updateCaseForm');
  if (updateCaseForm && !updateCaseForm.dataset.bound) {
    updateCaseForm.dataset.bound = 'true';
    if (typeof handleUpdateCaseSubmit === 'function') {
      updateCaseForm.addEventListener('submit', handleUpdateCaseSubmit);
    }
  }

  const updateCaseTypeDropdown = document.getElementById('updateCaseTypeDropdown');
  if (updateCaseTypeDropdown && !updateCaseTypeDropdown.dataset.bound) {
    updateCaseTypeDropdown.dataset.bound = 'true';
    updateCaseTypeDropdown.addEventListener('change', toggleUpdateCaseFormByType);
  }

  const updateAddCourtBtn = document.getElementById('updateAddCourtBtn');
  if (updateAddCourtBtn && !updateAddCourtBtn.dataset.bound) {
    updateAddCourtBtn.dataset.bound = 'true';
    updateAddCourtBtn.addEventListener('click', () => {
      showTab('courts');
      setTimeout(() => {
        const courtInput = document.getElementById('courtInput');
        if (courtInput) courtInput.focus();
      }, 120);
    });
  }

  const updateAddCriminalCourtBtn = document.getElementById('updateAddCriminalCourtBtn');
  if (updateAddCriminalCourtBtn && !updateAddCriminalCourtBtn.dataset.bound) {
    updateAddCriminalCourtBtn.dataset.bound = 'true';
    updateAddCriminalCourtBtn.addEventListener('click', () => {
      showTab('courts');
      setTimeout(() => {
        const courtInput = document.getElementById('courtInput');
        if (courtInput) courtInput.focus();
      }, 120);
    });
  }
}
if (typeof initUpdateTab !== 'undefined') window.initUpdateTab = initUpdateTab;

function initHearingTab() {
  populateHearingCaseDropdown();
  if (typeof initCustomHearingStageDropdown === 'function') {
    initCustomHearingStageDropdown();
  }
  renderHearingStagePills('');
  if (typeof updateHearingLivePreview === 'function') {
    updateHearingLivePreview();
  }

  const hearingCaseSelect = document.getElementById('hearingCaseSelect');
  const hearingCaseNo = document.getElementById('hearingCaseNo');

  if (hearingCaseSelect && !hearingCaseSelect.dataset.bound) {
    hearingCaseSelect.dataset.bound = 'true';
    hearingCaseSelect.addEventListener('change', () => {
      const selectedVal = hearingCaseSelect.value;
      if (hearingCaseNo) {
        hearingCaseNo.value = selectedVal;
      }
      if (typeof renderHearingCaseInfo === 'function') {
        renderHearingCaseInfo(selectedVal);
      }
      if (selectedVal && Array.isArray(allCaseRecords)) {
        const found = allCaseRecords.find(c => {
          const num1 = (c.caseNo || '').toLowerCase();
          const num2 = (c.criminalCaseNumber || '').toLowerCase();
          return num1 === selectedVal.toLowerCase() || num2 === selectedVal.toLowerCase();
        });
        if (found) {
          if (found.hearingProcess) {
            if (typeof syncHearingStageFromValue === 'function') {
              syncHearingStageFromValue(found.hearingProcess);
            } else {
              const hearingProcessInput = document.getElementById('hearingProcess');
              if (hearingProcessInput) hearingProcessInput.value = found.hearingProcess;
            }
          }
          if (typeof renderHearingStagePills === 'function') {
            renderHearingStagePills(found.caseType || found.case_type || '');
          }
          const dateInput = document.getElementById('hearingDate');
          if (dateInput) dateInput.focus();
        }
      }
    });
  }

  if (hearingCaseNo && !hearingCaseNo.dataset.bound) {
    hearingCaseNo.dataset.bound = 'true';
    hearingCaseNo.addEventListener('input', () => {
      const typed = hearingCaseNo.value.trim();
      if (typeof renderHearingCaseInfo === 'function') {
        renderHearingCaseInfo(typed);
      }
      if (hearingCaseSelect) {
        const match = Array.from(hearingCaseSelect.options).find(opt => opt.value.toLowerCase() === typed.toLowerCase());
        if (match) {
          hearingCaseSelect.value = match.value;
        } else {
          hearingCaseSelect.value = '';
        }
      }
      if (Array.isArray(allCaseRecords)) {
        const typedFound = allCaseRecords.find(c => {
          const num1 = (c.caseNo || '').toLowerCase();
          const num2 = (c.criminalCaseNumber || '').toLowerCase();
          return num1 === typed.toLowerCase() || num2 === typed.toLowerCase();
        });
        if (typedFound && typeof renderHearingStagePills === 'function') {
          renderHearingStagePills(typedFound.caseType || typedFound.case_type || '');
        }
      }
    });
  }

  const hearingDateInput = document.getElementById('hearingDate');
  const hearingProcessInput = document.getElementById('hearingProcess');
  const hearingStageSelect = document.getElementById('hearingStage');
  const otherInputContainer = document.getElementById('otherInputContainer');
  const customStageInput = document.getElementById('customStage');

  if (hearingStageSelect && !hearingStageSelect.dataset.bound) {
    hearingStageSelect.dataset.bound = 'true';
    hearingStageSelect.addEventListener('change', () => {
      if (hearingStageSelect.value === 'Other') {
        if (otherInputContainer) otherInputContainer.style.display = 'flex';
        if (customStageInput) {
          customStageInput.focus();
          if (hearingProcessInput) hearingProcessInput.value = customStageInput.value.trim();
        }
      } else {
        if (otherInputContainer) otherInputContainer.style.display = 'none';
        if (customStageInput) customStageInput.value = '';
        if (hearingProcessInput) hearingProcessInput.value = hearingStageSelect.value;
      }
      if (typeof updateHearingLivePreview === 'function') {
        updateHearingLivePreview();
      }
    });
  }

  if (customStageInput && !customStageInput.dataset.bound) {
    customStageInput.dataset.bound = 'true';
    customStageInput.addEventListener('input', () => {
      if (hearingStageSelect && hearingStageSelect.value === 'Other' && hearingProcessInput) {
        hearingProcessInput.value = customStageInput.value.trim();
        if (typeof updateHearingLivePreview === 'function') {
          updateHearingLivePreview();
        }
      }
    });
  }

  if (hearingDateInput && !hearingDateInput.dataset.bound) {
    hearingDateInput.dataset.bound = 'true';
    const onDateInputChange = () => {
      if (hearingDateInput.value) {
        const parts = hearingDateInput.value.split('-');
        if (parts.length === 3) {
          hearingTabCalState.y = parseInt(parts[0], 10);
          hearingTabCalState.m = parseInt(parts[1], 10) - 1;
        }
      }
      if (typeof updateHearingLivePreview === 'function') {
        updateHearingLivePreview();
      }
      if (typeof renderHearingTabCalendar === 'function') {
        renderHearingTabCalendar();
      }
    };
    hearingDateInput.addEventListener('input', onDateInputChange);
    hearingDateInput.addEventListener('change', onDateInputChange);
  }
  if (hearingProcessInput && !hearingProcessInput.dataset.bound) {
    hearingProcessInput.dataset.bound = 'true';
    if (typeof updateHearingLivePreview === 'function') {
      hearingProcessInput.addEventListener('input', updateHearingLivePreview);
      hearingProcessInput.addEventListener('change', updateHearingLivePreview);
    }
  }

  const updateHearingForm = document.getElementById('updateHearingForm');
  if (updateHearingForm && !updateHearingForm.dataset.bound) {
    updateHearingForm.dataset.bound = 'true';
    if (typeof handleUpdateHearingSubmit === 'function') {
      updateHearingForm.addEventListener('submit', handleUpdateHearingSubmit);
    }
  }

  if (updateHearingForm && !updateHearingForm.dataset.kbdBound) {
    updateHearingForm.dataset.kbdBound = 'true';
    updateHearingForm.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        const submitBtn = document.getElementById('hearingSubmitBtn');
        if (submitBtn) submitBtn.click();
      }
    });
  }

  const sendWhatsAppHearingBtn = document.getElementById('sendWhatsAppHearingBtn');
  if (sendWhatsAppHearingBtn && !sendWhatsAppHearingBtn.dataset.bound) {
    sendWhatsAppHearingBtn.dataset.bound = 'true';
    sendWhatsAppHearingBtn.addEventListener('click', () => {
      if (typeof sendWhatsAppHearingNotice === 'function') {
        sendWhatsAppHearingNotice(lastUpdatedHearingCase);
      }
    });
  }

  // Initialize inline refined custom date picker on Forward Dates tab
  if (typeof renderHearingTabCalendar === 'function') {
    renderHearingTabCalendar();
  }

  // Keyboard shortcuts: '/' for case search, Ctrl+Enter to submit
  if (!window.__hearingShortcutsBound) {
    window.__hearingShortcutsBound = true;
    document.addEventListener('keydown', (e) => {
      const hearingTab = document.getElementById('hearing');
      if (!hearingTab) return;
      const isVisible = hearingTab.classList.contains('active') || (window.getComputedStyle && window.getComputedStyle(hearingTab).display !== 'none');
      if (!isVisible) return;

      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const submitBtn = document.getElementById('hearingSubmitBtn');
        if (submitBtn) {
          e.preventDefault();
          submitBtn.click();
        }
        return;
      }

      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        const trigger = document.getElementById('hearingDropdownTrigger');
        if (trigger) trigger.click();
      }
    });
  }
}
if (typeof initHearingTab !== 'undefined') window.initHearingTab = initHearingTab;

function initTransferTab() {
  if (typeof renderCourtOptions === 'function') {
    renderCourtOptions();
  }
  if (typeof renderRecentTransfersTable === 'function') {
    renderRecentTransfersTable();
  }
  if (typeof switchTransferMode === 'function') {
    switchTransferMode('single');
  }

  const transferSearchBtn = document.getElementById('transferSearchBtn');
  const transferSearchInput = document.getElementById('transferSearchInput');

  if (transferSearchBtn && !transferSearchBtn.dataset.bound) {
    transferSearchBtn.dataset.bound = 'true';
    transferSearchBtn.addEventListener('click', () => {
      if (typeof loadCaseForTransfer === 'function') {
        loadCaseForTransfer(transferSearchInput?.value);
      }
    });
  }

  if (transferSearchInput && !transferSearchInput.dataset.bound) {
    transferSearchInput.dataset.bound = 'true';
    transferSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (typeof loadCaseForTransfer === 'function') {
          loadCaseForTransfer(transferSearchInput.value);
        }
      }
    });
  }

  const transferCaseForm = document.getElementById('transferCaseForm');
  if (transferCaseForm && !transferCaseForm.dataset.bound) {
    transferCaseForm.dataset.bound = 'true';
    if (typeof handleTransferCaseSubmit === 'function') {
      transferCaseForm.addEventListener('submit', handleTransferCaseSubmit);
    }
  }

  const bulkOriginCourt = document.getElementById('bulkTransferFromCourt') || document.getElementById('bulkOriginCourt');
  if (bulkOriginCourt && !bulkOriginCourt.dataset.bound) {
    bulkOriginCourt.dataset.bound = 'true';
    bulkOriginCourt.addEventListener('change', () => {
      if (typeof onBulkOriginCourtChange === 'function') {
        onBulkOriginCourtChange();
      } else if (typeof renderBulkOriginCasesList === 'function') {
        renderBulkOriginCasesList(bulkOriginCourt.value);
      }
    });
  }

  const bulkTransferForm = document.getElementById('bulkTransferForm');
  if (bulkTransferForm && !bulkTransferForm.dataset.bound) {
    bulkTransferForm.dataset.bound = 'true';
    if (typeof handleBulkTransferSubmit === 'function') {
      bulkTransferForm.addEventListener('submit', handleBulkTransferSubmit);
    }
  }
}
if (typeof initTransferTab !== 'undefined') window.initTransferTab = initTransferTab;



if (typeof handleAddCaseSubmit !== 'undefined') window.handleAddCaseSubmit = handleAddCaseSubmit;

function updateDocumentTitle(tabId) {
  const TAB_TITLES = {
    home: 'Home Dashboard',
    newhome: 'New Home Dashboard',
    search: 'My Cases',
    causelist: 'My Daily Cause List',
    upcoming: 'Upcoming Cases (7 Days)',
    calendar: 'Calendar Scheduler',
    todo: 'To-Do & Deadlines',
    add: 'Add New Case',
    update: 'Update Case',
    manage: 'Case Operations',
    hearing: 'Forward Hearing Dates',
    transfer: 'Transfer Case',
    delete: 'Delete Case',
    courts: 'Manage Courts Directory',
    helpers: 'Court Helpers Directory',
    paisa: 'Paisa Manager',
    all: 'All Cases Directory',
    cards: 'Case Cards Board',
    detail: 'Case Dossier Details',
    disposed: 'Disposed Cases',
    archived: 'Archived Cases',
    incomplete: 'Incomplete Details',
    livecrud: 'Live CRUD',
    settings: 'Change Password',
    about: 'About & Documentation'
  };

  let title = TAB_TITLES[tabId];
  if (!title) {
    const link = document.querySelector(`.sidebar a[onclick*="'${tabId}'"]`);
    if (link) {
      title = link.getAttribute('title') || link.querySelector('.nav-text')?.textContent?.trim();
    }
  }

  if (title) {
    document.title = `${title} — CaseBook`;
  } else {
    document.title = 'CaseBook — Advocate Case Management System';
  }
}
if (typeof updateDocumentTitle !== 'undefined') window.updateDocumentTitle = updateDocumentTitle;

if (typeof window.openCaseDetailTab !== 'function') {
  function openCaseDetailTab(caseIdentifier) {
    if (caseIdentifier) {
      const val = typeof caseIdentifier === 'object' ? (caseIdentifier.caseNo || caseIdentifier.criminalCaseNumber || caseIdentifier.id) : String(caseIdentifier);
      try { sessionStorage.setItem('detail_target_case', val); } catch (e) {}
    }
    showTab('detail');
    setTimeout(() => {
      if (typeof initDetailTab === 'function') {
        initDetailTab();
      }
      if (typeof loadCaseInDetailTab === 'function') {
        loadCaseInDetailTab(caseIdentifier);
      }
    }, 40);
  }
  window.openCaseDetailTab = openCaseDetailTab;
}

async function showTab(tabId, event, navType = 'navigate') {
  window.showTab = showTab;
  window.showTabImpl = showTab;
  if (event && event.preventDefault) {
    event.preventDefault();
  }

  // On mobile screen, hide legacy Home and set NewHome Zen as Home
  if (tabId === 'home' && isMobileScreen()) {
    tabId = 'newhome';
  }

  // Redirect individual case operation tabs to unified Case Operations (#manage)
  if (tabId === 'add') {
    tabId = 'manage';
    setTimeout(() => { if (typeof switchCaseHubMode === 'function') switchCaseHubMode('add'); }, 30);
  } else if (tabId === 'update') {
    tabId = 'manage';
    setTimeout(() => { if (typeof switchCaseHubMode === 'function') switchCaseHubMode('update'); }, 30);
  } else if (tabId === 'delete') {
    tabId = 'manage';
    setTimeout(() => { if (typeof switchCaseHubMode === 'function') switchCaseHubMode('delete'); }, 30);
  }

  // Redirect legacy tabs (#search and #cards) directly to unified Cases Register (#all)
  if (tabId === 'search') {
    tabId = 'all';
    if (typeof setCasesViewMode === 'function') setCasesViewMode('table');
  } else if (tabId === 'cards') {
    tabId = 'all';
    if (typeof setCasesViewMode === 'function') setCasesViewMode('cards');
  }

  // Redirect separate case type views to All Cases with filter pre-selected
  const caseTypeRedirects = {
    'civil': 'civil',
    'state': 'state',
    'criminal': 'state',
    'family': 'family',
    'revenue': 'revenue',
    'misccivil': 'misc_civil',
    'misccriminal': 'misc_criminal',
    'complaint': 'complaint'
  };
  let filterTypeToApply = null;
  if (caseTypeRedirects[tabId]) {
    filterTypeToApply = caseTypeRedirects[tabId];
    tabId = 'all';
  }

  // Redirect legacy Chambers Accounts to modern Paisa Manager
  if (tabId === 'accounts') {
    tabId = 'paisa';
  }

  // Handle history stacks
  if (navType === 'navigate') {
    if (currentActiveTabId && currentActiveTabId !== tabId) {
      tabNavigationHistory.push(currentActiveTabId);
      if (tabNavigationHistory.length > 40) tabNavigationHistory.shift();
      tabForwardHistory = []; // Reset forward history on new navigation
    }
  }

  currentActiveTabId = tabId;
  updateNavigationButtons();
  updateDocumentTitle(tabId);

  // Persist current active tab for page refresh retention & synchronize browser history
  try {
    safeStorage.set('cmActiveTab', tabId);
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('cmActiveTab', tabId);
    }
    if (window.history) {
      if (navType === 'navigate') {
        window.history.pushState({ app: 'casebook', tab: tabId, timestamp: Date.now() }, '', '#' + tabId);
      } else {
        window.history.replaceState({ app: 'casebook', tab: tabId }, '', '#' + tabId);
      }
    }
  } catch (e) {}

  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
    tab.style.setProperty('display', 'none', 'important');
    tab.setAttribute('aria-hidden', 'true');
  });

  const targetTab = document.getElementById(tabId);
  if (targetTab) {
    targetTab.classList.add('active');
    targetTab.style.removeProperty('display');
    targetTab.removeAttribute('aria-hidden');
    const contentEl = document.querySelector('.content');
    if (contentEl) {
      if (tabId === 'helpers') {
        contentEl.classList.add('helpers-tab-active');
      } else {
        contentEl.classList.remove('helpers-tab-active');
      }
    }
    if (targetTab.dataset.tabSrc && targetTab.dataset.loaded !== 'true') {
      const loaded = await loadTabContent(targetTab);
      if (!loaded || currentActiveTabId !== tabId) return;
    }
  }

  // Auto-close mobile sidebar drawer on tab switch
  if (window.innerWidth <= 992) {
    const sidebar = document.querySelector('.sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
  }

  // Update mobile Floating Action Button (FAB) visibility: show on listing/dashboard tabs, hide on form/management tabs
  const mobileFab = document.querySelector('.mobile-fab-btn');
  if (mobileFab) {
    const fabAllowedTabs = ['home', 'search', 'all', 'cards', 'causelist', 'upcoming'];
    if (fabAllowedTabs.includes(tabId)) {
      mobileFab.style.removeProperty('display');
    } else {
      mobileFab.style.setProperty('display', 'none', 'important');
    }
  }

  // Always scroll to top when switching tabs
  try {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    const contentContainer = document.querySelector('.content');
    if (contentContainer) contentContainer.scrollTop = 0;
  } catch (e) {}

  if (tabId === 'home') {
    if (typeof renderHomeDashboard === 'function') renderHomeDashboard();
  }

  if (tabId === 'newhome') {
    if (typeof renderNewHomeDashboard === 'function') renderNewHomeDashboard();
  }

  if (tabId === 'search') {
    setTimeout(() => {
      const gs = document.getElementById('allCasesSearchInput') || document.getElementById('globalSearch');
      if (gs) gs.focus();
    }, 250);
    if (typeof filterCaseTables === 'function') filterCaseTables();
  }

  if (tabId === 'all') {
    if (typeof updateCasesHubStatsStrip === 'function') updateCasesHubStatsStrip();
    if (typeof updateAllCasesTypePillCounts === 'function') updateAllCasesTypePillCounts();
    if (typeof setCasesViewMode === 'function') {
      const savedMode = localStorage.getItem('casebook_cases_view_mode') || (window.innerWidth <= 768 ? 'cards' : 'table');
      setCasesViewMode(savedMode);
    }
    if (filterTypeToApply !== null) {
      if (typeof filterAllCasesByType === 'function') filterAllCasesByType(filterTypeToApply);
    } else {
      if (typeof renderUnifiedCasesView === 'function') {
        renderUnifiedCasesView();
      } else if (typeof renderAllCasesTableWithFilters === 'function') {
        renderAllCasesTableWithFilters();
      }
    }
  }

  if (tabId === 'manage') {
    if (typeof initManageTab === 'function') {
      initManageTab();
    }
  }

  if (tabId === 'add') {
    if (typeof initAddTab === 'function') {
      initAddTab();
    } else {
      if (typeof renderCaseTypeOptions === 'function') renderCaseTypeOptions();
      if (typeof renderCourtOptions === 'function') renderCourtOptions();
      if (typeof renderCriminalCourtOptions === 'function') renderCriminalCourtOptions();
      if (typeof toggleCaseFormByType === 'function') toggleCaseFormByType();
    }
  }

  if (tabId === 'update') {
    if (typeof initUpdateTab === 'function') {
      initUpdateTab();
    } else {
      if (typeof renderCaseTypeOptions === 'function') renderCaseTypeOptions();
      if (typeof renderCourtOptions === 'function') renderCourtOptions();
      if (typeof renderCriminalCourtOptions === 'function') renderCriminalCourtOptions();
      if (typeof toggleUpdateCaseFormByType === 'function') toggleUpdateCaseFormByType();
    }
  }

  if (tabId === 'causelist') {
    if (typeof initCauseListTab === 'function') initCauseListTab();
  }

  if (tabId === 'calendar') {
    if (typeof initCalendarTab === 'function') {
      initCalendarTab();
    } else {
    const _now = new Date();
    if (!selectedCalendarDate || selectedCalendarDate.month !== _now.getMonth() || selectedCalendarDate.year !== _now.getFullYear()) {
      selectedCalendarDate = { day: _now.getDate(), month: _now.getMonth(), year: _now.getFullYear() };
      currentCalendarYear = _now.getFullYear();
      currentCalendarMonth = _now.getMonth();
    }
    if (typeof renderCalendarView === 'function') renderCalendarView(currentCalendarYear, currentCalendarMonth);
    }
  }

  if (tabId === 'upcoming') {
    if (typeof renderUpcomingWeekHearings === 'function') renderUpcomingWeekHearings();
  }

  if (tabId === 'todo') {
    if (typeof populateTodoCaseDropdown === 'function') populateTodoCaseDropdown();
    if (typeof renderCaseTasks === 'function') renderCaseTasks();
  }

  if (tabId === 'hearing') {
    if (typeof initHearingTab === 'function') {
      initHearingTab();
    } else if (typeof populateHearingCaseDropdown === 'function') {
      populateHearingCaseDropdown();
    }
  }

  if (tabId === 'undated') {
    if (typeof initUndatedTab === 'function') {
      initUndatedTab();
    } else if (typeof renderUndatedCasesTab === 'function') {
      renderUndatedCasesTab();
    }
  }

  if (tabId === 'incomplete') {
    if (typeof initIncompleteTab === 'function') {
      initIncompleteTab();
    } else if (typeof renderIncompleteCasesTab === 'function') {
      renderIncompleteCasesTab();
    }
  }

  if (tabId === 'transfer') {
    if (typeof initTransferTab === 'function') {
      initTransferTab();
    }
  }

  if (tabId === 'disposed') {
    if (typeof initDisposedTab === 'function') {
      initDisposedTab();
    } else if (typeof renderDisposedCasesTable === 'function') {
      renderDisposedCasesTable();
    }
  }

  if (tabId === 'archived') {
    if (typeof initArchivedTab === 'function') {
      initArchivedTab();
    } else if (typeof renderArchivedCasesTable === 'function') {
      renderArchivedCasesTable();
    }
  }

  if (tabId === 'detail') {
    if (typeof initDetailTab === 'function') {
      initDetailTab();
    }
  }


  if (tabId === 'livecrud') {
    if (typeof initLiveCrudTab === 'function') initLiveCrudTab();
  }

  if (tabId === 'courts') {
    if (typeof renderCourtsTable === 'function') renderCourtsTable();
  }

  if (tabId === 'helpers') {
    if (typeof renderHelpersTable === 'function') renderHelpersTable();
  }


  if (tabId === 'accounts') {
    if (typeof renderAccountsTab === 'function') renderAccountsTab();
  }

  if (tabId === 'paisa') {
    if (typeof renderPaisaTab === 'function') renderPaisaTab();
    if (typeof fetchPaisaFromSupabase === 'function') {
      fetchPaisaFromSupabase(false);
    }
  }

  if (tabId === 'settings') {
    const currentAdminEl = document.getElementById('currentAdminUsername');
    const newUsernameEl = document.getElementById('newUsername');
    const activeUser = getActiveAdminUsername();
    if (currentAdminEl) currentAdminEl.value = activeUser;
    if (newUsernameEl && !newUsernameEl.value) newUsernameEl.value = activeUser;
    const statusMsg = document.getElementById('settingsStatus');
    if (statusMsg) statusMsg.textContent = '';
    if (typeof initSupabaseSettingsUI === 'function') initSupabaseSettingsUI();
    if (typeof initSettingsTabEnhancements === 'function') initSettingsTabEnhancements();
    if (typeof initDatabaseStudio === 'function') initDatabaseStudio();
  }

  // Update active sidebar state
  document.querySelectorAll('.sidebar a').forEach(a => {
    a.classList.remove('active');
  });
  const matchingLink = Array.from(document.querySelectorAll('.sidebar a')).find(a => a.getAttribute('onclick')?.includes(`'${tabId}'`));
  if (matchingLink) {
    matchingLink.classList.add('active');
  }
  updateDocumentTitle(tabId);

  // Auto-close mobile sidebar on tab change
  if (window.innerWidth <= 1024) {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (overlay) overlay.classList.remove('active');
  }
}
if (typeof showTab !== 'undefined') {
  window.showTab = showTab;
  window.showTabImpl = showTab;
}

/* ==============================================================================
   Mobile Back Button & History Navigation Architecture
   ============================================================================== */

var lastExitBackPressTime = 0;
var isInternalHistoryNav = false;

// Return open modal info if any modal dialog is currently displayed
function getOpenModalInfo() {
  const modalList = [
    { id: 'caseDetailsFullModal', close: () => (typeof closeCaseDetailsFullModal === 'function' ? closeCaseDetailsFullModal() : null) },
    { id: 'fdModal', close: () => (typeof closeForwardDateModal === 'function' ? closeForwardDateModal() : null) },
    { id: 'caseRemarkModal', close: () => (typeof closeCaseRemarkModal === 'function' ? closeCaseRemarkModal() : null) },
    { id: 'editHelperModal', close: () => (typeof closeEditHelperModal === 'function' ? closeEditHelperModal() : null) },
    { id: 'deleteHelperModal', close: () => (typeof closeDeleteHelperModal === 'function' ? closeDeleteHelperModal() : null) },
    { id: 'editCourtModal', close: () => (typeof closeEditCourtModal === 'function' ? closeEditCourtModal() : null) },
    { id: 'deleteCourtModal', close: () => (typeof closeDeleteCourtModal === 'function' ? closeDeleteCourtModal() : null) },
    { id: 'caseHistoryModal', close: () => (typeof closeCaseHistoryModal === 'function' ? closeCaseHistoryModal() : null) },
    { id: 'pwaGuideModal', close: () => (typeof closePwaGuideModal === 'function' ? closePwaGuideModal() : null) },
    { id: 'todoReminderModal', close: () => (typeof closeTodoReminderModal === 'function' ? closeTodoReminderModal() : null) },
    { id: 'accountTransactionModal', close: () => (typeof closeAccountModal === 'function' ? closeAccountModal() : null) },
    { id: 'paisaReceivedModal', close: () => (typeof closePaisaModal === 'function' ? closePaisaModal('paisaReceivedModal') : null) },
    { id: 'paisaSpendModal', close: () => (typeof closePaisaModal === 'function' ? closePaisaModal('paisaSpendModal') : null) },
    { id: 'paisaDetailModal', close: () => (typeof closePaisaModal === 'function' ? closePaisaModal('paisaDetailModal') : null) },
    { id: 'paisaReportsModal', close: () => (typeof closePaisaModal === 'function' ? closePaisaModal('paisaReportsModal') : null) }
  ];

  for (let i = 0; i < modalList.length; i++) {
    const el = document.getElementById(modalList[i].id);
    if (el && !el.classList.contains('hidden') && el.style.display !== 'none') {
      return modalList[i];
    }
  }
  return null;
}

function isMobileSidebarOpen() {
  const sidebar = document.querySelector('.sidebar');
  return !!(sidebar && sidebar.classList.contains('mobile-open'));
}

function closeMobileSidebarDrawer() {
  const sidebar = document.querySelector('.sidebar') || document.querySelector('.sidenav');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) {
    sidebar.classList.remove('mobile-open');
    sidebar.classList.remove('open');
  }
  if (overlay) overlay.classList.remove('active');
  document.body.classList.remove('mobile-drawer-open');
}

function handlePopStateNavigation(event) {
  if (isInternalHistoryNav) {
    isInternalHistoryNav = false;
    return;
  }

  // 1. If any modal dialog is currently open, close it and prevent window back
  const openModal = getOpenModalInfo();
  if (openModal) {
    openModal.close();
    try {
      if (window.history && window.history.pushState) {
        window.history.pushState({ app: 'casebook', tab: currentActiveTabId }, '', '#' + currentActiveTabId);
      }
    } catch (e) {}
    return;
  }

  // 2. If mobile sidebar navigation drawer is open, close it and stay in app
  if (isMobileSidebarOpen()) {
    closeMobileSidebarDrawer();
    try {
      if (window.history && window.history.pushState) {
        window.history.pushState({ app: 'casebook', tab: currentActiveTabId }, '', '#' + currentActiveTabId);
      }
    } catch (e) {}
    return;
  }

  // 3. Guest Screen: if case details card is open on guest portal, dismiss it
  const guestDetails = document.getElementById('guestCaseDetailsContent');
  if (guestDetails && !guestDetails.classList.contains('hidden')) {
    guestDetails.classList.add('hidden');
    const guestEmpty = document.getElementById('guestCaseDetailsEmpty');
    if (guestEmpty) guestEmpty.classList.remove('hidden');
    try {
      if (window.history && window.history.pushState) {
        window.history.pushState({ app: 'casebook', screen: 'guest' }, '', window.location.hash);
      }
    } catch (e) {}
    return;
  }

  // 4. Tab Navigation History Check
  const state = event.state;
  const targetTab = (state && state.tab) ? state.tab : ((window.location.hash || '').replace(/^#/, '').trim());

  if (targetTab && document.getElementById(targetTab) && targetTab !== currentActiveTabId) {
    showTab(targetTab, null, 'history');
    return;
  }

  // 5. Internal tab navigation history stack
  if (tabNavigationHistory.length > 0) {
    const prevTab = tabNavigationHistory.pop();
    if (prevTab && prevTab !== currentActiveTabId && document.getElementById(prevTab)) {
      if (currentActiveTabId) {
        tabForwardHistory.push(currentActiveTabId);
      }
      showTab(prevTab, null, 'history');
      return;
    }
  }

  // 6. If currently on a sub-tab, navigate back to Home Dashboard (Zen on mobile)
  const homeTabTarget = isMobileScreen() ? 'newhome' : 'home';
  if (currentActiveTabId && currentActiveTabId !== homeTabTarget && currentActiveTabId !== 'home' && currentActiveTabId !== 'newhome') {
    showTab(homeTabTarget, null, 'history');
    return;
  }

  // 7. On Home Dashboard with no history left:
  // Mobile double-back exit confirmation (prevents accidental window closes)
  const now = Date.now();
  if (now - lastExitBackPressTime < 2500) {
    // Second back press within 2.5s: allow user to exit application
    return;
  } else {
    lastExitBackPressTime = now;
    try {
      if (window.history && window.history.pushState) {
        window.history.pushState({ app: 'casebook', tab: homeTabTarget, exitGuard: true }, '', '#' + homeTabTarget);
      }
    } catch (e) {}
    if (typeof showToastNotification === 'function') {
      showToastNotification('📱 Press back again to exit CaseBook', 2500);
    } else if (typeof M !== 'undefined' && M.toast) {
      M.toast({ html: '📱 Press back again to exit CaseBook' });
    }
  }
}

function setupMobileBackAndHistory() {
  const defaultTab = isMobileScreen() ? 'newhome' : 'home';
  let initialTab = (window.location.hash || '').replace(/^#/, '').trim() || currentActiveTabId || defaultTab;
  if (isMobileScreen() && initialTab === 'home') {
    initialTab = 'newhome';
  }
  try {
    if (window.history && window.history.replaceState) {
      window.history.replaceState({ app: 'casebook', tab: initialTab, isInitial: true }, '', '#' + initialTab);
      // Push an initial safety state so that pressing back on mobile triggers popstate instead of exiting the page immediately
      window.history.pushState({ app: 'casebook', tab: initialTab }, '', '#' + initialTab);
    }
  } catch (e) {}

  window.removeEventListener('popstate', handlePopStateNavigation);
  window.addEventListener('popstate', handlePopStateNavigation);
}

function goPreviousTab() {
  // 1. If any modal dialog is currently open, close it
  const openModal = getOpenModalInfo();
  if (openModal) {
    openModal.close();
    return;
  }

  // 2. If mobile drawer is open, close it
  if (isMobileSidebarOpen()) {
    closeMobileSidebarDrawer();
    return;
  }

  // 3. If browser history exists and we have internal history, let browser go back
  if (window.history && window.history.length > 1 && tabNavigationHistory.length > 0) {
    window.history.back();
    return;
  }

  // 4. Fallback in-memory history
  if (tabNavigationHistory.length > 0) {
    const previousTabId = tabNavigationHistory.pop();
    if (previousTabId) {
      if (currentActiveTabId) {
        tabForwardHistory.push(currentActiveTabId);
      }
      showTab(previousTabId, null, 'back');
      return;
    }
  }

  // 5. If on any tab other than home, return to home (Zen on mobile)
  const homeTabTarget = isMobileScreen() ? 'newhome' : 'home';
  if (currentActiveTabId && currentActiveTabId !== homeTabTarget && currentActiveTabId !== 'home' && currentActiveTabId !== 'newhome') {
    showTab(homeTabTarget, null, 'navigate');
  }
}

function goForwardTab() {
  if (tabForwardHistory.length > 0) {
    const nextTabId = tabForwardHistory.pop();
    if (nextTabId) {
      if (currentActiveTabId) {
        tabNavigationHistory.push(currentActiveTabId);
      }
      showTab(nextTabId, null, 'forward');
    }
  } else if (window.history && window.history.length > 1) {
    window.history.forward();
  }
}

function updateNavigationButtons() {
  const backBtn = document.getElementById('bottomNavBackBtn');
  const forwardBtn = document.getElementById('bottomNavForwardBtn');
  const homeBtn = document.getElementById('bottomNavHomeBtn');
  const tasksBtn = document.getElementById('bottomNavTasksBtn');
  const paisaBtn = document.getElementById('bottomNavPaisaBtn');
  const historyBtn = document.getElementById('bottomNavHistoryBtn');

  const homeTabTarget = isMobileScreen() ? 'newhome' : 'home';
  if (backBtn) {
    const hasBack = tabNavigationHistory.length > 0 || (currentActiveTabId && currentActiveTabId !== homeTabTarget && currentActiveTabId !== 'home' && currentActiveTabId !== 'newhome');
    backBtn.disabled = !hasBack;
    backBtn.classList.toggle('disabled', !hasBack);
  }

  if (forwardBtn) {
    const hasForward = tabForwardHistory.length > 0;
    forwardBtn.disabled = !hasForward;
    forwardBtn.classList.toggle('disabled', !hasForward);
  }

  if (homeBtn) {
    homeBtn.classList.toggle('active', currentActiveTabId === 'home' || currentActiveTabId === 'newhome');
  }
  if (tasksBtn) {
    tasksBtn.classList.toggle('active', currentActiveTabId === 'todo');
  }
  if (paisaBtn) {
    paisaBtn.classList.toggle('active', currentActiveTabId === 'paisa');
  }
  if (historyBtn) {
    historyBtn.classList.toggle('active', currentActiveTabId === 'causelist' || currentActiveTabId === 'upcoming');
  }

  // Synchronize active state on sidebar links
  try {
    document.querySelectorAll('.sidebar a, .sidenav a').forEach(link => {
      const onclickAttr = link.getAttribute('onclick') || '';
      const match = onclickAttr.match(/showTab\(['"]([^'"]+)['"]/);
      if (match) {
        const targetId = match[1];
        link.classList.toggle('active', targetId === currentActiveTabId);
      }
    });
  } catch (e) {}

  // Synchronize zero-state on badges for collapsed mode
  syncSidebarBadgeZeroState();
}

// ==============================================================================
// ADVOCATE BLACK & WHITE THEME - CONTROLLER & TOGGLE SYSTEM
// ==============================================================================
function updateThemeToggleUI(isDark) {
  const label = document.getElementById('themeToggleLabel');
  const icon = document.getElementById('themeModeIcon');
  if (label) {
    label.textContent = isDark ? 'Dark Mode' : 'Light Mode';
  }
  if (icon) {
    icon.setAttribute('icon', isDark ? 'lucide:moon' : 'lucide:sun');
  }
}

function applyCaseBookTheme(isDark) {
  try {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.add('theme-midnight');
      root.classList.remove('theme-light');
      root.setAttribute('data-theme', 'dark');
      if (document.body) {
        document.body.classList.add('dark', 'theme-midnight');
        document.body.classList.remove('theme-light');
        document.body.setAttribute('data-theme', 'dark');
      }
    } else {
      root.classList.remove('dark');
      root.classList.remove('theme-midnight');
      root.classList.add('theme-light');
      root.setAttribute('data-theme', 'light');
      if (document.body) {
        document.body.classList.remove('dark', 'theme-midnight');
        document.body.classList.add('theme-light');
        document.body.setAttribute('data-theme', 'light');
      }
    }
    localStorage.setItem('casebook-theme', isDark ? 'dark' : 'light');
    updateThemeToggleUI(isDark);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('casebook-theme-changed', { detail: { isDark, theme: isDark ? 'dark' : 'light' } }));
    }
  } catch (err) {
    console.error('Failed to apply theme:', err);
  }
}

function initCaseBookTheme() {
  try {
    const savedTheme = localStorage.getItem('casebook-theme');
    const isDark = savedTheme !== 'light';
    applyCaseBookTheme(isDark);
  } catch (e) {
    console.error('Failed to init theme:', e);
  }
}

function toggleCaseBookTheme(e) {
  if (e && e.preventDefault) e.preventDefault();
  try {
    const isDark = document.documentElement.classList.contains('dark') || document.documentElement.getAttribute('data-theme') === 'dark';
    const newDark = !isDark;
    applyCaseBookTheme(newDark);
    if (typeof showFloatingToast === 'function') {
      showFloatingToast('Switched to ' + (newDark ? 'Dark' : 'Light') + ' Mode', 'info');
    }
  } catch (err) {
    console.error('Theme toggle error:', err);
  }
}

function syncSidebarBadgeZeroState() {
  try {
    document.querySelectorAll('.sidebar a .badge, .sidenav a .badge').forEach(b => {
      const txt = (b.textContent || '').trim();
      if (txt === '0' || txt === '') {
        b.setAttribute('data-zero', 'true');
      } else {
        b.removeAttribute('data-zero');
      }
    });
  } catch (e) {}
}

function initSidebarBadgeObserver() {
  syncSidebarBadgeZeroState();
  try {
    const sidebar = document.querySelector('.sidebar') || document.querySelector('.sidenav');
    if (sidebar && window.MutationObserver) {
      const observer = new MutationObserver(() => {
        syncSidebarBadgeZeroState();
      });
      observer.observe(sidebar, { subtree: true, characterData: true, childList: true });
    }
  } catch (e) {}
}

function syncSidebarProfile(name, role) {
  try {
    const profileNameEl = document.getElementById('sidebarProfileName');
    const profileRoleEl = document.getElementById('sidebarProfileRole');
    const avatarInitialEl = document.getElementById('sidebarAvatarInitial');

    let displayName = name;
    if (!displayName) {
      if (typeof safeStorage !== 'undefined') {
        displayName = safeStorage.get('cmAdvocateName') || safeStorage.get('cmAdminUser');
      }
      if (!displayName && window.localStorage) {
        displayName = localStorage.getItem('cmAdvocateName') || localStorage.getItem('cmAdminUser');
      }
      if (!displayName && typeof getActiveAdminUsername === 'function') {
        displayName = getActiveAdminUsername();
      }
    }
    if (!displayName || displayName === 'admin' || displayName === 'AtulMishra') {
      displayName = 'Atul Kumar Mishra';
    }

    let displayRole = role;
    if (!displayRole) {
      if (typeof safeStorage !== 'undefined') {
        displayRole = safeStorage.get('cmAdvocateRole');
      }
      if (!displayRole && window.localStorage) {
        displayRole = localStorage.getItem('cmAdvocateRole');
      }
    }
    if (!displayRole) {
      displayRole = 'Advocate & Developer';
    }

    if (profileNameEl) profileNameEl.textContent = displayName;
    if (profileRoleEl) profileRoleEl.textContent = displayRole;
    if (avatarInitialEl && displayName) {
      avatarInitialEl.textContent = displayName.trim().charAt(0).toUpperCase() || 'A';
    }
  } catch (e) {
    console.warn('syncSidebarProfile error:', e);
  }
}

function initSidebarNavTooltips() {
  // Retired in favor of unified utils/tooltipController.js (prevents duplicate tooltips)
  const legacyTip = document.getElementById('sidebarNavFloatingTooltip');
  if (legacyTip && legacyTip.parentNode) {
    legacyTip.parentNode.removeChild(legacyTip);
  }
}

window.syncSidebarProfile = syncSidebarProfile;
window.initSidebarNavTooltips = initSidebarNavTooltips;
window.toggleCaseBookTheme = toggleCaseBookTheme;
window.applyCaseBookTheme = applyCaseBookTheme;
window.toggleAppTheme = toggleCaseBookTheme;
window.initCaseBookTheme = initCaseBookTheme;
window.syncSidebarBadgeZeroState = syncSidebarBadgeZeroState;

// Initialize theme UI, profile sync & badge observers immediately if DOM already loaded or on ready
if (document.readyState !== 'loading') {
  initCaseBookTheme();
  initSidebarBadgeObserver();
  syncSidebarProfile();
  initSidebarNavTooltips();
  initSupabaseSettingsUI();
} else {
  document.addEventListener('DOMContentLoaded', () => {
    initCaseBookTheme();
    initSidebarBadgeObserver();
    syncSidebarProfile();
    initSidebarNavTooltips();
    initSupabaseSettingsUI();
  });
}

var lastSidebarToggleTime = 0;
function toggleMobileSidebar(ev) {
  if (ev && ev.preventDefault) ev.preventDefault();
  const now = Date.now();
  if (now - lastSidebarToggleTime < 250) return;
  lastSidebarToggleTime = now;

  const sidebar = document.querySelector('.sidebar') || document.querySelector('.sidenav');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  if (!sidebar) return;

  if (window.innerWidth <= 1024) {
    const isOpen = sidebar.classList.toggle('mobile-open');
    sidebar.classList.toggle('open', isOpen);
    if (sidebarOverlay) sidebarOverlay.classList.toggle('active', isOpen);
    document.body.classList.toggle('mobile-drawer-open', isOpen);
  } else {
    const isCollapsed = document.body.classList.toggle('sidebar-collapsed');
    try {
      localStorage.setItem('cms_sidebar_collapsed', isCollapsed ? '1' : '0');
    } catch (e) {}
    if (typeof syncSidebarBadgeZeroState === 'function') {
      syncSidebarBadgeZeroState();
    }
  }
}
window.toggleMobileSidebar = toggleMobileSidebar;
window.handleSidebarToggle = toggleMobileSidebar;

if (typeof getOpenModalInfo !== 'undefined') window.getOpenModalInfo = getOpenModalInfo;
if (typeof isMobileSidebarOpen !== 'undefined') window.isMobileSidebarOpen = isMobileSidebarOpen;
if (typeof closeMobileSidebarDrawer !== 'undefined') window.closeMobileSidebarDrawer = closeMobileSidebarDrawer;
if (typeof handlePopStateNavigation !== 'undefined') window.handlePopStateNavigation = handlePopStateNavigation;
if (typeof setupMobileBackAndHistory !== 'undefined') window.setupMobileBackAndHistory = setupMobileBackAndHistory;
if (typeof goPreviousTab !== 'undefined') window.goPreviousTab = goPreviousTab;
if (typeof goForwardTab !== 'undefined') window.goForwardTab = goForwardTab;
if (typeof updateNavigationButtons !== 'undefined') window.updateNavigationButtons = updateNavigationButtons;

function toggleCollapse(contentId, chevronId) {
  const content = document.getElementById(contentId);
  const chevron = document.getElementById(chevronId);
  if (content) content.classList.toggle('open');
  if (chevron) chevron.classList.toggle('open');
}
if (typeof toggleCollapse !== 'undefined') window.toggleCollapse = toggleCollapse;

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    if (btn) {
      btn.classList.add('text-teal-400');
      btn.classList.remove('text-slate-500');
    }
  } else {
    input.type = 'password';
    if (btn) {
      btn.classList.remove('text-teal-400');
      btn.classList.add('text-slate-500');
    }
  }
}
if (typeof togglePasswordVisibility !== 'undefined') window.togglePasswordVisibility = togglePasswordVisibility;

function handleChangeCredentials(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  const currentPassInput = document.getElementById('currentPassword');
  const newUsernameInput = document.getElementById('newUsername');
  const newPassInput = document.getElementById('newPassword');
  const confirmPassInput = document.getElementById('confirmNewPassword');
  const statusMsg = document.getElementById('settingsStatus');

  const currentPass = currentPassInput ? currentPassInput.value.trim() : '';
  const newUsername = newUsernameInput ? newUsernameInput.value.trim() : '';
  const newPass = newPassInput ? newPassInput.value.trim() : '';
  const confirmPass = confirmPassInput ? confirmPassInput.value.trim() : '';

  // Verify current password via cryptographic hash
  const activeSalt = getActiveAdminSalt();
  const activeHash = getActiveAdminPassHash();
  const inputHash = hashPassword(currentPass, activeSalt);

  // Check against active credentials or master default
  const defaultHash = hashPassword(currentPass, DEFAULT_ADMIN_SALT);
  const isMatch = timingSafeEqual(inputHash, activeHash) || timingSafeEqual(defaultHash, DEFAULT_ADMIN_HASH);

  if (!isMatch) {
    if (statusMsg) {
      statusMsg.textContent = '❌ Current password is incorrect.';
      statusMsg.className = 'status-msg is-error';
    }
    return false;
  }

  if (!newUsername || newUsername.length < 3) {
    if (statusMsg) {
      statusMsg.textContent = '❌ Username must be at least 3 characters long.';
      statusMsg.className = 'status-msg is-error';
    }
    return false;
  }

  // Strong password policy: at least 8 characters, containing both letters and numbers
  if (newPass.length < 8 || !/[a-zA-Z]/.test(newPass) || !/[0-9]/.test(newPass)) {
    if (statusMsg) {
      statusMsg.textContent = '❌ New password must be at least 8 characters long and contain both letters and numbers.';
      statusMsg.className = 'status-msg is-error';
    }
    return false;
  }

  if (newPass !== confirmPass) {
    if (statusMsg) {
      statusMsg.textContent = '❌ New password and confirmation do not match.';
      statusMsg.className = 'status-msg is-error';
    }
    return false;
  }

  // Generate fresh random salt and cryptographic hash
  const newSalt = generateSecureSalt(16);
  const newHash = hashPassword(newPass, newSalt);

  // Save new hashed credentials (never store plaintext)
  safeStorage.set('cmAdminUser', newUsername, true);
  safeStorage.set('cmAdminSalt', newSalt, true);
  safeStorage.set('cmAdminPassHash', newHash, true);
  safeStorage.remove('cmAdminPass'); // Purge legacy plaintext password

  // Refresh active session token
  createAdminSession(newUsername, true);

  if (typeof syncSidebarProfile === 'function') {
    syncSidebarProfile(newUsername);
  }

  if (statusMsg) {
    statusMsg.textContent = `✅ Credentials updated securely! Next login username: "${newUsername}".`;
    statusMsg.className = 'status-msg is-success';
  }

  const activeUserEl = document.getElementById('currentAdminUsername');
  if (activeUserEl) activeUserEl.value = newUsername;

  if (currentPassInput) currentPassInput.value = '';
  if (newPassInput) newPassInput.value = '';
  if (confirmPassInput) confirmPassInput.value = '';

  alert(`Admin credentials updated successfully!\nNew Username: ${newUsername}`);
  return false;
}
if (typeof handleChangeCredentials !== 'undefined') window.handleChangeCredentials = handleChangeCredentials;

// ==============================================================================
// Cloud Database Settings UI (Supabase LocalStorage Config)
// ==============================================================================
var isConnected = false;

function setBtnLoading(btnId, spinnerId, iconId, isLoading) {
  const btn = document.getElementById(btnId);
  const spinner = document.getElementById(spinnerId);
  const icon = document.getElementById(iconId);
  if (btn) {
    btn.disabled = isLoading;
    if (isLoading) {
      btn.classList.add('opacity-75', 'cursor-wait');
    } else {
      btn.classList.remove('opacity-75', 'cursor-wait');
    }
  }
  if (spinner) {
    if (isLoading) spinner.classList.remove('hidden');
    else spinner.classList.add('hidden');
  }
  if (icon) {
    if (isLoading) icon.classList.add('hidden');
    else icon.classList.remove('hidden');
  }
}

function updateSupabaseUIState(connected) {
  isConnected = !!connected;

  if (typeof updateSupabaseStatusIndicator === 'function') {
    updateSupabaseStatusIndicator(isConnected);
  }

  const badge = document.getElementById('supabaseConnBadge');
  const dot = document.getElementById('statusDot');
  const text = document.getElementById('statusText');
  const disconnectBtn = document.getElementById('disconnectBtn');
  const connectBtnText = document.getElementById('connectBtnText');

  if (isConnected) {
    if (badge) {
      badge.classList.remove('border-slate-700/50', 'bg-slate-900', 'border-rose-500/30', 'bg-rose-500/10');
      badge.classList.add('border-emerald-500/30', 'bg-emerald-500/10');
    }
    if (dot) {
      dot.classList.remove('bg-rose-500', 'animate-pulse');
      dot.classList.add('bg-emerald-500');
    }
    if (text) {
      text.textContent = 'Connected';
      text.classList.remove('text-slate-300', 'text-rose-400');
      text.classList.add('text-emerald-400');
    }
    if (connectBtnText) {
      connectBtnText.textContent = 'Connected';
    }
    if (disconnectBtn) {
      disconnectBtn.classList.remove('hidden');
      disconnectBtn.classList.add('flex');
    }
  } else {
    if (badge) {
      badge.classList.remove('border-emerald-500/30', 'bg-emerald-500/10');
      badge.classList.add('border-slate-700/50', 'bg-slate-900');
    }
    if (dot) {
      dot.classList.remove('bg-emerald-500');
      dot.classList.add('bg-rose-500', 'animate-pulse');
    }
    if (text) {
      text.textContent = 'Not Configured';
      text.classList.remove('text-emerald-400');
      text.classList.add('text-slate-300');
    }
    if (connectBtnText) {
      connectBtnText.textContent = 'Save & Connect';
    }
    if (disconnectBtn) {
      disconnectBtn.classList.remove('flex');
      disconnectBtn.classList.add('hidden');
    }
  }
}

function initSupabaseSettingsUI() {
  const urlInput = document.getElementById('supabaseProjectUrlInput');
  const keyInput = document.getElementById('supabaseAnonKeyInput');
  const statusMsg = document.getElementById('supabaseConfigStatus');

  if (statusMsg) statusMsg.textContent = '';

  const cfg = typeof window.getStoredSupabaseConfig === 'function'
    ? window.getStoredSupabaseConfig()
    : { url: localStorage.getItem('CASEBOOK_SUPABASE_URL') || '', key: localStorage.getItem('CASEBOOK_SUPABASE_KEY') || '' };

  if (urlInput && !urlInput.value) urlInput.value = cfg.url;
  if (keyInput && !keyInput.value) keyInput.value = cfg.key;

  if (cfg.url && cfg.key) {
    updateSupabaseUIState(true);
    // CRITICAL FIX: Ensure the Supabase client is initialized with saved config
    if (typeof window.ensureSupabaseClient === 'function') {
      window.ensureSupabaseClient();
    }
    // Also call the local storage save to ensure config is properly registered
    if (typeof window.saveSupabaseConfig === 'function') {
      window.saveSupabaseConfig(cfg.url, cfg.key);
    }
  } else {
    updateSupabaseUIState(false);
  }
}

async function handleSaveSupabaseConfig(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }
  const urlInput = document.getElementById('supabaseProjectUrlInput');
  const keyInput = document.getElementById('supabaseAnonKeyInput');
  const statusMsg = document.getElementById('supabaseConfigStatus');

  const url = urlInput ? urlInput.value.trim() : '';
  const key = keyInput ? keyInput.value.trim() : '';

  if (!url || !key) {
    if (statusMsg) {
      statusMsg.textContent = '❌ Please enter both Project URL and Anon API Key.';
      statusMsg.className = 'status-msg is-error';
    }
    return false;
  }

  if (!url.startsWith('https://') || !url.includes('.supabase.co')) {
    if (statusMsg) {
      statusMsg.textContent = '❌ Invalid Supabase URL format. Expected: https://your-project.supabase.co';
      statusMsg.className = 'status-msg is-error';
    }
    return false;
  }

  if (typeof window.saveSupabaseConfig === 'function') {
    window.saveSupabaseConfig(url, key);
  } else {
    localStorage.setItem('CASEBOOK_SUPABASE_URL', url);
    localStorage.setItem('CASEBOOK_SUPABASE_KEY', key);
  }

  setBtnLoading('connectBtn', 'loadingSpinner', 'connectIcon', true);
  if (statusMsg) {
    statusMsg.textContent = '⏳ Credentials saved locally! Testing connection...';
    statusMsg.className = 'status-msg is-info';
  }

  try {
    await handleTestSupabaseConfig();
  } finally {
    setBtnLoading('connectBtn', 'loadingSpinner', 'connectIcon', false);
  }
  return false;
}

function handleClearSupabaseConfig() {
  if (!confirm('Are you sure you want to disconnect Supabase and clear saved credentials from this browser?')) {
    return;
  }
  if (typeof window.clearSupabaseConfig === 'function') {
    window.clearSupabaseConfig();
  } else {
    localStorage.removeItem('CASEBOOK_SUPABASE_URL');
    localStorage.removeItem('CASEBOOK_SUPABASE_KEY');
    localStorage.removeItem('CASEBOOK_SUPABASE_CLIENT');
  }

  const urlInput = document.getElementById('supabaseProjectUrlInput');
  const keyInput = document.getElementById('supabaseAnonKeyInput');
  const statusMsg = document.getElementById('supabaseConfigStatus');

  if (urlInput) urlInput.value = '';
  if (keyInput) keyInput.value = '';

  updateSupabaseUIState(false);

  if (statusMsg) {
    statusMsg.textContent = 'ℹ️ Credentials cleared from this browser. App running in local offline mode.';
    statusMsg.className = 'status-msg is-muted';
  }
  if (typeof showToastNotification === 'function') {
    showToastNotification('Supabase disconnected from this device.', 'info');
  }
}

async function handleTestSupabaseConfig() {
  const statusMsg = document.getElementById('supabaseConfigStatus');
  const urlInput = document.getElementById('supabaseProjectUrlInput');
  const keyInput = document.getElementById('supabaseAnonKeyInput');
  const testBtnText = document.getElementById('testBtnText');

  // Get config from inputs OR stored config
  let url = '';
  let key = '';

  // First try to get from inputs if they have values
  if (urlInput && urlInput.value.trim()) url = urlInput.value.trim();
  if (keyInput && keyInput.value.trim()) key = keyInput.value.trim();

  // If inputs are empty, get from stored config
  if (!url || !key) {
    if (typeof window.getStoredSupabaseConfig === 'function') {
      const stored = window.getStoredSupabaseConfig();
      url = url || stored.url;
      key = key || stored.key;
    } else {
      // Fallback to localStorage
      url = url || localStorage.getItem('CASEBOOK_SUPABASE_URL') || '';
      key = key || localStorage.getItem('CASEBOOK_SUPABASE_KEY') || '';
    }
  }

  if (!url || !key) {
    if (statusMsg) {
      statusMsg.textContent = '❌ Please enter both Project URL and Anon API Key first.';
      statusMsg.className = 'status-msg is-error';
    }
    updateSupabaseUIState(false);
    return;
  }

  // Save the configuration to localStorage so client initializes immediately
  if (typeof window.saveSupabaseConfig === 'function') {
    window.saveSupabaseConfig(url, key);
  } else {
    localStorage.setItem('CASEBOOK_SUPABASE_URL', url);
    localStorage.setItem('CASEBOOK_SUPABASE_KEY', key);
  }

  // CRITICAL FIX: Ensure Supabase client is properly created and stored
  const createFn = (typeof window !== 'undefined' && window.supabase?.createClient) || (typeof supabase !== 'undefined' ? supabase.createClient : null);

  if (!createFn) {
    if (statusMsg) {
      statusMsg.textContent = '⚠️ Supabase SDK library is still loading. Please check your internet connection or refresh.';
      statusMsg.className = 'status-msg is-warning';
    }
    return;
  }

  // Create and store the client in both places for persistence
  const client = createFn(url, key);
  window.supabaseClient = client;
  supabaseClient = client;  // Global reference in this module

  // CRITICAL: Also store it in localStorage for reload persistence
  localStorage.setItem('CASEBOOK_SUPABASE_CLIENT', JSON.stringify({ url, key }));

  setBtnLoading('testBtn', 'testSpinner', 'testIcon', true);
  if (testBtnText) testBtnText.textContent = 'Testing...';

  if (statusMsg) {
    statusMsg.textContent = '⏳ Testing connection to Supabase cloud...';
    statusMsg.className = 'status-msg is-info';
  }

  try {
    const { data, error } = await client.from('cases').select('count', { count: 'exact', head: true });
    if (error && error.code !== 'PGRST116') {
      throw error;
    }
    if (statusMsg) {
      statusMsg.textContent = '✅ Connected successfully to Supabase cloud!';
      statusMsg.className = 'status-msg is-success';
    }
    updateSupabaseUIState(true);
    if (typeof showToastNotification === 'function') {
      showToastNotification('Supabase cloud connection verified successfully!', 'success');
    }
    if (typeof fetchAllDataFromSupabase === 'function') {
      fetchAllDataFromSupabase();
    }
  } catch (err) {
    console.warn('Supabase test connection failed:', err);
    if (statusMsg) {
      statusMsg.textContent = '⚠️ Saved, but cloud connection test failed: ' + (err.message || 'Check URL/Key or network');
      statusMsg.className = 'status-msg is-warning';
    }
    const badge = document.getElementById('supabaseConnBadge');
    const text = document.getElementById('statusText');
    if (text) text.textContent = 'Connection Error';
    if (badge) {
      badge.classList.remove('border-emerald-500/30', 'bg-emerald-500/10');
      badge.classList.add('border-amber-500/30', 'bg-amber-500/10');
    }
  } finally {
    setBtnLoading('testBtn', 'testSpinner', 'testIcon', false);
    if (testBtnText) testBtnText.textContent = 'Test Connection';
  }
}

window.initSupabaseSettingsUI = initSupabaseSettingsUI;
window.handleSaveSupabaseConfig = handleSaveSupabaseConfig;
window.handleClearSupabaseConfig = handleClearSupabaseConfig;
window.handleTestSupabaseConfig = handleTestSupabaseConfig;
window.updateSupabaseUIState = updateSupabaseUIState;

/* ==============================================================================
   Topnav Live Database Search with Categorized Results (Cases, Clients, Courts)
   ============================================================================== */
var topnavSearchActiveIndex = -1;
var currentTopnavResults = [];

const TOPNAV_ICONS = {
  case: `<svg class="lucide lucide-file-text" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
  client: `<svg class="lucide lucide-user" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  court: `<svg class="lucide lucide-landmark" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
  action: `<svg class="lucide lucide-compass" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  recent: `<svg class="lucide lucide-history" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>`
};

const TOPNAV_CATEGORY_LABELS = {
  action: 'Quick Navigation',
  recent: 'Recent Searches & Matters',
  case: 'Cases',
  client: 'Clients',
  court: 'Courts'
};

function recordTopnavRecentSearch(item) {
  if (!item || !item.title) return;
  try {
    const raw = localStorage.getItem('casebook_recent_searches');
    let recents = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(recents)) recents = [];
    recents = recents.filter(r => r.title !== item.title);
    recents.unshift({
      id: item.id || ('recent_' + Date.now()),
      type: item.type || 'case',
      title: item.title,
      subtitle: item.subtitle,
      status: item.status,
      statusType: item.statusType,
      caseNumber: item.caseNumber,
      clientName: item.clientName,
      courtName: item.courtName,
      caseObj: item.caseObj
    });
    if (recents.length > 5) recents = recents.slice(0, 5);
    localStorage.setItem('casebook_recent_searches', JSON.stringify(recents));
  } catch (err) {}
}

function renderTopnavZeroQueryState() {
  const dropdown = document.getElementById('resultsDropdown');
  if (!dropdown) return;

  const quickActions = [
    {
      id: 'quick_causelist',
      type: 'action',
      title: "Today's Cause List",
      subtitle: "Daily court appearance board & daily schedule",
      status: "Daily Board",
      statusType: "active",
      tab: "causelist"
    },
    {
      id: 'quick_upcoming',
      type: 'action',
      title: "Upcoming 7-Day Hearings",
      subtitle: "Docket horizon for next 7 calendar days",
      status: "Upcoming",
      statusType: "pending",
      tab: "upcoming"
    },
    {
      id: 'quick_undated',
      type: 'action',
      title: "Undated Matters",
      subtitle: "Unlisted cases awaiting next hearing date",
      status: "Undated",
      statusType: "undated",
      tab: "undated"
    },
    {
      id: 'quick_all',
      type: 'action',
      title: "All Cases Master Register",
      subtitle: "Universal searchable case registry & filters",
      status: "Registry",
      statusType: "active",
      tab: "all"
    }
  ];

  // Retrieve Recent Items or fallback to first 3 cases
  let recents = [];
  try {
    const raw = localStorage.getItem('casebook_recent_searches');
    if (raw) recents = JSON.parse(raw);
  } catch (err) {}

  if (!Array.isArray(recents) || recents.length === 0) {
    const allRecords = (typeof allCaseRecords !== 'undefined' && Array.isArray(allCaseRecords)) ? allCaseRecords : [];
    recents = allRecords.slice(0, 3).map(c => {
      const { caseNumber, caseName, courtName, isDisposed, isUndated } = getCaseCardDisplayData(c);
      const statusText = isDisposed ? 'Disposed' : (isUndated ? 'Undated' : 'Pending');
      const statusType = isDisposed ? 'active' : (isUndated ? 'undated' : 'pending');
      return {
        id: c.id || caseNumber,
        type: 'case',
        title: caseNumber,
        subtitle: `${caseName} • ${courtName}`,
        status: statusText,
        statusType: statusType,
        caseNumber: caseNumber,
        caseObj: c
      };
    });
  }

  const items = [...quickActions, ...recents];
  currentTopnavResults = items;
  topnavSearchActiveIndex = -1;

  let html = '';
  let globalIndex = 0;

  // Render Quick Actions
  html += `
    <div class="results-category">
      <span class="results-category-label">Quick Navigation</span>
      <span class="results-category-badge">${quickActions.length}</span>
    </div>
  `;
  quickActions.forEach(item => {
    html += `
      <div class="result-item" data-index="${globalIndex}" onclick="selectTopnavResult(${globalIndex})">
        <div class="result-icon ${item.type}">${TOPNAV_ICONS[item.type] || TOPNAV_ICONS.action}</div>
        <div class="result-content">
          <div class="result-title">${escapeHtml(item.title)}</div>
          <div class="result-subtitle">${escapeHtml(item.subtitle)}</div>
        </div>
        <span class="result-meta ${item.statusType || ''}">${escapeHtml(item.status)}</span>
      </div>
    `;
    globalIndex++;
  });

  // Render Recents if any
  if (recents.length > 0) {
    html += `
      <div class="results-category">
        <span class="results-category-label">Recent Searches & Cases</span>
        <span class="results-category-badge">${recents.length}</span>
      </div>
    `;
    recents.forEach(item => {
      const iconKey = item.type || 'recent';
      html += `
        <div class="result-item" data-index="${globalIndex}" onclick="selectTopnavResult(${globalIndex})">
          <div class="result-icon ${item.type || 'recent'}">${TOPNAV_ICONS[iconKey] || TOPNAV_ICONS.recent}</div>
          <div class="result-content">
            <div class="result-title">${escapeHtml(item.title)}</div>
            <div class="result-subtitle">${escapeHtml(item.subtitle)}</div>
          </div>
          <span class="result-meta ${item.statusType || ''}">${escapeHtml(item.status || '')}</span>
        </div>
      `;
      globalIndex++;
    });
  }

  html += `
    <div class="results-footer">
      <div class="footer-shortcuts">
        <span class="footer-kbd-hint"><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
        <span class="footer-kbd-hint"><kbd>↵</kbd> Open</span>
        <span class="footer-kbd-hint"><kbd>Esc</kbd> Close</span>
      </div>
      <span class="footer-kbd-hint">Type to search database</span>
    </div>
  `;

  dropdown.innerHTML = html;
  openTopnavDropdown();
}

function highlightSearchMatch(text, query) {
  if (!text) return '';
  const str = String(text);
  if (!query) return escapeHtml(str);
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  const parts = str.split(regex);
  return parts.map(part => {
    if (part.toLowerCase() === query.toLowerCase()) {
      return `<mark>${escapeHtml(part)}</mark>`;
    }
    return escapeHtml(part);
  }).join('');
}

function openTopnavDropdown() {
  const dropdown = document.getElementById('resultsDropdown');
  const container = document.getElementById('searchContainer');
  if (dropdown) dropdown.classList.add('open');
  if (container) container.classList.add('has-dropdown-open');
}

function closeTopnavDropdown() {
  const dropdown = document.getElementById('resultsDropdown');
  const container = document.getElementById('searchContainer');
  if (dropdown) dropdown.classList.remove('open');
  if (container) container.classList.remove('has-dropdown-open');
  topnavSearchActiveIndex = -1;
  document.querySelectorAll('#resultsDropdown .result-item').forEach(el => el.classList.remove('active'));
}

function handleTopnavSearchDismiss(e) {
  if (e) e.stopPropagation();
  const input = document.getElementById('searchInput');
  if (input && input.value.trim().length > 0) {
    input.value = '';
    input.focus();
    renderTopnavZeroQueryState();
  } else {
    toggleTopnavSearch(false);
  }
}

function performTopnavDatabaseSearch(query) {
  const dropdown = document.getElementById('resultsDropdown');
  if (!dropdown) return;

  const q = (query || '').trim().toLowerCase();
  if (!q) {
    renderTopnavZeroQueryState();
    return;
  }

  const allRecords = (typeof allCaseRecords !== 'undefined' && Array.isArray(allCaseRecords)) ? allCaseRecords : [];

  // 1. Cases Matching
  const caseMatches = allRecords.filter(c => {
    const caseNo = (c.caseNo || c.criminalCaseNumber || '').toLowerCase();
    const caseName = (c.caseName || '').toLowerCase();
    const party1 = (c.plaintiff || c.petitioner || c.applicant || c.victimName || '').toLowerCase();
    const party2 = (c.defendant || c.respondent || c.oppositeParty || c.accusedName || '').toLowerCase();
    const court = (c.courtName || c.criminalCourtName || '').toLowerCase();
    const type = (c.caseType || '').toLowerCase();
    const matter = (c.matterType || c.familyMatterType || c.revenueMatterType || '').toLowerCase();
    const fir = (c.crimeNumber || c.firNumber || '').toLowerCase();
    const sec = (c.crimeSection || '').toLowerCase();

    return caseNo.includes(q) || caseName.includes(q) || party1.includes(q) ||
           party2.includes(q) || court.includes(q) || type.includes(q) ||
           matter.includes(q) || fir.includes(q) || sec.includes(q);
  }).slice(0, 10).map(c => {
    const { caseNumber, caseName, courtName, isDisposed, isUndated } = getCaseCardDisplayData(c);
    const statusText = isDisposed ? 'Disposed' : (isUndated ? 'Undated' : 'Pending');
    const statusType = isDisposed ? 'active' : (isUndated ? 'undated' : 'pending');
    return {
      id: c.id || caseNumber,
      type: 'case',
      title: caseNumber,
      subtitle: `${caseName} • ${courtName}`,
      status: statusText,
      statusType: statusType,
      caseNumber: caseNumber,
      caseObj: c
    };
  });

  // 2. Clients Matching
  const clientMap = new Map();
  allRecords.forEach(c => {
    const name = (c.clientName || c.criminalClientName || c.client || '').trim();
    if (!name || name === '—') return;
    const phone = (c.clientNumber || c.criminalClientNumber || '').trim();
    const key = name.toLowerCase();
    if (!clientMap.has(key)) {
      clientMap.set(key, { name, phone, count: 0, cases: [] });
    }
    const item = clientMap.get(key);
    item.count++;
    item.cases.push(c);
    if (!item.phone && phone) item.phone = phone;
  });

  const clientMatches = Array.from(clientMap.values()).filter(cl => {
    return cl.name.toLowerCase().includes(q) || (cl.phone && cl.phone.includes(q));
  }).slice(0, 5).map(cl => ({
    id: 'client_' + cl.name,
    type: 'client',
    title: cl.name,
    subtitle: `Client • ${cl.phone ? '📞 ' + cl.phone : `${cl.count} Case(s)`}`,
    status: `${cl.count} Case${cl.count > 1 ? 's' : ''}`,
    statusType: 'active',
    clientName: cl.name,
    cases: cl.cases
  }));

  // 3. Courts Matching
  const courtSet = new Set();
  if (typeof courts !== 'undefined' && Array.isArray(courts)) {
    courts.forEach(crt => { if (crt && crt.trim()) courtSet.add(crt.trim()); });
  }
  allRecords.forEach(c => {
    const crt = (c.courtName || c.criminalCourtName || '').trim();
    if (crt && crt !== '—') courtSet.add(crt);
  });

  const courtMatches = Array.from(courtSet).filter(crt => {
    return crt.toLowerCase().includes(q);
  }).slice(0, 5).map(crt => {
    const count = allRecords.filter(c => {
      const cCourt = (c.courtName || c.criminalCourtName || '').trim().toLowerCase();
      return cCourt === crt.toLowerCase();
    }).length;
    return {
      id: 'court_' + crt,
      type: 'court',
      title: crt,
      subtitle: `Court Complex • ${count} Listed Case${count !== 1 ? 's' : ''}`,
      status: `${count} Cases`,
      statusType: 'active',
      courtName: crt
    };
  });

  const allMatches = [...caseMatches, ...clientMatches, ...courtMatches];
  currentTopnavResults = allMatches;
  topnavSearchActiveIndex = -1;

  if (allMatches.length === 0) {
    dropdown.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">
          <svg class="lucide lucide-search-x" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
            <path d="m13.5 8.5-5 5"></path>
            <path d="m8.5 8.5 5 5"></path>
          </svg>
        </div>
        <div class="empty-title">No results found for "${escapeHtml(q)}"</div>
        <div class="empty-desc">Try searching by case number, client, party or court name</div>
      </div>
      <div class="results-footer">
        <div class="footer-shortcuts">
          <span class="footer-kbd-hint"><kbd>Esc</kbd> Close</span>
        </div>
        <span class="footer-kbd-hint">0 matches found</span>
      </div>
    `;
    openTopnavDropdown();
    return;
  }

  // Group by category
  const grouped = {};
  allMatches.forEach(item => {
    if (!grouped[item.type]) grouped[item.type] = [];
    grouped[item.type].push(item);
  });

  let html = '';
  let globalIndex = 0;

  ['case', 'client', 'court'].forEach(type => {
    if (grouped[type] && grouped[type].length > 0) {
      const label = TOPNAV_CATEGORY_LABELS[type] || type;
      const count = grouped[type].length;
      html += `
        <div class="results-category">
          <span class="results-category-label">${label}</span>
          <span class="results-category-badge">${count}</span>
        </div>
      `;
      grouped[type].forEach(item => {
        html += `
          <div class="result-item" data-index="${globalIndex}" onclick="selectTopnavResult(${globalIndex})">
            <div class="result-icon ${item.type}">${TOPNAV_ICONS[item.type] || ''}</div>
            <div class="result-content">
              <div class="result-title">${highlightSearchMatch(item.title, query)}</div>
              <div class="result-subtitle">${highlightSearchMatch(item.subtitle, query)}</div>
            </div>
            <span class="result-meta ${item.statusType || ''}">${escapeHtml(item.status)}</span>
          </div>
        `;
        globalIndex++;
      });
    }
  });

  html += `
    <div class="results-footer">
      <div class="footer-shortcuts">
        <span class="footer-kbd-hint"><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
        <span class="footer-kbd-hint"><kbd>↵</kbd> Select</span>
        <span class="footer-kbd-hint"><kbd>Esc</kbd> Close</span>
      </div>
      <span class="footer-kbd-hint">${allMatches.length} match${allMatches.length === 1 ? '' : 'es'}</span>
    </div>
  `;

  dropdown.innerHTML = html;
  openTopnavDropdown();
}

function selectTopnavResult(index) {
  const item = currentTopnavResults[index];
  if (!item) return;

  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearBtn');
  if (searchInput && item.type !== 'action') searchInput.value = item.title;
  if (clearBtn && item.type !== 'action') clearBtn.classList.add('visible');

  closeTopnavDropdown();

  if (item.type === 'action') {
    if (typeof showTab === 'function') showTab(item.tab);
  } else if (item.type === 'case') {
    recordTopnavRecentSearch(item);
    if (typeof openCaseDetailsFullModal === 'function') {
      openCaseDetailsFullModal(item.caseNumber || item.caseObj);
    } else if (typeof openCaseHistoryModalByNo === 'function') {
      openCaseHistoryModalByNo(item.caseNumber);
    }
  } else if (item.type === 'client') {
    recordTopnavRecentSearch(item);
    if (typeof showTab === 'function') showTab('home');
    const filterInput = document.getElementById('allCasesSearchInput') || document.getElementById('searchCasesInput');
    if (filterInput) {
      filterInput.value = item.clientName;
      filterInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  } else if (item.type === 'court') {
    recordTopnavRecentSearch(item);
    if (typeof showTab === 'function') showTab('home');
    const filterInput = document.getElementById('allCasesSearchInput') || document.getElementById('searchCasesInput');
    if (filterInput) {
      filterInput.value = item.courtName;
      filterInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
}

function updateTopnavActiveItem() {
  const items = document.querySelectorAll('#resultsDropdown .result-item');
  items.forEach(el => el.classList.remove('active'));

  if (topnavSearchActiveIndex >= 0 && items[topnavSearchActiveIndex]) {
    const activeEl = items[topnavSearchActiveIndex];
    activeEl.classList.add('active');
    activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

// Topnav Search Collapsible Controller
function toggleTopnavSearch(open) {
  const container = document.getElementById('searchContainer');
  const input = document.getElementById('searchInput');
  const triggerBtn = document.getElementById('searchTriggerBtn');
  if (!container) return;

  if (open) {
    container.classList.add('expanded');
    setTimeout(() => {
      if (input) {
        input.focus();
        input.select();
        if (input.value.trim()) {
          performTopnavDatabaseSearch(input.value);
        } else {
          renderTopnavZeroQueryState();
        }
      }
    }, 60);
  } else {
    container.classList.remove('expanded');
    closeTopnavDropdown();
    if (triggerBtn) {
      try { triggerBtn.focus(); } catch (err) {}
    }
  }
}

// Global initialization & event listeners
document.addEventListener('DOMContentLoaded', () => {
  const searchWrapper = document.getElementById('searchWrapper');
  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearBtn');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const searchTriggerBtn = document.getElementById('searchTriggerBtn');
  const searchContainer = document.getElementById('searchContainer');

  if (searchTriggerBtn) {
    searchTriggerBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleTopnavSearch(true);
    });
  }

  if (closeSearchBtn) {
    closeSearchBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleTopnavSearch(false);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const val = this.value;
      if (clearBtn) clearBtn.classList.toggle('visible', val.length > 0);
      performTopnavDatabaseSearch(val);
    });

    searchInput.addEventListener('focus', function() {
      if (searchWrapper) searchWrapper.classList.add('focused');
      if (this.value.trim()) {
        performTopnavDatabaseSearch(this.value);
      } else {
        renderTopnavZeroQueryState();
      }
    });

    searchInput.addEventListener('blur', function() {
      if (searchWrapper) searchWrapper.classList.remove('focused');
    });

    searchInput.addEventListener('keydown', function(e) {
      const items = document.querySelectorAll('#resultsDropdown .result-item');
      if (e.key === 'Escape') {
        const dropdown = document.getElementById('resultsDropdown');
        if (dropdown && dropdown.classList.contains('open')) {
          closeTopnavDropdown();
        } else {
          toggleTopnavSearch(false);
        }
        return;
      }

      const dropdown = document.getElementById('resultsDropdown');
      if (!dropdown || !dropdown.classList.contains('open') || items.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        topnavSearchActiveIndex = (topnavSearchActiveIndex + 1) % items.length;
        updateTopnavActiveItem();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        topnavSearchActiveIndex = topnavSearchActiveIndex <= 0 ? items.length - 1 : topnavSearchActiveIndex - 1;
        updateTopnavActiveItem();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (topnavSearchActiveIndex >= 0 && items[topnavSearchActiveIndex]) {
          selectTopnavResult(topnavSearchActiveIndex);
        } else if (items.length > 0) {
          selectTopnavResult(0);
        }
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      clearBtn.classList.remove('visible');
      closeTopnavDropdown();
    });
  }

  // Close dropdown & searchbar on outside click
  document.addEventListener('click', function(e) {
    if (searchContainer && !searchContainer.contains(e.target)) {
      closeTopnavDropdown();
      if (searchContainer.classList.contains('expanded')) {
        const input = document.getElementById('searchInput');
        if (!input || !input.value.trim()) {
          toggleTopnavSearch(false);
        }
      }
    }
  });

  // Global ESC key and Ctrl+K / Cmd+K shortcut
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const dropdown = document.getElementById('resultsDropdown');
      if (dropdown && dropdown.classList.contains('open')) {
        closeTopnavDropdown();
      } else if (searchContainer && searchContainer.classList.contains('expanded')) {
        toggleTopnavSearch(false);
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      toggleTopnavSearch(true);
    }
  });
});

// Backward-compatibility wrappers
function toggleNavCaseSearch(open) {
  toggleTopnavSearch(open);
}
function onNavCaseSearchInput(val) {
  performTopnavDatabaseSearch(val);
}
function selectNavCaseSearchResult(caseNumber) {
  if (typeof openCaseDetailsFullModal === 'function') {
    openCaseDetailsFullModal(caseNumber);
  }
}

if (typeof toggleTopnavSearch !== 'undefined') window.toggleTopnavSearch = toggleTopnavSearch;
if (typeof toggleNavCaseSearch !== 'undefined') window.toggleNavCaseSearch = toggleNavCaseSearch;
if (typeof onNavCaseSearchInput !== 'undefined') window.onNavCaseSearchInput = onNavCaseSearchInput;
if (typeof selectNavCaseSearchResult !== 'undefined') window.selectNavCaseSearchResult = selectNavCaseSearchResult;
if (typeof performTopnavDatabaseSearch !== 'undefined') window.performTopnavDatabaseSearch = performTopnavDatabaseSearch;
if (typeof selectTopnavResult !== 'undefined') window.selectTopnavResult = selectTopnavResult;
if (typeof closeTopnavDropdown !== 'undefined') window.closeTopnavDropdown = closeTopnavDropdown;
if (typeof renderTopnavZeroQueryState !== 'undefined') window.renderTopnavZeroQueryState = renderTopnavZeroQueryState;
if (typeof handleTopnavSearchDismiss !== 'undefined') window.handleTopnavSearchDismiss = handleTopnavSearchDismiss;

if (typeof window !== 'undefined') {
  try {
    Object.defineProperty(window, 'allCaseRecords', {
      get() { return typeof allCaseRecords !== 'undefined' ? allCaseRecords : (window._allCaseRecords || []); },
      set(v) { if (typeof allCaseRecords !== 'undefined') allCaseRecords = v; window._allCaseRecords = v; },
      configurable: true
    });
  } catch (e) {
    try { window.allCaseRecords = allCaseRecords; } catch (err) {}
  }
  try {
    Object.defineProperty(window, 'allHearingRecords', {
      get() { return typeof allHearingRecords !== 'undefined' ? allHearingRecords : (window._allHearingRecords || []); },
      set(v) { if (typeof allHearingRecords !== 'undefined') allHearingRecords = v; window._allHearingRecords = v; },
      configurable: true
    });
  } catch (e) {
    try { window.allHearingRecords = allHearingRecords; } catch (err) {}
  }
}

var currentGuestSelectedCase = null;

function renderGuestCaseDetails(caseObj) {
  const emptyBox = document.getElementById('guestCaseDetailsEmpty');
  const contentBox = document.getElementById('guestCaseDetailsContent');
  const badge = document.getElementById('guestCaseTypeBadge');

  if (!caseObj) {
    currentGuestSelectedCase = null;
    if (emptyBox) emptyBox.classList.remove('hidden');
    if (contentBox) contentBox.classList.add('hidden');
    if (badge) {
      badge.textContent = 'Select a Case';
      badge.className = 'case-badge';
    }
    return;
  }

  currentGuestSelectedCase = caseObj;

  if (emptyBox) emptyBox.classList.add('hidden');
  if (contentBox) contentBox.classList.remove('hidden');

  const caseType = (caseObj.caseType || 'civil').toLowerCase();
  if (badge) {
    badge.textContent = caseType.toUpperCase();
    badge.className = `case-badge ${caseType}`;
  }

  const setVal = (id, val, fallback = '—') => {
    const el = document.getElementById(id);
    if (el) el.textContent = val || fallback;
  };

  setVal('gDetailCaseNo', caseObj.caseNo || caseObj.criminalCaseNumber);
  setVal('gDetailCaseYear', caseObj.caseYear || caseObj.crimeYear || '2026');
  setVal('gDetailCaseType', (caseObj.caseType || 'Civil').toUpperCase());
  setVal('gDetailCourtName', caseObj.courtName || caseObj.criminalCourtName);
  setVal('gDetailFilingDate', formatDateDMY(caseObj.filingDate || caseObj.crimeFilingDate));
  setVal('gDetailNextHearing', formatDateDMY(caseObj.nextHearing));
  setVal('gDetailCaseName', caseObj.caseName || (caseObj.plaintiff ? `${caseObj.plaintiff} vs ${caseObj.defendant}` : `${caseObj.victimName} vs ${caseObj.accusedName}`));
  setVal('gDetailClient', caseObj.clientName || caseObj.criminalClientName || caseObj.client);

  const gDocEl = document.getElementById('gDetailDocLink');
  if (gDocEl) {
    const cleanDocUrl = safeUrl(caseObj.docLink);
    if (cleanDocUrl) {
      gDocEl.innerHTML = `<a href="${cleanDocUrl}" target="_blank" rel="noopener noreferrer" class="doc-link-pill">🔗 Open Document / Order Sheet ↗</a>`;
    } else {
      gDocEl.textContent = '—';
    }
  }

  const guestPrintBtn = document.getElementById('guestDetailPrintBtn');
  if (guestPrintBtn) {
    guestPrintBtn.onclick = () => {
      printCurrentGuestCaseDossier();
    };
  }
}

function renderGuestTable(searchText = '') {
  const tbody = document.querySelector('#guestCasesTable tbody');
  if (!tbody) return;

  const query = searchText.trim().toLowerCase();

  // Client Privacy Protection: Do not list all clients' records to public viewers by default
  if (!query) {
    tbody.innerHTML = '<tr><td colspan="6" class="no-results">🔒 <strong>Private Client Portal:</strong> Please enter your <strong>Case Number</strong> or <strong>Mobile Number</strong> above to securely view your hearing schedule.</td></tr>';
    renderGuestCaseDetails(null);
    return;
  }

  const filtered = allCaseRecords.filter((item) => {
    const haystack = [
      item.caseNo,
      item.criminalCaseNumber,
      item.clientNumber,
      item.criminalClientNumber,
      item.caseName,
      item.clientName,
      item.criminalClientName,
      item.plaintiff,
      item.defendant,
      item.victimName,
      item.accusedName,
      item.courtName,
      item.partyName,
      item.remark
    ].filter(Boolean).join(' ').toLowerCase();
    return haystack.includes(query);
  });

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="no-results">❌ No case found matching "<strong>${escapeHtml(searchText.trim())}</strong>". Please verify your Case Number or Mobile Number.</td></tr>`;
    renderGuestCaseDetails(null);
    return;
  }

  tbody.innerHTML = '';
  filtered.forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.className = `clickable-row ${index === 0 ? 'selected-row' : ''}`;

    const caseNumber = item.caseNo || item.criminalCaseNumber || '—';
    const caseName = item.caseName || (item.plaintiff ? `${item.plaintiff} vs ${item.defendant}` : (item.victimName ? `${item.victimName} vs ${item.accusedName}` : '—'));
    const client = item.clientName || item.criminalClientName || '—';
    const partyName = item.partyName || item.defendant || item.accusedName || item.plaintiff || '—';
    const nextHearing = formatDateDMY(item.nextHearing);

    tr.innerHTML = `
      <td><strong>${escapeHtml(caseNumber)}</strong></td>
      <td>${escapeHtml(caseName)}</td>
      <td>${escapeHtml(client)}</td>
      <td>${escapeHtml(partyName)}</td>
      <td><strong>${escapeHtml(nextHearing)}</strong></td>
      <td class="table-actions-td"><button type="button" class="table-view-btn" title="View Details"><iconify-icon icon="lucide:eye"></iconify-icon><span class="btn-text"> View Details</span></button></td>
    `;

    tr.addEventListener('click', () => {
      tbody.querySelectorAll('tr').forEach(r => r.classList.remove('selected-row'));
      tr.classList.add('selected-row');
      renderGuestCaseDetails(item);
    });

    tbody.appendChild(tr);
  });

  renderGuestCaseDetails(filtered[0]);
}

function populateHearingCaseDropdown(selectedCaseNoToInclude = '') {
  const select = document.getElementById('hearingCaseSelect');
  if (!select) return;

  const currentVal = selectedCaseNoToInclude || select.value || '';

  // Undated pending cases only (disposed excluded, dated excluded)
  const undatedCases = [];
  const datedCases = [];

  allCaseRecords.forEach(c => {
    const isDisposed = (typeof isCaseDisposed === 'function') ? isCaseDisposed(c) : ((c.caseStatus || '').toLowerCase().includes('dispose'));
    const isArchived = (typeof isCaseArchived === 'function')
      ? isCaseArchived(c)
      : (typeof window !== 'undefined' && typeof window.isCaseArchived === 'function'
        ? window.isCaseArchived(c)
        : (Boolean(c.isArchived || c.is_archived) || String(c.caseStatus || c.status || c.case_status || '').toLowerCase().includes('archive')));
    if (isDisposed || isArchived) return;
    const isDated = c.nextHearing && c.nextHearing !== '—' && c.nextHearing !== 'null' && c.nextHearing.trim() !== '';
    if (isDated) {
      datedCases.push(c);
    } else {
      undatedCases.push(c);
    }
  });

  // Sort by case number
  const sortFn = (a, b) => {
    const numA = (a.caseNo || a.criminalCaseNumber || '').toUpperCase();
    const numB = (b.caseNo || b.criminalCaseNumber || '').toUpperCase();
    return numA.localeCompare(numB);
  };
  undatedCases.sort(sortFn);
  datedCases.sort(sortFn);

  // Dropdown shows only cases that need a date forwarded:
  // undated (no date yet) + overdue (next date already passed).
  // Future-dated and disposed cases are excluded.
  const todayISO = toISODate(new Date());
  const overdueCases = datedCases.filter(c => {
    const iso = toISODate(c.nextHearing);
    return iso && iso < todayISO;
  });

  const undatedItems = undatedCases.map(c => {
    const caseNum = c.caseNo || c.criminalCaseNumber || '';
    const caseName = c.caseName || (c.plaintiff ? `${c.plaintiff} vs ${c.defendant}` : (c.victimName ? `${c.victimName} vs ${c.accusedName}` : ''));
    return {
      caseNum,
      caseName,
      displayText: `${caseNum} — ${caseName}`,
      isOverdue: false
    };
  });

  const overdueItems = overdueCases.map(c => {
    const caseNum = c.caseNo || c.criminalCaseNumber || '';
    const caseName = c.caseName || (c.plaintiff ? `${c.plaintiff} vs ${c.defendant}` : (c.victimName ? `${c.victimName} vs ${c.accusedName}` : ''));
    const nextDt = formatDateDMY(c.nextHearing);
    return {
      caseNum,
      caseName,
      nextDt,
      displayText: `${caseNum} — ${caseName} (${nextDt})`,
      isOverdue: true
    };
  });

  let html = `<option value="">-- Choose Case from List (${undatedCases.length} Undated, ${overdueCases.length} Overdue) --</option>`;

  if (undatedItems.length > 0) {
    html += `<optgroup label="Undated Cases (${undatedItems.length})">`;
    undatedItems.forEach(item => {
      html += `<option value="${escapeHtml(item.caseNum)}">${escapeHtml(item.displayText)}</option>`;
    });
    html += `</optgroup>`;
  }

  if (overdueItems.length > 0) {
    html += `<optgroup label="Overdue Cases (${overdueItems.length})">`;
    overdueItems.forEach(item => {
      html += `<option value="${escapeHtml(item.caseNum)}">${escapeHtml(item.displayText)}</option>`;
    });
    html += `</optgroup>`;
  }

  select.innerHTML = html;

  if (currentVal) {
    select.value = currentVal;
  }

  // Update Active Diary status indicator
  const pendingLabel = document.getElementById('hearingPendingCountLabel');
  const statusBtn = document.getElementById('hearingFastBatchBtn');
  if (pendingLabel) {
    const totalPending = undatedCases.length + overdueCases.length;
    if (totalPending > 0) {
      pendingLabel.textContent = `${totalPending} Cases Pending (${undatedCases.length} Undated, ${overdueCases.length} Overdue)`;
      if (statusBtn) statusBtn.classList.remove('is-all-clear');
    } else {
      pendingLabel.textContent = 'All Diary Dates Forwarded';
      if (statusBtn) statusBtn.classList.add('is-all-clear');
    }
  }

  // Render & sync customMadeDropdown1 component
  syncCustomHearingDropdown({
    undatedItems,
    overdueItems,
    selectedCaseNo: currentVal || select.value || ''
  });
}

function syncCustomHearingDropdown(state) {
  const wrap = document.getElementById('hearingCustomDropdownWrap');
  const trigger = document.getElementById('hearingDropdownTrigger');
  const label = document.getElementById('hearingSelectedLabel');
  const menu = document.getElementById('hearingDropdownMenu');
  const searchInput = document.getElementById('hearingDropdownSearch');
  const optionsList = document.getElementById('hearingDropdownOptions');
  const emptyState = document.getElementById('hearingDropdownEmpty');
  const select = document.getElementById('hearingCaseSelect');

  if (!wrap || !trigger || !optionsList) return;

  window.__hearingDropdownStore = {
    undatedItems: state.undatedItems || [],
    overdueItems: state.overdueItems || [],
    selectedCaseNo: state.selectedCaseNo || ''
  };

  const allItems = [...window.__hearingDropdownStore.undatedItems, ...window.__hearingDropdownStore.overdueItems];
  const activeMatch = allItems.find(it => it.caseNum.toLowerCase() === (window.__hearingDropdownStore.selectedCaseNo || '').toLowerCase());

  if (label) {
    label.textContent = activeMatch ? activeMatch.displayText : '-- Choose Case from List --';
    label.title = activeMatch ? activeMatch.displayText : '';
  }

  if (searchInput) {
    const isInitialLoading = typeof window !== 'undefined' && window.__supabaseInitialFetchInFlight && (!Array.isArray(allCaseRecords) || allCaseRecords.length === 0);
    searchInput.placeholder = isInitialLoading
      ? 'Loading cases from Supabase...'
      : 'Search case number, client, opposite party, or court...';
  }

  function renderOptions(filterText = '') {
    const query = filterText.trim().toLowerCase();
    optionsList.innerHTML = '';

    const filterFn = item => {
      if (!query) return true;
      return item.caseNum.toLowerCase().includes(query) ||
             item.caseName.toLowerCase().includes(query) ||
             item.displayText.toLowerCase().includes(query);
    };

    const filteredUndated = window.__hearingDropdownStore.undatedItems.filter(filterFn);
    const filteredOverdue = window.__hearingDropdownStore.overdueItems.filter(filterFn);

    if (filteredUndated.length === 0 && filteredOverdue.length === 0) {
      if (emptyState) {
        const isInitialLoading = typeof window !== 'undefined' && window.__supabaseInitialFetchInFlight && (!Array.isArray(allCaseRecords) || allCaseRecords.length === 0);
        emptyState.innerHTML = isInitialLoading
          ? '<span>Loading cases from Supabase...</span>'
          : `<svg class="lucide lucide-search-x" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><span>No undated or overdue cases match your search.</span>`;
        emptyState.style.display = 'flex';
      }
      return;
    }
    if (emptyState) emptyState.style.display = 'none';

    const appendGroup = (title, items) => {
      if (items.length === 0) return;
      const header = document.createElement('div');
      header.className = 'custom-dropdown-group-header';
      header.innerHTML = `<span class="fd-dd-group-title">${escapeHtml(title)}</span><span class="fd-dd-group-count">${items.length}</span>`;
      optionsList.appendChild(header);

      items.forEach(item => {
        const isSelected = (window.__hearingDropdownStore.selectedCaseNo || '').toLowerCase() === item.caseNum.toLowerCase();
        const itemEl = document.createElement('div');
        itemEl.className = `custom-dropdown-item${isSelected ? ' selected is-selected' : ''}`;
        itemEl.setAttribute('role', 'option');
        itemEl.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        itemEl.dataset.value = item.caseNum;
        const partyText = item.caseName ? escapeHtml(item.caseName) : escapeHtml(item.displayText);
        const metaHtml = (item.isOverdue && item.nextDt)
          ? `<span class="fd-dd-overdue-date">Overdue • ${escapeHtml(item.nextDt)}</span>`
          : `<span class="fd-dd-undated-tag">Undated</span>`;
        const checkHtml = isSelected
          ? `<svg class="lucide lucide-check custom-dropdown-item-check" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`
          : '';
        itemEl.innerHTML = `
          <div class="fd-dd-item-main">
            <span class="fd-dd-case-no">${escapeHtml(item.caseNum)}</span>
            <span class="custom-dropdown-item-text fd-dd-party" title="${escapeHtml(item.displayText)}">${partyText}</span>
          </div>
          <div class="fd-dd-item-meta">${metaHtml}${checkHtml}</div>
        `;
        itemEl.addEventListener('click', (e) => {
          e.stopPropagation();
          selectItem(item);
        });
        optionsList.appendChild(itemEl);
      });
    };

    appendGroup('Undated Cases', filteredUndated);
    appendGroup('Overdue Cases', filteredOverdue);
  }

  const clearBtn = document.getElementById('hearingSearchClearBtn');
  const chevronBtn = document.getElementById('hearingDropdownChevron');

  function syncClearBtn() {
    if (!clearBtn || !searchInput) return;
    clearBtn.style.display = searchInput.value.trim() ? 'inline-flex' : 'none';
  }

  function selectItem(item) {
    window.__hearingDropdownStore.selectedCaseNo = item ? item.caseNum : '';
    if (label) {
      label.textContent = item ? item.displayText : '-- Choose Case from List --';
      label.title = item ? item.displayText : '';
    }
    if (searchInput) {
      searchInput.value = item ? item.displayText : '';
      syncClearBtn();
    }
    if (select) {
      select.value = item ? item.caseNum : '';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    closeMenu();
  }

  function openMenu(preserveQuery = false) {
    menu.style.display = 'flex';
    menu.classList.add('open');
    wrap.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');

    const selectedText = label ? label.textContent : '';
    const isShowingSelected = searchInput && selectedText && searchInput.value === selectedText && window.__hearingDropdownStore.selectedCaseNo;
    if (!preserveQuery && isShowingSelected) {
      renderOptions('');
      if (typeof searchInput.select === 'function') searchInput.select();
    } else {
      renderOptions(searchInput ? searchInput.value : '');
    }
    if (searchInput && document.activeElement !== searchInput) {
      setTimeout(() => searchInput.focus(), 20);
    }
  }

  function closeMenu() {
    menu.style.display = 'none';
    menu.classList.remove('open');
    wrap.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
  }

  // Initial render
  if (searchInput && activeMatch && !searchInput.value) {
    searchInput.value = activeMatch.displayText;
  }
  syncClearBtn();
  renderOptions(searchInput && (!activeMatch || searchInput.value !== activeMatch.displayText) ? searchInput.value : '');

  // Setup event listeners once
  if (!wrap.dataset.bound) {
    wrap.dataset.bound = 'true';

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (chevronBtn && chevronBtn.contains(e.target) && wrap.classList.contains('is-open')) {
        closeMenu();
        return;
      }
      if (e.target === trigger || !wrap.classList.contains('is-open')) {
        openMenu(false);
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        syncClearBtn();
        openMenu(true);
        renderOptions('');
      });
    }

    if (searchInput) {
      searchInput.addEventListener('focus', () => {
        if (!wrap.classList.contains('is-open')) {
          openMenu(false);
        }
      });
      searchInput.addEventListener('input', (e) => {
        syncClearBtn();
        if (!wrap.classList.contains('is-open')) {
          openMenu(true);
        }
        renderOptions(e.target.value);
      });
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeMenu();
          trigger.focus();
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!wrap.classList.contains('is-open')) {
            openMenu(true);
          }
          const items = Array.from(optionsList.querySelectorAll('.custom-dropdown-item'));
          if (items.length === 0) return;
          const currentIdx = items.findIndex(el => el.classList.contains('is-highlighted'));
          let nextIdx = 0;
          if (e.key === 'ArrowDown') {
            nextIdx = currentIdx < items.length - 1 ? currentIdx + 1 : 0;
          } else {
            nextIdx = currentIdx > 0 ? currentIdx - 1 : items.length - 1;
          }
          items.forEach(el => el.classList.remove('is-highlighted'));
          items[nextIdx].classList.add('is-highlighted');
          if (typeof items[nextIdx].scrollIntoView === 'function') {
            items[nextIdx].scrollIntoView({ block: 'nearest' });
          }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const highlighted = optionsList.querySelector('.custom-dropdown-item.is-highlighted');
          const targetOption = highlighted || optionsList.querySelector('.custom-dropdown-item');
          if (targetOption) {
            targetOption.click();
          }
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wrap.classList.contains('is-open')) {
        closeMenu();
        trigger.focus();
      }
    });

    if (select) {
      select.addEventListener('change', () => {
        const val = (select.value || '').toLowerCase();
        window.__hearingDropdownStore.selectedCaseNo = select.value || '';
        const storeAll = [...(window.__hearingDropdownStore.undatedItems || []), ...(window.__hearingDropdownStore.overdueItems || [])];
        const match = storeAll.find(it => it.caseNum.toLowerCase() === val);
        if (label) {
          label.textContent = match ? match.displayText : (select.value ? select.value : '-- Choose Case from List --');
          label.title = label.textContent;
        }
        renderOptions(searchInput ? searchInput.value : '');
      });
    }
  }
}

if (typeof populateHearingCaseDropdown !== 'undefined') window.populateHearingCaseDropdown = populateHearingCaseDropdown;

function openUpdateHearingForCase(caseNo) {
  if (typeof openForwardDateModal === 'function') {
    openForwardDateModal(caseNo);
    return;
  }
  showTab('hearing');
  populateHearingCaseDropdown(caseNo);
  const caseInput = document.getElementById('hearingCaseNo');
  if (caseInput) {
    caseInput.value = caseNo;
  }
  const select = document.getElementById('hearingCaseSelect');
  if (select) {
    select.value = caseNo;
  }
  renderHearingCaseInfo(caseNo);
  setTimeout(() => {
    const dateInput = document.getElementById('hearingDate');
    if (dateInput) dateInput.focus();
  }, 100);
}

if (typeof openUpdateHearingForCase !== 'undefined') window.openUpdateHearingForCase = openUpdateHearingForCase;

function renderHearingCaseInfo(caseNo) {
  const query = (caseNo || '').trim().toLowerCase();

  const setDisplayVal = (elId, val) => {
    const el = document.getElementById(elId);
    if (!el) return;
    if ('value' in el && el.tagName === 'INPUT') {
      el.value = val || '—';
    } else {
      el.textContent = val || '—';
    }
  };

  const elBadge = document.getElementById('hearingInfoBadge');
  const clientTag = document.getElementById('hearingCaseClientTag');
  const prevDateDisp = document.getElementById('hearingPrevDateDisplay');
  const caseCard = document.getElementById('caseDetailsCard');

  if (!query) {
    if (caseCard) {
      caseCard.classList.add('hidden');
      caseCard.style.setProperty('display', 'none', 'important');
    }
    setDisplayVal('hearingInfoCaseName', '—');
    setDisplayVal('hearingInfoCourt', '—');
    setDisplayVal('hearingInfoPrevDate', '—');
    setDisplayVal('hearingInfoPrevProcess', '—');
    setDisplayVal('caseDetailCardName', '—');
    setDisplayVal('caseDetailCardNumber', '—');
    setDisplayVal('caseDetailCardCourt', '—');
    if (prevDateDisp) prevDateDisp.textContent = '—';
    if (clientTag) clientTag.textContent = 'Client: —';
    if (elBadge) elBadge.style.display = 'none';
    if (typeof syncHearingStageFromValue === 'function') syncHearingStageFromValue('');
    // No case selected → back to the common stage pill set
    renderHearingStagePills('');
    updateHearingLivePreview();
    return;
  }

  const found = allCaseRecords.find(c => {
    const num1 = (c.caseNo || '').toLowerCase();
    const num2 = (c.criminalCaseNumber || '').toLowerCase();
    return num1 === query || num2 === query;
  });

  if (!found) {
    if (caseCard) {
      caseCard.classList.add('hidden');
      caseCard.style.setProperty('display', 'none', 'important');
    }
    const isBlank = !query;
    setDisplayVal('hearingInfoCaseName', isBlank ? '—' : '— (Case not found)');
    setDisplayVal('hearingInfoCourt', '—');
    setDisplayVal('hearingInfoPrevDate', '—');
    setDisplayVal('hearingInfoPrevProcess', '—');
    setDisplayVal('caseDetailCardName', isBlank ? '— (Select a case above)' : '— (Case not found)');
    setDisplayVal('caseDetailCardNumber', isBlank ? '—' : query.toUpperCase());
    setDisplayVal('caseDetailCardCourt', '—');
    if (prevDateDisp) prevDateDisp.textContent = isBlank ? '—' : 'Case Not Found';
    if (clientTag) clientTag.textContent = 'Client: —';
    if (elBadge) elBadge.style.display = 'none';
    if (typeof syncHearingStageFromValue === 'function') syncHearingStageFromValue('');
    renderHearingStagePills('');
    updateHearingLivePreview();
    return;
  }

  // Valid case found -> show the case details card
  if (caseCard) {
    caseCard.classList.remove('hidden');
    caseCard.style.setProperty('display', 'flex', 'important');
  }

  const caseName = found.caseName || (found.plaintiff ? `${found.plaintiff} vs ${found.defendant}` : (found.victimName ? `${found.victimName} vs ${found.accusedName}` : '—'));
  const courtName = found.courtName || found.criminalCourtName || 'District Court';
  const caseType = (found.caseType || 'civil').toUpperCase();
  const clientName = found.clientName || found.criminalClientName || 'Client';
  const clientNumber = found.clientNumber || found.criminalClientNumber || '';

  // Find previous hearing date and process from history
  const caseHistory = (typeof getCaseHearingHistory === 'function') ? getCaseHearingHistory(found.caseNo || found.criminalCaseNumber || '') : (Array.isArray(found.hearingHistory) ? found.hearingHistory : []);
  const currentNextISO = toISODate(found.nextHearing);
  const todayISO = toISODate(new Date());

  const prevHearings = caseHistory.filter(h => {
    const hISO = toISODate(h.hearing_date);
    if (currentNextISO && hISO === currentNextISO) return false;
    // A future hearing is an upcoming date, never a "previous" hearing
    if (hISO && hISO > todayISO) return false;
    return true;
  });
  const latestPrev = prevHearings[0];
  const prevDateRaw = latestPrev ? latestPrev.hearing_date : (found.previousHearing && found.previousHearing !== '—' ? found.previousHearing : null);
  const prevDate = prevDateRaw ? formatDateDMY(prevDateRaw) : (currentNextISO ? `${formatDateDMY(currentNextISO)} (Current Fixed Date)` : '— (First Hearing)');
  const prevProcess = latestPrev ? (latestPrev.process || '—') : (found.previousProcess || found.hearingProcess || '—');

  // Populate preview elements
  setDisplayVal('hearingInfoCaseName', caseName);
  setDisplayVal('hearingInfoCourt', courtName);
  setDisplayVal('hearingInfoPrevDate', prevDate);
  setDisplayVal('hearingInfoPrevProcess', prevProcess);

  // Also update Forward Dates Case Details Card
  setDisplayVal('caseDetailCardName', caseName);
  setDisplayVal('caseDetailCardNumber', found.caseNo || found.criminalCaseNumber || '—');
  setDisplayVal('caseDetailCardCourt', courtName);

  if (prevDateDisp) {
    prevDateDisp.textContent = prevDateRaw ? formatDateDMY(prevDateRaw) : (currentNextISO ? formatDateDMY(currentNextISO) : 'First Hearing');
  }

  if (clientTag) {
    const role = found.weRepresent || found.clientRole || (found.plaintiff && found.plaintiff.toLowerCase().includes(clientName.toLowerCase()) ? 'Plaintiff' : (found.defendant && found.defendant.toLowerCase().includes(clientName.toLowerCase()) ? 'Defendant' : ''));
    const roleBadge = role ? ` (${role})` : '';
    clientTag.textContent = `Client: ${clientName}${roleBadge}${clientNumber ? ' • ' + clientNumber : ''}`;
  }

  // Pre-fill stage if already set
  if (found.hearingProcess) {
    if (typeof syncHearingStageFromValue === 'function') {
      syncHearingStageFromValue(found.hearingProcess);
    } else {
      const processInput = document.getElementById('hearingProcess');
      if (processInput && !processInput.value) processInput.value = found.hearingProcess;
    }
  } else {
    if (typeof syncHearingStageFromValue === 'function') {
      syncHearingStageFromValue('');
    }
  }

  // Store reference for the "Edit Previous Date" button
  _editingPrevHearingCaseNo = found.caseNo || found.criminalCaseNumber || '';
  _editingPrevHearingRecord = latestPrev || null;

  // Reset edit mode
  const editEl  = document.getElementById('hearingInfoPrevDateEdit');
  const saveBtn = document.getElementById('savePrevDateBtn');
  const editBtn = document.getElementById('editPrevDateBtn');
  const dispEl  = document.getElementById('hearingInfoPrevDate');
  const prevDateDispEl = document.getElementById('hearingPrevDateDisplay');
  if (editEl)  editEl.style.display  = 'none';
  if (saveBtn) saveBtn.style.display = 'none';
  if (editBtn) {
    editBtn.innerHTML = '<iconify-icon icon="lucide:edit-3"></iconify-icon> Edit Previous Date';
    editBtn.title = 'Edit previous date';
  }
  if (dispEl)  dispEl.style.display  = 'none';
  if (prevDateDispEl) prevDateDispEl.style.display = '';

  if (elBadge) {
    elBadge.style.display = 'inline-block';
    elBadge.textContent = caseType;
    elBadge.className = `case-badge ${(found.caseType || 'civil').toLowerCase()}`;
  }

  // Copy case number button
  const copyBtn = document.getElementById('copyHearingCaseBtn');
  if (copyBtn) copyBtn.style.display = 'inline-flex';

  // Dynamic next stage recommendation
  const recWrap = document.getElementById('hearingStageRecommendationWrap');
  const recText = document.getElementById('hearingStageRecText');
  const currentProcess = (found.hearingProcess || prevProcess || '').toLowerCase();
  
  let suggested = '';
  if (currentProcess.includes('notice') || currentProcess.includes('समन')) suggested = 'Summoning Order';
  else if (currentProcess.includes('summon') || currentProcess.includes('तलब')) suggested = 'Written Statement (WS)';
  else if (currentProcess.includes('plea')) suggested = 'Evidence';
  else if (currentProcess.includes('framing') || currentProcess.includes('तनकीहात')) suggested = 'Plaintiff Evidence';
  else if (currentProcess.includes('evidence') || currentProcess.includes('साक्ष्य')) suggested = 'Cross Examination';
  else if (currentProcess.includes('cross') || currentProcess.includes('जिरह')) suggested = 'Arguments';
  else if (currentProcess.includes('argument') || currentProcess.includes('बहस')) suggested = 'Final Order';
  else if (currentProcess.includes('bail') || currentProcess.includes('ज़मानत')) suggested = 'Bail Hearing';
  
  if (suggested && recWrap && recText) {
    recText.textContent = suggested;
    recWrap.style.display = 'flex';
    window.__hearingRecommendedStage = suggested;
  } else if (recWrap) {
    recWrap.style.display = 'none';
    window.__hearingRecommendedStage = '';
  }

  updateHearingLivePreview();
}

function applyHearingRecommendedStage() {
  if (window.__hearingRecommendedStage) {
    if (typeof quickSelectHearingStage === 'function') {
      quickSelectHearingStage(window.__hearingRecommendedStage);
    } else if (typeof syncHearingStageFromValue === 'function') {
      syncHearingStageFromValue(window.__hearingRecommendedStage);
      updateHearingLivePreview();
    }
  }
}
window.applyHearingRecommendedStage = applyHearingRecommendedStage;

function copyHearingCaseNumber() {
  const caseNoEl = document.getElementById('caseDetailCardNumber');
  const caseNo = caseNoEl ? caseNoEl.textContent.trim() : '';
  if (caseNo && caseNo !== '—') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(caseNo).then(() => {
        const copyBtn = document.getElementById('copyHearingCaseBtn');
        if (copyBtn) {
          copyBtn.innerHTML = '<iconify-icon icon="lucide:check"></iconify-icon>';
          setTimeout(() => {
            copyBtn.innerHTML = '<iconify-icon icon="lucide:copy"></iconify-icon>';
          }, 1500);
        }
      }).catch(() => {});
    }
  }
}
window.copyHearingCaseNumber = copyHearingCaseNumber;

if (typeof renderHearingCaseInfo !== 'undefined') window.renderHearingCaseInfo = renderHearingCaseInfo;

// ── Quick Forward Next Date Preset Shortcut Handler ─────────────────────────
function setHearingDateOffset(daysOffset) {
  const target = new Date();
  target.setDate(target.getDate() + daysOffset);

  const yyyy = target.getFullYear();
  const mm = String(target.getMonth() + 1).padStart(2, '0');
  const dd = String(target.getDate()).padStart(2, '0');
  const isoDate = `${yyyy}-${mm}-${dd}`;

  const dateInput = document.getElementById('hearingDate');
  if (dateInput) {
    dateInput.value = isoDate;
    updateHearingLivePreview();
  }

  // Sync inline refined calendar if present
  if (typeof hearingTabCalState !== 'undefined') {
    hearingTabCalState.m = target.getMonth();
    hearingTabCalState.y = target.getFullYear();
    if (typeof renderHearingTabCalendar === 'function') {
      renderHearingTabCalendar();
    }
  }

  // Active chip and preset button styling support
  document.querySelectorAll('#hearing .preset-btn, #hearing .preset-chip, #hearing .preset-pill').forEach(c => c.classList.remove('active'));
  if (typeof event !== 'undefined' && event && event.target) {
    const chip = event.target.closest('.preset-btn, .preset-chip, .preset-pill');
    if (chip) {
      chip.classList.add('active');
    }
  }
}

if (typeof setHearingDateOffset !== 'undefined') window.setHearingDateOffset = setHearingDateOffset;

// ── Inline Refined Custom Date Picker Controller (Forward Dates Tab) ──────────
var hearingTabCalState = window.hearingTabCalState || {
  m: new Date().getMonth(),
  y: new Date().getFullYear()
};
window.hearingTabCalState = hearingTabCalState;

function renderHearingTabCalendar() {
  const daysGrid = document.getElementById('hearingCalDays');
  if (!daysGrid) return;

  const dateInput = document.getElementById('hearingDate');
  const selectedISO = dateInput ? (dateInput.value || '').trim() : '';

  // If date is set and manual navigation hasn't taken over, align calendar view
  if (selectedISO && /^\d{4}-\d{2}-\d{2}$/.test(selectedISO) && !window.__hearingCalNavigatedManually) {
    const sParts = selectedISO.split('-');
    hearingTabCalState.m = parseInt(sParts[1], 10) - 1;
    hearingTabCalState.y = parseInt(sParts[0], 10);
  }

  const m = hearingTabCalState.m;
  const y = hearingTabCalState.y;

  const monthsFull = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const titleEl = document.getElementById('hearingCalTitle');
  if (titleEl) {
    titleEl.textContent = `${monthsFull[m]} ${y}`;
  }

  // Synchronize dd2 month and year dropdowns
  const monthLabel = document.getElementById('calMonthDropdownLabel');
  if (monthLabel) monthLabel.textContent = monthsFull[m];
  const yearLabel = document.getElementById('calYearDropdownLabel');
  if (yearLabel) yearLabel.textContent = String(y);

  // Update selected class in month dropdown
  const monthItems = document.querySelectorAll('#calMonthDropdownMenu .dropdown-item');
  monthItems.forEach(item => {
    const itemMonth = parseInt(item.dataset.month, 10);
    if (itemMonth === m) {
      item.classList.add('selected');
    } else {
      item.classList.remove('selected');
    }
  });

  // Populate & update year dropdown items
  const yearMenu = document.getElementById('calYearDropdownMenu');
  if (yearMenu) {
    const curYear = new Date().getFullYear();
    const startY = Math.min(y - 2, curYear - 2);
    const endY = Math.max(y + 8, curYear + 10);
    let yearHtml = '';
    for (let yr = startY; yr <= endY; yr++) {
      const isSel = yr === y ? ' selected' : '';
      yearHtml += `<div class="dropdown-item fd-cal-dd-item${isSel}" data-year="${yr}" onclick="selectHearingCalYear(${yr}, event)">${yr}</div>`;
    }
    yearMenu.innerHTML = yearHtml;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Monday-first adjustment: Sunday (0) -> offset 6, else day - 1
  const firstDayOfMonth = new Date(y, m, 1);
  let startDay = firstDayOfMonth.getDay();
  let offset = (startDay === 0) ? 6 : startDay - 1;

  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevMonthDays = new Date(y, m, 0).getDate();

  const totalCells = 42;
  const cells = [];

  // Previous month fill
  for (let i = offset - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    const dObj = new Date(y, m - 1, dayNum);
    cells.push({ day: dayNum, month: dObj.getMonth(), year: dObj.getFullYear(), isCurrent: false, date: dObj });
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const dObj = new Date(y, m, d);
    cells.push({ day: d, month: dObj.getMonth(), year: dObj.getFullYear(), isCurrent: true, date: dObj });
  }

  // Next month fill to complete 42 cells
  const remaining = totalCells - cells.length;
  for (let i = 1; i <= remaining; i++) {
    const dObj = new Date(y, m + 1, i);
    cells.push({ day: i, month: dObj.getMonth(), year: dObj.getFullYear(), isCurrent: false, date: dObj });
  }

  const todayY = today.getFullYear();
  const todayM = String(today.getMonth() + 1).padStart(2, '0');
  const todayD = String(today.getDate()).padStart(2, '0');
  const todayISO = `${todayY}-${todayM}-${todayD}`;

  // Find if a currently selected case in the dropdown has an existing hearing date
  const caseSelect = document.getElementById('hearingCaseSelect');
  const activeCaseNo = (caseSelect && caseSelect.value) || document.getElementById('hearingCaseNo')?.value || '';
  let caseScheduledISO = '';
  if (activeCaseNo && Array.isArray(window.allCaseRecords)) {
    const activeCaseMatch = window.allCaseRecords.find(c => {
      const num1 = (c.caseNo || '').toLowerCase();
      const num2 = (c.criminalCaseNumber || '').toLowerCase();
      return num1 === activeCaseNo.toLowerCase() || num2 === activeCaseNo.toLowerCase();
    });
    if (activeCaseMatch && activeCaseMatch.nextHearing) {
      caseScheduledISO = (typeof toISODate === 'function') ? toISODate(activeCaseMatch.nextHearing) : (activeCaseMatch.nextHearing || '');
    }
  }

  const pillText = document.getElementById('hearingCalSelectedText');
  if (pillText) {
    if (selectedISO) {
      const parts = selectedISO.split('-');
      const selD = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      const daysFull = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const dayName = daysFull[selD.getDay()];
      const formattedDate = `${dayName}, ${selD.getDate()} ${monthsShort[selD.getMonth()]} ${selD.getFullYear()}`;

      // Calculate relative day difference from today
      const todayDate = new Date();
      todayDate.setHours(0, 0, 0, 0);
      const targetDateZero = new Date(selD.getFullYear(), selD.getMonth(), selD.getDate());
      targetDateZero.setHours(0, 0, 0, 0);
      const diffTime = targetDateZero.getTime() - todayDate.getTime();
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

      let relativeBadge = '';
      if (diffDays === 0) {
        relativeBadge = 'Today';
      } else if (diffDays === 1) {
        relativeBadge = 'Tomorrow (in 1 day)';
      } else if (diffDays > 1) {
        relativeBadge = `in ${diffDays} days`;
      } else if (diffDays === -1) {
        relativeBadge = 'Yesterday (1 day ago)';
      } else {
        relativeBadge = `${Math.abs(diffDays)} days ago`;
      }

      pillText.innerHTML = `<strong>${formattedDate}</strong> <span class="cal-footer-interval">• ${relativeBadge}</span>`;
    } else {
      pillText.textContent = 'Select a date';
    }
  }

  let html = '';
  cells.forEach(c => {
    const yyyy = c.date.getFullYear();
    const mm = String(c.date.getMonth() + 1).padStart(2, '0');
    const dd = String(c.date.getDate()).padStart(2, '0');
    const iso = `${yyyy}-${mm}-${dd}`;

    const isToday = iso === todayISO;
    const isSelected = Boolean(selectedISO && iso === selectedISO);
    const isSunday = c.date.getDay() === 0;

    let hearingCount = 0;
    const caseMatches = Array.isArray(window.allCaseRecords)
      ? window.allCaseRecords.filter(rec => {
          const next = (typeof toISODate === 'function') ? toISODate(rec.nextHearing) : (rec.nextHearing || '');
          return next && next === iso;
        }).length
      : 0;
    const hearingMatches = Array.isArray(window.allHearingRecords)
      ? window.allHearingRecords.filter(h => {
          const hd = (typeof toISODate === 'function') ? toISODate(h.hearing_date) : (h.hearing_date || '');
          return hd && hd === iso;
        }).length
      : 0;
    hearingCount = Math.max(caseMatches, hearingMatches);

    const classes = ['fd-cal-day'];
    if (!c.isCurrent) classes.push('other');
    if (isToday) classes.push('today', 'is-today');
    if (isSelected) classes.push('selected', 'active', 'is-active');
    if (caseScheduledISO && iso === caseScheduledISO && !isSelected) {
      classes.push('case-current-date');
    }
    if (isSunday) classes.push('cal-day-sunday');

    let loadBadge = '';
    let dayTitle = '';
    if (hearingCount > 0) {
      classes.push('has-hearings');
      const loadClass = hearingCount >= 7 ? 'load-heavy' : (hearingCount >= 4 ? 'load-medium' : 'load-light');
      loadBadge = `<span class="cal-load-indicator ${loadClass}"></span>`;
      dayTitle = `${hearingCount} hearing(s) scheduled`;
    }
    if (isSunday) {
      dayTitle = (dayTitle ? dayTitle + ' • ' : '') + 'Sunday (Courts Closed)';
    }

    const tabIndex = isSelected || (isToday && !selectedISO) ? '0' : '-1';
    html += `<button type="button" class="${classes.join(' ')}" data-date="${iso}" aria-selected="${isSelected ? 'true' : 'false'}" onclick="selectHearingTabDate(${c.day}, ${c.date.getMonth()}, ${c.date.getFullYear()})" ${dayTitle ? `title="${dayTitle}"` : ''} tabindex="${tabIndex}"><span class="cal-day-num">${c.day}</span>${loadBadge}</button>`;
  });

  daysGrid.innerHTML = html;
  if (typeof initHearingCalendarKeyboard === 'function') {
    initHearingCalendarKeyboard(daysGrid);
  }
}
window.renderHearingTabCalendar = renderHearingTabCalendar;

function initHearingCalendarKeyboard(daysGrid) {
  if (!daysGrid) return;
  const buttons = Array.from(daysGrid.querySelectorAll('.fd-cal-day'));
  buttons.forEach((btn, index) => {
    btn.addEventListener('keydown', (e) => {
      let targetIndex = -1;
      if (e.key === 'ArrowRight') {
        targetIndex = index + 1;
      } else if (e.key === 'ArrowLeft') {
        targetIndex = index - 1;
      } else if (e.key === 'ArrowDown') {
        targetIndex = index + 7;
      } else if (e.key === 'ArrowUp') {
        targetIndex = index - 7;
      } else if (e.key === 'Home') {
        targetIndex = buttons.findIndex(b => !b.classList.contains('other'));
      } else if (e.key === 'End') {
        for (let i = buttons.length - 1; i >= 0; i--) {
          if (!buttons[i].classList.contains('other')) { targetIndex = i; break; }
        }
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        hearingCalPrevMonth();
        return;
      } else if (e.key === 'PageDown') {
        e.preventDefault();
        hearingCalNextMonth();
        return;
      }

      if (targetIndex >= 0 && targetIndex < buttons.length) {
        e.preventDefault();
        buttons.forEach(b => b.setAttribute('tabindex', '-1'));
        buttons[targetIndex].setAttribute('tabindex', '0');
        buttons[targetIndex].focus();
      }
    });
  });
}
window.initHearingCalendarKeyboard = initHearingCalendarKeyboard;

function selectHearingTabDate(day, month, year) {
  window.__hearingCalNavigatedManually = true;
  const targetDate = new Date(year, month, day);
  const yyyy = targetDate.getFullYear();
  const mm = String(targetDate.getMonth() + 1).padStart(2, '0');
  const dd = String(targetDate.getDate()).padStart(2, '0');
  const isoDate = `${yyyy}-${mm}-${dd}`;

  hearingTabCalState.m = targetDate.getMonth();
  hearingTabCalState.y = targetDate.getFullYear();

  const dateInput = document.getElementById('hearingDate');
  if (dateInput) {
    dateInput.value = isoDate;
    dateInput.dispatchEvent(new Event('input', { bubbles: true }));
    dateInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Update preset buttons state: highlight if matching offset from today
  const todayZero = new Date();
  todayZero.setHours(0, 0, 0, 0);
  const targetZero = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
  targetZero.setHours(0, 0, 0, 0);
  const diffDays = Math.round((targetZero.getTime() - todayZero.getTime()) / (1000 * 60 * 60 * 24));

  document.querySelectorAll('#hearing .presets-grid .preset-btn').forEach(btn => {
    btn.classList.remove('active');
    const onclickAttr = btn.getAttribute('onclick') || '';
    const match = onclickAttr.match(/setHearingDateOffset\((\d+)\)/);
    if (match && parseInt(match[1], 10) === diffDays) {
      btn.classList.add('active');
    }
  });

  if (typeof updateHearingLivePreview === 'function') {
    updateHearingLivePreview();
  }

  renderHearingTabCalendar();
}
window.selectHearingTabDate = selectHearingTabDate;

function hearingCalPrevMonth() {
  window.__hearingCalNavigatedManually = true;
  hearingTabCalState.m--;
  if (hearingTabCalState.m < 0) {
    hearingTabCalState.m = 11;
    hearingTabCalState.y--;
  }
  renderHearingTabCalendar();
}
window.hearingCalPrevMonth = hearingCalPrevMonth;

function hearingCalNextMonth() {
  window.__hearingCalNavigatedManually = true;
  hearingTabCalState.m++;
  if (hearingTabCalState.m > 11) {
    hearingTabCalState.m = 0;
    hearingTabCalState.y++;
  }
  renderHearingTabCalendar();
}
window.hearingCalNextMonth = hearingCalNextMonth;

// ── dd2 Custom Month & Year Dropdown Interactions ────────────────────────────
function toggleHearingCalDropdown(dropdownId, event) {
  if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
  const dropdown = document.getElementById(dropdownId);
  if (!dropdown) return;

  const otherId = dropdownId === 'calMonthDropdown' ? 'calYearDropdown' : 'calMonthDropdown';
  const otherDropdown = document.getElementById(otherId);
  if (otherDropdown) {
    otherDropdown.classList.remove('open');
    otherDropdown.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  }

  const willOpen = !dropdown.classList.contains('open');
  dropdown.classList.toggle('open', willOpen);
  dropdown.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', willOpen ? 'true' : 'false');

  if (willOpen && dropdownId === 'calYearDropdown') {
    const selectedItem = dropdown.querySelector('.dropdown-item.selected');
    if (selectedItem) {
      setTimeout(() => {
        selectedItem.scrollIntoView({ block: 'nearest' });
      }, 50);
    }
  }
}
window.toggleHearingCalDropdown = toggleHearingCalDropdown;

function selectHearingCalMonth(monthIndex, event) {
  if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
  window.__hearingCalNavigatedManually = true;
  hearingTabCalState.m = monthIndex;
  renderHearingTabCalendar();
  const dropdown = document.getElementById('calMonthDropdown');
  if (dropdown) {
    dropdown.classList.remove('open');
    dropdown.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  }
}
window.selectHearingCalMonth = selectHearingCalMonth;

function selectHearingCalYear(year, event) {
  if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
  window.__hearingCalNavigatedManually = true;
  hearingTabCalState.y = year;
  renderHearingTabCalendar();
  const dropdown = document.getElementById('calYearDropdown');
  if (dropdown) {
    dropdown.classList.remove('open');
    dropdown.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  }
}
window.selectHearingCalYear = selectHearingCalYear;

if (!window.__hearingCalDropdownBound) {
  window.__hearingCalDropdownBound = true;
  document.addEventListener('click', (e) => {
    const mDd = document.getElementById('calMonthDropdown');
    const yDd = document.getElementById('calYearDropdown');
    if (mDd && !mDd.contains(e.target)) {
      mDd.classList.remove('open');
      mDd.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
    }
    if (yDd && !yDd.contains(e.target)) {
      yDd.classList.remove('open');
      yDd.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const mDd = document.getElementById('calMonthDropdown');
      const yDd = document.getElementById('calYearDropdown');
      if (mDd && mDd.classList.contains('open')) {
        mDd.classList.remove('open');
        mDd.querySelector('.dropdown-trigger')?.focus();
      }
      if (yDd && yDd.classList.contains('open')) {
        yDd.classList.remove('open');
        yDd.querySelector('.dropdown-trigger')?.focus();
      }
    }
  });
}

function hearingCalPrevYear() {
  window.__hearingCalNavigatedManually = true;
  hearingTabCalState.y--;
  renderHearingTabCalendar();
}
window.hearingCalPrevYear = hearingCalPrevYear;

function hearingCalNextYear() {
  window.__hearingCalNavigatedManually = true;
  hearingTabCalState.y++;
  renderHearingTabCalendar();
}
window.hearingCalNextYear = hearingCalNextYear;

function hearingCalToday() {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  selectHearingTabDate(t.getDate(), t.getMonth(), t.getFullYear());
}
window.hearingCalToday = hearingCalToday;

function hearingCalClear() {
  window.__hearingCalNavigatedManually = false;
  const dateInput = document.getElementById('hearingDate');
  if (dateInput) {
    dateInput.value = '';
    dateInput.dispatchEvent(new Event('input', { bubbles: true }));
    dateInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  document.querySelectorAll('#hearing .presets-grid .preset-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  if (typeof updateHearingLivePreview === 'function') {
    updateHearingLivePreview();
  }

  renderHearingTabCalendar();
}
window.hearingCalClear = hearingCalClear;

if (typeof globalThis !== 'undefined') {
  globalThis.hearingCalToday = hearingCalToday;
  globalThis.hearingCalClear = hearingCalClear;
  globalThis.hearingCalPrevMonth = hearingCalPrevMonth;
  globalThis.hearingCalNextMonth = hearingCalNextMonth;
  globalThis.hearingCalPrevYear = hearingCalPrevYear;
  globalThis.hearingCalNextYear = hearingCalNextYear;
  globalThis.selectHearingTabDate = selectHearingTabDate;
  globalThis.toggleHearingCalDropdown = toggleHearingCalDropdown;
  globalThis.selectHearingCalMonth = selectHearingCalMonth;
  globalThis.selectHearingCalYear = selectHearingCalYear;
  globalThis.setHearingDateOffset = setHearingDateOffset;
  globalThis.renderHearingTabCalendar = renderHearingTabCalendar;
}

// ==============================================================================
// Global Refined Custom Date Picker Popup Engine (Replaces Native Browser Popup)
// ==============================================================================
var globalCdpState = {
  currentInput: null,
  anchorEl: null,
  m: new Date().getMonth(),
  y: new Date().getFullYear(),
  selectedISO: ''
};

function ensureGlobalDatePickerPopupMounted() {
  let popup = document.getElementById('globalCustomDatePickerPopup');
  if (popup) return popup;

  popup = document.createElement('div');
  popup.id = 'globalCustomDatePickerPopup';
  popup.className = 'custom-datepicker-popup';
  popup.innerHTML = `
    <div class="cdp-header">
      <div class="cal-nav fd-cal-header-left">
        <!-- Month Dropdown (Forward Date dd2 style) -->
        <div class="custom-dropdown cdp-cal-dd" id="cdpMonthDropdown">
          <button class="dropdown-trigger cdp-cal-dd-trigger" type="button" id="cdpMonthDropdownTrigger" aria-label="Choose month" aria-haspopup="listbox" aria-expanded="false" onclick="toggleCdpDropdown('cdpMonthDropdown', event)">
            <span id="cdpMonthDropdownLabel">Month</span>
            <span class="caret">&#9662;</span>
          </button>
          <div class="dropdown-menu cdp-cal-dd-menu" id="cdpMonthDropdownMenu" role="listbox">
            <div class="dropdown-item cdp-cal-dd-item" data-month="0" onclick="selectCdpMonth(0, event)">January</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="1" onclick="selectCdpMonth(1, event)">February</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="2" onclick="selectCdpMonth(2, event)">March</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="3" onclick="selectCdpMonth(3, event)">April</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="4" onclick="selectCdpMonth(4, event)">May</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="5" onclick="selectCdpMonth(5, event)">June</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="6" onclick="selectCdpMonth(6, event)">July</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="7" onclick="selectCdpMonth(7, event)">August</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="8" onclick="selectCdpMonth(8, event)">September</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="9" onclick="selectCdpMonth(9, event)">October</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="10" onclick="selectCdpMonth(10, event)">November</div>
            <div class="dropdown-item cdp-cal-dd-item" data-month="11" onclick="selectCdpMonth(11, event)">December</div>
          </div>
        </div>

        <!-- Year Dropdown (Forward Date dd2 style) -->
        <div class="custom-dropdown cdp-cal-dd" id="cdpYearDropdown">
          <button class="dropdown-trigger cdp-cal-dd-trigger" type="button" id="cdpYearDropdownTrigger" aria-label="Choose year" aria-haspopup="listbox" aria-expanded="false" onclick="toggleCdpDropdown('cdpYearDropdown', event)">
            <span id="cdpYearDropdownLabel">Year</span>
            <span class="caret">&#9662;</span>
          </button>
          <div class="dropdown-menu cdp-cal-dd-menu" id="cdpYearDropdownMenu" role="listbox"></div>
        </div>
      </div>
      <span id="cdpTitle" style="display: none;" aria-hidden="true"></span>
      <div class="cdp-nav-group">
        <button type="button" class="cdp-nav-btn" onclick="cdpPrevMonth()" title="Previous month" aria-label="Previous month">
          <iconify-icon icon="lucide:chevron-left"></iconify-icon>
        </button>
        <button type="button" class="cdp-today-btn" onclick="cdpToday()" title="Today" aria-label="Today">
          <iconify-icon icon="lucide:calendar"></iconify-icon>
        </button>
        <button type="button" class="cdp-nav-btn" onclick="cdpNextMonth()" title="Next month" aria-label="Next month">
          <iconify-icon icon="lucide:chevron-right"></iconify-icon>
        </button>
      </div>
    </div>
    </div>
    <div class="cdp-weekdays">
      <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>
    </div>
    <div class="cdp-grid" id="cdpDaysGrid"></div>
    <div class="cdp-footer">
      <div class="cdp-selected-pill">
        <iconify-icon icon="lucide:calendar"></iconify-icon>
        <span id="cdpSelectedText">No date</span>
      </div>
      <button type="button" class="cdp-clear-btn" onclick="cdpClear()">Clear</button>
    </div>
  `;
  document.body.appendChild(popup);

  // Close popup when clicking outside
  document.addEventListener('mousedown', (e) => {
    if (!popup.classList.contains('open')) return;
    if (popup.contains(e.target)) return;
    if (globalCdpState.currentInput && (globalCdpState.currentInput === e.target || globalCdpState.currentInput.contains(e.target))) return;
    if (globalCdpState.anchorEl && (globalCdpState.anchorEl === e.target || globalCdpState.anchorEl.contains(e.target))) return;
    closeGlobalDatePicker();
  });

  // Reposition on window scroll or resize so it stays anchored to the input/anchor
  window.addEventListener('scroll', () => {
    if (popup.classList.contains('open') && (globalCdpState.anchorEl || globalCdpState.currentInput)) {
      updateGlobalDatePickerPosition(globalCdpState.anchorEl || globalCdpState.currentInput, popup);
    }
  }, true);

  window.addEventListener('resize', () => {
    if (popup.classList.contains('open') && (globalCdpState.anchorEl || globalCdpState.currentInput)) {
      updateGlobalDatePickerPosition(globalCdpState.anchorEl || globalCdpState.currentInput, popup);
    }
  });

  return popup;
}

function updateGlobalDatePickerPosition(targetEl, popup) {
  if (!targetEl || !popup) return;
  const rect = targetEl.getBoundingClientRect();
  const popupWidth = Math.min(320, window.innerWidth - 20);
  const popupHeight = 330;

  // If element is detached or not visible on screen, close popup
  if (rect.width === 0 && rect.height === 0) {
    closeGlobalDatePicker();
    return;
  }

  let left = rect.left;
  let top = rect.bottom + 6; // strictly below the input/anchor

  // If opening below would overflow the screen bottom and there is space above, place right above the target
  if (top + popupHeight > window.innerHeight - 8 && rect.top > popupHeight + 10) {
    top = rect.top - popupHeight - 6;
  }

  // Prevent overflowing viewport horizontally
  if (left + popupWidth > window.innerWidth - 10) {
    left = window.innerWidth - popupWidth - 10;
  }
  if (left < 10) left = 10;

  popup.style.position = 'fixed';
  popup.style.left = `${Math.round(left)}px`;
  popup.style.top = `${Math.round(top)}px`;
}

function openGlobalDatePickerForInput(inputEl, anchorEl = null) {
  if (!inputEl) return;
  const isPaisaInput = inputEl.id === 'paisaTableDateInput' || inputEl.id === 'paisaPersonalTableDateInput';
  if (!isPaisaInput && typeof window.CustomCalendar !== 'undefined' && typeof window.CustomCalendar.openForInput === 'function') {
    return window.CustomCalendar.openForInput(inputEl, anchorEl);
  }
  const popup = ensureGlobalDatePickerPopupMounted();

  globalCdpState.currentInput = inputEl;
  globalCdpState.anchorEl = anchorEl || inputEl;

  // Read existing value if any
  let initialDate = new Date();
  const val = inputEl.value ? inputEl.value.trim() : '';
  if (val && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
    const parts = val.split('-');
    initialDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    globalCdpState.selectedISO = val;
  } else {
    globalCdpState.selectedISO = '';
  }

  globalCdpState.m = initialDate.getMonth();
  globalCdpState.y = initialDate.getFullYear();

  renderGlobalDatePicker();

  // Position popup right below the active anchor / input
  updateGlobalDatePickerPosition(globalCdpState.anchorEl, popup);
  popup.classList.add('open');
}
window.openGlobalDatePickerForInput = openGlobalDatePickerForInput;

function closeGlobalDatePicker() {
  if (typeof window.CustomCalendar !== 'undefined' && typeof window.CustomCalendar.close === 'function') {
    window.CustomCalendar.close();
  }
  const popup = document.getElementById('globalCustomDatePickerPopup');
  if (popup) {
    popup.classList.remove('open');
  }
  globalCdpState.currentInput = null;
  globalCdpState.anchorEl = null;
}
window.closeGlobalDatePicker = closeGlobalDatePicker;

function renderGlobalDatePicker() {
  const title = document.getElementById('cdpTitle');
  const grid = document.getElementById('cdpDaysGrid');
  const pillText = document.getElementById('cdpSelectedText');
  if (!grid) return;

  const m = globalCdpState.m;
  const y = globalCdpState.y;

  const monthsFull = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  if (title) title.textContent = `${monthsFull[m]} ${y}`;

  // Update Forward-Date style custom dropdown labels & items
  const monthLabel = document.getElementById('cdpMonthDropdownLabel');
  if (monthLabel) monthLabel.textContent = monthsFull[m];

  const monthItems = document.querySelectorAll('#cdpMonthDropdownMenu .cdp-cal-dd-item');
  monthItems.forEach(item => {
    const itemMonth = parseInt(item.getAttribute('data-month'), 10);
    if (itemMonth === m) {
      item.classList.add('selected');
    } else {
      item.classList.remove('selected');
    }
  });

  const yearLabel = document.getElementById('cdpYearDropdownLabel');
  if (yearLabel) yearLabel.textContent = String(y);

  const yearMenu = document.getElementById('cdpYearDropdownMenu');
  if (yearMenu) {
    const currentYear = new Date().getFullYear();
    const startYear = Math.min(currentYear - 35, y - 5);
    const endYear = Math.max(currentYear + 25, y + 5);
    let yearHtml = '';
    for (let yr = startYear; yr <= endYear; yr++) {
      const isSel = (yr === y) ? ' selected' : '';
      yearHtml += `<div class="dropdown-item cdp-cal-dd-item${isSel}" data-year="${yr}" onclick="selectCdpYear(${yr}, event)">${yr}</div>`;
    }
    yearMenu.innerHTML = yearHtml;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Monday-first adjustment: Sunday (0) -> offset 6, else day - 1
  const firstDayOfMonth = new Date(y, m, 1);
  let startDay = firstDayOfMonth.getDay();
  let offset = (startDay === 0) ? 6 : startDay - 1;

  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevMonthDays = new Date(y, m, 0).getDate();

  const totalCells = 42;
  const cells = [];

  // Previous month fill
  for (let i = offset - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    const dObj = new Date(y, m - 1, dayNum);
    cells.push({ day: dayNum, month: m - 1, year: y, isCurrent: false, date: dObj });
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const dObj = new Date(y, m, d);
    cells.push({ day: d, month: m, year: y, isCurrent: true, date: dObj });
  }

  // Next month fill to complete 42 cells
  const remaining = totalCells - cells.length;
  for (let i = 1; i <= remaining; i++) {
    const dObj = new Date(y, m + 1, i);
    cells.push({ day: i, month: m + 1, year: y, isCurrent: false, date: dObj });
  }

  const selectedISO = globalCdpState.selectedISO;

  if (pillText) {
    if (selectedISO) {
      const parts = selectedISO.split('-');
      const selD = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      pillText.textContent = `${selD.getDate()} ${monthsShort[selD.getMonth()]} ${selD.getFullYear()}`;
    } else {
      pillText.textContent = 'No date';
    }
  }

  let html = '';
  cells.forEach(c => {
    const yyyy = c.date.getFullYear();
    const mm = String(c.date.getMonth() + 1).padStart(2, '0');
    const dd = String(c.date.getDate()).padStart(2, '0');
    const iso = `${yyyy}-${mm}-${dd}`;

    const isToday = c.date.getTime() === today.getTime();
    const isSelected = selectedISO && iso === selectedISO;

    const classes = ['cdp-cell'];
    if (!c.isCurrent) classes.push('other-month');
    if (isToday) classes.push('today');
    if (isSelected) classes.push('selected');

    html += `<button type="button" class="${classes.join(' ')}" onclick="cdpSelectDate(${c.day}, ${c.month}, ${c.year})">${c.day}</button>`;
  });

  grid.innerHTML = html;
}

function cdpSelectDate(day, month, year) {
  const targetDate = new Date(year, month, day);
  const yyyy = targetDate.getFullYear();
  const mm = String(targetDate.getMonth() + 1).padStart(2, '0');
  const dd = String(targetDate.getDate()).padStart(2, '0');
  const iso = `${yyyy}-${mm}-${dd}`;

  globalCdpState.selectedISO = iso;
  if (globalCdpState.currentInput) {
    globalCdpState.currentInput.value = iso;
    // Dispatch input & change events for form validation & live previews
    globalCdpState.currentInput.dispatchEvent(new Event('input', { bubbles: true }));
    globalCdpState.currentInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  closeGlobalDatePicker();
}
window.cdpSelectDate = cdpSelectDate;

function toggleCdpDropdown(dropdownId, event) {
  if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
  const dropdown = document.getElementById(dropdownId);
  if (!dropdown) return;

  const otherId = dropdownId === 'cdpMonthDropdown' ? 'cdpYearDropdown' : 'cdpMonthDropdown';
  const otherDropdown = document.getElementById(otherId);
  if (otherDropdown) {
    otherDropdown.classList.remove('open');
    otherDropdown.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  }

  const willOpen = !dropdown.classList.contains('open');
  dropdown.classList.toggle('open', willOpen);
  dropdown.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', willOpen ? 'true' : 'false');

  if (willOpen && dropdownId === 'cdpYearDropdown') {
    const selectedItem = dropdown.querySelector('.dropdown-item.selected');
    if (selectedItem) {
      setTimeout(() => {
        selectedItem.scrollIntoView({ block: 'nearest' });
      }, 50);
    }
  }
}
window.toggleCdpDropdown = toggleCdpDropdown;

function selectCdpMonth(monthIndex, event) {
  if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
  globalCdpState.m = monthIndex;
  renderGlobalDatePicker();
  const dropdown = document.getElementById('cdpMonthDropdown');
  if (dropdown) {
    dropdown.classList.remove('open');
    dropdown.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  }
}
window.selectCdpMonth = selectCdpMonth;

function selectCdpYear(year, event) {
  if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
  globalCdpState.y = parseInt(year, 10);
  renderGlobalDatePicker();
  const dropdown = document.getElementById('cdpYearDropdown');
  if (dropdown) {
    dropdown.classList.remove('open');
    dropdown.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  }
}
window.selectCdpYear = selectCdpYear;


function cdpChangeMonth(val) {
  globalCdpState.m = parseInt(val, 10);
  renderGlobalDatePicker();
}
window.cdpChangeMonth = cdpChangeMonth;

function cdpChangeYear(val) {
  globalCdpState.y = parseInt(val, 10);
  renderGlobalDatePicker();
}
window.cdpChangeYear = cdpChangeYear;


function cdpPrevMonth() {
  globalCdpState.m--;
  if (globalCdpState.m < 0) {
    globalCdpState.m = 11;
    globalCdpState.y--;
  }
  renderGlobalDatePicker();
}
window.cdpPrevMonth = cdpPrevMonth;

function cdpNextMonth() {
  globalCdpState.m++;
  if (globalCdpState.m > 11) {
    globalCdpState.m = 0;
    globalCdpState.y++;
  }
  renderGlobalDatePicker();
}
window.cdpNextMonth = cdpNextMonth;

function cdpToday() {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  cdpSelectDate(t.getDate(), t.getMonth(), t.getFullYear());
}
window.cdpToday = cdpToday;

function cdpClear() {
  globalCdpState.selectedISO = '';
  if (globalCdpState.currentInput) {
    globalCdpState.currentInput.value = '';
    globalCdpState.currentInput.dispatchEvent(new Event('input', { bubbles: true }));
    globalCdpState.currentInput.dispatchEvent(new Event('change', { bubbles: true }));
  }
  closeGlobalDatePicker();
}
window.cdpClear = cdpClear;

// Intercept interactions on any input[type="date"] across the app to show Refined Date Picker
document.addEventListener('mousedown', (e) => {
  const dateInput = e.target.closest('input[type="date"]');
  if (dateInput) {
    const popup = document.getElementById('globalCustomDatePickerPopup');
    const cbPopup = document.getElementById('cbGlobalCalendarPopup');
    if ((popup && popup.contains(e.target)) || (cbPopup && cbPopup.contains(e.target))) return;

    const isPaisaInput = dateInput.id === 'paisaTableDateInput' || dateInput.id === 'paisaPersonalTableDateInput';
    if (!isPaisaInput && typeof window.CustomCalendar !== 'undefined' && window.CustomCalendar._synced) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    const isGlobalOpenForSame = popup && popup.classList.contains('open') && globalCdpState.currentInput === dateInput;
    const isCbOpenForSame = !isPaisaInput && typeof window.CustomCalendar !== 'undefined' && typeof window.CustomCalendar.isOpenForInput === 'function' && window.CustomCalendar.isOpenForInput(dateInput);
    if (isGlobalOpenForSame || isCbOpenForSame) {
      closeGlobalDatePicker();
    } else {
      openGlobalDatePickerForInput(dateInput);
    }
  }
}, true);

document.addEventListener('click', (e) => {
  const dateInput = e.target.closest('input[type="date"]');
  if (dateInput) {
    const popup = document.getElementById('globalCustomDatePickerPopup');
    const cbPopup = document.getElementById('cbGlobalCalendarPopup');
    if ((popup && popup.contains(e.target)) || (cbPopup && cbPopup.contains(e.target))) return;

    // Prevent native browser date picker on click without re-opening after mousedown toggle
    e.preventDefault();
    e.stopPropagation();
  }
}, true);

document.addEventListener('keydown', (e) => {
  const dateInput = e.target.closest('input[type="date"]');
  if (dateInput && (e.key === 'F4' || e.key === ' ' || (e.altKey && e.key === 'ArrowDown'))) {
    e.preventDefault();
    openGlobalDatePickerForInput(dateInput);
  }
}, true);

// ── Synchronize Hearing Stage Dropdown, Radio Grid & Custom Input ────────────
function handleStageRadioChange(radio) {
  if (!radio) return;
  const val = radio.value;
  if (typeof syncHearingStageFromValue === 'function') {
    syncHearingStageFromValue(val);
  } else {
    const otherInputContainer = document.getElementById('otherInputContainer');
    const customStageInput = document.getElementById('customStage');
    const hearingStageSelect = document.getElementById('hearingStage');
    const hearingProcessInput = document.getElementById('hearingProcess');

    if (val === 'Other') {
      if (otherInputContainer) {
        otherInputContainer.style.display = 'flex';
        otherInputContainer.classList.add('show');
      }
      if (hearingStageSelect) hearingStageSelect.value = 'Other';
      if (customStageInput) {
        customStageInput.focus();
        if (hearingProcessInput) hearingProcessInput.value = customStageInput.value.trim();
      }
    } else {
      if (otherInputContainer) {
        otherInputContainer.style.display = 'none';
        otherInputContainer.classList.remove('show');
      }
      if (customStageInput) customStageInput.value = '';
      if (hearingStageSelect) hearingStageSelect.value = val;
      if (hearingProcessInput) hearingProcessInput.value = val;
    }

    if (typeof updateHearingLivePreview === 'function') {
      updateHearingLivePreview();
    }
  }
}
if (typeof handleStageRadioChange !== 'undefined') window.handleStageRadioChange = handleStageRadioChange;

function getHearingDisposalModal() {
  if (typeof document === 'undefined') return null;
  const modals = document.querySelectorAll('#hearingDisposalModal');
  if (modals.length > 1) {
    for (let i = 1; i < modals.length; i++) {
      modals[i].remove();
    }
  }
  return document.getElementById('hearingDisposalModal');
}

// ── Direct Case Disposal Mode Controller (Forward Dates Tab) ────────────────
function toggleHearingDisposalMode(isDisposed) {
  const modal = getHearingDisposalModal();
  const fields = document.getElementById('hearingDisposalFields');
  const dateInput = document.getElementById('hearingDate');
  const submitBtn = document.getElementById('hearingSubmitBtn');
  const nextDateDisplay = document.getElementById('hearingNextDateDisplay');
  const nextProcessDisplay = document.getElementById('hearingNextProcessDisplay');
  const nextDayNameDisplay = document.getElementById('hearingNextDayNameDisplay');
  const intervalDisplay = document.getElementById('hearingIntervalDisplay');
  const statusSelect = document.getElementById('hearingDisposalStatusSelect');
  const commentInput = document.getElementById('hearingDisposalComment');
  const calSelectedText = document.getElementById('hearingCalSelectedText');
  const dateReadableBox = document.getElementById('hearingDateReadable');
  const toggle = document.getElementById('hearingIsDisposedToggle');

  if (toggle && toggle.checked !== Boolean(isDisposed)) {
    toggle.checked = Boolean(isDisposed);
  }

  if (isDisposed) {
    if (modal) {
      modal.style.display = 'flex';
      modal.classList.add('show');
      if (typeof document !== 'undefined' && document.body) {
        document.body.style.overflow = 'hidden';
      }
    }
    if (fields) fields.style.display = 'block';
    if (dateInput) {
      dateInput.removeAttribute('required');
      dateInput.value = '';
    }
    if (submitBtn) {
      submitBtn.textContent = '⚖️ Dispose & Close Case (मामला निस्तारित करें)';
      submitBtn.classList.add('btn-dispose-mode');
    }
    const currentStatus = statusSelect ? statusSelect.value : 'Disposed';
    if (nextDateDisplay) nextDateDisplay.textContent = '⚖️ Disposed (No Next Date)';
    if (nextProcessDisplay) nextProcessDisplay.textContent = `Final Order (${currentStatus})`;
    if (nextDayNameDisplay) nextDayNameDisplay.textContent = 'Case Closed (निस्तारित)';
    if (intervalDisplay) intervalDisplay.textContent = '🏁 No Further Hearing Scheduled';
    if (calSelectedText) calSelectedText.textContent = 'Disposed Off (No Date)';
    if (dateReadableBox) {
      dateReadableBox.textContent = '⚖️ Case Closed / Disposed Off (No Next Hearing)';
      if ('value' in dateReadableBox) dateReadableBox.value = '⚖️ Case Closed / Disposed Off';
    }
    const submitSummary = document.getElementById('hearingSubmitSummary');
    const submitDateVal = document.getElementById('hearingSubmitDateVal');
    const submitStageVal = document.getElementById('hearingSubmitStageVal');
    if (submitDateVal) submitDateVal.textContent = 'None (Case Closed)';
    if (submitStageVal) submitStageVal.textContent = 'Final Order (Disposed)';
    if (submitSummary) submitSummary.style.display = 'flex';

    // Auto-select Final Order radio if available
    const finalRadio = document.querySelector('input[name="hearingStageRadio"][value="Final"]');
    if (finalRadio) {
      finalRadio.checked = true;
      if (typeof handleStageRadioChange === 'function') handleStageRadioChange(finalRadio);
    }
  } else {
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('show');
      if (typeof document !== 'undefined' && document.body) {
        document.body.style.overflow = '';
      }
    }
    if (fields) fields.style.display = 'none';
    if (dateInput) {
      dateInput.setAttribute('required', 'required');
    }
    if (submitBtn) {
      submitBtn.textContent = 'Forward Date';
      submitBtn.classList.remove('btn-dispose-mode');
    }
    if (typeof updateHearingLivePreview === 'function') {
      updateHearingLivePreview();
    }
    if (typeof renderHearingTabCalendar === 'function') {
      renderHearingTabCalendar();
    }
  }
}
window.toggleHearingDisposalMode = toggleHearingDisposalMode;

function handleHearingDisposalToggleChange(checked) {
  if (checked) {
    const rawCaseNumber = document.getElementById('hearingCaseNo')?.value?.trim() ||
                          document.getElementById('hearingCaseSelect')?.value?.trim() ||
                          window.__hearingDropdownStore?.selectedCaseNo?.trim() ||
                          '';
    if (!rawCaseNumber) {
      if (typeof showFloatingToast === 'function') {
        showFloatingToast('Please select a case before marking as disposed.', 'warning');
      } else if (typeof showAlertBanner === 'function') {
        showAlertBanner('Please select a case before marking as disposed.', 'warning');
      } else {
        alert('Please select a case first from Step 1 before recording disposal.');
      }
      const toggle = document.getElementById('hearingIsDisposedToggle');
      if (toggle) toggle.checked = false;
      const trigger = document.getElementById('hearingDropdownTrigger');
      if (trigger) trigger.focus();
      return;
    }
    openHearingDisposalModal();
  } else {
    closeHearingDisposalModal();
  }
}
window.handleHearingDisposalToggleChange = handleHearingDisposalToggleChange;

function openHearingDisposalModal() {
  const modal = getHearingDisposalModal();
  const toggle = document.getElementById('hearingIsDisposedToggle');
  const fields = document.getElementById('hearingDisposalFields');
  if (toggle) toggle.checked = true;

  toggleHearingDisposalMode(true);
  if (fields) fields.style.display = 'block';
  updateHearingDisposalModalPreview();
}
window.openHearingDisposalModal = openHearingDisposalModal;

function closeHearingDisposalModal() {
  const modal = getHearingDisposalModal();
  const toggle = document.getElementById('hearingIsDisposedToggle');
  if (toggle) toggle.checked = false;
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('show');
  }
  toggleHearingDisposalMode(false);
}
window.closeHearingDisposalModal = closeHearingDisposalModal;

function updateHearingDisposalModalPreview() {
  const fields = document.getElementById('hearingDisposalFields');
  if (fields) fields.style.display = 'block';

  const rawCaseNumber = document.getElementById('hearingCaseNo')?.value?.trim() ||
                        document.getElementById('hearingCaseSelect')?.value?.trim() ||
                        window.__hearingDropdownStore?.selectedCaseNo?.trim() ||
                        '';

  const picker = document.getElementById('hearingDisposalCasePicker');
  const badgeCaseNo = document.getElementById('hearingDisposalBadgeCaseNo');
  const badgeCourt = document.getElementById('hearingDisposalBadgeCourt');
  const badgeTitle = document.getElementById('hearingDisposalBadgeCaseTitle');
  const errorEl = document.getElementById('hearingDisposalErrorMsg');
  if (errorEl) {
    errorEl.style.display = 'none';
    errorEl.textContent = '';
  }

  // Populate picker with available non-disposed cases
  if (picker && Array.isArray(window.allCaseRecords)) {
    picker.innerHTML = '<option value="">-- Choose Case from List --</option>';
    const activeCases = window.allCaseRecords.filter(c => {
      const st = (c.caseStatus || c.status || '').toLowerCase();
      return st !== 'disposed' && st !== 'decided' && st !== 'dismissed';
    });
    activeCases.forEach(c => {
      const cNo = c.caseNo || c.criminalCaseNumber || '';
      if (!cNo) return;
      const opt = document.createElement('option');
      opt.value = cNo;
      const parties = (typeof getCasePartiesDisplay === 'function')
        ? getCasePartiesDisplay(c)
        : (c.caseName || (c.plaintiff ? `${c.plaintiff} vs ${c.defendant || ''}` : cNo));
      opt.textContent = `${cNo} — ${parties}`;
      if (rawCaseNumber && (cNo.toLowerCase() === rawCaseNumber.toLowerCase())) {
        opt.selected = true;
      }
      picker.appendChild(opt);
    });
  }

  // Find currently selected case
  const currentCaseNo = (picker && picker.value) ? picker.value : rawCaseNumber;
  const found = (window.allCaseRecords || []).find(c => {
    const num1 = (c.caseNo || '').toLowerCase();
    const num2 = (c.criminalCaseNumber || '').toLowerCase();
    return num1 === currentCaseNo.toLowerCase() || num2 === currentCaseNo.toLowerCase();
  });

  if (found) {
    const officialNo = found.caseNo || found.criminalCaseNumber || currentCaseNo;
    const court = found.courtName || found.court_name || 'Court Forum';
    const parties = (typeof getCasePartiesDisplay === 'function')
      ? getCasePartiesDisplay(found)
      : (found.caseName || (found.plaintiff ? `${found.plaintiff} vs ${found.defendant || ''}` : currentCaseNo));
    if (badgeCaseNo) badgeCaseNo.textContent = officialNo;
    if (badgeCourt) badgeCourt.textContent = court;
    if (badgeTitle) badgeTitle.textContent = parties;
    if (picker && picker.value !== officialNo) picker.value = officialNo;
    const caseNoInput = document.getElementById('hearingCaseNo');
    if (caseNoInput) caseNoInput.value = officialNo;
  } else if (currentCaseNo) {
    if (badgeCaseNo) badgeCaseNo.textContent = currentCaseNo.toUpperCase();
    if (badgeCourt) badgeCourt.textContent = 'Court Forum';
    if (badgeTitle) badgeTitle.textContent = currentCaseNo.toUpperCase();
  } else {
    if (badgeCaseNo) badgeCaseNo.textContent = 'No Case Selected';
    if (badgeCourt) badgeCourt.textContent = 'Select below';
    if (badgeTitle) badgeTitle.textContent = 'Please choose a case from the list';
  }

  const actionTaken = document.getElementById('hearingActionTaken')?.value?.trim();
  const commentInput = document.getElementById('hearingDisposalComment');
  if (actionTaken && commentInput && (!commentInput.value || commentInput.value === 'Disposed off on merits')) {
    commentInput.value = actionTaken;
  }
}
window.updateHearingDisposalModalPreview = updateHearingDisposalModalPreview;

function handleHearingDisposalCasePickerChange(val) {
  const caseNoInput = document.getElementById('hearingCaseNo');
  if (caseNoInput) caseNoInput.value = val;
  const select = document.getElementById('hearingCaseSelect');
  if (select) select.value = val;
  if (typeof renderHearingCaseInfo === 'function') renderHearingCaseInfo(val);
  updateHearingDisposalModalPreview();
}
window.handleHearingDisposalCasePickerChange = handleHearingDisposalCasePickerChange;

async function confirmHearingDisposalFromModal() {
  const modalConfirmBtn = document.getElementById('hearingModalConfirmBtn');
  const errorEl = document.getElementById('hearingDisposalErrorMsg');
  if (errorEl) {
    errorEl.style.display = 'none';
    errorEl.textContent = '';
  }

  // Resolve case number from all possible sources
  let caseNo = document.getElementById('hearingDisposalCasePicker')?.value?.trim() ||
               document.getElementById('hearingCaseNo')?.value?.trim() ||
               document.getElementById('hearingCaseSelect')?.value?.trim() ||
               window.__hearingDropdownStore?.selectedCaseNo?.trim() ||
               '';

  if (!caseNo || caseNo === '—') {
    if (errorEl) {
      errorEl.textContent = 'Please select or choose a case to dispose.';
      errorEl.style.display = 'block';
    } else {
      alert('Please choose a case to dispose.');
    }
    return;
  }

  // Ensure hearingCaseNo is populated
  const hearingCaseNoInput = document.getElementById('hearingCaseNo');
  if (hearingCaseNoInput) hearingCaseNoInput.value = caseNo;

  const originalHtml = modalConfirmBtn ? modalConfirmBtn.innerHTML : '';
  try {
    if (modalConfirmBtn) {
      modalConfirmBtn.disabled = true;
      modalConfirmBtn.innerHTML = '<iconify-icon icon="lucide:loader-2" class="spin"></iconify-icon> <span>Closing Case...</span>';
    }

    const toggle = document.getElementById('hearingIsDisposedToggle');
    if (toggle) toggle.checked = true;

    await handleUpdateHearingSubmit(new Event('submit'));
    closeHearingDisposalModal();
  } catch (err) {
    console.error('Error in confirmHearingDisposalFromModal:', err);
    if (errorEl) {
      errorEl.textContent = 'Failed to dispose case: ' + (err.message || 'Unknown error');
      errorEl.style.display = 'block';
    }
  } finally {
    if (modalConfirmBtn) {
      modalConfirmBtn.disabled = false;
      modalConfirmBtn.innerHTML = originalHtml;
    }
  }
}
window.confirmHearingDisposalFromModal = confirmHearingDisposalFromModal;

if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const modal = document.getElementById('hearingDisposalModal');
    if (modal && e.target === modal) {
      closeHearingDisposalModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('hearingDisposalModal');
      if (modal && modal.style.display !== 'none' && modal.style.display !== '') {
        closeHearingDisposalModal();
      }
    }
  });
}

function handleHearingDisposalStatusChange(val) {
  const commentInput = document.getElementById('hearingDisposalComment');
  const nextProcessDisplay = document.getElementById('hearingNextProcessDisplay');
  if (nextProcessDisplay) {
    nextProcessDisplay.textContent = `Final Order (${val})`;
  }
  if (commentInput) {
    if (val === 'Decided') commentInput.value = 'Decided on merits';
    else if (val === 'Compromise') commentInput.value = 'Compromise / settlement reached between parties';
    else if (val === 'Dismissed') commentInput.value = 'Dismissed for default / non-prosecution';
    else if (val === 'Acquitted') commentInput.value = 'Accused acquitted on merit';
    else if (val === 'Convicted') commentInput.value = 'Accused convicted';
    else commentInput.value = 'Disposed off on merits';
  }
}
window.handleHearingDisposalStatusChange = handleHearingDisposalStatusChange;

function setDisposalCommentPreset(text) {
  const commentInput = document.getElementById('hearingDisposalComment');
  if (commentInput) {
    commentInput.value = text;
    commentInput.focus();
  }
}
window.setDisposalCommentPreset = setDisposalCommentPreset;

let isSubmittingHearing = false;

async function handleUpdateHearingSubmit(e) {
  if (e && typeof e.preventDefault === 'function') e.preventDefault();
  if (isSubmittingHearing) {
    console.warn('Hearing forward submission already in progress, blocking duplicate submission.');
    return;
  }

  const submitBtn = document.getElementById('hearingSubmitBtn');
  const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '<iconify-icon icon="lucide:send"></iconify-icon> <span>Forward Date</span>';

  const rawCaseNumber = document.getElementById('hearingCaseNo')?.value?.trim();
  const hearingDate = document.getElementById('hearingDate')?.value;
  const stageSelect = document.getElementById('hearingStage');
  const customStage = document.getElementById('customStage');
  const processInput = document.getElementById('hearingProcess');

  if (stageSelect && stageSelect.value === 'Other' && customStage && processInput) {
    processInput.value = customStage.value.trim();
  } else if (stageSelect && stageSelect.value && stageSelect.value !== 'Other' && processInput) {
    processInput.value = stageSelect.value.trim();
  }

  const process = document.getElementById('hearingProcess')?.value?.trim();
  const actionTaken = document.getElementById('hearingActionTaken')?.value?.trim() || '';
  const statusEl = document.getElementById('hearingStatus');

  const isDisposedToggle = document.getElementById('hearingIsDisposedToggle');
  const isDisposalMode = Boolean(isDisposedToggle && isDisposedToggle.checked);

  if (isDisposalMode) {
    if (!rawCaseNumber) {
      if (statusEl) {
        statusEl.textContent = 'Please choose or enter a Case Number to dispose.';
        statusEl.className = 'update-status-msg error';
      }
      return;
    }

    // Auto-resolve case number to the official case number from allCaseRecords if matched
    let caseNumber = rawCaseNumber;
    const cleanTyped = rawCaseNumber.toLowerCase().replace(/[^a-z0-9]/g, '');
    const matchedOfficialCase = allCaseRecords.find(c => {
      const num1 = (c.caseNo || '').toLowerCase();
      const num2 = (c.criminalCaseNumber || '').toLowerCase();
      if (num1 === rawCaseNumber.toLowerCase() || num2 === rawCaseNumber.toLowerCase()) return true;
      if (cleanTyped && (num1.replace(/[^a-z0-9]/g, '') === cleanTyped || num2.replace(/[^a-z0-9]/g, '') === cleanTyped)) return true;
      return false;
    });

    if (matchedOfficialCase) {
      caseNumber = (matchedOfficialCase.caseNo || matchedOfficialCase.criminalCaseNumber || rawCaseNumber).trim().toUpperCase();
    } else {
      caseNumber = (caseNumber || '').trim().toUpperCase();
    }

    const dispStatusSelect = document.getElementById('hearingDisposalStatusSelect');
    const dispCommentInput = document.getElementById('hearingDisposalComment');
    const disposalStatus = dispStatusSelect ? dispStatusSelect.value : 'Disposed';
    const disposalComment = (dispCommentInput && dispCommentInput.value.trim()) || 'Disposed off on merits';
    const todayISO = toISODate(new Date());

    try {
      isSubmittingHearing = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        submitBtn.innerHTML = '<iconify-icon icon="lucide:loader-2" class="spin"></iconify-icon> <span>Disposing Case...</span>';
      }

      let foundCase = allCaseRecords.find(c => {
        const num1 = (c.caseNo || '').toLowerCase();
        const num2 = (c.criminalCaseNumber || '').toLowerCase();
        return num1 === caseNumber.toLowerCase() || num2 === caseNumber.toLowerCase();
      });

      if (foundCase) {
        foundCase.caseStatus = disposalStatus;
        foundCase.status = disposalStatus;
        foundCase.case_status = disposalStatus;
        foundCase.disposalComment = disposalComment;
        foundCase.disposal_comment = disposalComment;
        foundCase.disposalDate = todayISO;
        foundCase.disposal_date = todayISO;
        foundCase.nextHearing = null;
        foundCase.next_hearing = null;
        foundCase.hearingProcess = `Decided (${disposalStatus})`;

        if (typeof window !== 'undefined' && typeof window.updateCaseInSupabase === 'function') {
          await window.updateCaseInSupabase(caseNumber, foundCase.caseType || 'civil', foundCase);
        } else if (typeof updateCaseInSupabase === 'function') {
          await updateCaseInSupabase(caseNumber, foundCase.caseType || 'civil', foundCase);
        }
      }

      // Add final hearing record to history
      const finalProcess = `Final Order (${disposalStatus})`;
      const finalActionTaken = `[CASE DISPOSED] ${disposalComment}` + (actionTaken ? ` - ${actionTaken}` : '');
      if (typeof window !== 'undefined' && typeof window.updateHearingInSupabase === 'function') {
        await window.updateHearingInSupabase(caseNumber, todayISO, finalProcess, finalActionTaken);
      } else if (typeof updateHearingInSupabase === 'function') {
        await updateHearingInSupabase(caseNumber, todayISO, finalProcess, finalActionTaken);
      }

      // Clear and reset form
      const updateHearingForm = document.getElementById('updateHearingForm');
      const hearingCaseSelect = document.getElementById('hearingCaseSelect');
      if (updateHearingForm) updateHearingForm.reset();
      if (hearingCaseSelect) hearingCaseSelect.value = '';
      if (isDisposedToggle) isDisposedToggle.checked = false;
      toggleHearingDisposalMode(false);
      renderHearingCaseInfo('');
      renderHearingStagePills('');
      updateHearingLivePreview();

      const bgDisposalRefresh = (typeof window !== 'undefined' && typeof window.performPostCrudRefresh === 'function')
        ? window.performPostCrudRefresh
        : (typeof performPostCrudRefresh === 'function' ? performPostCrudRefresh : null);
      if (bgDisposalRefresh) {
        Promise.resolve(bgDisposalRefresh({ caseNumber: caseNumber }))
          .then(() => {
            if (typeof renderHearingTabCalendar === 'function') renderHearingTabCalendar();
            if (typeof populateHearingCaseDropdown === 'function') populateHearingCaseDropdown('');
          })
          .catch(err => console.warn('Post-disposal background refresh error:', err));
      }

      // Refresh forward date calendar, dropdowns and agenda immediately after disposal
      if (typeof renderHearingTabCalendar === 'function') {
        renderHearingTabCalendar();
      }
      if (typeof populateHearingCaseDropdown === 'function') {
        populateHearingCaseDropdown('');
      }
      if (typeof renderCalendarView === 'function') {
        const calM = typeof currentCalendarMonth !== 'undefined' ? currentCalendarMonth : new Date().getMonth();
        const calY = typeof currentCalendarYear !== 'undefined' ? currentCalendarYear : new Date().getFullYear();
        renderCalendarView(calY, calM);
      }
      if (typeof window.caseBookApp !== 'undefined' && window.caseBookApp) {
        if (typeof window.caseBookApp.renderCalendarAgenda === 'function') window.caseBookApp.renderCalendarAgenda();
        if (typeof window.caseBookApp.renderWeekStrip === 'function') window.caseBookApp.renderWeekStrip();
        if (typeof window.caseBookApp.renderHomeScreen === 'function') window.caseBookApp.renderHomeScreen();
      }

      if (statusEl) {
        statusEl.textContent = `⚖️ Case "${caseNumber}" marked as ${disposalStatus.toUpperCase()} successfully! (No next hearing scheduled)`;
        statusEl.className = 'update-status-msg success';
      }

      alert(`⚖️ Case "${caseNumber}" has been marked as ${disposalStatus.toUpperCase()} successfully!\nDisposal Comment: ${disposalComment}\n(No further next date scheduled — case is closed and moved to Disposed Cases)`);
      return;
    } catch (err) {
      console.error('Error in case disposal from hearing tab:', err);
      if (statusEl) {
        statusEl.textContent = '❌ Failed to dispose case: ' + (err.message || 'Unknown error');
        statusEl.className = 'update-status-msg error';
      }
      alert('❌ Failed to dispose case: ' + (err.message || 'Unknown error'));
      return;
    } finally {
      isSubmittingHearing = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  }

  if (!rawCaseNumber || !hearingDate || !process) {
    if (statusEl) {
      statusEl.textContent = 'Please fill all required hearing fields (Case Number, Date & Process).';
      statusEl.className = 'update-status-msg error';
    }
    return;
  }

  // Safeguard against incomplete case prefix inputs like "Cri-Rev-" or "CIV-"
  const isRegisteredCaseNo = allCaseRecords.some(c =>
    (c.caseNo || '').toLowerCase() === rawCaseNumber.toLowerCase() ||
    (c.criminalCaseNumber || '').toLowerCase() === rawCaseNumber.toLowerCase()
  );
  if (!isRegisteredCaseNo && (rawCaseNumber.endsWith('-') || rawCaseNumber.endsWith('/') || rawCaseNumber.length < 3)) {
    if (statusEl) {
      statusEl.textContent = '⚠️ "' + rawCaseNumber + '" appears to be an incomplete case number prefix. Please select or enter the complete case number (e.g. Cr.Rev./129/2026).';
      statusEl.className = 'update-status-msg error';
    }
    alert('⚠️ Incomplete Case Number: "' + rawCaseNumber + '"\nPlease enter the full case number (for example: Cr.Rev./129/2026) so the hearing attaches properly to the case.');
    return;
  }

  // Auto-resolve case number to the official case number from allCaseRecords if matched
  let caseNumber = rawCaseNumber;
  const cleanTyped = rawCaseNumber.toLowerCase().replace(/[^a-z0-9]/g, '');
  const matchedOfficialCase = allCaseRecords.find(c => {
    const num1 = (c.caseNo || '').toLowerCase();
    const num2 = (c.criminalCaseNumber || '').toLowerCase();
    if (num1 === rawCaseNumber.toLowerCase() || num2 === rawCaseNumber.toLowerCase()) return true;
    if (cleanTyped && (num1.replace(/[^a-z0-9]/g, '') === cleanTyped || num2.replace(/[^a-z0-9]/g, '') === cleanTyped)) return true;
    return false;
  });

  if (matchedOfficialCase) {
    caseNumber = (matchedOfficialCase.caseNo || matchedOfficialCase.criminalCaseNumber || rawCaseNumber).trim().toUpperCase();
  } else {
    caseNumber = (caseNumber || '').trim().toUpperCase();
  }

  // Safeguards for past dates & Sunday hearings
  const targetDate = new Date(hearingDate + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (targetDate < today) {
    const proceed = typeof window.confirm === 'function' ? window.confirm(`⚠️ Warning: Selected next date (${formatDateDMY(hearingDate)}) is in the past.\nAre you sure you want to proceed?`) : true;
    if (!proceed) return;
  }
  if (targetDate.getDay() === 0) {
    const proceedSunday = typeof window.confirm === 'function' ? window.confirm(`⚠️ Notice: Selected date (${formatDateDMY(hearingDate)}) falls on a Sunday.\nCourts are normally closed. Proceed anyway?`) : true;
    if (!proceedSunday) return;
  }

  try {
    isSubmittingHearing = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('loading');
      submitBtn.innerHTML = '<span class="fd-btn-spinner"></span> <span>Forwarding Date &amp; Syncing...</span>';
    }

    if (typeof window !== 'undefined' && typeof window.updateHearingInSupabase === 'function') {
      await window.updateHearingInSupabase(caseNumber, hearingDate, process, actionTaken);
    } else {
      await updateHearingInSupabase(caseNumber, hearingDate, process, actionTaken);
    }

    const foundCase = allCaseRecords.find(c => {
      const num1 = (c.caseNo || '').toLowerCase();
      const num2 = (c.criminalCaseNumber || '').toLowerCase();
      return num1 === caseNumber.toLowerCase() || num2 === caseNumber.toLowerCase();
    });

    lastUpdatedHearingCase = foundCase ? { ...foundCase, nextHearing: hearingDate, hearingProcess: process } : { caseNo: caseNumber, nextHearing: hearingDate, hearingProcess: process };

    // Populate and reveal Executive Success Report Card
    const reportCard = document.getElementById('hearingSuccessReport');
    if (reportCard) {
      const repCase = document.getElementById('repSuccessCaseNo');
      const repClient = document.getElementById('repSuccessClientName');
      const repDate = document.getElementById('repSuccessNextDate');
      const repStage = document.getElementById('repSuccessStage');
      const repCourt = document.getElementById('repSuccessCourt');
      const repInterval = document.getElementById('repSuccessInterval');

      if (repCase) repCase.textContent = caseNumber;
      if (repClient) {
        const cName = lastUpdatedHearingCase.clientName || lastUpdatedHearingCase.criminalClientName || 'Client';
        const cPhone = lastUpdatedHearingCase.clientNumber || lastUpdatedHearingCase.criminalClientNumber || '';
        repClient.textContent = cPhone ? `${cName} (${cPhone})` : cName;
      }
      if (repDate) repDate.textContent = '📅 ' + formatDateDMY(hearingDate);
      if (repStage) repStage.textContent = process;
      if (repCourt) {
        repCourt.textContent = lastUpdatedHearingCase.courtName || lastUpdatedHearingCase.court || 'Court Registered';
      }
      if (repInterval) {
        try {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const target = new Date(hearingDate);
          target.setHours(0, 0, 0, 0);
          const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));
          repInterval.textContent = diffDays > 0 ? `In ${diffDays} day${diffDays === 1 ? '' : 's'}` : (diffDays === 0 ? 'Today' : `${Math.abs(diffDays)} days ago`);
        } catch (e) {
          repInterval.textContent = 'Scheduled';
        }
      }

      reportCard.classList.remove('hidden');
      try {
        reportCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch (e) {}
    }

    // Reveal WhatsApp notification card & summary
    const waCard = document.getElementById('hearingWhatsAppSection');
    const waSummary = document.getElementById('whatsappClientSummary');
    if (waCard) {
      waCard.classList.remove('hidden');
      const cName = lastUpdatedHearingCase.clientName || lastUpdatedHearingCase.criminalClientName || 'Client';
      const cPhone = lastUpdatedHearingCase.clientNumber || lastUpdatedHearingCase.criminalClientNumber || 'Direct Phone';
      if (waSummary) {
        waSummary.textContent = `New hearing on ${formatDateDMY(hearingDate)} (${process}) saved for ${cName} (${cPhone}). Click below to notify via WhatsApp.`;
      }
    }

    // 1. Immediately update all in-memory matching case records
    if (Array.isArray(window.allCaseRecords)) {
      const normCase = caseNumber.toLowerCase().replace(/[^a-z0-9]/g, '');
      window.allCaseRecords.forEach(c => {
        const num1 = (c.caseNo || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const num2 = (c.criminalCaseNumber || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        if (num1 === normCase || num2 === normCase) {
          if (c.nextHearing && c.nextHearing !== '—') {
            c.previousHearing = c.nextHearing;
            c.previousProcess = c.hearingProcess || '—';
          }
          c.nextHearing = hearingDate;
          c.hearingProcess = process;
        }
      });
    }

    // 2. Immediately update allHearingRecords in memory
    if (Array.isArray(window.allHearingRecords)) {
      const newDateISO = (typeof toISODate === 'function') ? toISODate(hearingDate) : hearingDate;
      const existingIdx = window.allHearingRecords.findIndex(h =>
        (h.case_number || '').toLowerCase() === caseNumber.toLowerCase() &&
        ((typeof toISODate === 'function') ? toISODate(h.hearing_date) : h.hearing_date) === newDateISO
      );
      const trimmedAction = actionTaken && actionTaken.trim() ? actionTaken.trim() : '';
      if (existingIdx !== -1) {
        window.allHearingRecords[existingIdx].process = process;
        window.allHearingRecords[existingIdx].action_taken = trimmedAction;
      } else {
        window.allHearingRecords.unshift({
          case_number: caseNumber,
          case_type: (foundCase && foundCase.caseType) || 'civil',
          hearing_date: hearingDate,
          process: process,
          action_taken: trimmedAction,
          created_at: new Date().toISOString()
        });
      }
    }

    const updateHearingForm = document.getElementById('updateHearingForm');
    const hearingCaseSelect = document.getElementById('hearingCaseSelect');
    if (updateHearingForm) updateHearingForm.reset();
    if (hearingCaseSelect) hearingCaseSelect.value = '';
    renderHearingCaseInfo('');
    renderHearingStagePills('');
    updateHearingLivePreview();

    // 3. Immediately keep calendar view on forwarded date's month and refresh synchronously
    if (hearingDate) {
      const fParts = hearingDate.split('-');
      if (fParts.length === 3) {
        hearingTabCalState.y = parseInt(fParts[0], 10);
        hearingTabCalState.m = parseInt(fParts[1], 10) - 1;
      }
    }

    if (typeof renderHearingTabCalendar === 'function') {
      renderHearingTabCalendar();
    }
    if (typeof populateHearingCaseDropdown === 'function') {
      populateHearingCaseDropdown('');
    }
    if (typeof renderCalendarView === 'function') {
      const calM = typeof currentCalendarMonth !== 'undefined' ? currentCalendarMonth : new Date().getMonth();
      const calY = typeof currentCalendarYear !== 'undefined' ? currentCalendarYear : new Date().getFullYear();
      renderCalendarView(calY, calM);
    }
    if (typeof window.caseBookApp !== 'undefined' && window.caseBookApp) {
      if (typeof window.caseBookApp.renderCalendarAgenda === 'function') window.caseBookApp.renderCalendarAgenda();
      if (typeof window.caseBookApp.renderWeekStrip === 'function') window.caseBookApp.renderWeekStrip();
      if (typeof window.caseBookApp.renderHomeScreen === 'function') window.caseBookApp.renderHomeScreen();
    }

    // 4. True non-blocking background post-CRUD refresh with Supabase
    const bgRefreshFn = (typeof window !== 'undefined' && typeof window.performPostCrudRefresh === 'function')
      ? window.performPostCrudRefresh
      : (typeof performPostCrudRefresh === 'function' ? performPostCrudRefresh : null);
    if (bgRefreshFn) {
      Promise.resolve(bgRefreshFn({ caseNumber: caseNumber }))
        .then(() => {
          if (typeof renderHearingTabCalendar === 'function') renderHearingTabCalendar();
          if (typeof populateHearingCaseDropdown === 'function') populateHearingCaseDropdown('');
        })
        .catch(refreshErr => {
          console.warn('Post-crud background refresh error:', refreshErr);
        });
    }

    const successMsg = `📅 Hearing for "${caseNumber}" forwarded to ${formatDateDMY(hearingDate)} (${process}) successfully!`;
    if (statusEl) {
      statusEl.textContent = successMsg;
      statusEl.className = 'update-status-msg success';
    }

    if (typeof showToastNotification === 'function') {
      showToastNotification(successMsg, 3500);
    }
  } catch (err) {
    console.error('Error in handleUpdateHearingSubmit:', err);
    if (statusEl) {
      statusEl.textContent = '❌ Failed to forward date: ' + (err.message || 'Unknown error');
      statusEl.className = 'update-status-msg error';
    }
    alert('❌ Failed to forward date: ' + (err.message || 'Unknown error'));
  } finally {
    isSubmittingHearing = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('loading');
      submitBtn.innerHTML = originalBtnHtml;
    }
  }
}
window.handleUpdateHearingSubmit = handleUpdateHearingSubmit;

function closeHearingSuccessReport() {
  const reportCard = document.getElementById('hearingSuccessReport');
  if (reportCard) {
    reportCard.classList.add('hidden');
  }
}
window.closeHearingSuccessReport = closeHearingSuccessReport;


// ── Hearing Stage customMadeDropdown1 searchable dropdown component ──────────
const HEARING_STAGE_DROPDOWN_ITEMS = [
  { value: 'Pre-summoning', label: 'Pre-summoning', radioVal: 'Pre-summoning', selectVal: 'Pre-summoning Evidence' },
  { value: 'Summoning', label: 'Summoning (समन)', radioVal: 'Summoning', selectVal: 'Summoning Order' },
  { value: 'Bail Hearing', label: 'Bail Hearing (ज़मानत)', radioVal: 'Bail', selectVal: 'Bail Hearing' },
  { value: 'Plea in Absence', label: 'Plea in Absence', radioVal: 'Plea', selectVal: 'Plea in Absence' },
  { value: 'Final Order', label: 'Final Order (फैसला)', radioVal: 'Final', selectVal: 'Final Order' },
  { value: 'Arguments', label: 'Arguments (बहस)', radioVal: 'Arguments', selectVal: 'Arguments' },
  { value: 'Evidence', label: 'Evidence (साक्ष्य)', radioVal: 'Evidence', selectVal: 'Evidence' },
  { value: 'Notice', label: 'Notice (समन)', radioVal: 'Notice', selectVal: 'Notice' },
  { value: 'Framing of Issues', label: 'Framing of Issues', radioVal: 'Framing', selectVal: 'Framing of Issues' },
  { value: 'Cross Exam', label: 'Cross Exam (जिरह)', radioVal: 'Cross', selectVal: 'Cross Examination' },
  { value: 'Compliance', label: 'Compliance (अनुपालन)', radioVal: '', selectVal: 'Compliance' },
  { value: 'Adjourned', label: 'Adjourned (स्थगित)', radioVal: '', selectVal: 'Adjourned' },
  { value: 'Order Reserved', label: 'Order Reserved (आदेश आरक्षित)', radioVal: '', selectVal: 'Order Reserved' },
  { value: 'Other', label: 'Other (अन्य)', radioVal: 'Other', selectVal: 'Other' }
];
if (typeof HEARING_STAGE_DROPDOWN_ITEMS !== 'undefined') window.HEARING_STAGE_DROPDOWN_ITEMS = HEARING_STAGE_DROPDOWN_ITEMS;

function selectHearingStageItem(item) {
  const trigger = document.getElementById('hearingStageDropdownTrigger');
  const label = document.getElementById('hearingStageSelectedLabel');
  const wrap = document.getElementById('hearingStageDropdownWrap');
  const menu = document.getElementById('hearingStageDropdownMenu');
  const otherInputContainer = document.getElementById('otherInputContainer');
  const customStageInput = document.getElementById('customStage');
  const hearingStageSelect = document.getElementById('hearingStage');
  const hearingProcessInput = document.getElementById('hearingProcess');
  const radios = document.querySelectorAll('input[name="hearingStageRadio"]');

  if (!item) {
    window.__selectedHearingStage = '';
    if (label) {
      label.textContent = '-- Choose Hearing Stage --';
      label.title = '';
    }
    if (otherInputContainer) {
      otherInputContainer.style.display = 'none';
      otherInputContainer.classList.remove('show');
    }
    if (customStageInput) customStageInput.value = '';
    if (hearingProcessInput) hearingProcessInput.value = '';
    if (hearingStageSelect) hearingStageSelect.selectedIndex = 0;
    if (radios) radios.forEach(r => { r.checked = false; });
  } else if (item.value === 'Other') {
    window.__selectedHearingStage = 'Other';
    if (label) {
      label.textContent = 'Other (अन्य)';
      label.title = 'Other (अन्य)';
    }
    if (otherInputContainer) {
      otherInputContainer.style.display = 'flex';
      otherInputContainer.classList.add('show');
    }
    if (hearingStageSelect) hearingStageSelect.value = 'Other';
    const otherRadio = document.getElementById('otherRadio') || (radios ? Array.from(radios).find(r => r.value === 'Other') : null);
    if (otherRadio) otherRadio.checked = true;
    if (customStageInput) {
      customStageInput.focus();
      if (hearingProcessInput) hearingProcessInput.value = customStageInput.value.trim();
    }
  } else {
    window.__selectedHearingStage = item.value;
    if (label) {
      label.textContent = item.label;
      label.title = item.label;
    }
    if (otherInputContainer) {
      otherInputContainer.style.display = 'none';
      otherInputContainer.classList.remove('show');
    }
    if (customStageInput) customStageInput.value = '';
    if (hearingProcessInput) hearingProcessInput.value = item.label;
    if (hearingStageSelect) {
      const matchOpt = Array.from(hearingStageSelect.options).find(o =>
        o.value.toLowerCase() === item.value.toLowerCase() ||
        o.value.toLowerCase() === (item.selectVal || '').toLowerCase() ||
        o.text.toLowerCase().includes(item.value.toLowerCase())
      );
      if (matchOpt) hearingStageSelect.value = matchOpt.value;
      else hearingStageSelect.value = item.value;
    }
    if (radios && radios.length > 0) {
      if (item.radioVal) {
        const targetRadio = Array.from(radios).find(r => r.value === item.radioVal);
        if (targetRadio) targetRadio.checked = true;
      } else {
        radios.forEach(r => { r.checked = false; });
      }
    }
  }

  if (menu) menu.style.display = 'none';
  if (wrap) wrap.classList.remove('is-open');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');

  if (typeof renderHearingStageOptions === 'function') {
    renderHearingStageOptions('');
  }

  if (typeof updateHearingLivePreview === 'function') {
    updateHearingLivePreview();
  }
}
if (typeof selectHearingStageItem !== 'undefined') window.selectHearingStageItem = selectHearingStageItem;

function renderHearingStageOptions(filterText = '') {
  const optionsList = document.getElementById('hearingStageDropdownOptions');
  const emptyState = document.getElementById('hearingStageDropdownEmpty');
  if (!optionsList) return;

  const query = (filterText || '').trim().toLowerCase();
  optionsList.innerHTML = '';

  const filtered = HEARING_STAGE_DROPDOWN_ITEMS.filter(item => {
    if (!query) return true;
    return item.label.toLowerCase().includes(query) ||
           item.value.toLowerCase().includes(query) ||
           (item.selectVal && item.selectVal.toLowerCase().includes(query));
  });

  if (filtered.length === 0) {
    if (emptyState) emptyState.style.display = 'block';
    return;
  }
  if (emptyState) emptyState.style.display = 'none';

  filtered.forEach(item => {
    const isSelected = (window.__selectedHearingStage || '').toLowerCase() === item.value.toLowerCase() ||
                       (window.__selectedHearingStage || '').toLowerCase() === item.label.toLowerCase();
    const itemEl = document.createElement('div');
    itemEl.className = `custom-dropdown-item${isSelected ? ' is-selected' : ''}`;
    itemEl.setAttribute('role', 'option');
    itemEl.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    itemEl.dataset.value = item.value;
    const safeText = (typeof escapeHtml === 'function') ? escapeHtml(item.label) : item.label;
    itemEl.innerHTML = `
      <span class="custom-dropdown-item-text" title="${safeText}">${safeText}</span>
      ${isSelected ? '<iconify-icon icon="lucide:check" class="custom-dropdown-item-check" aria-hidden="true"></iconify-icon>' : ''}
    `;
    itemEl.addEventListener('click', (e) => {
      e.stopPropagation();
      selectHearingStageItem(item);
    });
    optionsList.appendChild(itemEl);
  });
}
if (typeof renderHearingStageOptions !== 'undefined') window.renderHearingStageOptions = renderHearingStageOptions;

function initCustomHearingStageDropdown() {
  const wrap = document.getElementById('hearingStageDropdownWrap');
  const trigger = document.getElementById('hearingStageDropdownTrigger');
  const menu = document.getElementById('hearingStageDropdownMenu');
  const searchInput = document.getElementById('hearingStageDropdownSearch');
  const optionsList = document.getElementById('hearingStageDropdownOptions');

  if (!wrap || !trigger || !optionsList) return;

  if (typeof window.__selectedHearingStage === 'undefined') {
    window.__selectedHearingStage = '';
  }

  function openMenu() {
    document.querySelectorAll('.custom-dropdown-wrap.is-open').forEach(w => {
      if (w !== wrap) {
        w.classList.remove('is-open');
        const otherMenu = w.querySelector('.custom-dropdown-menu');
        if (otherMenu) otherMenu.style.display = 'none';
        const otherTrigger = w.querySelector('.custom-dropdown-trigger');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    menu.style.display = 'flex';
    wrap.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    if (searchInput) {
      searchInput.value = '';
      setTimeout(() => searchInput.focus(), 50);
    }
    renderHearingStageOptions('');
  }

  function closeMenu() {
    menu.style.display = 'none';
    wrap.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
  }

  renderHearingStageOptions(searchInput ? searchInput.value : '');

  if (!wrap.dataset.bound) {
    wrap.dataset.bound = 'true';

    const customStageInput = document.getElementById('customStage');
    const hearingProcessInput = document.getElementById('hearingProcess');
    if (customStageInput && !customStageInput.dataset.bound) {
      customStageInput.dataset.bound = 'true';
      customStageInput.addEventListener('input', () => {
        if (hearingProcessInput) {
          hearingProcessInput.value = customStageInput.value.trim();
          if (typeof updateHearingLivePreview === 'function') {
            updateHearingLivePreview();
          }
        }
      });
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = wrap.classList.contains('is-open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        renderHearingStageOptions(e.target.value);
      });
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeMenu();
          trigger.focus();
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!wrap.classList.contains('is-open')) {
            openMenu(true);
          }
          const items = Array.from(optionsList.querySelectorAll('.custom-dropdown-item'));
          if (items.length === 0) return;
          const currentIdx = items.findIndex(el => el.classList.contains('is-highlighted'));
          let nextIdx = 0;
          if (e.key === 'ArrowDown') {
            nextIdx = currentIdx < items.length - 1 ? currentIdx + 1 : 0;
          } else {
            nextIdx = currentIdx > 0 ? currentIdx - 1 : items.length - 1;
          }
          items.forEach(el => el.classList.remove('is-highlighted'));
          items[nextIdx].classList.add('is-highlighted');
          if (typeof items[nextIdx].scrollIntoView === 'function') {
            items[nextIdx].scrollIntoView({ block: 'nearest' });
          }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const highlighted = optionsList.querySelector('.custom-dropdown-item.is-highlighted');
          const targetOption = highlighted || optionsList.querySelector('.custom-dropdown-item');
          if (targetOption) {
            targetOption.click();
          }
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wrap.classList.contains('is-open')) {
        closeMenu();
        trigger.focus();
      }
    });
  }
}
if (typeof initCustomHearingStageDropdown !== 'undefined') window.initCustomHearingStageDropdown = initCustomHearingStageDropdown;

function syncHearingStageFromValue(val) {
  const hearingStageSelect = document.getElementById('hearingStage');
  const otherInputContainer = document.getElementById('otherInputContainer');
  const customStageInput = document.getElementById('customStage');
  const hearingProcessInput = document.getElementById('hearingProcess');
  const radios = document.querySelectorAll('input[name="hearingStageRadio"]');
  const stageLabel = document.getElementById('hearingStageSelectedLabel');

  const target = (val || '').trim();

  let matchedItem = null;
  if (target) {
    const tLower = target.toLowerCase();
    // 1. Exact match first
    matchedItem = HEARING_STAGE_DROPDOWN_ITEMS.find(it => {
      if (it.value === 'Other') return false;
      const vLower = it.value.toLowerCase();
      const lLower = it.label.toLowerCase();
      const sLower = (it.selectVal || '').toLowerCase();
      const rLower = (it.radioVal || '').toLowerCase();
      return vLower === tLower || lLower === tLower || sLower === tLower || rLower === tLower;
    });

    // 2. Substring match fallback only if no exact match found
    if (!matchedItem) {
      matchedItem = HEARING_STAGE_DROPDOWN_ITEMS.find(it => {
        if (it.value === 'Other') return false;
        const vLower = it.value.toLowerCase();
        const lLower = it.label.toLowerCase();
        const sLower = (it.selectVal || '').toLowerCase();
        const rLower = (it.radioVal || '').toLowerCase();
        return tLower.includes(vLower) ||
               (rLower && tLower.includes(rLower)) ||
               (sLower && tLower.includes(sLower));
      });
    }
  }

  if (matchedItem) {
    window.__selectedHearingStage = matchedItem.value;
    if (stageLabel) {
      stageLabel.textContent = matchedItem.label;
      stageLabel.title = matchedItem.label;
    }
    if (otherInputContainer) {
      otherInputContainer.style.display = 'none';
      otherInputContainer.classList.remove('show');
    }
    if (customStageInput) customStageInput.value = '';
    if (hearingProcessInput) hearingProcessInput.value = matchedItem.label;
    if (hearingStageSelect) {
      if (matchedItem.selectVal) hearingStageSelect.value = matchedItem.selectVal;
      else hearingStageSelect.value = matchedItem.value;
    }
    if (radios && radios.length > 0) {
      radios.forEach(r => {
        r.checked = Boolean(matchedItem.radioVal && r.value === matchedItem.radioVal);
      });
    }
  } else if (target) {
    window.__selectedHearingStage = 'Other';
    if (stageLabel) {
      stageLabel.textContent = (target.toLowerCase() === 'other') ? 'Other (अन्य)' : `Other: ${target}`;
      stageLabel.title = target;
    }
    if (otherInputContainer) {
      otherInputContainer.style.display = 'flex';
      otherInputContainer.classList.add('show');
    }
    if (customStageInput) customStageInput.value = (target.toLowerCase() === 'other') ? '' : target;
    if (hearingProcessInput) hearingProcessInput.value = (target.toLowerCase() === 'other') ? (customStageInput ? customStageInput.value.trim() : '') : target;
    if (hearingStageSelect) hearingStageSelect.value = 'Other';
    if (radios && radios.length > 0) {
      radios.forEach(r => {
        r.checked = (r.value === 'Other');
      });
    }
  } else {
    window.__selectedHearingStage = '';
    if (stageLabel) {
      stageLabel.textContent = '-- Choose Hearing Stage --';
      stageLabel.title = '';
    }
    if (otherInputContainer) {
      otherInputContainer.style.display = 'none';
      otherInputContainer.classList.remove('show');
    }
    if (customStageInput) customStageInput.value = '';
    if (hearingProcessInput) hearingProcessInput.value = '';
    if (hearingStageSelect) hearingStageSelect.selectedIndex = 0;
    if (radios && radios.length > 0) {
      radios.forEach(r => { r.checked = false; });
    }
  }

  if (typeof renderHearingStageOptions === 'function') {
    const searchInput = document.getElementById('hearingStageDropdownSearch');
    renderHearingStageOptions(searchInput ? searchInput.value : '');
  }

  // Sync quick stage chip active state
  const stageChips = document.querySelectorAll('#hearing .quick-stage-chip');
  stageChips.forEach(chip => {
    const text = chip.textContent.trim().toLowerCase();
    const isAct = target && (text === target.toLowerCase() ||
      (target.toLowerCase().includes('bail') && text === 'bail') ||
      (target.toLowerCase().includes('framing') && text === 'framing') ||
      (target.toLowerCase().includes('final') && text === 'final order') ||
      (target.toLowerCase().includes('evidence') && text === 'evidence') ||
      (target.toLowerCase().includes('arguments') && text === 'arguments') ||
      (target.toLowerCase().includes('written statement') && text.includes('ws')) ||
      (target.toLowerCase().includes('notice') && text === 'notice'));
    chip.classList.toggle('active', Boolean(isAct));
  });

  if (typeof updateHearingLivePreview === 'function') {
    updateHearingLivePreview();
  }
}
if (typeof syncHearingStageFromValue !== 'undefined') window.syncHearingStageFromValue = syncHearingStageFromValue;

// ── Quick Select Hearing Stage Helper ───────────────────────────────────────
function quickSelectHearingStage(stageName) {
  syncHearingStageFromValue(stageName);
  updateHearingLivePreview();
}
if (typeof quickSelectHearingStage !== 'undefined') {
  window.quickSelectHearingStage = quickSelectHearingStage;
  if (typeof globalThis !== 'undefined') globalThis.quickSelectHearingStage = quickSelectHearingStage;
}

// ── Quick Order Snippet Appender, Filter & Popover ─────────────────────────
function closeHearingSnippetPopover() {
  const popover = document.getElementById('hearingSnippetPopover');
  const btn = document.getElementById('hearingSnippetTriggerBtn');
  if (popover) popover.style.display = 'none';
  if (btn) btn.setAttribute('aria-expanded', 'false');
}
if (typeof closeHearingSnippetPopover !== 'undefined') window.closeHearingSnippetPopover = closeHearingSnippetPopover;

function toggleHearingSnippetPopover(event) {
  if (event) event.stopPropagation();
  const popover = document.getElementById('hearingSnippetPopover');
  const btn = document.getElementById('hearingSnippetTriggerBtn');
  if (!popover) return;
  const isOpen = popover.style.display === 'flex';
  if (isOpen) {
    closeHearingSnippetPopover();
  } else {
    popover.style.display = 'flex';
    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (!document.body.dataset.fdSnippetOutsideBound) {
      document.body.dataset.fdSnippetOutsideBound = 'true';
      document.addEventListener('click', (e) => {
        const wrap = document.getElementById('hearingOrderSnippetsWrap');
        if (wrap && !wrap.contains(e.target)) {
          closeHearingSnippetPopover();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeHearingSnippetPopover();
      });
    }
  }
}
if (typeof toggleHearingSnippetPopover !== 'undefined') window.toggleHearingSnippetPopover = toggleHearingSnippetPopover;

function appendHearingOrderSnippet(snippetText, btnEl) {
  const textarea = document.getElementById('hearingActionTaken');
  if (!textarea) return;
  const current = textarea.value.trim();
  if (current) {
    textarea.value = current + ' ' + snippetText;
  } else {
    textarea.value = snippetText;
  }
  textarea.focus();
  if (btnEl && btnEl.classList) {
    btnEl.classList.add('snippet-copied');
    setTimeout(() => btnEl.classList.remove('snippet-copied'), 600);
  }
  closeHearingSnippetPopover();
}
if (typeof appendHearingOrderSnippet !== 'undefined') window.appendHearingOrderSnippet = appendHearingOrderSnippet;

function filterHearingSnippets(category, tabBtn) {
  const tabs = document.querySelectorAll('#hearingSnippetTabs .snippet-tab-btn');
  tabs.forEach(t => t.classList.remove('active'));
  if (tabBtn) tabBtn.classList.add('active');

  const chips = document.querySelectorAll('#hearingOrderSnippetsList .order-snippet-chip');
  chips.forEach(chip => {
    const cat = chip.dataset.category || 'all';
    if (category === 'all' || cat === category) {
      chip.style.setProperty('display', 'flex', 'important');
      chip.classList.remove('hidden-snippet');
    } else {
      chip.style.setProperty('display', 'none', 'important');
      chip.classList.add('hidden-snippet');
    }
  });
}
if (typeof filterHearingSnippets !== 'undefined') window.filterHearingSnippets = filterHearingSnippets;

// ── Reset Hearing Form for Next Action ─────────────────────────────────────
function resetHearingFormForNext() {
  if (typeof closeHearingSuccessReport === 'function') {
    closeHearingSuccessReport();
  }
  const caseSelect = document.getElementById('hearingCaseSelect');
  if (caseSelect) caseSelect.value = '';
  const caseNoInput = document.getElementById('hearingCaseNo');
  if (caseNoInput) caseNoInput.value = '';
  const triggerLabel = document.getElementById('hearingSelectedLabel');
  if (triggerLabel) triggerLabel.textContent = '-- Choose Case from List --';
  const dateInput = document.getElementById('hearingDate');
  if (dateInput) dateInput.value = '';
  const actionInput = document.getElementById('hearingActionTaken');
  if (actionInput) actionInput.value = '';
  if (typeof syncHearingStageFromValue === 'function') syncHearingStageFromValue('');
  if (typeof renderHearingCaseInfo === 'function') renderHearingCaseInfo('');
  if (typeof renderHearingTabCalendar === 'function') renderHearingTabCalendar();
  if (typeof populateHearingCaseDropdown === 'function') populateHearingCaseDropdown();
  if (caseNoInput) {
    setTimeout(() => caseNoInput.focus(), 100);
  }
}
if (typeof resetHearingFormForNext !== 'undefined') window.resetHearingFormForNext = resetHearingFormForNext;

// ── Quick Court Stage Preset Helper ─────────────────────────────────────────
function setHearingStagePreset(stageText) {
  syncHearingStageFromValue(stageText);
  updateHearingLivePreview();

  // Active badge styling support (backward-compatibility)
  if (typeof event !== 'undefined' && event && event.target) {
    const badge = event.target.closest('.stage-badge, .stage-pill');
    if (badge) {
      document.querySelectorAll('#hearing .stage-badge, #hearing .stage-pill').forEach(b => b.classList.remove('active'));
      badge.classList.add('active');
    }
  }
}

if (typeof setHearingStagePreset !== 'undefined') window.setHearingStagePreset = setHearingStagePreset;

// ── Case-type-aware Court Stage Presets ────────────────────────────────────
// Common core shared by every type + per-type specialist stages.
var HEARING_STAGE_PRESETS = {
  common: [
    { emoji: '📋', label: 'Arguments (बहस)', value: 'Arguments / अंतिम बहस' },
    { emoji: '📑', label: 'Evidence (साक्ष्य)', value: 'Evidence / साक्ष्य-गवाही' },
    { emoji: '✉️', label: 'Notice (समन)', value: 'Notice / Summons (नोटिस-समन)' },
    { emoji: '⚖️', label: 'Framing of Issues (तनकीहात)', value: 'Framing of Issues / तनकीहात' },
    { emoji: '🔍', label: 'Cross Examination (जिरह)', value: 'Cross Examination / जिरह' },
    { emoji: '🏁', label: 'Final Order (फैसला)', value: 'Final Order / फैसला' },
    { emoji: '✅', label: 'Compliance (अनुपालन)', value: 'Compliance / अनुपालन' },
    { emoji: '⏳', label: 'Adjourned (स्थगित)', value: 'Adjourned / स्थगित' },
    { emoji: '📌', label: 'Order Reserved (आदेश आरक्षित)', value: 'Order Reserved / आदेश आरक्षित' }
  ],
  civil: [
    { emoji: '📝', label: 'Written Statement (W.S.)', value: 'Written Statement / जवाबदावा' },
    { emoji: '📄', label: 'Replication (जवाब)', value: 'Replication / जवाबी लिखित बयान' },
    { emoji: '📋', label: 'Rejoinder', value: 'Rejoinder / प्रत्युत्तर' },
    { emoji: '📋', label: 'List of Documents', value: 'List of Documents / दस्तावेज़ सूची' },
    { emoji: '💰', label: 'Interim Application', value: 'Interim Application / अंतरिम प्रार्थना-पत्र' },
    { emoji: '🧾', label: 'Evidence Affidavits', value: 'Evidence by Affidavits / शपथ-पत्र द्वारा साक्ष्य' },
    { emoji: '📜', label: 'Final Arguments', value: 'Final Arguments / अंतिम बहस' },
    { emoji: '📅', label: 'Judgment (निर्णय)', value: 'Judgment / निर्णय' },
    { emoji: '⚡', label: 'Execution (विधिवत् निष्पादन)', value: 'Execution / विधिवत् निष्पादन' },
    { emoji: '🔁', label: 'Review / Appeal Period', value: 'Review-Appeal Period / पुनर्विलोकन-अपील अवधि' }
  ],
  criminal: [
    { emoji: '⚖️', label: 'Bail Hearing (ज़मानत)', value: 'Bail Hearing / ज़मानत सुनवाई' },
    { emoji: '📝', label: 'Charge Sheet ( challan)', value: 'Charge Sheet / चार्जशीट (चालान)' },
    { emoji: '⚖️', label: 'Charging (आरोप तय)', value: 'Charging / आरोप तलब करना' },
    { emoji: '🔍', label: 'PI Status', value: 'Application pending for PI / PI स्थिति' },
    { emoji: '📄', label: 'Statement u/s 313 CrPC', value: 'Statement u/s 313 CrPC / धारा 313 कथन' },
    { emoji: '🔬', label: 'Forensic / Medical Report', value: 'Forensic-Medical Report / फोरेंसिक रिपोर्ट' },
    { emoji: '🏃', label: 'NBW / Process (तलबी)', value: 'NBW-Process Issued / तलबी-वारंट जारी' },
    { emoji: '🧑‍⚖️', label: 'Plea of Guilt (स्वीकारोक्ति)', value: 'Plea of Guilt / स्वीकारोक्ति' },
    { emoji: '📜', label: 'Judgment (सजा/बरी)', value: 'Judgment / निर्णय (सजा-बरी)' }
  ],
  state: [
    { emoji: '⚖️', label: 'Bail Hearing (ज़मानत)', value: 'Bail Hearing / ज़मानत सुनवाई' },
    { emoji: '📝', label: 'Charge Sheet (चालान)', value: 'Charge Sheet / चार्जशीट (चालान)' },
    { emoji: '🔍', label: 'PI Status', value: 'Application pending for PI / PI स्थिति' },
    { emoji: '📄', label: 'Statement u/s 313 CrPC', value: 'Statement u/s 313 CrPC / धारा 313 कथन' },
    { emoji: '🏁', label: 'Final Order (फैसला)', value: 'Final Order / फैसला' }
  ],
  complaint: [
    { emoji: '✉️', label: 'Pre-summoning Evidence', value: 'Pre-summoning Evidence / समन पूर्व साक्ष्य' },
    { emoji: '⚖️', label: 'Summoning Order (समन आदेश)', value: 'Summoning Order / समनीकरण आदेश' },
    { emoji: '⚖️', label: 'Bail Hearing (ज़मानत)', value: 'Bail Hearing / ज़मानत सुनवाई' },
    { emoji: '📝', label: 'Plea in Absence', value: 'Plea in Absence / अनुपस्थिति में पैरवी' },
    { emoji: '🏁', label: 'Final Order (फैसला)', value: 'Final Order / फैसला' }
  ],
  family: [
    { emoji: '🧾', label: 'Maintenance Application', value: 'Maintenance Application / भरण-पोषण प्रार्थना' },
    { emoji: '💞', label: 'Mediation (सुलह)', value: 'Mediation / मेडिएशन-सुलह' },
    { emoji: '🔬', label: 'Counselling Session', value: 'Counselling / परामर्श सत्र' },
    { emoji: '💰', label: 'Interim Maintenance', value: 'Interim Maintenance / अंतरिम भरण-पोषण' },
    { emoji: '📜', label: 'Evidence (साक्ष्य)', value: 'Evidence / साक्ष्य-गवाही' },
    { emoji: '🏁', label: 'Final Order (फैसला)', value: 'Final Order / फैसला' }
  ],
  revenue: [
    { emoji: '📜', label: 'Khasra / Record Correction', value: 'Khasra-Gata Record Correction / खसरा-गाटा शुद्धि' },
    { emoji: '🗺️', label: ' demarcation (भू-निर्धारण)', value: 'Demarcation / भू-निर्धारण' },
    { emoji: '🧾', label: 'Mutation (दाखिल-खारिज)', value: 'Mutation Entry / दाखिल-खारिज' },
    { emoji: '💰', label: 'Compensation Award', value: 'Compensation Award / प्रतिकर निर्णय' },
    { emoji: '📑', label: 'Partition Suit Evidence', value: 'Partition Evidence / बंटवारा साक्ष्य' },
    { emoji: '🏁', label: 'Final Order (फैसला)', value: 'Final Order / फैसला' }
  ],
  misc: [
    { emoji: '🏛️', label: 'Court Fee Defect', value: 'Court Fee Defect / न्याय शुल्क आपत्ति' },
    { emoji: '📄', label: 'Vakalatnama Verification', value: 'Vakalatnama Verification / वकालतनामा जाँच' },
    { emoji: '📋', label: 'Office Report (विभागीय)', value: 'Office Report / विभागीय रिपोर्ट' },
    { emoji: '📦', label: 'Case Transfer', value: 'Case Transfer / मुकदमा स्थानांतरण' }
  ]
};

// Render pills for a given case type into #hearingStagePillsWrap
function renderHearingStagePills(caseType) {
  const wrap = document.getElementById('hearingStagePillsWrap');
  if (!wrap) return;

  const rawType = (caseType || '').trim().toLowerCase();
  let key = 'common';
  if (rawType.includes('civil')) key = 'civil';
  else if (rawType.includes('criminal')) key = 'criminal';
  else if (rawType.includes('state')) key = 'state';
  else if (rawType.includes('complaint')) key = 'complaint';
  else if (rawType.includes('family')) key = 'family';
  else if (rawType.includes('revenue')) key = 'revenue';
  else if (rawType.includes('misc')) key = 'misc';

  const common = HEARING_STAGE_PRESETS.common;
  const specific = (key !== 'common' && HEARING_STAGE_PRESETS[key]) || [];

  const getLucideIcon = (label) => {
    const l = (label || '').toLowerCase();
    if (l.includes('argument') || l.includes('बहस')) return 'lucide:message-square';
    if (l.includes('evidence') || l.includes('साक्ष्य')) return 'lucide:file-text';
    if (l.includes('notice') || l.includes('समन')) return 'lucide:mail';
    if (l.includes('bail') || l.includes('ज़मानत')) return 'lucide:scale';
    if (l.includes('written') || l.includes('w.s') || l.includes('जवाब')) return 'lucide:edit-3';
    if (l.includes('framing') || l.includes('तनकीहात')) return 'lucide:scale';
    if (l.includes('cross') || l.includes('जिरह')) return 'lucide:search';
    if (l.includes('final') || l.includes('फैसला')) return 'lucide:flag';
    if (l.includes('compliance') || l.includes('अनुपालन')) return 'lucide:check-circle-2';
    if (l.includes('adjourned') || l.includes('स्थगित')) return 'lucide:hourglass';
    if (l.includes('reserved') || l.includes('आरक्षित')) return 'lucide:bookmark';
    if (l.includes('judgment') || l.includes('निर्णय')) return 'lucide:gavel';
    if (l.includes('mediation') || l.includes('सुलह')) return 'lucide:users';
    return 'lucide:file';
  };

  const renderBadgeContent = (p) => {
    const icon = getLucideIcon(p.label);
    return `<iconify-icon icon="${icon}"></iconify-icon> ${escapeHtml(p.label)}`;
  };

  let html = '';
  if (specific.length > 0) {
    html += specific.map(p =>
      `<button type="button" class="stage-badge stage-pill stage-pill-specific" onclick="setHearingStagePreset('${escapeHtml(p.value).replace(/'/g, "\\'")}')">${renderBadgeContent(p)}</button>`
    ).join('');
  }
  html += common.map(p =>
    `<button type="button" class="stage-badge stage-pill" onclick="setHearingStagePreset('${escapeHtml(p.value).replace(/'/g, "\\'")}')">${renderBadgeContent(p)}</button>`
  ).join('');

  wrap.innerHTML = html;
}

if (typeof renderHearingStagePills !== 'undefined') window.renderHearingStagePills = renderHearingStagePills;

// ── Live Hearing Progression Preview Updater ─────────────────────────────────
function updateHearingLivePreview() {
  const dateInput = document.getElementById('hearingDate');
  const processInput = document.getElementById('hearingProcess');
  const stageSelect = document.getElementById('hearingStage');
  const customInput = document.getElementById('customStage');
  const dateVal = dateInput ? dateInput.value : '';

  let processVal = processInput ? processInput.value.trim() : '';
  if (!processVal && stageSelect) {
    if (stageSelect.value === 'Other' && customInput) {
      processVal = customInput.value.trim();
    } else if (stageSelect.value && stageSelect.value !== 'Other') {
      processVal = stageSelect.value.trim();
    }
  }

  const nextDateDisplay = document.getElementById('hearingNextDateDisplay');
  const nextProcessDisplay = document.getElementById('hearingNextProcessDisplay');
  const nextDayNameDisplay = document.getElementById('hearingNextDayNameDisplay');
  const intervalDisplay = document.getElementById('hearingIntervalDisplay');
  const dateReadableInput = document.getElementById('hearingDateReadable');

  if (nextProcessDisplay) {
    nextProcessDisplay.textContent = processVal || '— (Specify Stage)';
  }

  if (!dateVal) {
    if (nextDateDisplay) nextDateDisplay.textContent = 'Select Date Below';
    if (nextDayNameDisplay) nextDayNameDisplay.textContent = 'Choose date below';
    if (intervalDisplay) intervalDisplay.textContent = '—';
    if (dateReadableInput) {
      if ('value' in dateReadableInput) dateReadableInput.value = '—';
      dateReadableInput.textContent = '—';
    }
    const sundayAlert = document.getElementById('hearingSundayAlert');
    if (sundayAlert) sundayAlert.style.display = 'none';
    const stickyDate = document.getElementById('stickyBarDateDisplay');
    const stickyStage = document.getElementById('stickyBarStageDisplay');
    if (stickyDate) stickyDate.textContent = 'Select Date';
    if (stickyStage) stickyStage.textContent = processVal || 'Specify Stage';
    const dockDate = document.getElementById('dockDateDisplay');
    const dockStage = document.getElementById('dockStageDisplay');
    const dockInterval = document.getElementById('dockIntervalDisplay');
    if (dockDate) dockDate.textContent = 'Select Date';
    if (dockStage) dockStage.textContent = processVal || 'Specify Stage';
    if (dockInterval) dockInterval.textContent = '—';
    const submitSummary = document.getElementById('hearingSubmitSummary');
    const submitDateVal = document.getElementById('hearingSubmitDateVal');
    const submitStageVal = document.getElementById('hearingSubmitStageVal');
    if (submitDateVal) submitDateVal.textContent = 'Select date above';
    if (submitStageVal) submitStageVal.textContent = processVal || 'Specify stage';
    if (submitSummary) submitSummary.style.display = 'none';
    return;
  }

  const daysOfWeek = ['Sunday (रविवार)', 'Monday (सोमवार)', 'Tuesday (मंगलवार)', 'Wednesday (बुधवार)', 'Thursday (गुरुवार)', 'Friday (शुक्रवार)', 'Saturday (शनिवार)'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const parts = dateVal.split('-');
  const selectedDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  const dayName = daysOfWeek[selectedDate.getDay()];
  const formattedReadable = `${parts[2]} ${months[selectedDate.getMonth()]} ${parts[0]} (${dayName.split(' ')[0]})`;

  if (dateReadableInput) {
    if ('value' in dateReadableInput) dateReadableInput.value = formattedReadable;
    dateReadableInput.textContent = formattedReadable;
  }
  if (nextDateDisplay) nextDateDisplay.textContent = formatDateDMY(dateVal);
  if (nextDayNameDisplay) nextDayNameDisplay.textContent = dayName;

  // Sunday alert toggle
  const isSunday = selectedDate.getDay() === 0;
  const sundayAlert = document.getElementById('hearingSundayAlert');
  if (sundayAlert) {
    sundayAlert.style.display = isSunday ? 'flex' : 'none';
  }

  // Update mobile sticky bar & desktop docked bar
  const stickyDate = document.getElementById('stickyBarDateDisplay');
  const stickyStage = document.getElementById('stickyBarStageDisplay');
  if (stickyDate) stickyDate.textContent = `${formatDateDMY(dateVal)} (${dayName.split(' ')[0]})`;
  if (stickyStage) stickyStage.textContent = processVal || 'Specify Stage';

  const dockDate = document.getElementById('dockDateDisplay');
  const dockStage = document.getElementById('dockStageDisplay');
  const dockInterval = document.getElementById('dockIntervalDisplay');
  if (dockDate) dockDate.textContent = `${formatDateDMY(dateVal)} (${dayName.split(' ')[0]})`;
  if (dockStage) dockStage.textContent = processVal || 'Specify Stage';

  // Calculate day difference from today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);
  const diffTime = selectedDate.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (dockInterval) {
    if (diffDays === 0) {
      dockInterval.textContent = '🎯 Today';
    } else if (diffDays === 1) {
      dockInterval.textContent = '⚡ Tomorrow';
    } else if (diffDays > 1) {
      dockInterval.textContent = `+${diffDays} Days`;
    } else {
      dockInterval.textContent = `${Math.abs(diffDays)} Days ago`;
    }
  }

  if (intervalDisplay) {
    if (diffDays === 0) {
      intervalDisplay.textContent = '🎯 Today (आज)';
    } else if (diffDays === 1) {
      intervalDisplay.textContent = '⚡ Tomorrow (कल)';
    } else if (diffDays > 1) {
      intervalDisplay.textContent = `📅 In ${diffDays} Days (+${Math.round(diffDays / 7)} Wks)`;
    } else {
      intervalDisplay.textContent = `⚠️ Past Date (${Math.abs(diffDays)} Days ago)`;
    }
  }

  const submitSummary = document.getElementById('hearingSubmitSummary');
  const submitDateVal = document.getElementById('hearingSubmitDateVal');
  const submitStageVal = document.getElementById('hearingSubmitStageVal');
  if (submitDateVal) {
    let relBadge = diffDays === 0 ? 'Today' : (diffDays === 1 ? 'Tomorrow' : (diffDays > 1 ? `in ${diffDays} days` : `${Math.abs(diffDays)} days ago`));
    submitDateVal.textContent = `${formatDateDMY(dateVal)} (${relBadge})`;
  }
  if (submitStageVal) {
    submitStageVal.textContent = processVal || 'Specify stage';
  }
  if (submitSummary) {
    const isComplete = Boolean(dateVal && processVal && processVal.trim() !== '' && processVal !== '-- Select an option --');
    submitSummary.style.display = isComplete ? 'flex' : 'none';
  }
}

if (typeof updateHearingLivePreview !== 'undefined') window.updateHearingLivePreview = updateHearingLivePreview;

function openShortcutsModal() {
  const modal = document.getElementById('hearingShortcutsModal');
  if (modal) {
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
  }
}
window.openShortcutsModal = openShortcutsModal;

function closeShortcutsModal() {
  const modal = document.getElementById('hearingShortcutsModal');
  if (modal) {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
  }
}
window.closeShortcutsModal = closeShortcutsModal;

function toggleFastBatchMode() {
  const trigger = document.getElementById('hearingDropdownTrigger');
  if (trigger) {
    trigger.click();
    const searchInput = document.getElementById('hearingDropdownSearch');
    if (searchInput) searchInput.focus();
  }
}
window.toggleFastBatchMode = toggleFastBatchMode;

// ==============================================================================
// Edit Previous Hearing Date (in Update Hearing tab)
// ==============================================================================

// Track the hearing record currently being edited
var _editingPrevHearingCaseNo = null;
var _editingPrevHearingRecord = null;

function toggleEditPrevDate() {
  const displayEl = document.getElementById('hearingInfoPrevDate');
  const prevDateDisp = document.getElementById('hearingPrevDateDisplay');
  const editEl    = document.getElementById('hearingInfoPrevDateEdit');
  const editBtn   = document.getElementById('editPrevDateBtn');
  const saveBtn   = document.getElementById('savePrevDateBtn');
  if (!editEl) return;

  const isEditing = editEl.style.display !== 'none';

  if (isEditing) {
    // Cancel – go back to display mode
    editEl.style.display = 'none';
    if (prevDateDisp) prevDateDisp.style.display = '';
    if (displayEl) displayEl.style.display = 'none';
    if (saveBtn) saveBtn.style.display = 'none';
    if (editBtn) {
      editBtn.innerHTML = '<iconify-icon icon="lucide:edit-3"></iconify-icon> Edit Previous Date';
      editBtn.title = 'Edit previous date';
    }
  } else {
    // Enter edit mode – pre-fill with raw ISO date from the stored record
    const rawDate = _editingPrevHearingRecord ? (_editingPrevHearingRecord.hearing_date || '') : '';
    editEl.value = rawDate;
    editEl.style.display = '';
    if (prevDateDisp) prevDateDisp.style.display = 'none';
    if (displayEl) displayEl.style.display = 'none';
    if (saveBtn) saveBtn.style.display = '';
    if (editBtn) {
      editBtn.innerHTML = '<iconify-icon icon="lucide:x"></iconify-icon> Cancel';
      editBtn.title = 'Cancel edit';
    }
  }
}
if (typeof toggleEditPrevDate !== 'undefined') window.toggleEditPrevDate = toggleEditPrevDate;

async function savePrevDateEdit() {
  const editEl    = document.getElementById('hearingInfoPrevDateEdit');
  const displayEl = document.getElementById('hearingInfoPrevDate');
  const prevDateDisp = document.getElementById('hearingPrevDateDisplay');
  const editBtn   = document.getElementById('editPrevDateBtn');
  const saveBtn   = document.getElementById('savePrevDateBtn');
  const caseNoEl  = document.getElementById('hearingCaseNo');

  if (!editEl || !editEl.value) {
    showToastNotification('⚠️ Please select a valid date first.', 2200);
    return;
  }

  const newDate  = editEl.value;           // YYYY-MM-DD
  const caseNo   = caseNoEl ? caseNoEl.value.trim() : (_editingPrevHearingCaseNo || '');

  if (!caseNo) {
    showToastNotification('⚠️ No case selected. Please load a case first.', 2200);
    return;
  }

  // Update in Supabase hearings table (update the most-recent past hearing for this case)
  if (supabaseClient && _editingPrevHearingRecord && _editingPrevHearingRecord.id) {
    try {
      const { error } = await supabaseClient
        .from('hearings')
        .update({ hearing_date: newDate })
        .eq('id', _editingPrevHearingRecord.id);
      if (error) console.error('Supabase prev date update error:', error);
    } catch (e) {
      console.error('Supabase prev date update exception:', e);
    }
  }

  // Update local allHearingRecords array
  if (_editingPrevHearingRecord) {
    _editingPrevHearingRecord.hearing_date = newDate;
  }

  // Refresh display
  const formatted = formatDateDMY(newDate);
  if (displayEl) {
    displayEl.value = formatted;
    displayEl.textContent = formatted;
  }
  if (prevDateDisp) {
    prevDateDisp.textContent = formatted;
    prevDateDisp.style.display = '';
  }

  // Return to read-only mode
  if (editEl)   editEl.style.display   = 'none';
  if (displayEl) displayEl.style.display = 'none';
  if (saveBtn)  saveBtn.style.display  = 'none';
  if (editBtn)  {
    editBtn.innerHTML = '<iconify-icon icon="lucide:edit-3"></iconify-icon> Edit Previous Date';
    editBtn.title = 'Edit previous date';
  }

  showToastNotification(`✅ Previous date for ${caseNo} updated to ${formatted}`, 2500);

  // Refresh tables so changed date reflects everywhere
  refreshAllCaseTables();
}
if (typeof savePrevDateEdit !== 'undefined') window.savePrevDateEdit = savePrevDateEdit;

// ==============================================================================
// Clipboard Copy & Modular Toast System
// ==============================================================================
const TOAST_ICONS = {
  success:
    '<svg class="lucide lucide-check-circle-2" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>' +
    '</svg>',
  error:
    '<svg class="lucide lucide-x-circle" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>' +
    '</svg>',
  warning:
    '<svg class="lucide lucide-alert-triangle" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>' +
    '</svg>',
  info:
    '<svg class="lucide lucide-info" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>' +
    '</svg>',
  neutral:
    '<svg class="lucide lucide-bell" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>' +
    '</svg>'
};

const TOAST_CLOSE_ICON =
  '<svg class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>' +
  '</svg>';

const MAX_TOASTS = 3;

function getToastRegion() {
  let region = document.getElementById('toast-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'toast-region';
    region.className = 'toast-region';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'false');
    document.body.appendChild(region);
  }
  return region;
}

/**
 * showToast({
 *   variant:     'success' | 'error' | 'warning' | 'info' | 'neutral',
 *   title:       string,
 *   description: string,
 *   action:      { label, onClick },
 *   duration:    number // ms; 0 = persistent; default 3500
 * })
 * Also supports shorthand: showToast(title, variantOrDuration)
 */
function showToast(opts, secondaryArg) {
  // Normalize arguments if called as showToast(title, variantOrDuration)
  if (typeof opts === 'string') {
    let title = opts;
    let variant = 'neutral';
    let duration = 3500;

    if (typeof secondaryArg === 'number') {
      duration = secondaryArg;
    } else if (typeof secondaryArg === 'string') {
      variant = secondaryArg;
    }

    // Auto-detect variant from emoji or keywords if not explicitly set
    if (variant === 'neutral') {
      const lower = title.toLowerCase();
      if (title.includes('✅') || title.includes('✓') || lower.includes('success') || lower.includes('restored')) {
        variant = 'success';
      } else if (title.includes('⚠️') || lower.includes('warn') || lower.includes('offline')) {
        variant = 'warning';
      } else if (title.includes('❌') || lower.includes('fail') || lower.includes('error')) {
        variant = 'error';
      } else if (title.includes('📋') || title.includes('ℹ️') || lower.includes('copied') || lower.includes('info')) {
        variant = 'info';
      }
    }

    opts = {
      title: title,
      variant: variant,
      duration: duration
    };
  }

  opts = opts || {};
  const variant = opts.variant || 'neutral';
  const title = opts.title || '';
  const desc = opts.description || '';
  const action = opts.action || null;
  const duration = opts.duration === undefined ? 3500 : opts.duration;

  const region = getToastRegion();

  // Enforce max stack
  let activeCount = 0;
  for (let i = 0; i < region.children.length; i++) {
    if (!region.children[i].classList.contains('is-leaving')) activeCount++;
  }
  while (activeCount >= MAX_TOASTS) {
    for (let i = 0; i < region.children.length; i++) {
      const t = region.children[i];
      if (!t.classList.contains('is-leaving')) {
        t.remove();
        activeCount--;
        break;
      }
    }
  }

  const el = document.createElement('div');
  el.className = 'toast toast--' + variant;

  const icon = document.createElement('span');
  icon.className = 'toast__icon';
  icon.innerHTML = TOAST_ICONS[variant] || TOAST_ICONS.neutral;
  el.appendChild(icon);

  const content = document.createElement('div');
  content.className = 'toast__content';

  const titleEl = document.createElement('p');
  titleEl.className = 'toast__title';
  titleEl.textContent = title;
  content.appendChild(titleEl);

  if (desc) {
    const descEl = document.createElement('p');
    descEl.className = 'toast__desc';
    descEl.textContent = desc;
    content.appendChild(descEl);
  }
  el.appendChild(content);

  const aside = document.createElement('div');
  aside.className = 'toast__aside';

  let leaving = false;
  function dismiss() {
    if (leaving) return;
    leaving = true;
    el.classList.remove('is-paused');
    el.classList.add('is-leaving');

    let done = false;
    function finish() {
      if (done) return;
      done = true;
      el.removeEventListener('animationend', onEnd);
      el.remove();
    }
    function onEnd(e) {
      if (e.animationName === 'toast-out') finish();
    }
    el.addEventListener('animationend', onEnd);
    setTimeout(finish, 200);
  }

  if (action && action.label) {
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'toast__action';
    actionBtn.textContent = action.label;
    actionBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (typeof action.onClick === 'function') action.onClick();
      dismiss();
    });
    aside.appendChild(actionBtn);
  }

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'toast__close';
  closeBtn.setAttribute('aria-label', 'Dismiss notification');
  closeBtn.innerHTML = TOAST_CLOSE_ICON;
  closeBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    dismiss();
  });
  aside.appendChild(closeBtn);

  el.appendChild(aside);

  // Progress bar + auto-dismiss timer (with reliable JS fallback + hover/focus pause)
  if (duration > 0) {
    el.style.setProperty('--toast-duration', duration + 'ms');

    const progress = document.createElement('div');
    progress.className = 'toast__progress';

    const bar = document.createElement('div');
    bar.className = 'toast__progress-bar';

    progress.appendChild(bar);
    el.appendChild(progress);

    let remaining = duration;
    let startedAt = Date.now();
    let timerId = setTimeout(dismiss, remaining);

    function pause() {
      if (leaving) return;
      el.classList.add('is-paused');
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
        remaining = Math.max(0, remaining - (Date.now() - startedAt));
      }
    }
    function resume() {
      if (leaving) return;
      el.classList.remove('is-paused');
      if (timerId === null) {
        startedAt = Date.now();
        timerId = setTimeout(dismiss, remaining);
      }
    }

    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', function (e) {
      if (!el.contains(e.relatedTarget)) resume();
    });

    bar.addEventListener('animationend', function (e) {
      if (e.animationName === 'toast-progress') {
        if (timerId !== null) {
          clearTimeout(timerId);
          timerId = null;
        }
        dismiss();
      }
    });
  }

  region.appendChild(el);
  return { dismiss, el };
}

function showToastNotification(message, durationOrVariant = 2500) {
  if (typeof message === 'object' && message !== null) {
    return showToast(message);
  }
  return showToast(message, durationOrVariant);
}

function showCaseBookToast(message, variant = 'success') {
  return showToast(message, variant);
}

if (typeof window !== 'undefined') {
  window.showToast = showToast;
  window.showToastNotification = showToastNotification;
  window.showCaseBookToast = showCaseBookToast;
}

function fallbackCopyText(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  textArea.style.top = '0';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    console.error('Fallback copy error:', err);
  }
  document.body.removeChild(textArea);
}

function copyCaseNumberToClipboard(caseNumber, triggerEl = null) {
  if (!caseNumber || caseNumber === '—') return;
  const cleanNo = caseNumber.trim();

  const showFeedback = () => {
    showToastNotification(`📋 Copied: ${cleanNo}`);
    if (triggerEl) {
      triggerEl.classList.add('copy-success-pulse');
      setTimeout(() => {
        triggerEl.classList.remove('copy-success-pulse');
      }, 500);
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(cleanNo).then(showFeedback).catch(() => {
      fallbackCopyText(cleanNo);
      showFeedback();
    });
  } else {
    fallbackCopyText(cleanNo);
    showFeedback();
  }
}
if (typeof copyCaseNumberToClipboard !== 'undefined') window.copyCaseNumberToClipboard = copyCaseNumberToClipboard;

function searchCaseInRegister(caseNo) {
  if (!caseNo) return;
  if (typeof showTab === 'function') {
    showTab('all');
  }
  const applySearch = () => {
    const input = document.getElementById('allCasesSearchInput') || document.getElementById('globalSearch');
    if (input) {
      input.value = caseNo;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (typeof renderUnifiedCasesView === 'function') {
      renderUnifiedCasesView();
    } else if (typeof filterCaseTables === 'function') {
      filterCaseTables(false);
    }
  };
  applySearch();
  setTimeout(applySearch, 60);
  setTimeout(applySearch, 200);
}
if (typeof searchCaseInRegister !== 'undefined') window.searchCaseInRegister = searchCaseInRegister;

function filterCaseTables(forceShowAll = false) {
  const searchInput = document.getElementById('globalSearch');
  const allCasesInput = document.getElementById('allCasesSearchInput');
  if (searchInput && allCasesInput && searchInput.value && !allCasesInput.value) {
    allCasesInput.value = searchInput.value;
  }
  if (typeof renderUnifiedCasesView === 'function') {
    renderUnifiedCasesView();
  }
  const courtFilter = document.getElementById('searchCourtFilter');
  const typeFilter = document.getElementById('searchTypeFilter');
  const statusFilter = document.getElementById('searchStatusFilter');
  const dateFilter = document.getElementById('searchDateFilter');
  const countBadge = document.getElementById('searchResultCountBadge');
  const clearBtn = document.getElementById('clearSearchBtn');

  const query = (searchInput?.value || '').trim().toLowerCase();
  const selectedCourt = (courtFilter?.value || '').trim().toLowerCase();
  const selectedType = (typeFilter?.value || '').trim().toLowerCase();
  const selectedStatus = (statusFilter?.value || '').trim().toLowerCase();
  const selectedDate = (dateFilter?.value || '').trim().toLowerCase();

  const resultsTable = document.querySelector('#search .search-results-table');
  const resultsBody = resultsTable?.querySelector('tbody');

  const totalStatEl = document.getElementById('myCasesTotalStat');
  const pendingStatEl = document.getElementById('myCasesPendingStat');
  const todayStatEl = document.getElementById('myCasesTodayStat');
  const undatedStatEl = document.getElementById('myCasesUndatedStat');
  const disposedStatEl = document.getElementById('myCasesDisposedStat');

  const todayStr = (typeof getTodayDateString === 'function') ? getTodayDateString() : toISODate(new Date());
  const pendingCount = allCaseRecords.filter(c => !(typeof isCaseDisposed === 'function' ? isCaseDisposed(c) : (c.caseStatus || '').toLowerCase().includes('dispose'))).length;
  const disposedCount = allCaseRecords.filter(c => (typeof isCaseDisposed === 'function' ? isCaseDisposed(c) : (c.caseStatus || '').toLowerCase().includes('dispose'))).length;
  const todayCount = allCaseRecords.filter(c => toISODate(c.nextHearing) === todayStr).length;
  const undatedCount = allCaseRecords.filter(c => {
    const isDisp = (typeof isCaseDisposed === 'function') ? isCaseDisposed(c) : (c.caseStatus || '').toLowerCase().includes('dispose');
    if (isDisp) return false; // disposed/decided = closed, not undated
    const nh = c.nextHearing;
    if (!nh || nh === '—' || nh === 'null' || !String(nh).trim()) return true;
    const iso = toISODate(nh);
    return !iso || iso < todayStr; // passed without being forwarded
  }).length;

  if (totalStatEl) totalStatEl.textContent = String(allCaseRecords.length);
  if (pendingStatEl) pendingStatEl.textContent = String(pendingCount);
  if (todayStatEl) todayStatEl.textContent = String(todayCount);
  if (undatedStatEl) undatedStatEl.textContent = String(undatedCount);
  if (disposedStatEl) disposedStatEl.textContent = String(disposedCount);

  // Update Category Segmented Tabs Counts
  const catAllEl = document.getElementById('catCountAll');
  const catCivilEl = document.getElementById('catCountCivil');
  const catStateEl = document.getElementById('catCountState');
  const catFamilyEl = document.getElementById('catCountFamily');
  const catRevenueEl = document.getElementById('catCountRevenue');
  const catMiscCivilEl = document.getElementById('catCountMiscCivil');
  const catMiscCriminalEl = document.getElementById('catCountMiscCriminal');
  const catComplaintEl = document.getElementById('catCountComplaint');

  if (catAllEl) catAllEl.textContent = String(allCaseRecords.length);
  if (catCivilEl) catCivilEl.textContent = String(allCaseRecords.filter(c => (c.caseType || 'civil').toLowerCase() === 'civil').length);
  if (catStateEl) catStateEl.textContent = String(allCaseRecords.filter(c => (c.caseType || '').toLowerCase() === 'state').length);
  if (catFamilyEl) catFamilyEl.textContent = String(allCaseRecords.filter(c => (c.caseType || '').toLowerCase() === 'family').length);
  if (catRevenueEl) catRevenueEl.textContent = String(allCaseRecords.filter(c => (c.caseType || '').toLowerCase() === 'revenue').length);
  if (catMiscCivilEl) catMiscCivilEl.textContent = String(allCaseRecords.filter(c => (c.caseType || '').toLowerCase() === 'misc_civil').length);
  if (catMiscCriminalEl) catMiscCriminalEl.textContent = String(allCaseRecords.filter(c => (c.caseType || '').toLowerCase() === 'misc_criminal').length);
  if (catComplaintEl) catComplaintEl.textContent = String(allCaseRecords.filter(c => (c.caseType || '').toLowerCase() === 'complaint').length);

  // Sync Category Segmented Tabs Active State
  const catTabBar = document.getElementById('caseCategoryTabBar');
  if (catTabBar) {
    catTabBar.querySelectorAll('.tab-btn').forEach(b => {
      const bCat = (b.getAttribute('data-category') || '').trim().toLowerCase();
      const isActive = bCat === selectedType;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  if (typeof initCategoryTabBarScroll === 'function') {
    initCategoryTabBarScroll();
  }

  let matches = allCaseRecords;

  // 1. Filter by Case Type
  if (selectedType) {
    matches = matches.filter(c => (c.caseType || 'civil').toLowerCase() === selectedType);
  }

  // 2. Filter by Court
  if (selectedCourt) {
    matches = matches.filter(c => {
      const courtVal = (c.courtName || c.criminalCourtName || '').trim().toLowerCase();
      return courtVal === selectedCourt;
    });
  }

  // 3. Filter by Case Status
  if (selectedStatus) {
    matches = matches.filter(c => {
      const isDisposed = (typeof isCaseDisposed === 'function') ? isCaseDisposed(c) : (c.caseStatus || '').toLowerCase().includes('dispose');
      if (selectedStatus === 'disposed') return isDisposed;
      if (selectedStatus === 'pending') return !isDisposed;
      return true;
    });
  }

  // 4. Filter by Hearing Schedule
  if (selectedDate) {
    const todayStr = (typeof getTodayDateString === 'function') ? getTodayDateString() : toISODate(new Date());
    if (selectedDate === 'today') {
      matches = matches.filter(c => toISODate(c.nextHearing) === todayStr);
    } else if (selectedDate === 'upcoming') {
      const weekAhead = new Date();
      weekAhead.setDate(weekAhead.getDate() + 7);
      const weekAheadStr = toISODate(weekAhead);
      matches = matches.filter(c => {
        if (!c.nextHearing || c.nextHearing === '—' || c.nextHearing === 'null') return false;
        const iso = toISODate(c.nextHearing);
        return iso && iso >= todayStr && iso <= weekAheadStr;
      });
    } else if (selectedDate === 'undated') {
      matches = matches.filter(c => {
        const isDisp = (typeof isCaseDisposed === 'function') ? isCaseDisposed(c) : (c.caseStatus || '').toLowerCase().includes('dispose');
        if (isDisp) return false; // disposed/decided = closed, not undated
        const nh = c.nextHearing;
        if (!nh || nh === '—' || nh === 'null' || String(nh).trim() === '') return true;
        const iso = toISODate(nh);
        return !iso || iso < todayStr;
      });
    } else if (selectedDate === 'scheduled') {
      matches = matches.filter(c => c.nextHearing && c.nextHearing !== '—' && c.nextHearing !== 'null' && c.nextHearing.trim() !== '');
    }
  }

  // 5. Filter by Search Query
  if (query) {
    matches = matches.filter(c => {
      const haystack = [
        c.caseNo,
        c.criminalCaseNumber,
        c.caseName,
        c.plaintiff,
        c.defendant,
        c.victimName,
        c.accusedName,
        c.clientName,
        c.criminalClientName,
        c.clientNumber,
        c.criminalClientNumber,
        c.courtName,
        c.criminalCourtName,
        c.policeStation,
        c.crimeSection,
        c.crimeNumber,
        c.caseType,
        c.caseStatus,
        remarksToPlainText(c.remark || c.remarks),
        c.hearingProcess
      ].filter(Boolean).join(' ').toLowerCase();

      return haystack.includes(query);
    });
  }

  if (countBadge) {
    countBadge.innerHTML = `Showing <strong>${matches.length}</strong> of <strong>${allCaseRecords.length}</strong> Cases`;
  }
  const tableRowsInfo = document.getElementById('searchTableRowsInfo');
  if (tableRowsInfo) {
    if (matches.length === 0) {
      tableRowsInfo.innerHTML = `Showing 0 to 0 rows of ${allCaseRecords.length}`;
    } else {
      tableRowsInfo.innerHTML = `Showing <strong>1</strong> to <strong>${matches.length}</strong> rows of <strong>${allCaseRecords.length}</strong>`;
    }
  }
  if (typeof updateMobileFilterBadges === 'function') {
    updateMobileFilterBadges();
  }

  if (!resultsBody) return;

  if (matches.length === 0) {
    resultsBody.innerHTML = '<tr><td colspan="5" class="no-results">No cases found matching the specified filters. Try clearing or changing your filters.</td></tr>';
    renderSelectedCaseDetails(null);
    return;
  }

  resultsBody.innerHTML = '';
  matches.forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.className = `clickable-row ${index === 0 ? 'selected-row' : ''}`;

    const caseNumber = item.caseNo || item.criminalCaseNumber || '—';
    const caseName = item.caseName || (item.plaintiff ? `${item.plaintiff} vs ${item.defendant}` : (item.victimName ? `${item.victimName} vs ${item.accusedName}` : '—'));
    const courtName = item.courtName || item.criminalCourtName || '—';
    const nextHearing = formatDateDMY(item.nextHearing);

    tr.innerHTML = `
      <td class="cell-idx">${index + 1}</td>
      <td class="cell-case-no"><strong>${escapeHtml(caseNumber)}</strong></td>
      <td class="cell-title"><div class="case-title-text">${escapeHtml(caseName)}</div></td>
      <td class="cell-court">${escapeHtml(courtName)}</td>
      <td class="cell-date">${nextHearing}</td>
    `;

    tr.addEventListener('click', () => {
      resultsBody.querySelectorAll('tr').forEach(r => r.classList.remove('selected-row'));
      tr.classList.add('selected-row');
      window.currentSelectedCase = item;
      if (typeof renderSelectedCaseDetails === 'function') {
        renderSelectedCaseDetails(item);
      
      openCaseDetailsFullModal(item)
      }
      if (typeof openCaseDetailsFullModal === 'function') {
        openCaseDetailsFullModal(item);
      }
    });

    resultsBody.appendChild(tr);
  });

  renderSelectedCaseDetails(matches[0]);
}

if (typeof filterCaseTables !== 'undefined') window.filterCaseTables = filterCaseTables;

function setQuickCaseFilter(filterType, evt = null) {
  const searchInput = document.getElementById('globalSearch');
  const typeFilter = document.getElementById('searchTypeFilter');
  const courtFilter = document.getElementById('searchCourtFilter');
  const statusFilter = document.getElementById('searchStatusFilter');
  const dateFilter = document.getElementById('searchDateFilter');

  if (searchInput) searchInput.value = '';
  if (typeFilter) typeFilter.value = '';
  if (courtFilter) courtFilter.value = '';
  if (statusFilter) statusFilter.value = '';
  if (dateFilter) dateFilter.value = '';

  if (filterType === 'today' && dateFilter) {
    dateFilter.value = 'today';
  } else if (filterType === 'undated' && dateFilter) {
    dateFilter.value = 'undated';
  } else if (filterType === 'pending' && statusFilter) {
    statusFilter.value = 'pending';
  } else if (filterType === 'disposed' && statusFilter) {
    statusFilter.value = 'disposed';
  }

  // Update quick chip active states
  const chips = document.querySelectorAll('.quick-filter-chip');
  chips.forEach(chip => chip.classList.remove('active'));

  const activeEvt = evt || (typeof window !== 'undefined' && window.event ? window.event : null);
  if (activeEvt && activeEvt.target && activeEvt.target.classList && activeEvt.target.classList.contains('quick-filter-chip')) {
    activeEvt.target.classList.add('active');
  } else if (filterType === 'all' && chips[0]) {
    chips[0].classList.add('active');
  }

  // Update header segmented button states
  const headerSegments = document.querySelectorAll('.header-segment-btn');
  headerSegments.forEach(seg => {
    if (seg.getAttribute('data-filter') === filterType) {
      seg.classList.add('active');
    } else {
      seg.classList.remove('active');
    }
  });

  filterCaseTables();
}

function toggleHeaderSegment(filterType, btn) {
  const isAlreadyActive = btn && btn.classList.contains('active');
  if (isAlreadyActive) {
    setQuickCaseFilter('all');
  } else {
    setQuickCaseFilter(filterType);
  }
}

if (typeof setQuickCaseFilter !== 'undefined') window.setQuickCaseFilter = setQuickCaseFilter;
if (typeof toggleHeaderSegment !== 'undefined') window.toggleHeaderSegment = toggleHeaderSegment;

function initCategoryTabBarScroll() {
  const wrapper = document.querySelector('.tab-bar-wrapper');
  if (!wrapper || wrapper.dataset.scrollInit === 'true') return;
  wrapper.dataset.scrollInit = 'true';

  // 1. Mouse wheel horizontal scroll without Shift key
  wrapper.addEventListener('wheel', (e) => {
    if (e.deltaY !== 0) {
      e.preventDefault();
      wrapper.scrollLeft += e.deltaY * 0.9;
    }
  }, { passive: false });

  // 2. Mouse drag-to-scroll for desktop
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let hasDragged = false;

  wrapper.addEventListener('mousedown', (e) => {
    isDown = true;
    hasDragged = false;
    startX = e.pageX - wrapper.offsetLeft;
    scrollLeft = wrapper.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    isDown = false;
    setTimeout(() => { hasDragged = false; }, 50);
  });

  wrapper.addEventListener('mouseleave', () => {
    isDown = false;
  });

  wrapper.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const x = e.pageX - wrapper.offsetLeft;
    const walk = (x - startX) * 1.4;
    if (Math.abs(walk) > 4) {
      hasDragged = true;
    }
    wrapper.scrollLeft = scrollLeft - walk;
  });
}

function setCaseCategoryTab(category, btn = null) {
  const typeFilter = document.getElementById('searchTypeFilter');
  if (typeFilter) {
    typeFilter.value = category || '';
  }

  const catTabBar = document.getElementById('caseCategoryTabBar');
  if (catTabBar) {
    catTabBar.querySelectorAll('.tab-btn').forEach(b => {
      const bCat = b.getAttribute('data-category') || '';
      const isActive = bCat === (category || '');
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) {
        b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }
    });
  }

  initCategoryTabBarScroll();
  filterCaseTables();
}

if (typeof setCaseCategoryTab !== 'undefined') window.setCaseCategoryTab = setCaseCategoryTab;
if (typeof initCategoryTabBarScroll !== 'undefined') window.initCategoryTabBarScroll = initCategoryTabBarScroll;


// ==============================================================================
// WhatsApp Client Notification Engine
// ==============================================================================
var lastUpdatedHearingCase = null;

function sendWhatsAppHearingNotice(caseNoOrObj, overrideDate, overrideStage) {
  let caseData = null;
  if (typeof caseNoOrObj === 'object' && caseNoOrObj !== null) {
    caseData = caseNoOrObj;
  } else if (typeof caseNoOrObj === 'string' && caseNoOrObj.trim()) {
    const q = caseNoOrObj.trim().toLowerCase();
    caseData = allCaseRecords.find(c => {
      const num1 = (c.caseNo || '').toLowerCase();
      const num2 = (c.criminalCaseNumber || '').toLowerCase();
      return num1 === q || num2 === q;
    });
  } else if (currentSelectedCase) {
    caseData = currentSelectedCase;
  } else if (lastUpdatedHearingCase) {
    caseData = lastUpdatedHearingCase;
  }

  if (!caseData) {
    alert('Please select or search a case first.');
    return;
  }

  const caseNo = caseData.caseNo || caseData.criminalCaseNumber || 'Case Record';
  const clientName = caseData.clientName || caseData.criminalClientName || 'Client';
  let clientPhone = String(caseData.clientNumber || caseData.criminalClientNumber || '').trim();
  const courtName = caseData.courtName || caseData.criminalCourtName || 'Court';
  const hearingDate = overrideDate || caseData.nextHearing;
  const stage = overrideStage || caseData.hearingProcess || caseData.process || 'Scheduled Hearing';
  const caseTitle = caseData.caseName || (caseData.plaintiff ? `${caseData.plaintiff} vs ${caseData.defendant}` : (caseData.victimName ? `${caseData.victimName} vs ${caseData.accusedName}` : caseNo));

  // Check if interactive modal is present on the page
  if (typeof openHearingWhatsAppPreview === 'function' && document.getElementById('hearingWhatsAppModal')) {
    const opened = openHearingWhatsAppPreview(caseData, hearingDate, stage);
    if (opened) return;
  }

  if (!clientPhone || clientPhone === '—' || clientPhone === 'null') {
    clientPhone = prompt(`Please enter client WhatsApp contact number for ${clientName}:`, '');
    if (!clientPhone || !clientPhone.trim()) return;
  }

  // Clean and normalize phone number
  let cleanDigits = clientPhone.replace(/\D/g, '');
  if (cleanDigits.length === 10) {
    cleanDigits = '91' + cleanDigits;
  }

  const formattedDate = formatDateHindi(hearingDate);

  const message = 
`⚖️ *COURT DATE REMINDER*  
━━━━━━━━━━━━━━━━━━

नमस्ते *${clientName} जी*,

आपके प्रकरण की *अगली सुनवाई* निर्धारित है:

📋 *केस नंबर:* ${caseNo}  
👥 *केस का नाम:* ${caseTitle}  
🏛️ *न्यायालय:* ${courtName}  
📅 *अगली सुनवाई:* *${formattedDate}*

🔔 *महत्वपूर्ण सूचना:*  
कृपया निर्धारित तारीख को *प्रातः 11:00 बजे Chamber/Seat पर उपस्थित रहें।*

📍 *OFFICE ADDRESS*  
*Civil Courts, Chamber No. 5*  
*District & Sessions Court Campus,*  
*Lakhimpur Kheri*

📞 *संपर्क हेतु:*

*श्री सुशील कुमार मिश्रा*  
वरिष्ठ अधिवक्ता  
📱 9839810466

*श्री अतुल कुमार मिश्रा*  
अधिवक्ता  
📱 8318194561

*श्री सुभाष चन्द्र मिश्रा*  
अधिवक्ता  
📱 8081840363

━━━━━━━━━━━━━━━━━━  
🙏 *धन्यवाद*`;

  const waUrl = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

// ── Interactive WhatsApp Notice Modal Helpers ──────────────────────────────
function openHearingWhatsAppPreview(caseData, hearingDate, stage) {
  const modal = document.getElementById('hearingWhatsAppModal');
  const phoneInput = document.getElementById('hearingWhatsAppPhoneInput');
  const previewText = document.getElementById('hearingWhatsAppPreviewText');
  const previewTime = document.getElementById('hearingWhatsAppPreviewTime');
  if (!modal || !previewText) {
    return false;
  }

  const caseNo = caseData.caseNo || caseData.criminalCaseNumber || 'Case Record';
  const clientName = caseData.clientName || caseData.criminalClientName || 'Client';
  let clientPhone = String(caseData.clientNumber || caseData.criminalClientNumber || '').trim();
  const courtName = caseData.courtName || caseData.criminalCourtName || 'Court';
  const targetDate = hearingDate || caseData.nextHearing;
  const targetStage = stage || caseData.hearingProcess || caseData.process || 'Scheduled Hearing';
  const caseTitle = caseData.caseName || (caseData.plaintiff ? `${caseData.plaintiff} vs ${caseData.defendant}` : (caseData.victimName ? `${caseData.victimName} vs ${caseData.accusedName}` : caseNo));

  if (phoneInput) {
    let clean = clientPhone.replace(/\D/g, '');
    if (clean.startsWith('91') && clean.length > 10) clean = clean.slice(2);
    phoneInput.value = clean;
  }

  const formattedDate = (typeof formatDateHindi === 'function') ? formatDateHindi(targetDate) : (typeof formatDateDMY === 'function' ? formatDateDMY(targetDate) : targetDate);
  const message = 
`⚖️ *COURT DATE REMINDER*  
━━━━━━━━━━━━━━━━━━

नमस्ते *${clientName} जी*,

आपके प्रकरण की *अगली सुनवाई* निर्धारित है:

📋 *केस नंबर:* ${caseNo}  
👥 *केस का नाम:* ${caseTitle}  
🏛️ *न्यायालय:* ${courtName}  
📅 *अगली सुनवाई:* *${formattedDate}*
📌 *प्रक्रिया / स्टेज:* *${targetStage}*

🔔 *महत्वपूर्ण सूचना:*  
कृपया निर्धारित तारीख को *प्रातः 11:00 बजे Chamber/Seat पर उपस्थित रहें।*

📍 *OFFICE ADDRESS*  
*Civil Courts, Chamber No. 5*  
*District & Sessions Court Campus,*  
*Lakhimpur Kheri*

📞 *संपर्क हेतु:*
*श्री सुशील कुमार मिश्रा* (वरिष्ठ अधिवक्ता) - 9839810466  
*श्री अतुल कुमार मिश्रा* (अधिवक्ता) - 8318194561  
*श्री सुभाष चन्द्र मिश्रा* (अधिवक्ता) - 8081840363  

━━━━━━━━━━━━━━━━━━  
🙏 *धन्यवाद*`;

  previewText.innerText = message;
  if (previewTime) {
    const now = new Date();
    previewTime.textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
  }

  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');
  return true;
}
window.openHearingWhatsAppPreview = openHearingWhatsAppPreview;

function closeHearingWhatsAppModal() {
  const modal = document.getElementById('hearingWhatsAppModal');
  if (modal) {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
  }
}
window.closeHearingWhatsAppModal = closeHearingWhatsAppModal;

function confirmSendWhatsAppNotice() {
  const phoneInput = document.getElementById('hearingWhatsAppPhoneInput');
  const previewText = document.getElementById('hearingWhatsAppPreviewText');
  let rawPhone = phoneInput ? phoneInput.value.trim() : '';
  let cleanDigits = rawPhone.replace(/\D/g, '');
  if (cleanDigits.length === 10) {
    cleanDigits = '91' + cleanDigits;
  }
  if (!cleanDigits || cleanDigits.length < 10) {
    alert('Please enter a valid 10-digit WhatsApp phone number.');
    if (phoneInput) phoneInput.focus();
    return;
  }

  const text = previewText ? previewText.innerText : '';
  const waUrl = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank');
  closeHearingWhatsAppModal();
}
window.confirmSendWhatsAppNotice = confirmSendWhatsAppNotice;

function copyHearingWhatsAppText() {
  const previewText = document.getElementById('hearingWhatsAppPreviewText');
  const copyBtnText = document.getElementById('copyWhatsAppBtnText');
  if (!previewText) return;
  const text = previewText.innerText;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      if (copyBtnText) copyBtnText.textContent = 'Copied to Clipboard! ✓';
      setTimeout(() => {
        if (copyBtnText) copyBtnText.textContent = 'Copy Message';
      }, 2000);
    }).catch(() => {});
  }
}
window.copyHearingWhatsAppText = copyHearingWhatsAppText;

if (typeof sendWhatsAppHearingNotice !== 'undefined') window.sendWhatsAppHearingNotice = sendWhatsAppHearingNotice;

// ==============================================================================
// Courts & Form Options
// ==============================================================================

var caseTypes = [
  { value: 'civil', label: '⚖️ Civil Cases' },
  { value: 'state', label: '🚨 State Cases (Criminal / FIR)' },
  { value: 'family', label: '👨‍👩‍👧 Family Cases (Matrimonial)' },
  { value: 'revenue', label: '🌾 Revenue Cases (Land / Tehsil)' },
  { value: 'misc_civil', label: '📑 Misc Civil (Appeals / Revisions)' },
  { value: 'misc_criminal', label: '⚖️ Misc Criminal (Bails / Appeals)' },
  { value: 'complaint', label: '📢 Complaint Cases (Sec 138 / 200 CrPC)' }
];

function renderCaseTypeOptions() {
  const dropdowns = [
    document.getElementById('caseTypeDropdown'),
    document.getElementById('updateCaseTypeDropdown')
  ];

  dropdowns.forEach((dropdown) => {
    if (!dropdown) return;
    const currentVal = dropdown.value;
    dropdown.innerHTML = '<option value="">-- Select Case Type --</option>';
    caseTypes.forEach((caseType) => {
      const option = document.createElement('option');
      option.value = caseType.value;
      option.textContent = caseType.label;
      dropdown.appendChild(option);
    });
    if (currentVal) dropdown.value = currentVal;
  });
}

function getEnrichedCourtsList() {
  const deletedSet = typeof getDeletedCourtsSet === 'function' ? getDeletedCourtsSet() : new Set();
  const list = (typeof courtsList !== 'undefined' && Array.isArray(courtsList) && courtsList.length > 0)
    ? courtsList
    : (typeof auditedCourtsData !== 'undefined' && Array.isArray(auditedCourtsData) ? auditedCourtsData : []);
  
  return list.filter(c => c && c.court_name && !deletedSet.has(c.court_name.trim().toLowerCase()) && c.status !== 'DELETED');
}

function populateCourtSelect(selectElem, mode = 'civil') {
  if (!selectElem) return;
  const currentVal = selectElem.value;
  selectElem.innerHTML = '<option value="">-- Select Court --</option>';

  const enriched = getEnrichedCourtsList();

  const cadreDefs = [
    {
      cadreKey: 'District Judge',
      label: mode === 'criminal' ? 'Sessions Courts (District & Sessions)' : 'District & Sessions Judge',
      matches: (c) => c.cadre === 'District Judge' || c.cadre === 'ADJ / Sessions' || c.cadre === 'Sessions / District Judge'
    },
    {
      cadreKey: 'Senior Division',
      label: mode === 'criminal' ? 'Chief Judicial Magistrate & ACJM' : 'Civil Judge (Senior Division) / CJM',
      matches: (c) => c.cadre === 'Senior Division' || c.cadre === 'Senior Division / FTC'
    },
    {
      cadreKey: 'Junior Division',
      label: mode === 'criminal' ? 'Judicial Magistrates (AJM)' : 'Civil Judge (Junior Division)',
      matches: (c) => c.cadre === 'Junior Division' || c.cadre === 'Junior Division / FTC'
    },
    {
      cadreKey: 'Family Court',
      label: 'Family Court Lakhimpur Kheri',
      matches: (c) => c.cadre === 'Family Court'
    },
    {
      cadreKey: 'Revenue / Collectorate',
      label: 'Revenue & Collectorate Courts',
      matches: (c) => c.cadre === 'Revenue / Collectorate'
    },
    {
      cadreKey: 'Special / Tribunal',
      label: mode === 'criminal' ? 'Special Criminal Courts' : 'Commercial / MACT / General Courts',
      matches: (c) => {
        if (mode === 'criminal') return c.cadre === 'Special Courts (POCSO / NDPS / CBI)';
        return c.cadre === 'Commercial Court' || c.cadre === 'Motor Accident Claims Tribunal (MACT)' || c.cadre === 'High Court' || c.cadre === 'General';
      }
    }
  ];

  let orderedCadres = [...cadreDefs];
  if (mode === 'family') {
    orderedCadres = [cadreDefs[3]];
  } else if (mode === 'revenue') {
    orderedCadres = [cadreDefs[4]];
  } else if (mode === 'civil') {
    orderedCadres = [cadreDefs[0], cadreDefs[1], cadreDefs[2], cadreDefs[5]];
  } else if (mode === 'criminal') {
    orderedCadres = [cadreDefs[0], cadreDefs[1], cadreDefs[2], cadreDefs[5]];
  }

  orderedCadres.forEach((cadreDef) => {
    const courtsInCadre = enriched.filter(cadreDef.matches);
    if (courtsInCadre.length === 0) return;

    const optgroup = document.createElement('optgroup');
    optgroup.label = cadreDef.label;

    courtsInCadre.forEach((court) => {
      const option = document.createElement('option');
      option.value = court.court_name;

      const rawCode = mode === 'criminal' ? (court.criminal_short_code || court.short_code) : court.short_code;
      const code = rawCode ? `[${rawCode}] ` : '';
      let title = court.court_name;
      if (mode === 'criminal') {
        title = court.criminal_title || court.court_name;
      } else if (mode === 'civil' || mode === 'family' || mode === 'revenue') {
        title = court.civil_title || court.court_name;
      }

      const vacantTag = (court.status === 'VACANT') ? ' (Vacant)' : '';
      option.textContent = `${code}${title}${vacantTag}`;
      optgroup.appendChild(option);
    });

    selectElem.appendChild(optgroup);
  });

  // Handle unmatched custom courts only in general mode (keep civil/criminal/family/revenue strictly scoped)
  if (mode === 'general') {
    const matchedNames = new Set(enriched.flatMap(c => orderedCadres.some(cd => cd.matches(c)) ? [c.court_name.toLowerCase()] : []));
    const otherCourts = enriched.filter(c => !matchedNames.has(c.court_name.toLowerCase()));
    if (otherCourts.length > 0) {
      const otherGroup = document.createElement('optgroup');
      otherGroup.label = 'Other Courts';
      otherCourts.forEach((court) => {
        const option = document.createElement('option');
        option.value = court.court_name;
        const code = court.short_code ? `[${court.short_code}] ` : '';
        const vacantTag = (court.status === 'VACANT') ? ' (Vacant)' : '';
        option.textContent = `${code}${court.court_name}${vacantTag}`;
        otherGroup.appendChild(option);
      });
      selectElem.appendChild(otherGroup);
    }
  }

  // Preserve existing value if still valid or legacy case
  if (currentVal) {
    selectElem.value = currentVal;
    if (selectElem.value !== currentVal) {
      const legacyOpt = document.createElement('option');
      legacyOpt.value = currentVal;
      legacyOpt.textContent = currentVal;
      selectElem.appendChild(legacyOpt);
      selectElem.value = currentVal;
    }
  }
}

function renderCourtOptions() {
  const civilSelects = [
    document.getElementById('courtName'),
    document.getElementById('updateCourtName'),
    document.getElementById('miscCivilCourtName'),
    document.getElementById('updateMiscCivilCourtName')
  ];
  civilSelects.forEach((select) => {
    if (select) populateCourtSelect(select, 'civil');
  });

  const revenueSelects = [
    document.getElementById('revenueCourtName'),
    document.getElementById('updateRevenueCourtName')
  ];
  revenueSelects.forEach((select) => {
    if (select) populateCourtSelect(select, 'revenue');
  });

  const familySelects = [
    document.getElementById('familyCourtName'),
    document.getElementById('updateFamilyCourtName')
  ];
  familySelects.forEach((select) => {
    if (select) populateCourtSelect(select, 'family');
  });

  const generalSelects = [
    document.getElementById('transferToCourt'),
    document.getElementById('bulkTransferFromCourt'),
    document.getElementById('bulkTransferToCourt')
  ];
  generalSelects.forEach((select) => {
    if (select) populateCourtSelect(select, 'general');
  });

  renderCriminalCourtOptions();
  renderSearchCourtFilterOptions();
  if (typeof populateHelperCourtDropdowns === 'function') {
    populateHelperCourtDropdowns();
  }
}

function renderCriminalCourtOptions() {
  const criminalSelects = [
    document.getElementById('criminalCourtName'),
    document.getElementById('updateCriminalCourtName'),
    document.getElementById('stateCourtName'),
    document.getElementById('updateStateCourtName'),
    document.getElementById('complaintCourtName'),
    document.getElementById('updateComplaintCourtName'),
    document.getElementById('miscCriminalCourtName'),
    document.getElementById('updateMiscCriminalCourtName')
  ];

  criminalSelects.forEach((select) => {
    if (select) populateCourtSelect(select, 'criminal');
  });
}

function renderSearchCourtFilterOptions() {
  const filterConfigs = [
    { el: document.getElementById('searchCourtFilter'), defaultText: '🏛️ All Courts' },
    { el: document.getElementById('causeListCourtFilter'), defaultText: 'All Courts' },
    { el: document.getElementById('causeListCourtFilterSelect'), defaultText: 'All Courts' },
    { el: document.getElementById('allCasesCourtFilter'), defaultText: 'All Courts' },
    { el: document.getElementById('allCasesCourtSelect'), defaultText: 'All Courts' }
  ];

  const enriched = getEnrichedCourtsList();

  filterConfigs.forEach(({ el, defaultText }) => {
    if (!el) return;
    const currentVal = el.value || '';
    el.innerHTML = `<option value="">${defaultText}</option>`;

    const cadreDefs = [
      { label: 'District and Sessions Courts', matches: (c) => c.cadre === 'District Judge' || c.cadre === 'ADJ / Sessions' || c.cadre === 'Sessions / District Judge' },
      { label: 'Civil Judge (Senior Division) / CJM', matches: (c) => c.cadre === 'Senior Division' || c.cadre === 'Senior Division / FTC' },
      { label: 'Civil Judge (Junior Division)', matches: (c) => c.cadre === 'Junior Division' || c.cadre === 'Junior Division / FTC' },
      { label: 'Family Courts', matches: (c) => c.cadre === 'Family Court' },
      { label: 'Revenue & Collectorate Courts', matches: (c) => c.cadre === 'Revenue / Collectorate' }
    ];

    cadreDefs.forEach((cadreDef) => {
      const courtsInCadre = enriched.filter(cadreDef.matches);
      if (courtsInCadre.length === 0) return;

      const group = document.createElement('optgroup');
      group.label = cadreDef.label;

      courtsInCadre.forEach((court) => {
        const opt = document.createElement('option');
        opt.value = court.court_name;
        const code = court.short_code ? `[${court.short_code}] ` : '';
        const vacantTag = (court.status === 'VACANT') ? ' (Vacant)' : '';
        opt.textContent = `${code}${court.civil_title || court.court_name}${vacantTag}`;
        group.appendChild(opt);
      });
      el.appendChild(group);
    });

    if (currentVal) el.value = currentVal;
  });
}

function toggleCaseFormByType() {
  const selectedType = document.getElementById('caseTypeDropdown')?.value || 'civil';
  const panels = {
    civil: document.getElementById('generalCaseForm'),
    state: document.getElementById('stateCaseForm'),
    criminal: document.getElementById('stateCaseForm'),
    family: document.getElementById('familyCaseForm'),
    revenue: document.getElementById('revenueCaseForm'),
    misc_civil: document.getElementById('miscCivilCaseForm'),
    misc_criminal: document.getElementById('miscCriminalCaseForm'),
    complaint: document.getElementById('complaintCaseForm')
  };

  const activePanel = panels[selectedType] || panels.civil;

  ['generalCaseForm', 'stateCaseForm', 'familyCaseForm', 'revenueCaseForm', 'miscCivilCaseForm', 'miscCriminalCaseForm', 'complaintCaseForm', 'criminalCaseForm'].forEach(id => {
    const p = document.getElementById(id);
    if (!p) return;
    if (p === activePanel) {
      p.classList.remove('hidden-case-form');
      p.querySelectorAll('input, select, textarea').forEach(field => { field.disabled = false; });
    } else {
      p.classList.add('hidden-case-form');
      p.querySelectorAll('input, select, textarea').forEach(field => { field.disabled = true; });
    }
  });

  if (typeof clearCaseNumberValidationBadges === 'function') {
    clearCaseNumberValidationBadges();
  }
}

function toggleUpdateCaseFormByType() {
  const selectedType = document.getElementById('updateCaseTypeDropdown')?.value || 'civil';
  const panels = {
    civil: document.getElementById('updateGeneralCaseForm'),
    state: document.getElementById('updateStateCaseForm'),
    criminal: document.getElementById('updateStateCaseForm'),
    family: document.getElementById('updateFamilyCaseForm'),
    revenue: document.getElementById('updateRevenueCaseForm'),
    misc_civil: document.getElementById('updateMiscCivilCaseForm'),
    misc_criminal: document.getElementById('updateMiscCriminalCaseForm'),
    complaint: document.getElementById('updateComplaintCaseForm')
  };

  const activePanel = panels[selectedType] || panels.civil;

  ['updateGeneralCaseForm', 'updateStateCaseForm', 'updateFamilyCaseForm', 'updateRevenueCaseForm', 'updateMiscCivilCaseForm', 'updateMiscCriminalCaseForm', 'updateComplaintCaseForm', 'updateCriminalCaseForm'].forEach(id => {
    const p = document.getElementById(id);
    if (!p) return;
    if (p === activePanel) {
      p.classList.remove('hidden-case-form');
      p.querySelectorAll('input:not([readonly]), select, textarea').forEach(field => { field.disabled = false; });
    } else {
      p.classList.add('hidden-case-form');
      p.querySelectorAll('input:not([readonly]), select, textarea').forEach(field => { field.disabled = true; });
    }
  });

  // Ensure Parties / Co-Parties Remark section is positioned beneath the primary parties of the active panel
  const targetPartyAnchor = {
    civil: document.getElementById('updateDefendant')?.closest('.form-group'),
    state: document.getElementById('updateStateAccusedName')?.closest('.form-group'),
    criminal: document.getElementById('updateStateAccusedName')?.closest('.form-group'),
    family: document.getElementById('updateFamilyRespondent')?.closest('.form-group'),
    revenue: document.getElementById('updateRevenueOppositeParty')?.closest('.form-group'),
    misc_civil: document.getElementById('updateMiscOppositeParty')?.closest('.form-group'),
    misc_criminal: document.getElementById('updateMiscCrimOppositeParty')?.closest('.form-group'),
    complaint: document.getElementById('updateComplaintAccused')?.closest('.form-group')
  };
  const anchor = targetPartyAnchor[selectedType] || targetPartyAnchor.civil;
  const remarkWrapper = document.getElementById('updateCaseRemarkWrapper');
  if (anchor && remarkWrapper && anchor.parentNode) {
    anchor.parentNode.insertBefore(remarkWrapper, anchor.nextSibling);
  }
}

function setupOtherFieldToggles() {
  const pairs = [
    ['miscCivilProceedingType', 'miscCivilProceedingTypeCustom'],
    ['miscCriminalProceedingType', 'miscCriminalProceedingTypeCustom'],
    ['updateMiscCivilProceedingType', 'updateMiscCivilProceedingTypeCustom'],
    ['updateMiscCriminalProceedingType', 'updateMiscCriminalProceedingTypeCustom'],
    ['statePoliceStation', 'statePoliceStationCustom'],
    ['miscCriminalPoliceStation', 'miscCriminalPoliceStationCustom'],
    ['updateStatePoliceStation', 'updateStatePoliceStationCustom'],
    ['updateMiscCriminalPoliceStation', 'updateMiscCriminalPoliceStationCustom'],
    ['familyMatterType', 'familyMatterTypeCustom'],
    ['updateFamilyMatterType', 'updateFamilyMatterTypeCustom'],
    ['revenueActSection', 'revenueActSectionCustom'],
    ['updateRevenueActSection', 'updateRevenueActSectionCustom'],
    ['complaintType', 'complaintTypeCustom'],
    ['updateComplaintType', 'updateComplaintTypeCustom'],
    ['complaintPoliceStation', 'complaintPoliceStationCustom'],
    ['updateComplaintPoliceStation', 'updateComplaintPoliceStationCustom']
  ];

  pairs.forEach(([selectId, customInputId]) => {
    const select = document.getElementById(selectId);
    const customInput = document.getElementById(customInputId);
    if (!select || !customInput) return;

    const check = () => {
      const val = (select.value || '').toLowerCase();
      const isOther = val.startsWith('other') || val === 'other';
      if (isOther) {
        customInput.style.display = 'block';
        customInput.focus();
      } else {
        customInput.style.display = 'none';
        customInput.value = '';
      }
    };

    select.addEventListener('change', check);
  });
}

function insertRemarkChip(textareaId, textToInsert) {
  const textarea = document.getElementById(textareaId);
  if (!textarea) return;
  const current = (textarea.value || '').trim();
  if (!current) {
    textarea.value = textToInsert;
  } else if (!current.includes(textToInsert.trim())) {
    textarea.value = current + (current.endsWith(';') || current.endsWith('.') ? ' ' : '; ') + textToInsert;
  }
  textarea.focus();
  const len = textarea.value.length;
  try { textarea.setSelectionRange(len, len); } catch (e) {}
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
}
if (typeof insertRemarkChip !== 'undefined') window.insertRemarkChip = insertRemarkChip;

// ==============================================================================
// App Initialization, Form Listeners, and Mobile Navigation
// ==============================================================================

function initializeApp() {
  if (window.__caseMgmtInitialized) return;
  window.__caseMgmtInitialized = true;

  // 0. Check authentication & restore session immediately
  checkInitialAuth();
  if (typeof initOrbitBackground === 'function') {
    initOrbitBackground();
  }
  initActivityListeners();
  loadCaseModals();
  loadPrintTemplates();

  // Wire Auth & Logout actions
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleAdminLogin);
  }
  const loginSubmitBtn = document.getElementById('loginSubmitBtn');
  if (loginSubmitBtn) {
    loginSubmitBtn.addEventListener('click', handleAdminLogin);
  }

  const guestBtn = document.getElementById('guestModeBtn');
  if (guestBtn) {
    guestBtn.addEventListener('click', handleGuestLogin);
  }

  const adminLogoutBtn = document.getElementById('adminLogoutBtn');
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', handleAdminLogout);
  }

  const guestLogoutBtn = document.getElementById('guestLogoutBtn');
  if (guestLogoutBtn) {
    guestLogoutBtn.addEventListener('click', handleLogout);
  }

  const guestSearch = document.getElementById('guestSearch');
  if (guestSearch) {
    guestSearch.addEventListener('input', (e) => renderGuestTable(e.target.value));
  }

  setupOtherFieldToggles();
  if (typeof attachCaseNumberDuplicateListeners === 'function') {
    attachCaseNumberDuplicateListeners();
  }

  // 1. Sidebar Navigation (Mobile Drawer + Desktop Icon-Only Collapsible Toggle)
  const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
  const sidebar = document.querySelector('.sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');

  function closeMobileSidebar() {
    const sb = document.querySelector('.sidebar') || document.querySelector('.sidenav');
    if (sb) {
      sb.classList.remove('mobile-open');
      sb.classList.remove('open');
    }
    const overlay = document.getElementById('sidebarOverlay');
    if (overlay) overlay.classList.remove('active');
    document.body.classList.remove('mobile-drawer-open');
  }
  window.closeMobileSidebar = closeMobileSidebar;

  // Restore desktop collapsed state from localStorage
  try {
    if (window.innerWidth > 1024 && localStorage.getItem('cms_sidebar_collapsed') === '1') {
      document.body.classList.add('sidebar-collapsed');
      if (typeof syncSidebarBadgeZeroState === 'function') {
        syncSidebarBadgeZeroState();
      }
    }
  } catch (e) {}

  if (sidebarToggleBtn) {
    sidebarToggleBtn.onclick = toggleMobileSidebar;
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeMobileSidebar);
  }

  // Global document click listener: collapse sideNav when clicking outside on screen
  document.addEventListener('click', (e) => {
    const sb = document.querySelector('.sidebar') || document.querySelector('.sidenav');
    const overlay = document.getElementById('sidebarOverlay');
    const toggleBtn = document.getElementById('sidebarToggleBtn');
    const bottomMoreBtn = document.getElementById('bottomNavMoreBtn');

    if (sb && (sb.classList.contains('mobile-open') || sb.classList.contains('open'))) {
      if (!sb.contains(e.target) && (!toggleBtn || !toggleBtn.contains(e.target)) && (!bottomMoreBtn || !bottomMoreBtn.contains(e.target))) {
        closeMobileSidebar();
      }
    }
  });

  // Auto-close mobile drawer when tapping links or profile card on small/half screens
  document.querySelectorAll('.sidebar a, #sidebarProfileCard, .sidebar-profile-card').forEach(link => {
    link.addEventListener('click', () => {
      closeMobileSidebar();
    });
  });

  // Initialize mobile back button interception & browser history tracking
  if (typeof setupMobileBackAndHistory === 'function') {
    setupMobileBackAndHistory();
  }

  // Listen to browser hash navigation
  window.addEventListener('hashchange', () => {
    const hashTab = (window.location.hash || '').replace(/^#/, '').trim();
    if (hashTab && document.getElementById(hashTab) && hashTab !== currentActiveTabId) {
      showTab(hashTab, null, 'restore');
    }
  });

  const searchInput = document.getElementById('globalSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const clearBtn = document.getElementById('searchClearBtn');
      if (clearBtn) clearBtn.style.display = searchInput.value ? 'flex' : 'none';
      filterCaseTables();
    });
  }

  const searchCourtFilter = document.getElementById('searchCourtFilter');
  if (searchCourtFilter) {
    searchCourtFilter.addEventListener('change', () => filterCaseTables());
  }

  const searchTypeFilter = document.getElementById('searchTypeFilter');
  if (searchTypeFilter) {
    searchTypeFilter.addEventListener('change', () => filterCaseTables());
  }

  const searchStatusFilter = document.getElementById('searchStatusFilter');
  if (searchStatusFilter) {
    searchStatusFilter.addEventListener('change', () => filterCaseTables());
  }

  const searchDateFilter = document.getElementById('searchDateFilter');
  if (searchDateFilter) {
    searchDateFilter.addEventListener('change', () => filterCaseTables());
  }

  const clearSearchBtn = document.getElementById('clearSearchBtn');
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      const clearBtn = document.getElementById('searchClearBtn');
      if (clearBtn) clearBtn.style.display = 'none';
      if (searchCourtFilter) searchCourtFilter.value = '';
      if (searchTypeFilter) searchTypeFilter.value = '';
      if (searchStatusFilter) searchStatusFilter.value = '';
      if (searchDateFilter) searchDateFilter.value = '';
      document.querySelectorAll('.quick-filter-chip').forEach(chip => chip.classList.remove('active'));
      const allChip = document.querySelector('.quick-filter-chip[onclick*="all"]');
      if (allChip) allChip.classList.add('active');
      filterCaseTables();
    });
  }

function clearGlobalSearch() {
  const s = document.getElementById('globalSearch');
  if (s) {
    s.value = '';
    const btn = document.getElementById('searchClearBtn');
    if (btn) btn.style.display = 'none';
    filterCaseTables();
    s.focus();
  }
}
if (typeof clearGlobalSearch !== 'undefined') window.clearGlobalSearch = clearGlobalSearch;

  // Cause List Controls
  const causeListDateInput = document.getElementById('causeListDateInput');
  const causeListCourtFilterSelect = document.getElementById('causeListCourtFilterSelect');
  if (causeListDateInput) {
    causeListDateInput.addEventListener('change', (e) => {
      renderCauseListTable(e.target.value, causeListCourtFilterSelect ? causeListCourtFilterSelect.value : '');
    });
  }
  if (causeListCourtFilterSelect) {
    causeListCourtFilterSelect.addEventListener('change', (e) => {
      renderCauseListTable(causeListDateInput ? causeListDateInput.value : '', e.target.value);
    });
  }

  const exportCsvBtn = document.getElementById('exportCsvBtn');
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', exportAllCasesToCSV);
  }

  // 2. Handle Add Case Form Submit (Live Supabase sync & strict duplicate prevention)
  let isSubmittingAddCase = false;
async function handleAddCaseSubmit(e) {
  e.preventDefault();
  if (isSubmittingAddCase) {
    console.warn('Case submission already in progress, duplicate submit blocked.');
    return;
  }
  const form = e.target || document.querySelector('#add form');
  const submitBtn = form ? form.querySelector('button[type="submit"]') : null;
  const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '<iconify-icon icon="lucide:send"></iconify-icon> Submit Case Record';

    const caseType = document.getElementById('caseTypeDropdown')?.value || 'civil';
    
    let newCase = {};
    if (caseType === 'state' || caseType === 'criminal') {
      const stateCaseNumber = document.getElementById('stateCaseNumber')?.value?.trim() || document.getElementById('criminalCaseNumber')?.value?.trim();
      const stateCrimeYear = document.getElementById('stateCrimeYear')?.value?.trim() || document.getElementById('crimeYear')?.value?.trim();
      const statePoliceSelect = document.getElementById('statePoliceStation')?.value?.trim() || document.getElementById('policeStation')?.value?.trim();
      const statePoliceCustom = document.getElementById('statePoliceStationCustom')?.value?.trim();
      const statePoliceStation = (statePoliceSelect === 'Other' && statePoliceCustom) ? statePoliceCustom : (statePoliceSelect || statePoliceCustom || '');

      const stateCrimeSection = document.getElementById('stateCrimeSection')?.value?.trim() || document.getElementById('crimeSection')?.value?.trim();
      const stateFilingDate = document.getElementById('stateFilingDate')?.value?.trim() || document.getElementById('crimeFilingDate')?.value?.trim();
      const stateCrimeNumber = document.getElementById('stateCrimeNumber')?.value?.trim() || document.getElementById('crimeNumber')?.value?.trim();
      const stateFirstParty = document.getElementById('stateFirstParty')?.value?.trim() || 'State of U.P.';
      const stateAccusedName = document.getElementById('stateAccusedName')?.value?.trim() || document.getElementById('accusedName')?.value?.trim();
      const stateCourtName = document.getElementById('stateCourtName')?.value?.trim() || document.getElementById('criminalCourtName')?.value?.trim();
      const stateClientName = document.getElementById('stateClientName')?.value?.trim() || document.getElementById('criminalClientName')?.value?.trim();
      const stateClientNumber = document.getElementById('stateClientNumber')?.value?.trim() || document.getElementById('criminalClientNumber')?.value?.trim();

      newCase = {
        caseType: 'state',
        caseNo: stateCaseNumber,
        caseYear: stateCrimeYear,
        criminalCaseNumber: stateCaseNumber,
        crimeYear: stateCrimeYear,
        policeStation: statePoliceStation,
        crimeSection: stateCrimeSection,
        crimeFilingDate: stateFilingDate,
        filingDate: stateFilingDate,
        crimeNumber: stateCrimeNumber,
        firstParty: stateFirstParty,
        victimName: stateFirstParty,
        accusedName: stateAccusedName,
        courtName: stateCourtName,
        criminalCourtName: stateCourtName,
        clientName: stateClientName,
        criminalClientName: stateClientName,
        clientNumber: stateClientNumber,
        criminalClientNumber: stateClientNumber,
        caseName: `${stateFirstParty} vs ${stateAccusedName}`,
        partyName: stateAccusedName,
        nextHearing: '—',
        caseStatus: document.getElementById('addCaseStatusSelect')?.value || 'Pending',
        docLink: document.getElementById('stateDocLink')?.value?.trim() || document.getElementById('criminalDocLink')?.value?.trim() || '',
        remark: document.getElementById('stateCaseRemark')?.value?.trim() || document.getElementById('criminalCaseRemark')?.value?.trim() || ''
      };
    } else if (caseType === 'family') {
      const familyCaseNumber = document.getElementById('familyCaseNumber')?.value?.trim();
      const familyCaseYear = document.getElementById('familyCaseYear')?.value?.trim();
      const familyMatterSelect = document.getElementById('familyMatterType')?.value?.trim();
      const familyMatterCustom = document.getElementById('familyMatterTypeCustom')?.value?.trim();
      const familyMatterType = (familyMatterSelect && familyMatterSelect.toLowerCase().startsWith('other') && familyMatterCustom) ? familyMatterCustom : (familyMatterSelect || familyMatterCustom || 'Maintenance (Sec 125 CrPC)');

      const familyFilingDate = document.getElementById('familyFilingDate')?.value?.trim();
      const familyPetitioner = document.getElementById('familyPetitioner')?.value?.trim();
      const familyRespondent = document.getElementById('familyRespondent')?.value?.trim();
      const familyMarriageDate = document.getElementById('familyMarriageDate')?.value?.trim();
      const familyMaintenance = document.getElementById('familyMaintenance')?.value?.trim();
      const familyCourtName = document.getElementById('familyCourtName')?.value?.trim();
      const familyClientName = document.getElementById('familyClientName')?.value?.trim();
      const familyClientNumber = document.getElementById('familyClientNumber')?.value?.trim();

      newCase = {
        caseType: 'family',
        caseNo: familyCaseNumber,
        caseYear: familyCaseYear,
        matterType: familyMatterType,
        filingDate: familyFilingDate,
        petitioner: familyPetitioner,
        respondent: familyRespondent,
        marriageDate: familyMarriageDate,
        maintenanceDetail: familyMaintenance,
        courtName: familyCourtName,
        clientName: familyClientName,
        clientNumber: familyClientNumber,
        caseName: `${familyPetitioner} vs ${familyRespondent}`,
        partyName: familyRespondent,
        nextHearing: '—',
        caseStatus: document.getElementById('addCaseStatusSelect')?.value || 'Pending',
        docLink: document.getElementById('familyDocLink')?.value?.trim() || '',
        remark: document.getElementById('familyCaseRemark')?.value?.trim() || ''
      };
    } else if (caseType === 'revenue') {
      const revenueCaseNumber = document.getElementById('revenueCaseNumber')?.value?.trim();
      const revenueCaseYear = document.getElementById('revenueCaseYear')?.value?.trim();
      const revenueActSelect = document.getElementById('revenueActSection')?.value?.trim();
      const revenueActCustom = document.getElementById('revenueActSectionCustom')?.value?.trim();
      const revenueActSection = (revenueActSelect && revenueActSelect.toLowerCase().startsWith('other') && revenueActCustom) ? revenueActCustom : (revenueActSelect || revenueActCustom || 'Sec 34 (Mutation / दाखिल खारिज)');

      const revenueFilingDate = document.getElementById('revenueFilingDate')?.value?.trim();
      const revenueVillage = document.getElementById('revenueVillage')?.value?.trim();
      const revenueTehsil = document.getElementById('revenueTehsil')?.value?.trim();
      const revenueGataNo = document.getElementById('revenueGataNo')?.value?.trim();
      const revenueApplicant = document.getElementById('revenueApplicant')?.value?.trim();
      const revenueOppositeParty = document.getElementById('revenueOppositeParty')?.value?.trim();
      const revenueCourtName = document.getElementById('revenueCourtName')?.value?.trim();
      const revenueClientName = document.getElementById('revenueClientName')?.value?.trim();
      const revenueClientNumber = document.getElementById('revenueClientNumber')?.value?.trim();

      newCase = {
        caseType: 'revenue',
        caseNo: revenueCaseNumber,
        caseYear: revenueCaseYear,
        revenueActSection: revenueActSection,
        actSection: revenueActSection,
        villageMauja: revenueVillage,
        village: revenueVillage,
        parganaTehsil: revenueTehsil,
        tehsil: revenueTehsil,
        gataKhataNo: revenueGataNo,
        gataNo: revenueGataNo,
        applicant: revenueApplicant,
        oppositeParty: revenueOppositeParty,
        filingDate: revenueFilingDate,
        courtName: revenueCourtName,
        clientName: revenueClientName,
        clientNumber: revenueClientNumber,
        caseName: `${revenueApplicant} vs ${revenueOppositeParty}`,
        partyName: revenueOppositeParty,
        nextHearing: '—',
        caseStatus: document.getElementById('addCaseStatusSelect')?.value || 'Pending',
        docLink: document.getElementById('revenueDocLink')?.value?.trim() || '',
        remark: document.getElementById('revenueCaseRemark')?.value?.trim() || ''
      };
    } else if (caseType === 'misc_civil') {
      const miscCivilCaseNumber = document.getElementById('miscCivilCaseNumber')?.value?.trim();
      const miscCivilCaseYear = document.getElementById('miscCivilCaseYear')?.value?.trim();
      const miscCivilOriginalCase = document.getElementById('miscCivilOriginalCase')?.value?.trim();
      const miscCivilProcSelect = document.getElementById('miscCivilProceedingType')?.value?.trim();
      const miscCivilProcCustom = document.getElementById('miscCivilProceedingTypeCustom')?.value?.trim();
      const miscCivilProceedingType = (miscCivilProcSelect && miscCivilProcSelect.toLowerCase().startsWith('other') && miscCivilProcCustom) ? miscCivilProcCustom : (miscCivilProcSelect || miscCivilProcCustom || 'Execution Petition (डिग्री तामीली)');

      const miscCivilApplicant = document.getElementById('miscCivilApplicant')?.value?.trim();
      const miscCivilOppositeParty = document.getElementById('miscCivilOppositeParty')?.value?.trim();
      const miscCivilCourtName = document.getElementById('miscCivilCourtName')?.value?.trim();
      const miscCivilFilingDate = document.getElementById('miscCivilFilingDate')?.value?.trim();
      const miscCivilClientName = document.getElementById('miscCivilClientName')?.value?.trim();
      const miscCivilClientNumber = document.getElementById('miscCivilClientNumber')?.value?.trim();

      newCase = {
        caseType: 'misc_civil',
        caseNo: miscCivilCaseNumber,
        caseYear: miscCivilCaseYear,
        originalCaseNumber: miscCivilOriginalCase,
        originalCase: miscCivilOriginalCase,
        proceedingType: miscCivilProceedingType,
        filingDate: miscCivilFilingDate,
        applicant: miscCivilApplicant,
        oppositeParty: miscCivilOppositeParty,
        courtName: miscCivilCourtName,
        clientName: miscCivilClientName,
        clientNumber: miscCivilClientNumber,
        caseName: `${miscCivilApplicant} vs ${miscCivilOppositeParty}`,
        partyName: miscCivilOppositeParty,
        nextHearing: '—',
        caseStatus: document.getElementById('addCaseStatusSelect')?.value || 'Pending',
        docLink: document.getElementById('miscCivilDocLink')?.value?.trim() || '',
        remark: document.getElementById('miscCivilCaseRemark')?.value?.trim() || ''
      };
    } else if (caseType === 'misc_criminal') {
      const miscCriminalCaseNumber = document.getElementById('miscCriminalCaseNumber')?.value?.trim();
      const miscCriminalCaseYear = document.getElementById('miscCriminalCaseYear')?.value?.trim();
      const miscCriminalOriginalCase = document.getElementById('miscCriminalOriginalCase')?.value?.trim();
      const miscCrimProcSelect = document.getElementById('miscCriminalProceedingType')?.value?.trim();
      const miscCrimProcCustom = document.getElementById('miscCriminalProceedingTypeCustom')?.value?.trim();
      const miscCriminalProceedingType = (miscCrimProcSelect && miscCrimProcSelect.toLowerCase().startsWith('other') && miscCrimProcCustom) ? miscCrimProcCustom : (miscCrimProcSelect || miscCrimProcCustom || 'Anticipatory Bail (अग्रिम जमानत)');

      const miscCrimPsSelect = document.getElementById('miscCriminalPoliceStation')?.value?.trim();
      const miscCrimPsCustom = document.getElementById('miscCriminalPoliceStationCustom')?.value?.trim();
      const miscCriminalPoliceStation = (miscCrimPsSelect === 'Other' && miscCrimPsCustom) ? miscCrimPsCustom : (miscCrimPsSelect || miscCrimPsCustom || '');

      const miscCriminalCrimeSection = document.getElementById('miscCriminalCrimeSection')?.value?.trim();
      const miscCriminalApplicant = document.getElementById('miscCriminalApplicant')?.value?.trim();
      const miscCriminalOppositeParty = document.getElementById('miscCriminalOppositeParty')?.value?.trim() || 'State of U.P.';
      const miscCriminalCourtName = document.getElementById('miscCriminalCourtName')?.value?.trim();
      const miscCriminalFilingDate = document.getElementById('miscCriminalFilingDate')?.value?.trim();
      const miscCriminalClientName = document.getElementById('miscCriminalClientName')?.value?.trim();
      const miscCriminalClientNumber = document.getElementById('miscCriminalClientNumber')?.value?.trim();

      newCase = {
        caseType: 'misc_criminal',
        caseNo: miscCriminalCaseNumber,
        caseYear: miscCriminalCaseYear,
        originalCaseNumber: miscCriminalOriginalCase,
        originalCase: miscCriminalOriginalCase,
        proceedingType: miscCriminalProceedingType,
        policeStation: miscCriminalPoliceStation,
        crimeSection: miscCriminalCrimeSection,
        filingDate: miscCriminalFilingDate,
        applicant: miscCriminalApplicant,
        oppositeParty: miscCriminalOppositeParty,
        courtName: miscCriminalCourtName,
        clientName: miscCriminalClientName,
        clientNumber: miscCriminalClientNumber,
        caseName: `${miscCriminalApplicant} vs ${miscCriminalOppositeParty}`,
        partyName: miscCriminalApplicant,
        nextHearing: '—',
        caseStatus: document.getElementById('addCaseStatusSelect')?.value || 'Pending',
        docLink: document.getElementById('miscCriminalDocLink')?.value?.trim() || '',
        remark: document.getElementById('miscCriminalCaseRemark')?.value?.trim() || ''
      };
    } else if (caseType === 'complaint') {
      const complaintCaseNumber = document.getElementById('complaintCaseNumber')?.value?.trim();
      const complaintCaseYear = document.getElementById('complaintCaseYear')?.value?.trim();
      const compSelect = document.getElementById('complaintType')?.value?.trim();
      const compCustom = document.getElementById('complaintTypeCustom')?.value?.trim();
      const complaintType = (compSelect && compSelect.toLowerCase().startsWith('other') && compCustom) ? compCustom : (compCustom || compSelect || 'Cheque Bounce (Sec 138 NI Act)');

      const compPsSelect = document.getElementById('complaintPoliceStation')?.value?.trim();
      const compPsCustom = document.getElementById('complaintPoliceStationCustom')?.value?.trim();
      const complaintPoliceStation = (compPsSelect === 'Other' && compPsCustom) ? compPsCustom : (compPsSelect || compPsCustom || '');

      const complaintSectionAct = document.getElementById('complaintSectionAct')?.value?.trim();
      const complaintComplainant = document.getElementById('complaintComplainant')?.value?.trim();
      const complaintAccusedName = document.getElementById('complaintAccusedName')?.value?.trim();
      const complaintCourtName = document.getElementById('complaintCourtName')?.value?.trim();
      const complaintFilingDate = document.getElementById('complaintFilingDate')?.value?.trim();
      const complaintClientName = document.getElementById('complaintClientName')?.value?.trim();
      const complaintClientNumber = document.getElementById('complaintClientNumber')?.value?.trim();

      newCase = {
        caseType: 'complaint',
        caseNo: complaintCaseNumber,
        caseYear: complaintCaseYear,
        complaintType,
        sectionAct: complaintSectionAct,
        complainant: complaintComplainant,
        accusedName: complaintAccusedName,
        policeStation: complaintPoliceStation,
        filingDate: complaintFilingDate,
        courtName: complaintCourtName,
        clientName: complaintClientName,
        clientNumber: complaintClientNumber,
        caseName: `${complaintComplainant} vs ${complaintAccusedName}`,
        partyName: complaintAccusedName,
        nextHearing: '—',
        caseStatus: document.getElementById('addCaseStatusSelect')?.value || 'Pending',
        docLink: document.getElementById('complaintDocLink')?.value?.trim() || '',
        remark: document.getElementById('complaintCaseRemark')?.value?.trim() || ''
      };
    } else {
      const caseNo = document.getElementById('caseNo')?.value?.trim();
      const caseYear = document.getElementById('caseYear')?.value?.trim();
      const filingDate = document.getElementById('filingDate')?.value?.trim();
      const plaintiff = document.getElementById('plaintiff')?.value?.trim();
      const defendant = document.getElementById('defendant')?.value?.trim();
      const courtName = document.getElementById('courtName')?.value?.trim();
      const clientName = document.getElementById('clientName')?.value?.trim();
      const clientNumber = document.getElementById('clientNumber')?.value?.trim();

      newCase = {
        caseType: 'civil',
        caseNo,
        caseYear,
        filingDate,
        plaintiff,
        defendant,
        courtName,
        clientName,
        clientNumber,
        caseName: `${plaintiff} vs ${defendant}`,
        partyName: defendant || plaintiff,
        nextHearing: '—',
        caseStatus: document.getElementById('addCaseStatusSelect')?.value || 'Pending',
        docLink: document.getElementById('caseDocLink')?.value?.trim() || '',
        remark: document.getElementById('caseRemark')?.value?.trim() || ''
      };
    }

    const isDetailsPending = Boolean(document.getElementById('addDetailsPendingToggle')?.checked);

    if (isDetailsPending) {
      if (!newCase.courtName) {
        alert('Please select a Court / Forum Name.');
        return;
      }
      if (!newCase.caseNo) {
        newCase.caseNo = 'PENDING-' + Date.now().toString(36).toUpperCase();
      } else if (newCase.caseNo.endsWith('-') || newCase.caseNo.endsWith('/') || !/\d/.test(newCase.caseNo)) {
        const suffix = 'PENDING-' + Date.now().toString(36).toUpperCase().slice(-5);
        newCase.caseNo = (newCase.caseNo.endsWith('-') || newCase.caseNo.endsWith('/'))
          ? `${newCase.caseNo}${suffix}`
          : `${newCase.caseNo}-${suffix}`;
      }
    } else {
      if (!newCase.caseNo) {
        alert('Please enter a valid Case Number.');
        return;
      }

      // Block incomplete prefix-only case numbers (e.g. "HM-", "Cr.Rev./") at registration
      // so they can't be saved and later trap the hearing-forward flow.
      if (newCase.caseNo.endsWith('-') || newCase.caseNo.endsWith('/') || !/\d/.test(newCase.caseNo)) {
        alert('⚠️ Incomplete Case Number: "' + newCase.caseNo + '"\nPlease enter the full case number (for example: CS.371/2025 or Cr.Rev./129/2026) including number/year before submitting.');
        return;
      }
    }

    try {
      isSubmittingCase = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<iconify-icon icon="lucide:loader-2" class="spin"></iconify-icon> Checking & Adding...';
      }

      // Live Supabase + local memory uniqueness verification
      const exists = await checkCaseNumberExists(newCase.caseNo);
      if (exists && exists.exists) {
        alert(`❌ Case Number "${newCase.caseNo}" already exists in the database!\n\nPlease use a unique case number or update the existing record.`);
        return;
      }

      newCase.additionalClients = (typeof window.getAddExtraClients === 'function')
        ? window.getAddExtraClients()
        : [];
      const recordCountBefore = allCaseRecords.length;
      const addResult = await addCaseToSupabase(newCase);

      // Only show success and reset form if the case was actually added
      const wasAdded = (addResult && addResult.success) ||
        (allCaseRecords.length > recordCountBefore) ||
        allCaseRecords.some(c => (c.caseNo || '').toLowerCase() === (newCase.caseNo || '').toLowerCase());

      if (wasAdded) {
        if (Array.isArray(newCase.additionalClients) && newCase.additionalClients.length > 0 && typeof updateCaseInSupabase === 'function') {
          await updateCaseInSupabase(newCase.caseNo, newCase.caseNo, newCase.caseType || 'civil', newCase);
        }
        this.reset();
        if (typeof window.clearAddExtraClients === 'function') {
          window.clearAddExtraClients();
        }
        if (typeof clearCaseNumberValidationBadges === 'function') {
          clearCaseNumberValidationBadges();
        }
        await performPostCrudRefresh({ caseNumber: newCase.caseNo, toast: `🎉 Case ${newCase.caseNo} added successfully!` });
        alert(`🎉 Case ${newCase.caseNo} added and all tables refreshed successfully!`);
      }
    } catch (err) {
      console.error('Error submitting case:', err);
      alert(`Error submitting case: ${err.message || err}`);
    } finally {
      isSubmittingCase = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  }

  // 3. Handle Update Case Form Submit (Live Supabase sync)
  const updateSearchBtn = document.getElementById('updateSearchBtn');
  const updateSearchInput = document.getElementById('updateSearchInput');

  if (updateSearchBtn) {
    updateSearchBtn.addEventListener('click', () => {
      loadCaseForUpdate(updateSearchInput?.value);
    });
  }

  if (updateSearchInput) {
    updateSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        loadCaseForUpdate(updateSearchInput.value);
      }
    });
  }

  const updateCaseForm = document.getElementById('updateCaseForm');
  if (updateCaseForm) {
    updateCaseForm.addEventListener('submit', handleUpdateCaseSubmit);
  }

  const updateCaseTypeDropdown = document.getElementById('updateCaseTypeDropdown');
  if (updateCaseTypeDropdown) {
    updateCaseTypeDropdown.addEventListener('change', toggleUpdateCaseFormByType);
  }

  // 3.6 Handle Transfer Case Form Submit
  const transferSearchBtn = document.getElementById('transferSearchBtn');
  const transferSearchInput = document.getElementById('transferSearchInput');

  if (transferSearchBtn) {
    transferSearchBtn.addEventListener('click', () => {
      loadCaseForTransfer(transferSearchInput?.value);
    });
  }

  if (transferSearchInput) {
    transferSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        loadCaseForTransfer(transferSearchInput.value);
      }
    });
  }

  const transferCaseForm = document.getElementById('transferCaseForm');
  if (transferCaseForm) {
    transferCaseForm.addEventListener('submit', handleTransferCaseSubmit);
  }

  // 3.5 Handle Mark Case as Disposed Button & Wrapped Status Section Sync
  function syncDisposalSectionVisibility() {
    const statusSelect = document.getElementById('updateCaseStatus');
    const disposalSection = document.getElementById('updateCaseDisposalSection') || document.getElementById('updateCaseDisposalCard');
    if (!statusSelect || !disposalSection) return;
    const isDisposed = typeof window.isCaseStatusDisposed === 'function'
      ? window.isCaseStatusDisposed(statusSelect.value)
      : (statusSelect.value || '').toLowerCase().includes('dispose');
    if (isDisposed) {
      disposalSection.style.display = 'block';
    } else {
      disposalSection.style.display = 'none';
    }
  }
  window.syncDisposalSectionVisibility = syncDisposalSectionVisibility;

  const updateCaseStatusSelect = document.getElementById('updateCaseStatus');
  if (updateCaseStatusSelect) {
    updateCaseStatusSelect.addEventListener('change', () => {
      syncDisposalSectionVisibility();
      const isDisp = typeof window.isCaseStatusDisposed === 'function'
        ? window.isCaseStatusDisposed(updateCaseStatusSelect.value)
        : (updateCaseStatusSelect.value || '').toLowerCase().includes('dispose');
      if (isDisp) {
        const disposalInput = document.getElementById('updateCaseDisposalComment');
        if (disposalInput && !disposalInput.value.trim()) {
          disposalInput.value = updateCaseStatusSelect.value === 'Decided' ? 'Decided on merits' : 'Disposed Off on merits';
        }
        const disposalDateInput = document.getElementById('updateCaseDisposalDate');
        if (disposalDateInput && !disposalDateInput.value) {
          disposalDateInput.value = (typeof getTodayDateString === 'function') ? getTodayDateString() : toISODate(new Date());
        }
      }
    });
  }

  const markDisposeBtn = document.getElementById('markDisposeBtn');
  if (markDisposeBtn) {
    markDisposeBtn.addEventListener('click', () => {
      const statusSelect = document.getElementById('updateCaseStatus');
      const disposalInput = document.getElementById('updateCaseDisposalComment');
      const disposalDateInput = document.getElementById('updateCaseDisposalDate');
      if (statusSelect) {
        statusSelect.value = 'Decided';
        syncDisposalSectionVisibility();
      }
      if (disposalDateInput && !disposalDateInput.value) {
        disposalDateInput.value = (typeof getTodayDateString === 'function') ? getTodayDateString() : toISODate(new Date());
      }
      if (disposalInput) {
        if (!disposalInput.value.trim()) {
          disposalInput.value = 'Decided on merits';
        }
        disposalInput.focus();
      }
      const statusEl = document.getElementById('updateSearchStatus');
      if (statusEl) {
        statusEl.textContent = '⚖️ Status set to "Decided". Review/edit disposal comments and click "Save Case Details".';
        statusEl.className = 'update-status-msg success';
      }
    });
  }

  // 4. Handle Delete Case Form (Search by Case No/Name, Preview, & Delete)
  const deleteSearchInput = document.getElementById('deleteSearchInput');
  const deleteFindBtn = document.getElementById('deleteFindBtn');
  const deleteCaseBtn = document.getElementById('deleteCaseBtn');
  const deleteStatus = document.getElementById('deleteStatus');
  const deletePreviewCard = document.getElementById('deletePreviewCard');
  const deletePreviewEmpty = document.getElementById('deletePreviewEmpty');

  let currentlyLoadedDeleteCase = null;

  function searchCaseForDeletion(queryStr) {
    const q = (queryStr || deleteSearchInput?.value || '').trim().toLowerCase();
    if (!q) {
      if (deleteStatus) {
        deleteStatus.textContent = 'Please enter a Case Number or Case Name to search.';
        deleteStatus.className = 'update-status-msg error';
      }
      if (deletePreviewCard) deletePreviewCard.classList.add('hidden');
      if (deletePreviewEmpty) deletePreviewEmpty.classList.remove('hidden');
      currentlyLoadedDeleteCase = null;
      return;
    }

    const found = allCaseRecords.find(c => {
      const num1 = (c.caseNo || '').toLowerCase();
      const num2 = (c.criminalCaseNumber || '').toLowerCase();
      const name = (c.caseName || '').toLowerCase();
      const plaintiff = (c.plaintiff || '').toLowerCase();
      const defendant = (c.defendant || '').toLowerCase();
      const victim = (c.victimName || '').toLowerCase();
      const accused = (c.accusedName || '').toLowerCase();
      return num1 === q || num2 === q || name.includes(q) || (plaintiff && plaintiff.includes(q)) || (defendant && defendant.includes(q)) || (victim && victim.includes(q)) || (accused && accused.includes(q));
    });

    if (!found) {
      if (deleteStatus) {
        deleteStatus.textContent = `❌ No case found matching "${q.toUpperCase()}".`;
        deleteStatus.className = 'update-status-msg error';
      }
      if (deletePreviewCard) deletePreviewCard.classList.add('hidden');
      if (deletePreviewEmpty) deletePreviewEmpty.classList.remove('hidden');
      currentlyLoadedDeleteCase = null;
      return;
    }

    currentlyLoadedDeleteCase = found;

    // Populate preview card
    const cNum = found.caseNo || found.criminalCaseNumber || '—';
    const cType = (found.caseType || 'civil').toLowerCase();
    const isDisposed = (found.caseStatus || '').toLowerCase().includes('dispose');

    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt || '—';
    };

    setText('delPreviewCaseNumber', cNum);
    const typeBadge = document.getElementById('delPreviewCaseTypeBadge');
    if (typeBadge) {
      typeBadge.textContent = cType.toUpperCase();
      typeBadge.className = `case-badge ${cType}`;
    }

    const statusBadge = document.getElementById('delPreviewStatusBadge');
    if (statusBadge) {
      statusBadge.className = `status-badge ${isDisposed ? 'disposed' : 'pending'}`;
      statusBadge.textContent = isDisposed ? '✅ Disposed Off' : '⏳ Pending';
    }

    setText('delPreviewCaseName', found.caseName || (found.plaintiff ? `${found.plaintiff} vs ${found.defendant}` : (found.victimName ? `${found.victimName} vs ${found.accusedName}` : '—')));
    setText('delPreviewCourtName', found.courtName || found.criminalCourtName);
    setText('delPreviewClientName', found.clientName || found.criminalClientName);
    setText('delPreviewClientNumber', found.clientNumber || found.criminalClientNumber);
    setText('delPreviewFilingDate', formatDateDMY(found.filingDate || found.crimeFilingDate));
    setText('delPreviewNextHearing', formatDateDMY(found.nextHearing));

    if (deletePreviewEmpty) deletePreviewEmpty.classList.add('hidden');
    if (deletePreviewCard) deletePreviewCard.classList.remove('hidden');
    if (deleteStatus) {
      deleteStatus.textContent = `✅ Case "${cNum}" found! Review details below before deletion.`;
      deleteStatus.className = 'update-status-msg success';
    }
  }

  if (deleteFindBtn) {
    deleteFindBtn.addEventListener('click', () => searchCaseForDeletion());
  }

  if (deleteSearchInput) {
    deleteSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        searchCaseForDeletion();
      }
    });
  }

  if (deleteCaseBtn) {
    deleteCaseBtn.addEventListener('click', async () => {
      if (!currentlyLoadedDeleteCase) {
        alert('Please search and select a case first before deleting.');
        return;
      }

      const caseNumber = currentlyLoadedDeleteCase.caseNo || currentlyLoadedDeleteCase.criminalCaseNumber;
      const caseName = currentlyLoadedDeleteCase.caseName || caseNumber;

      const confirmDelete = confirm(`Are you sure you want to permanently delete case "${caseNumber}" (${caseName})? This action cannot be undone.`);
      if (confirmDelete) {
        await deleteCaseFromSupabase(caseNumber);
        if (deleteSearchInput) deleteSearchInput.value = '';
        if (deletePreviewCard) deletePreviewCard.classList.add('hidden');
        if (deletePreviewEmpty) deletePreviewEmpty.classList.remove('hidden');
        if (deleteStatus) {
          deleteStatus.textContent = `🗑️ Case "${caseNumber}" deleted successfully!`;
          deleteStatus.className = 'update-status-msg success';
        }
        currentlyLoadedDeleteCase = null;
        alert(`Case "${caseNumber}" has been deleted permanently.`);
      }
    });
  }

  // 5. Handle Update Hearing Form (Live Supabase sync)
  const hearingCaseSelect = document.getElementById('hearingCaseSelect');
  const hearingCaseNo = document.getElementById('hearingCaseNo');

  if (hearingCaseSelect) {
    hearingCaseSelect.addEventListener('change', () => {
      const selectedVal = hearingCaseSelect.value;
      if (hearingCaseNo) {
        hearingCaseNo.value = selectedVal;
      }

      renderHearingCaseInfo(selectedVal);

      if (selectedVal) {
        const found = allCaseRecords.find(c => {
          const num1 = (c.caseNo || '').toLowerCase();
          const num2 = (c.criminalCaseNumber || '').toLowerCase();
          return num1 === selectedVal.toLowerCase() || num2 === selectedVal.toLowerCase();
        });

        if (found) {
          if (found.hearingProcess) {
            if (typeof syncHearingStageFromValue === 'function') {
              syncHearingStageFromValue(found.hearingProcess);
            } else {
              const hearingProcessInput = document.getElementById('hearingProcess');
              if (hearingProcessInput) hearingProcessInput.value = found.hearingProcess;
            }
          }
          // Re-render stage pills to match the selected case's type
          renderHearingStagePills(found.caseType || found.case_type || '');
          const dateInput = document.getElementById('hearingDate');
          if (dateInput) dateInput.focus();
        }
      }
    });
  }

  if (hearingCaseNo) {
    hearingCaseNo.addEventListener('input', () => {
      const typed = hearingCaseNo.value.trim();
      renderHearingCaseInfo(typed);

      if (hearingCaseSelect) {
        const match = Array.from(hearingCaseSelect.options).find(opt => opt.value.toLowerCase() === typed.toLowerCase());
        if (match) {
          hearingCaseSelect.value = match.value;
        } else {
          hearingCaseSelect.value = '';
        }
      }

      // Keep stage pills in sync with the typed case's type
      const typedFound = allCaseRecords.find(c => {
        const num1 = (c.caseNo || '').toLowerCase();
        const num2 = (c.criminalCaseNumber || '').toLowerCase();
        return num1 === typed.toLowerCase() || num2 === typed.toLowerCase();
      });
      if (typedFound) {
        renderHearingStagePills(typedFound.caseType || typedFound.case_type || '');
      }
    });
  }

  // Live preview events for Hearing Date & Process inputs
  const hearingDateInput = document.getElementById('hearingDate');
  const hearingProcessInput = document.getElementById('hearingProcess');
  const hearingStageSelect = document.getElementById('hearingStage');
  const otherInputContainer = document.getElementById('otherInputContainer');
  const customStageInput = document.getElementById('customStage');

  if (hearingStageSelect && !hearingStageSelect.dataset.bound) {
    hearingStageSelect.dataset.bound = 'true';
    hearingStageSelect.addEventListener('change', () => {
      if (hearingStageSelect.value === 'Other') {
        if (otherInputContainer) otherInputContainer.style.display = 'flex';
        if (customStageInput) {
          customStageInput.focus();
          if (hearingProcessInput) hearingProcessInput.value = customStageInput.value.trim();
        }
      } else {
        if (otherInputContainer) otherInputContainer.style.display = 'none';
        if (customStageInput) customStageInput.value = '';
        if (hearingProcessInput) hearingProcessInput.value = hearingStageSelect.value;
      }
      if (typeof updateHearingLivePreview === 'function') {
        updateHearingLivePreview();
      }
    });
  }

  if (customStageInput && !customStageInput.dataset.bound) {
    customStageInput.dataset.bound = 'true';
    customStageInput.addEventListener('input', () => {
      if (hearingStageSelect && hearingStageSelect.value === 'Other' && hearingProcessInput) {
        hearingProcessInput.value = customStageInput.value.trim();
        if (typeof updateHearingLivePreview === 'function') {
          updateHearingLivePreview();
        }
      }
    });
  }

  // Initial render of the common stage pill set
  renderHearingStagePills('');
  if (hearingDateInput && !hearingDateInput.dataset.bound) {
    hearingDateInput.dataset.bound = 'true';
    hearingDateInput.addEventListener('input', updateHearingLivePreview);
    hearingDateInput.addEventListener('change', updateHearingLivePreview);
  }
  if (hearingProcessInput && !hearingProcessInput.dataset.bound) {
    hearingProcessInput.dataset.bound = 'true';
    hearingProcessInput.addEventListener('input', updateHearingLivePreview);
    hearingProcessInput.addEventListener('change', updateHearingLivePreview);
  }


  // Court mini buttons with return-tab tracking
  let returnToCaseFormTab = null;

  bindAddCaseCourtButtons();

  const updateAddCourtBtn = document.getElementById('updateAddCourtBtn');
  if (updateAddCourtBtn) {
    updateAddCourtBtn.addEventListener('click', () => {
      returnToCaseFormTab = 'update';
      showTab('courts');
      setTimeout(() => {
        const courtInput = document.getElementById('courtInput');
        if (courtInput) courtInput.focus();
      }, 120);
    });
  }

  const updateAddCriminalCourtBtn = document.getElementById('updateAddCriminalCourtBtn');
  if (updateAddCriminalCourtBtn) {
    updateAddCriminalCourtBtn.addEventListener('click', () => {
      returnToCaseFormTab = 'update';
      showTab('courts');
      setTimeout(() => {
        const courtInput = document.getElementById('courtInput');
        if (courtInput) courtInput.focus();
      }, 120);
    });
  }

  // Add-tab court buttons are handled by bindAddCaseCourtButtons() above.

  ['updateAddStateCourtBtn', 'updateAddFamilyCourtBtn', 'updateAddRevenueCourtBtn', 'updateAddMiscCivilCourtBtn', 'updateAddMiscCriminalCourtBtn', 'updateAddComplaintCourtBtn'].forEach(btnId => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener('click', () => {
        returnToCaseFormTab = 'update';
        showTab('courts');
        setTimeout(() => {
          const courtInput = document.getElementById('courtInput');
          if (courtInput) courtInput.focus();
        }, 120);
      });
    }
  });

  // 6. Handle Add Court Button (Live Supabase sync)
  let isSubmittingCourt = false;
  const saveCourtBtn = document.getElementById('saveCourtBtn');
  const courtInput = document.getElementById('courtInput');

  async function handleAddCourtSubmit() {
    if (isSubmittingCourt) return;
    const input = document.getElementById('courtInput');
    const errDiv = document.getElementById('addCourtErrorMsg');
    const courtName = (input?.value || '').trim();

    const showAddErr = (msg) => {
      if (errDiv) {
        errDiv.textContent = msg;
        errDiv.classList.remove('hidden');
      } else {
        alert(msg);
      }
    };

    if (errDiv) {
      errDiv.textContent = '';
      errDiv.classList.add('hidden');
    }

    if (!courtName) {
      showAddErr('Please enter a court name.');
      input?.focus();
      return;
    }

    const shortCodeInput = document.getElementById('courtShortCodeInput');
    const cadreSelect = document.getElementById('courtCadreSelect');
    const statusSelect = document.getElementById('courtStatusSelect');
    const remarksInput = document.getElementById('courtRemarksInput');
    const crimInput = document.getElementById('courtCriminalTitleInput');
    const crimCodeInput = document.getElementById('courtCriminalShortCodeInput');
    const courtTypeSelect = document.getElementById('courtTypeSelect');
    const sortOrderInput = document.getElementById('courtSortOrderInput');

    const shortCode = (shortCodeInput?.value || '').trim();
    const cadre = (cadreSelect?.value || 'General').trim();
    const status = (statusSelect?.value || 'ACTIVE').trim().toUpperCase();
    const remarks = (remarksInput?.value || '').trim();
    const criminalTitle = (crimInput?.value || '').trim() || courtName;
    const criminalShortCode = (crimCodeInput?.value || '').trim();
    const courtType = (courtTypeSelect?.value || 'District Court').trim();
    const parsedSortOrder = parseInt(sortOrderInput?.value, 10);
    const sortOrder = Number.isFinite(parsedSortOrder) && parsedSortOrder >= 0 ? parsedSortOrder : 0;

    const alreadyExists = courts.some(c => c.trim().toLowerCase() === courtName.toLowerCase());
    if (alreadyExists) {
      showAddErr(`Court "${courtName}" already exists.`);
      input?.focus();
      return;
    }

    const saveBtn = document.getElementById('saveCourtBtn');
    const originalContent = saveBtn ? saveBtn.innerHTML : 'Submit Court';
    try {
      isSubmittingCourt = true;
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<svg class="lucide lucide-loader-2 courts-spin" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> <span>Saving Court...</span>';
      }

      const courtRecord = {
        court_name: courtName,
        short_code: shortCode || courtName.substring(0, 10).toUpperCase(),
        criminal_short_code: criminalShortCode,
        cadre: cadre,
        status: status,
        remarks: remarks,
        civil_title: courtName,
        criminal_title: criminalTitle,
        court_type: courtType,
        sort_order: sortOrder
      };

      const pendingTargetSelectId = window.__pendingAddCourtTargetSelectId || null;
      await addCourtToSupabase(courtRecord);
      if (input) input.value = '';
      if (shortCodeInput) shortCodeInput.value = '';
      if (remarksInput) remarksInput.value = '';
      if (crimInput) crimInput.value = '';
      if (crimCodeInput) crimCodeInput.value = '';
      if (sortOrderInput) sortOrderInput.value = '';
      if (courtTypeSelect) courtTypeSelect.value = 'District Court';
      if (typeof closeAddCourtModal === 'function') {
        closeAddCourtModal();
      }

      const activeCaseType = document.getElementById('caseTypeDropdown')?.value;
      const fallbackSelectId = activeCaseType === 'criminal' ? 'criminalCourtName' : 'courtName';
      const targetSelect = document.getElementById(pendingTargetSelectId || fallbackSelectId);
      if (targetSelect) {
        if (
          typeof window.getCourtDropdownOptions === 'function' &&
          (targetSelect.id === 'hubAdd_court' || targetSelect.id === 'hubUpdate_court')
        ) {
          targetSelect.innerHTML = window.getCourtDropdownOptions(courtName);
        }
        const hasOption = Array.from(targetSelect.options).some(opt => opt.value === courtName);
        if (!hasOption) {
          const fallbackOpt = document.createElement('option');
          fallbackOpt.value = courtName;
          fallbackOpt.textContent = courtName;
          targetSelect.appendChild(fallbackOpt);
        }
        targetSelect.value = courtName;
        const customDropdown = targetSelect.closest('.custom-dropdown');
        if (customDropdown && typeof customDropdown._syncFromSelect === 'function') {
          customDropdown._syncFromSelect();
        }
        targetSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }

      if (returnToCaseFormTab) {
        const dest = returnToCaseFormTab;
        returnToCaseFormTab = null;
        showTab(dest);
        if (typeof showToastNotification === 'function') {
          showToastNotification(`Court "${courtName}" added and selected in your form!`, 3000);
        } else {
          alert(`Court "${courtName}" added and selected in your form!`);
        }
      } else if (pendingTargetSelectId && targetSelect) {
        if (typeof showToastNotification === 'function') {
          showToastNotification(`Court "${courtName}" added and selected!`, 3000);
        }
      } else if (typeof showToastNotification === 'function') {
        showToastNotification(`Court "${courtName}" added successfully to the directory!`, 3000);
      } else {
        alert(`✅ Court "${courtName}" added successfully to the directory!`);
      }
    } catch (err) {
      console.error('Error saving court:', err);
      showAddErr(`Error saving court: ${err.message || err}`);
    } finally {
      isSubmittingCourt = false;
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.innerHTML = originalContent;
      }
    }
  }
  window.handleAddCourtSubmit = handleAddCourtSubmit;

  if (saveCourtBtn) {
    saveCourtBtn.addEventListener('click', handleAddCourtSubmit);
  }

  if (courtInput) {
    courtInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAddCourtSubmit();
      }
    });
  }

  // Edit Court Modal keyboard and overlay backdrop listeners
  const editCourtModal = document.getElementById('editCourtModal');
  if (editCourtModal) {
    editCourtModal.addEventListener('click', (e) => {
      if (e.target === editCourtModal) {
        closeEditCourtModal();
      }
    });
  }

  const editCourtNameInput = document.getElementById('editCourtNameInput');
  if (editCourtNameInput) {
    editCourtNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        confirmSaveEditedCourt();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeEditCourtModal();
      }
    });
  }

  // Delete Court Modal keyboard and overlay backdrop listeners
  const deleteCourtModal = document.getElementById('deleteCourtModal');
  if (deleteCourtModal) {
    deleteCourtModal.addEventListener('click', (e) => {
      if (e.target === deleteCourtModal) {
        closeDeleteCourtModal();
      }
    });
  }

  // Edit Helper Modal backdrop listener
  const editHelperModal = document.getElementById('editHelperModal');
  if (editHelperModal) {
    editHelperModal.addEventListener('click', (e) => {
      if (e.target === editHelperModal) {
        closeEditHelperModal();
      }
    });
  }

  // Delete Helper Modal backdrop listener
  const deleteHelperModal = document.getElementById('deleteHelperModal');
  if (deleteHelperModal) {
    deleteHelperModal.addEventListener('click', (e) => {
      if (e.target === deleteHelperModal) {
        closeDeleteHelperModal();
      }
    });
  }

  // Todo Reminder Modal backdrop listener
  const todoReminderModal = document.getElementById('todoReminderModal');
  if (todoReminderModal) {
    todoReminderModal.addEventListener('click', (e) => {
      if (e.target === todoReminderModal) {
        closeTodoReminderModal();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const delModal = document.getElementById('deleteCourtModal');
      if (delModal && !delModal.classList.contains('hidden')) {
        closeDeleteCourtModal();
      }
      const editHModal = document.getElementById('editHelperModal');
      if (editHModal && !editHModal.classList.contains('hidden')) {
        closeEditHelperModal();
      }
      const delHModal = document.getElementById('deleteHelperModal');
      if (delHModal && !delHModal.classList.contains('hidden')) {
        closeDeleteHelperModal();
      }
      const remModal = document.getElementById('todoReminderModal');
      if (remModal && !remModal.classList.contains('hidden')) {
        closeTodoReminderModal();
      }
    }
  });

  const caseTypeDropdownChange = document.getElementById('caseTypeDropdown');
  if (caseTypeDropdownChange) {
    caseTypeDropdownChange.addEventListener('change', toggleCaseFormByType);
  }

  // 7. Calendar View Navigation Listeners
  const prevMonthBtn = document.getElementById('calPrevMonthBtn');
  if (prevMonthBtn) {
    prevMonthBtn.addEventListener('click', () => {
      let newMonth = currentCalendarMonth - 1;
      let newYear = currentCalendarYear;
      if (newMonth < 0) {
        newMonth = 11;
        newYear--;
      }
      const now = new Date();
      if (newYear === now.getFullYear() && newMonth === now.getMonth()) {
        selectedCalendarDate = { day: now.getDate(), month: now.getMonth(), year: now.getFullYear() };
      } else {
        selectedCalendarDate = null;
      }
      renderCalendarView(newYear, newMonth);
    });
  }

  const nextMonthBtn = document.getElementById('calNextMonthBtn');
  if (nextMonthBtn) {
    nextMonthBtn.addEventListener('click', () => {
      let newMonth = currentCalendarMonth + 1;
      let newYear = currentCalendarYear;
      if (newMonth > 11) {
        newMonth = 0;
        newYear++;
      }
      const now = new Date();
      if (newYear === now.getFullYear() && newMonth === now.getMonth()) {
        selectedCalendarDate = { day: now.getDate(), month: now.getMonth(), year: now.getFullYear() };
      } else {
        selectedCalendarDate = null;
      }
      renderCalendarView(newYear, newMonth);
    });
  }

  const todayBtn = document.getElementById('calTodayBtn');
  if (todayBtn) {
    todayBtn.addEventListener('click', () => {
      const now = new Date();
      selectedCalendarDate = { day: now.getDate(), month: now.getMonth(), year: now.getFullYear() };
      renderCalendarView(now.getFullYear(), now.getMonth());
    });
  }

  const printCauseListBtn = document.getElementById('printCauseListBtn');
  if (printCauseListBtn) {
    printCauseListBtn.addEventListener('click', printDailyCauseList);
  }

  // 8. WhatsApp Action Listeners
  const sendWhatsAppHearingBtn = document.getElementById('sendWhatsAppHearingBtn');
  if (sendWhatsAppHearingBtn) {
    sendWhatsAppHearingBtn.addEventListener('click', () => {
      sendWhatsAppHearingNotice(lastUpdatedHearingCase);
    });
  }

  const detailWhatsAppBtn = document.getElementById('detailWhatsAppBtn');
  if (detailWhatsAppBtn) {
    detailWhatsAppBtn.addEventListener('click', () => {
      sendWhatsAppHearingNotice(currentSelectedCase);
    });
  }

  // 9. Case History Modal Listeners
  const closeHistoryModalBtn = document.getElementById('closeCaseHistoryModalBtn');
  if (closeHistoryModalBtn) {
    closeHistoryModalBtn.addEventListener('click', closeCaseHistoryModal);
  }

  const modalCloseBtn = document.getElementById('modalCloseBtn');
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeCaseHistoryModal);
  }

  const historyModalOverlay = document.getElementById('caseHistoryModal');
  if (historyModalOverlay) {
    historyModalOverlay.addEventListener('click', (e) => {
      if (e.target === historyModalOverlay) {
        closeCaseHistoryModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === 'Esc') {
      closeCaseHistoryModal();
    }
  });

  if (typeof loadCaseTasks === 'function') {
    loadCaseTasks();
  }
  const todoCaseSelect = document.getElementById('todoCaseSelect');
  if (todoCaseSelect) {
    todoCaseSelect.addEventListener('change', onTodoCaseSelectChange);
  }

  // Close combobox dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const wrapper = document.getElementById('todoComboboxWrapper');
    if (wrapper && !wrapper.contains(e.target)) {
      closeTodoCaseDropdown();
    }
  });

  renderCaseTypeOptions();
  renderCourtOptions();
  renderCriminalCourtOptions();
  renderSearchCourtFilterOptions();
  toggleCaseFormByType();
  toggleUpdateCaseFormByType();
  renderCourtsTable();
  if (typeof populateHelperCourtDropdowns === 'function') populateHelperCourtDropdowns();
  if (typeof updateHelpersBadges === 'function') updateHelpersBadges();
  renderCalendarView();
  fetchAllDataFromSupabase();
  filterCaseTables();
  if (typeof initAccountsTab === 'function') initAccountsTab();
  if (typeof initPaisaTab === 'function') initPaisaTab();

  // Dismiss Skeleton Preloader Shield & Unlock Interactions
  window.__caseMgmtInitialized = true;
  if (document.documentElement) document.documentElement.classList.remove('app-loading');
  if (document.body) document.body.classList.remove('app-loading');
  
  const skeletonOverlay = document.getElementById('appSkeletonOverlay');
  if (skeletonOverlay) {
    skeletonOverlay.classList.add('fade-out');
    setTimeout(() => {
      if (skeletonOverlay.parentNode) {
        skeletonOverlay.parentNode.removeChild(skeletonOverlay);
      }
    }, 280);
  }

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    try { window.lucide.createIcons(); } catch (e) {}
  }

  // Auto-execute any queued action from early clicks during script download
  if (window.__queuedTabAction && typeof window.showTab === 'function') {
    const targetTab = window.__queuedTabAction;
    window.__queuedTabAction = null;
    window.showTab(targetTab);
  }
  if (window.__queuedGuestLogin && typeof window.handleGuestLogin === 'function') {
    window.__queuedGuestLogin = false;
    window.handleGuestLogin();
  }
}
function toggleDossierSection(elementId, forceState = null) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const shouldCollapse = forceState !== null ? !!forceState : !el.classList.contains('is-collapsed');
  if (shouldCollapse) {
    el.classList.add('is-collapsed');
  } else {
    el.classList.remove('is-collapsed');
  }
  const btn = el.querySelector('.dossier-section-collapse-btn');
  if (btn) {
    btn.setAttribute('aria-expanded', (!shouldCollapse).toString());
  }
}

if (typeof toggleDossierSection !== 'undefined') window.toggleDossierSection = toggleDossierSection;

// ==============================================================================
// Beautified Case Remarks & Structured Object Data Engine
// ==============================================================================

const KNOWN_LEGAL_HEADERS = [
  'Co-Plaintiffs', 'Co-Defendants', 'Co-Parties', 'Co-Accused', 'Co-Sharers',
  'Plaintiffs', 'Defendants', 'Petitioners', 'Respondents', 'Opposite Parties', 'Opposite Party',
  'In-Laws Named', 'Minor Children', 'Bail Surety', 'Custody / Jail', 'Custody', 'Jail',
  'Connected Suit', 'Injunction Status', 'Stay Order Status', 'Stay Order',
  'Thana GD / CD Notes', 'Thana GD / CD', 'Interim Maintenance',
  'Land Area / Rakba', 'Land Area', 'Lekhpal / Kanoongo Report', 'Boundary / Demarcation',
  'Cheque Details', 'Statutory Demand Notice', 'Notice Served', 'Summoning Order Date', 'Summoning Order',
  'Sec 200 CrPC Statement', 'Sec 200 Statement', 'Bail Grounds', 'Parity',
  'Previous Antecedents', 'Interim Protection', 'Order 39 Rule 1&2 CPC Grounds',
  'Order 9 Rule 13 Ex-Parte Recall', 'Lower Court Record (LCR)', 'LCR Summoned',
  'Court Order', 'Action Taken', 'Chamber Notes', 'Chamber Note', 'Address', 'Remarks', 'Remark', 'Notes', 'Note'
];

/**
 * Builds an individual party item from a raw party string.
 */
function buildPartyItem(no, rawPartyStr) {
  let str = String(rawPartyStr || '').trim();
  let name = str;
  let relation = '';
  let address = '';

  // Extract trailing per-party address if present (r/o, Vill, Village, Gram, Mohalla, PS, Thana, Tehsil, Distt, District)
  const addrMatch = str.match(/[\s,;]+(?:\b(?:r\/o|resident\s+of|vill\.?|village|gram|mohalla|moh\.?|ps|p\.s\.|thana|tehsil|teh\.?|distt\.?|dist\.?|district)\b)\s*.+$/i);
  if (addrMatch && addrMatch.index > 0) {
    address = str.substring(addrMatch.index).trim().replace(/^[,;\s]+|[.;]+$/g, '').trim();
    str = str.substring(0, addrMatch.index).trim().replace(/[,\-–;]+$/, '').trim();
  }

  name = str;
  const relMatch = str.match(/\b(s\/w\/o|s\/o|w\/o|d\/o|c\/o|h\/o|s\.o\.|w\.o\.|d\.o\.|c\.o\.|h\.o\.|so|wo|do|co|alias|@)\b\.?\s*(.+)$/i);
  if (relMatch) {
    name = str.substring(0, relMatch.index).trim().replace(/[,\-–]+$/, '').trim();
    relation = relMatch[1] === '@'
      ? `@${relMatch[2]}`.trim()
      : `${relMatch[1]} ${relMatch[2]}`.trim();
  }

  return {
    no: Number(no) || no,
    name: name || str,
    relation: relation || '',
    address: address || '',
    raw: String(rawPartyStr || '').trim()
  };
}

/**
 * Parses party text content, extracting shared address (r/o ...) and party entries.
 */
function parsePartyContent(content) {
  let address = '';
  let text = String(content || '').trim();

  // 1. Extract Address if present (r/o, R/O, Ro on new/delimited segment, or resident of)
  const roMatch = text.match(/(?:[\r\n,;.]*\s*\b(?:r\/o|r\.o\.?|resident\s+of|residence\s*[:\-])\s+|(?:[\r\n,;]+)\s*\bro\b\s+)(.+)$/i);
  if (roMatch) {
    address = roMatch[1].trim().replace(/[.;]+$/, '');
    text = text.substring(0, roMatch.index).trim().replace(/[.,;]+$/, '');
  }

  // 2. Extract Parties (numbered like 1-, 2., (3), 3 -, or line/comma delimited)
  const partyEntries = [];
  const numRegex = /(?:^|[\r\n,;]+|\s+)(?:(\d+)\s*[\.\-\)\:]\s*|\((\d+)\)\s*)/g;
  const numMatches = [];
  let nm;
  while ((nm = numRegex.exec(text)) !== null) {
    numMatches.push({
      num: nm[1] || nm[2],
      matchIndex: nm.index,
      contentStart: nm.index + nm[0].length
    });
  }

  if (numMatches.length > 0) {
    for (let i = 0; i < numMatches.length; i++) {
      const cur = numMatches[i];
      const nextStart = i + 1 < numMatches.length ? numMatches[i + 1].matchIndex : text.length;
      let rawParty = text.substring(cur.contentStart, nextStart).trim().replace(/^[,\-–;]+|[,\-–;]+$/g, '').trim();
      if (rawParty) {
        partyEntries.push(buildPartyItem(cur.num, rawParty));
      }
    }
  } else {
    const delimiters = text.includes('\n') ? /\r?\n+/ : (text.includes(';') ? /;+/ : null);
    if (delimiters) {
      const parts = text.split(delimiters).map(p => p.trim()).filter(Boolean);
      parts.forEach((p, idx) => {
        partyEntries.push(buildPartyItem(idx + 1, p));
      });
    } else if (text) {
      partyEntries.push(buildPartyItem(1, text));
    }
  }

  return { parties: partyEntries, address };
}

/**
 * Parses natural legal remarks into structured sections with party breakdowns.
 */
function parseNaturalRemarkText(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return { isStructured: false, items: [] };
  }
  const str = rawText.trim();
  if (!str) {
    return { isStructured: false, items: [] };
  }

  const headerNamesPattern = KNOWN_LEGAL_HEADERS.map(h => h.replace(/[.*+?^${}()|[\]\/\\]/g, '\\$&')).join('|');
  const regex = new RegExp(`(?:^|[\\r\\n;]+|(?:\\.\\s+))(${headerNamesPattern})\\s*:\\s*`, 'gi');

  const matches = [];
  let m;
  while ((m = regex.exec(str)) !== null) {
    matches.push({
      header: m[1],
      startIndex: m.index,
      headerLength: m[0].length,
      contentStart: m.index + m[0].length
    });
  }

  if (matches.length === 0) {
    // Check if plain text has numbered party list (e.g. 1- ... 2- ... or 1. ... 2. ... or 3 - ...)
    const numCheck = str.match(/(?:^|[\r\n,;]+|\s+)(?:(\d+)\s*[\.\-\)\:]\s*|\((\d+)\)\s*)/g);
    if (numCheck && numCheck.length >= 2) {
      const { parties, address } = parsePartyContent(str);
      if (parties && parties.length > 0) {
        return {
          isStructured: true,
          items: [{
            key: 'Parties / Details',
            rawKey: 'parties',
            value: str,
            parties,
            address,
            isPartySection: true
          }]
        };
      }
    }
    return { isStructured: false, items: [{ key: 'Remark', value: str, rawValue: str }] };
  }

  const items = [];
  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const nextStart = i + 1 < matches.length ? matches[i + 1].startIndex : str.length;
    let content = str.substring(cur.contentStart, nextStart).trim();
    content = content.replace(/[;]+$/, '').trim();

    const formattedKey = formatRemarkKeyLabel(cur.header);
    const isPartySection = /plaintiff|defend|party|parties|accused|sharer|petitioner|respondent|in-law|surety/i.test(cur.header);

    if (isPartySection) {
      const { parties, address } = parsePartyContent(content);
      items.push({
        key: formattedKey,
        rawKey: cur.header,
        value: content,
        rawValue: content,
        parties,
        address,
        isPartySection: true
      });
    } else {
      items.push({
        key: formattedKey,
        rawKey: cur.header,
        value: content,
        rawValue: content,
        isPartySection: false
      });
    }
  }

  return { isStructured: items.length > 0, items };
}

/**
 * Automatically reformats raw remark text into clean indented sections and numbered lists.
 */
function autoFormatRemarkText(rawText) {
  if (!rawText || typeof rawText !== 'string') return '';
  const parsed = parseNaturalRemarkText(rawText);
  if (!parsed || !parsed.items || parsed.items.length === 0) return rawText.trim();

  const lines = [];
  parsed.items.forEach((item, idx) => {
    if (idx > 0) lines.push('');
    if (item.key !== 'Remark' && item.key !== 'Parties / Details') {
      lines.push(`${item.key}:`);
    }

    if (item.parties && item.parties.length > 0) {
      item.parties.forEach(p => {
        const relStr = p.relation ? ` ${p.relation}` : '';
        const addrStr = p.address ? ` ${p.address}` : '';
        lines.push(`${p.no}. ${p.name}${relStr}${addrStr}`);
      });
      if (item.address) {
        lines.push(`r/o ${item.address}`);
      }
    } else if (item.value) {
      lines.push(item.value);
    }
  });

  return lines.join('\n');
}

/**
 * Normalizes any remark value (Object, Array, JSON string, or plain string)
 * into a structured object representation.
 */
function normalizeRemarksData(raw) {
  if (raw === null || raw === undefined) {
    return { type: 'empty', items: [], raw: '', text: '' };
  }

  let parsed = raw;

  // If string, try JSON parse if it looks like JSON
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) {
      return { type: 'empty', items: [], raw: '', text: '' };
    }
    if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
      try {
        parsed = JSON.parse(trimmed);
      } catch (e) {
        // Not valid JSON, keep as plain string
        parsed = trimmed;
      }
    } else {
      parsed = trimmed;
    }
  }

  // If Array
  if (Array.isArray(parsed)) {
    if (parsed.length === 0) {
      return { type: 'empty', items: [], raw, text: '' };
    }
    const items = parsed.map((item, idx) => {
      if (typeof item === 'object' && item !== null) {
        return { key: `#${idx + 1}`, value: remarksToPlainText(item), rawValue: item };
      }
      return { key: `#${idx + 1}`, value: String(item).trim(), rawValue: item };
    }).filter(i => i.value);

    return {
      type: 'array',
      items,
      raw,
      text: items.map(i => `${i.key}: ${i.value}`).join('; ')
    };
  }

  // If Object
  if (typeof parsed === 'object' && parsed !== null) {
    const keys = Object.keys(parsed);
    if (keys.length === 0) {
      return { type: 'empty', items: [], raw, text: '' };
    }

    const items = [];
    keys.forEach(k => {
      const v = parsed[k];
      if (v !== null && v !== undefined && v !== '') {
        const valStr = typeof v === 'object' ? JSON.stringify(v) : String(v).trim();
        if (valStr) {
          const isParty = /plaintiff|defend|party|parties|accused|sharer/i.test(k);
          const { parties, address } = isParty ? parsePartyContent(valStr) : { parties: null, address: '' };
          items.push({
            key: formatRemarkKeyLabel(k),
            rawKey: k,
            value: valStr,
            rawValue: v,
            parties,
            address,
            isPartySection: isParty
          });
        }
      }
    });

    if (items.length === 0) {
      return { type: 'empty', items: [], raw, text: '' };
    }

    return {
      type: 'object',
      items,
      raw,
      text: items.map(i => `${i.key}: ${i.value}`).join('; ')
    };
  }

  // Plain string - parse natural legal sections and party lists
  const str = String(parsed).trim();
  if (!str) {
    return { type: 'empty', items: [], raw: '', text: '' };
  }

  const natural = parseNaturalRemarkText(str);
  if (natural && natural.isStructured && natural.items && natural.items.length > 0) {
    return {
      type: 'natural',
      items: natural.items,
      raw: str,
      text: str
    };
  }

  return {
    type: 'string',
    items: [{ key: 'Remark', value: str, rawValue: str }],
    raw: str,
    text: str
  };
}

/**
 * Converts camelCase or snake_case key to Human Readable Title.
 */
function formatRemarkKeyLabel(key) {
  if (!key) return 'Remark';
  if (/^\d+$/.test(String(key))) return `#${Number(key) + 1}`;

  const commonMap = {
    codefendants: 'Co-Defendants',
    co_defendants: 'Co-Defendants',
    coplaintiffs: 'Co-Plaintiffs',
    co_plaintiffs: 'Co-Plaintiffs',
    coparties: 'Co-Parties',
    co_parties: 'Co-Parties',
    oppositeparty: 'Opposite Party',
    oppositeparties: 'Opposite Parties',
    chambernote: 'Chamber Note',
    chambernotes: 'Chamber Notes',
    nexthearing: 'Next Hearing',
    next_hearing: 'Next Hearing',
    hearingdate: 'Hearing Date',
    hearing_date: 'Hearing Date',
    casestatus: 'Case Status',
    case_status: 'Case Status',
    courtorder: 'Court Order',
    court_order: 'Court Order',
    actiontaken: 'Action Taken',
    action_taken: 'Action Taken',
    doclink: 'Document Link',
    doc_link: 'Document Link'
  };

  const lower = String(key).toLowerCase().replace(/[^a-z0-9]/g, '');
  if (commonMap[lower]) return commonMap[lower];

  const upper = String(key).toUpperCase();
  if (upper === 'ID' || upper === 'PS' || upper === 'FIR') return upper;

  let formatted = String(key).replace(/[_\-]+/g, ' ');
  formatted = formatted.replace(/([a-z0-9])([A-Z])/g, '$1 $2');

  return formatted
    .split(' ')
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/**
 * Maps field key to FontAwesome icon
 */
function getRemarkKeyIcon(key) {
  const k = String(key || '').toLowerCase();
  if (k.includes('party') || k.includes('parties') || k.includes('defend') || k.includes('plaintiff') || k.includes('accused') || k.includes('victim') || k.includes('petitioner') || k.includes('respondent') || k.includes('witness')) {
    return '<iconify-icon icon="lucide:users"></iconify-icon>';
  }
  if (k.includes('hear') || k.includes('date') || k.includes('time') || k.includes('dead') || k.includes('sched')) {
    return '<iconify-icon icon="lucide:calendar"></iconify-icon>';
  }
  if (k.includes('court') || k.includes('bench') || k.includes('judge') || k.includes('forum')) {
    return '<iconify-icon icon="lucide:landmark"></iconify-icon>';
  }
  if (k.includes('order') || k.includes('status') || k.includes('stage') || k.includes('process') || k.includes('dispos') || k.includes('decree') || k.includes('judgment')) {
    return '<iconify-icon icon="lucide:scale"></iconify-icon>';
  }
  if (k.includes('phone') || k.includes('mobile') || k.includes('contact') || k.includes('tel') || k.includes('call')) {
    return '<iconify-icon icon="lucide:phone"></iconify-icon>';
  }
  if (k.includes('note') || k.includes('remark') || k.includes('comment') || k.includes('detail') || k.includes('desc') || k.includes('action') || k.includes('summary')) {
    return '<iconify-icon icon="lucide:sticky-note"></iconify-icon>';
  }
  if (k.includes('urg') || k.includes('prior') || k.includes('alert') || k.includes('warn')) {
    return '<iconify-icon icon="lucide:alert-triangle"></iconify-icon>';
  }
  return '<iconify-icon icon="lucide:circle-dot"></iconify-icon>';
}

/**
 * Decorates parenthetical badges like (Deceased), (Minor), (Major)
 */
function decorateRemarkBadges(text) {
  if (!text) return '';
  let out = escapeHtml(String(text));
  const flags = [
    { re: /\((?:Disceasd|Deceased|Expired)\s*\)/i, label: 'Deceased', cls: 'rmk-badge-deceased' },
    { re: /\(\s*Minor\s*\)/i, label: 'Minor', cls: 'rmk-badge-minor' },
    { re: /\(\s*(?:Major|Adult)\s*\)/i, label: 'Major', cls: 'rmk-badge-major' }
  ];
  flags.forEach(f => {
    if (f.re.test(out)) {
      out = out.replace(f.re, `<span class="rmk-badge ${f.cls}">${f.label}</span>`);
    }
  });
  return out;
}

/**
 * Global popover singleton for Case Remark & Parties preview on table row click.
 */
var caseRemarkPopoverEl = null;
var activeCaseRemarkBtn = null;

function getOrCreateCaseRemarkPopoverDOM() {
  if (caseRemarkPopoverEl && typeof document !== 'undefined' && document.body && document.body.contains(caseRemarkPopoverEl)) {
    return caseRemarkPopoverEl;
  }
  if (typeof document === 'undefined' || !document.body) return null;

  let existing = document.getElementById('caseRemarkPopover');
  if (existing) {
    caseRemarkPopoverEl = existing;
    return caseRemarkPopoverEl;
  }

  caseRemarkPopoverEl = document.createElement('div');
  caseRemarkPopoverEl.id = 'caseRemarkPopover';
  caseRemarkPopoverEl.className = 'case-remark-popover hidden';
  caseRemarkPopoverEl.setAttribute('role', 'dialog');
  caseRemarkPopoverEl.setAttribute('aria-modal', 'false');
  caseRemarkPopoverEl.innerHTML = `
    <div class="case-remark-popover-card">
      <div class="case-remark-popover-header">
        <div class="case-remark-popover-title-wrap">
          <div class="case-remark-popover-icon">
            <iconify-icon icon="lucide:users"></iconify-icon>
          </div>
          <div>
            <h4 class="case-remark-popover-title" id="caseRemarkPopoverTitle">Co-Parties &amp; Remarks</h4>
            <p class="case-remark-popover-case-no" id="caseRemarkPopoverCaseNo">—</p>
          </div>
        </div>
        <button type="button" class="case-remark-popover-close-btn" onclick="closeCaseRemarkPopover()" title="Close (Esc)" aria-label="Close">
          <iconify-icon icon="lucide:x"></iconify-icon>
        </button>
      </div>
      <div class="case-remark-popover-body custom-scrollbar" id="caseRemarkPopoverBody"></div>
      <div class="case-remark-popover-footer">
        <span class="case-remark-popover-hint"><iconify-icon icon="lucide:info"></iconify-icon> Click outside to close</span>
        <div class="case-remark-popover-actions">
          <button type="button" class="case-remark-popover-copy-btn" id="caseRemarkPopoverCopyBtn" title="Copy co-parties & remarks">
            <iconify-icon icon="lucide:copy"></iconify-icon>
            <span>Copy</span>
          </button>
          <button type="button" class="case-remark-popover-modal-btn" id="caseRemarkPopoverModalBtn" title="Open full inspector modal">
            <iconify-icon icon="lucide:external-link"></iconify-icon>
            <span>Full Details</span>
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(caseRemarkPopoverEl);

  // Global listeners for dismissal
  document.addEventListener('click', (e) => {
    if (caseRemarkPopoverEl && !caseRemarkPopoverEl.classList.contains('hidden')) {
      if (!caseRemarkPopoverEl.contains(e.target) && !e.target.closest('.case-remark-view-btn')) {
        closeCaseRemarkPopover();
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && caseRemarkPopoverEl && !caseRemarkPopoverEl.classList.contains('hidden')) {
      closeCaseRemarkPopover();
    }
  });

  window.addEventListener('resize', () => {
    if (caseRemarkPopoverEl && !caseRemarkPopoverEl.classList.contains('hidden') && activeCaseRemarkBtn) {
      positionCaseRemarkPopover(activeCaseRemarkBtn);
    }
  });

  return caseRemarkPopoverEl;
}

function positionCaseRemarkPopover(btn) {
  if (!caseRemarkPopoverEl || !btn || typeof window === 'undefined') return;

  const rect = btn.getBoundingClientRect();
  const popoverWidth = Math.min(420, (window.innerWidth || 1024) - 24);
  caseRemarkPopoverEl.style.width = `${popoverWidth}px`;

  // Measure popover height
  const popoverHeight = caseRemarkPopoverEl.offsetHeight || 300;
  const viewportHeight = window.innerHeight || 768;
  const viewportWidth = window.innerWidth || 1024;
  const scrollY = window.scrollY || 0;
  const scrollX = window.scrollX || 0;

  // Vertical placement: prefer below, else above
  let top = rect.bottom + 6 + scrollY;
  const spaceBelow = viewportHeight - rect.bottom;
  const spaceAbove = rect.top;

  if (spaceBelow < popoverHeight && spaceAbove > spaceBelow) {
    top = rect.top - popoverHeight - 6 + scrollY;
  }

  // Horizontal placement: align center with button, clamped inside viewport
  let left = rect.left + (rect.width / 2) - (popoverWidth / 2) + scrollX;
  const minLeft = 12 + scrollX;
  const maxLeft = viewportWidth - popoverWidth - 12 + scrollX;

  if (left < minLeft) left = minLeft;
  if (left > maxLeft) left = maxLeft;

  caseRemarkPopoverEl.style.top = `${Math.max(8, top)}px`;
  caseRemarkPopoverEl.style.left = `${Math.max(8, left)}px`;
}

function closeCaseRemarkPopover() {
  if (caseRemarkPopoverEl) {
    caseRemarkPopoverEl.classList.add('hidden');
  }
  if (activeCaseRemarkBtn) {
    activeCaseRemarkBtn.classList.remove('active');
    activeCaseRemarkBtn = null;
  }
}

function toggleCaseRemarkPopover(btn, caseNo = '', caseTitle = '', event = null) {
  if (event) {
    if (typeof event.stopPropagation === 'function') event.stopPropagation();
    if (typeof event.preventDefault === 'function') event.preventDefault();
  }

  const popover = getOrCreateCaseRemarkPopoverDOM();
  if (!popover) return;

  // If already open for this button, toggle off
  if (!popover.classList.contains('hidden') && activeCaseRemarkBtn === btn) {
    closeCaseRemarkPopover();
    return;
  }

  // Close previously active button
  if (activeCaseRemarkBtn) {
    activeCaseRemarkBtn.classList.remove('active');
  }

  activeCaseRemarkBtn = btn;
  if (btn) btn.classList.add('active');

  // Extract raw remark from dataset or lookup in allCaseRecords
  let rawRemark = '';
  if (btn && btn.dataset && btn.dataset.rawRemark) {
    try {
      rawRemark = decodeURIComponent(btn.dataset.rawRemark);
      if (rawRemark.startsWith('{') || rawRemark.startsWith('[')) {
        try { rawRemark = JSON.parse(rawRemark); } catch (_) {}
      }
    } catch (_) {
      rawRemark = btn.dataset.rawRemark;
    }
  }

  if (!rawRemark && typeof allCaseRecords !== 'undefined' && Array.isArray(allCaseRecords)) {
    const targetCase = allCaseRecords.find(c => {
      const num = (c.caseNo || c.criminalCaseNumber || '').trim().toLowerCase();
      const target = (caseNo || '').trim().toLowerCase();
      return num === target || (num && target && (num.includes(target) || target.includes(num)));
    });
    if (targetCase) {
      rawRemark = targetCase.remark || targetCase.remarks || '';
      if (!caseTitle && targetCase.caseName) caseTitle = targetCase.caseName;
    }
  }

  const norm = normalizeRemarksData(rawRemark);

  const titleEl = document.getElementById('caseRemarkPopoverTitle');
  const caseNoEl = document.getElementById('caseRemarkPopoverCaseNo');
  const bodyEl = document.getElementById('caseRemarkPopoverBody');
  const modalBtn = document.getElementById('caseRemarkPopoverModalBtn');

  if (titleEl) {
    titleEl.textContent = norm.type === 'natural' ? 'Co-Parties & Remarks' : 'Parties / Remarks';
  }
  if (caseNoEl) {
    const safeNo = escapeHtml(caseNo || '—');
    const safeTitle = (caseTitle && caseTitle !== '—') ? `<span class="case-remark-popover-title-text">${escapeHtml(caseTitle)}</span>` : '';
    caseNoEl.innerHTML = `<span class="case-remark-popover-caseno-pill">${safeNo}</span>${safeTitle}`;
  }

  if (bodyEl) {
    if (norm.type === 'empty') {
      bodyEl.innerHTML = `
        <div>
          <iconify-icon icon="lucide:folder-open"></iconify-icon>
          <p>No remarks or co-parties recorded for this case.</p>
        </div>
      `;
    } else if (norm.type === 'object' || norm.type === 'array' || norm.type === 'natural') {
      bodyEl.innerHTML = norm.items.map(item => renderRemarkCardItemHtml(item)).join('');
    } else {
      bodyEl.innerHTML = `
        <div class="remark-modal-card-item">
          <div class="remark-modal-key-title">
            <div class="remark-title-left">
              <iconify-icon icon="lucide:sticky-note"></iconify-icon>
              <span>Remarks</span>
            </div>
          </div>
          <div class="remark-modal-val-body">${decorateRemarkBadges(norm.text)}</div>
        </div>
      `;
    }
  }

  const copyBtn = document.getElementById('caseRemarkPopoverCopyBtn');
  if (copyBtn) {
    copyBtn.onclick = async (e) => {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const plainText = (typeof rawRemark === 'string' && norm.type === 'natural')
        ? autoFormatRemarkText(rawRemark)
        : (norm.text || remarksToPlainText(rawRemark));
      try {
        if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(plainText);
        }
        const label = copyBtn.querySelector('span');
        if (label) {
          label.textContent = 'Copied';
          setTimeout(() => { label.textContent = 'Copy'; }, 1500);
        }
      } catch (_) {}
    };
  }

  if (modalBtn) {
    modalBtn.onclick = (e) => {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      closeCaseRemarkPopover();
      if (typeof openCaseRemarkModal === 'function') {
        openCaseRemarkModal(caseNo, caseTitle, rawRemark);
      }
    };
  }

  popover.classList.remove('hidden');
  positionCaseRemarkPopover(btn);
}

/**
 * Renders HTML for remarks column inside any Case Table.
 * Produces a sleek, compact View button that opens the simple remarks & parties popover card on click.
 */
function renderCaseTableRemarks(raw, caseNo = '', caseTitle = '') {
  const norm = normalizeRemarksData(raw);

  if (norm.type === 'empty') {
    return '<span class="case-remark-empty">—</span>';
  }

  const safeCaseNo = escapeHtml(String(caseNo || ''));
  const safeTitle = escapeHtml(String(caseTitle || ''));
  const rawStr = (typeof raw === 'object' && raw !== null) ? JSON.stringify(raw) : String(raw || '');
  const safeRawAttr = escapeHtml(encodeURIComponent(rawStr));

  // Compute count badge
  let badgeHtml = '';
  if (norm.type === 'natural' || norm.type === 'object' || norm.type === 'array') {
    let partyCount = 0;
    if (norm.items) {
      norm.items.forEach(it => {
        if (it.parties && it.parties.length) partyCount += it.parties.length;
      });
    }
    const label = partyCount > 0 ? `${partyCount}` : `${norm.items.length}`;
    badgeHtml = `<span class="case-remark-count-badge badge">${label}</span>`;
  }

  return `
    <button type="button" 
      class="case-remark-view-btn btn-neumorphic" 
      data-case-no="${safeCaseNo}" 
      data-case-title="${safeTitle}" 
      data-raw-remark="${safeRawAttr}"
      onclick="event.stopPropagation(); toggleCaseRemarkPopover(this, '${safeCaseNo}', '${safeTitle}', event)"
      title="Click to view co-parties and remarks"
      aria-label="View co-parties and remarks for case ${safeCaseNo}">
      <iconify-icon icon="lucide:eye"></iconify-icon>
      <span class="case-remark-view-text">View</span>
      ${badgeHtml}
    </button>
  `;
}

/**
 * Extracts plain text string for search indexing and CSV export.
 */
function remarksToPlainText(raw) {
  const norm = normalizeRemarksData(raw);
  return norm.text || '';
}

/**
 * Extracts lowercase string for search haystack matching.
 */
function remarksToSearchString(raw) {
  return remarksToPlainText(raw).toLowerCase();
}

/**
 * Decorates relationship text (s/o, w/o, etc.) while preserving badges like (Deceased).
 */
function decorateRemarkRelation(relText) {
  if (!relText) return '';
  return decorateRemarkBadges(relText);
}

/**
 * Builds HTML for an individual structured remark card item.
 */
function renderRemarkCardItemHtml(item) {
  const icon = getRemarkKeyIcon(item.rawKey || item.key);
  const title = escapeHtml(item.key);
  const countBadge = (item.parties && item.parties.length > 0)
    ? `<span class="remark-section-pill">${item.parties.length} ${item.parties.length === 1 ? 'Party' : 'Parties'}</span>`
    : '';

  let bodyHtml = '';
  if (item.parties && item.parties.length > 0) {
    const partyRowsHtml = item.parties.map(p => `
      <tr class="remark-party-row remark-party-chip">
        <td class="remark-party-col-single">
          <div class="remark-party-cell-inner">
            <span class="remark-party-index">${escapeHtml(String(p.no))}</span>
            <div class="remark-party-info">
              <span class="remark-party-name">${decorateRemarkBadges(p.name)}</span>
              ${p.relation ? `<span class="remark-party-rel">${decorateRemarkRelation(p.relation)}</span>` : ''}
              ${p.address ? `<span class="remark-party-addr"><iconify-icon icon="lucide:map-pin"></iconify-icon><span>${escapeHtml(p.address)}</span></span>` : ''}
            </div>
          </div>
        </td>
      </tr>
    `).join('');

    const addressRowHtml = item.address ? `
      <div class="remark-address-row remark-address-bar">
        <iconify-icon icon="lucide:map-pin"></iconify-icon>
        <span>${escapeHtml(item.address)}</span>
      </div>
    ` : '';

    bodyHtml = `
      <div class="remark-party-box remark-section-party-wrap">
        <div class="remark-party-table-wrap">
          <table class="remark-party-table">
            <tbody>
              ${partyRowsHtml}
            </tbody>
          </table>
        </div>
        ${addressRowHtml}
      </div>
    `;
  } else {
    bodyHtml = `<div class="remark-modal-val-body">${decorateRemarkBadges(item.value)}</div>`;
  }

  return `
    <div class="remark-modal-card-item">
      <div class="remark-modal-key-title">
        <div class="remark-title-left">
          ${icon}
          <span>${title}</span>
        </div>
        ${countBadge}
      </div>
      ${bodyHtml}
    </div>
  `;
}

/**
 * Currently active remark data in the modal for clipboard operations
 */
var currentModalRemarkData = null;

/**
 * Opens the Case Remark Modal with beautified structured inspection.
 * Supports overrideRemark for live form preview before save.
 */
function openCaseRemarkModal(caseNo, caseTitle = '', overrideRemark = null) {
  const modal = document.getElementById('caseRemarkModal');
  if (!modal) return;

  let rawRemark = '';
  let caseNumberText = caseNo || '—';
  let titleText = caseTitle || '';

  if (overrideRemark !== null && overrideRemark !== undefined) {
    rawRemark = overrideRemark;
  } else {
    const targetCase = (allCaseRecords || []).find(c => {
      const num = (c.caseNo || c.criminalCaseNumber || '').trim().toLowerCase();
      const target = (caseNo || '').trim().toLowerCase();
      return num === target || (num && target && (num.includes(target) || target.includes(num)));
    });

    rawRemark = targetCase ? (targetCase.remark || targetCase.remarks || '') : '';
    if (!caseNo && targetCase) caseNumberText = targetCase.caseNo || targetCase.criminalCaseNumber || '—';
    if (!caseTitle && targetCase) titleText = targetCase.caseName || `${targetCase.plaintiff || targetCase.victimName || ''} vs ${targetCase.defendant || targetCase.accusedName || ''}`;
  }

  const norm = normalizeRemarksData(rawRemark);
  currentModalRemarkData = {
    caseNo: caseNumberText,
    caseTitle: titleText,
    norm,
    raw: rawRemark
  };

  const caseNoEl = document.getElementById('caseRemarkModalCaseNo');
  if (caseNoEl) caseNoEl.textContent = `${caseNumberText}${titleText && titleText !== '—' ? ' — ' + titleText : ''}`;

  const contentEl = document.getElementById('caseRemarkModalContent');
  if (contentEl) {
    if (norm.type === 'empty') {
      contentEl.innerHTML = `
        <div>
          <iconify-icon icon="lucide:folder-open"></iconify-icon>
          <p>No remarks or structured object data recorded for this case.</p>
        </div>
      `;
    } else if (norm.type === 'object' || norm.type === 'array' || norm.type === 'natural') {
      contentEl.innerHTML = norm.items.map(item => renderRemarkCardItemHtml(item)).join('');
    } else {
      contentEl.innerHTML = `
        <div class="remark-modal-card-item">
          <div class="remark-modal-key-title">
            <div class="remark-title-left">
              <iconify-icon icon="lucide:sticky-note"></iconify-icon>
              <span>Case Remarks</span>
            </div>
          </div>
          <div class="remark-modal-val-body">${decorateRemarkBadges(norm.text)}</div>
        </div>
      `;
    }
  }

  modal.classList.remove('hidden');
  if (typeof window.syncBodyModalLock === 'function') window.syncBodyModalLock();
}

/**
 * Closes Case Remark Modal
 */
function closeCaseRemarkModal() {
  const modal = document.getElementById('caseRemarkModal');
  if (modal) modal.classList.add('hidden');
  if (typeof window.syncBodyModalLock === 'function') window.syncBodyModalLock();
}

/**
 * Form helper: auto-formats textarea content in Add/Edit forms with 1 click.
 */
function autoFormatRemarkField(textareaId) {
  const textarea = document.getElementById(textareaId);
  if (!textarea) return;
  const current = (textarea.value || '').trim();
  if (!current) {
    if (typeof showToast === 'function') showToast('Please enter remarks text first', 'info');
    return;
  }
  const formatted = autoFormatRemarkText(current);
  if (formatted) {
    textarea.value = formatted;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    if (typeof showToast === 'function') showToast('Remarks auto-formatted cleanly!', 'success');
  }
}

/**
 * Form helper: previews remarks in modal before saving.
 */
function previewRemarkLook(textareaId) {
  const textarea = document.getElementById(textareaId);
  const current = textarea ? (textarea.value || '').trim() : '';
  if (!current) {
    if (typeof showToast === 'function') showToast('Please enter remarks text to preview', 'info');
    return;
  }
  openCaseRemarkModal('Live Preview', 'Remarks Form Preview', current);
}

/**
 * Copies remark data to clipboard as formatted text or JSON
 */
function copyRemarkDataToClipboard(format = 'text') {
  if (!currentModalRemarkData) return;
  let textToCopy = '';

  if (format === 'json') {
    if (typeof currentModalRemarkData.raw === 'object' && currentModalRemarkData.raw !== null) {
      textToCopy = JSON.stringify(currentModalRemarkData.raw, null, 2);
    } else {
      try {
        const parsed = JSON.parse(currentModalRemarkData.raw);
        textToCopy = JSON.stringify(parsed, null, 2);
      } catch (e) {
        if (currentModalRemarkData.norm.items && currentModalRemarkData.norm.items.length > 0) {
          const obj = {};
          currentModalRemarkData.norm.items.forEach(it => {
            if (it.parties && it.parties.length > 0) {
              obj[it.key] = {
                parties: it.parties.map(p => `${p.no}. ${p.name}${p.relation ? ' ' + p.relation : ''}`),
                address: it.address || undefined
              };
            } else {
              obj[it.key] = it.value;
            }
          });
          textToCopy = JSON.stringify(obj, null, 2);
        } else {
          textToCopy = JSON.stringify({ remark: currentModalRemarkData.norm.text }, null, 2);
        }
      }
    }
  } else {
    if (currentModalRemarkData.norm.items && currentModalRemarkData.norm.items.length > 0) {
      textToCopy = currentModalRemarkData.norm.items.map(i => {
        if (i.parties && i.parties.length > 0) {
          const pList = i.parties.map(p => `  ${p.no}. ${p.name}${p.relation ? ' ' + p.relation : ''}`).join('\n');
          const addr = i.address ? `\n  Address: ${i.address}` : '';
          return `${i.key}:\n${pList}${addr}`;
        }
        return `${i.key}: ${i.value}`;
      }).join('\n\n');
    } else {
      textToCopy = currentModalRemarkData.norm.text;
    }
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(textToCopy).then(() => {
      if (typeof showToast === 'function') {
        showToast('Remarks copied to clipboard!', 'success');
      } else {
        alert('Remarks copied to clipboard!');
      }
    }).catch(() => {
      if (typeof showToast === 'function') {
        showToast('Failed to copy to clipboard', 'error');
      }
    });
  } else {
    if (typeof showToast === 'function') {
      showToast('Clipboard access not available', 'error');
    }
  }
}

if (typeof normalizeRemarksData !== 'undefined') window.normalizeRemarksData = normalizeRemarksData;
if (typeof renderCaseTableRemarks !== 'undefined') window.renderCaseTableRemarks = renderCaseTableRemarks;
if (typeof remarksToPlainText !== 'undefined') window.remarksToPlainText = remarksToPlainText;
if (typeof remarksToSearchString !== 'undefined') window.remarksToSearchString = remarksToSearchString;
if (typeof openCaseRemarkModal !== 'undefined') window.openCaseRemarkModal = openCaseRemarkModal;
if (typeof closeCaseRemarkModal !== 'undefined') window.closeCaseRemarkModal = closeCaseRemarkModal;
if (typeof copyRemarkDataToClipboard !== 'undefined') window.copyRemarkDataToClipboard = copyRemarkDataToClipboard;
if (typeof parseNaturalRemarkText !== 'undefined') window.parseNaturalRemarkText = parseNaturalRemarkText;
if (typeof autoFormatRemarkText !== 'undefined') window.autoFormatRemarkText = autoFormatRemarkText;
if (typeof autoFormatRemarkField !== 'undefined') window.autoFormatRemarkField = autoFormatRemarkField;
if (typeof previewRemarkLook !== 'undefined') window.previewRemarkLook = previewRemarkLook;
if (typeof renderRemarkCardItemHtml !== 'undefined') window.renderRemarkCardItemHtml = renderRemarkCardItemHtml;
if (typeof decorateRemarkRelation !== 'undefined') window.decorateRemarkRelation = decorateRemarkRelation;
if (typeof toggleCaseRemarkPopover !== 'undefined') window.toggleCaseRemarkPopover = toggleCaseRemarkPopover;
if (typeof closeCaseRemarkPopover !== 'undefined') window.closeCaseRemarkPopover = closeCaseRemarkPopover;

function renderStructuredRemarks(raw) {
  const norm = normalizeRemarksData(raw);
  if (norm.type === 'empty') {
    return '<span>No co-parties or remarks recorded for this case.</span>';
  }

  // If structured Object, Array, or parsed Natural remark sections
  if (norm.type === 'object' || norm.type === 'array' || norm.type === 'natural') {
    return `
      <div class="remark-modal-grid">
        ${norm.items.map(item => renderRemarkCardItemHtml(item)).join('')}
      </div>
    `;
  }

  const text = String(norm.text || '');
  return `<div class="remark-modal-val-body">${decorateRemarkBadges(text)}</div>`;
}
if (typeof renderStructuredRemarks !== 'undefined') window.renderStructuredRemarks = renderStructuredRemarks;

if (typeof renderSearchCourtFilterOptions !== 'undefined') window.renderSearchCourtFilterOptions = renderSearchCourtFilterOptions;
if (typeof filterCaseTables !== 'undefined') window.filterCaseTables = filterCaseTables;

/* ==============================================================================
   Progressive Web App (PWA) & Mobile Installation Management
   ============================================================================== */
var deferredInstallPrompt = null;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        console.log('✅ CMS Legal Service Worker registered with scope:', reg.scope);
      })
      .catch((err) => {
        console.warn('⚠️ CMS Legal Service Worker registration note:', err);
      });
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  console.log('📱 Captured beforeinstallprompt event');
  updateInstallUiState(true);
});

window.addEventListener('appinstalled', () => {
  console.log('🎉 PWA application successfully installed!');
  deferredInstallPrompt = null;
  updateInstallUiState(false);
  alert('🎉 CaseBook has been successfully installed on your Desktop / Device!');
});

function updateInstallUiState(canPrompt) {
  const isStandalone = (typeof window.matchMedia === 'function' ? window.matchMedia('(display-mode: standalone)').matches : false) || window.navigator?.standalone === true;
  const installBtns = document.querySelectorAll('.pwa-install-banner-btn, .header-install-btn, .nav-install-btn');
  
  installBtns.forEach(btn => {
    if (isStandalone) {
      btn.style.display = 'none';
    } else {
      btn.style.display = 'inline-flex';
    }
  });
}

// Check install state immediately
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => updateInstallUiState(false));
} else {
  updateInstallUiState(false);
}

async function triggerPwaInstall() {
  if (deferredInstallPrompt) {
    try {
      deferredInstallPrompt.prompt();
      const choiceResult = await deferredInstallPrompt.userChoice;
      console.log(`Install prompt outcome: ${choiceResult.outcome}`);
      if (choiceResult.outcome === 'accepted') {
        deferredInstallPrompt = null;
        updateInstallUiState(false);
      }
    } catch (err) {
      console.warn('Install prompt error:', err);
      openPwaGuideModal();
    }
  } else {
    openPwaGuideModal();
  }
}

function openPwaGuideModal() {
  const modal = document.getElementById('pwaGuideModal');
  if (modal) {
    modal.classList.remove('hidden');
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (e) {}
    }
  }
  if (typeof window.syncBodyModalLock === 'function') window.syncBodyModalLock();
}

function closePwaGuideModal() {
  const modal = document.getElementById('pwaGuideModal');
  if (modal) {
    modal.classList.add('hidden');
  }
  if (typeof window.syncBodyModalLock === 'function') window.syncBodyModalLock();
}

if (typeof triggerPwaInstall !== 'undefined') window.triggerPwaInstall = triggerPwaInstall;
if (typeof openPwaGuideModal !== 'undefined') window.openPwaGuideModal = openPwaGuideModal;
if (typeof closePwaGuideModal !== 'undefined') window.closePwaGuideModal = closePwaGuideModal;

// ==============================================================================
// Mobile Filter Drawer & Active Filter Count Controllers
// ==============================================================================

function updateMobileFilterBadges() {
  try {
    // Search tab active filters
    const sType = document.getElementById('searchTypeFilter')?.value || '';
    const sCourt = document.getElementById('searchCourtFilter')?.value || '';
    const sStatus = document.getElementById('searchStatusFilter')?.value || '';
    const sDate = document.getElementById('searchDateFilter')?.value || '';
    let sCount = 0;
    if (sType) sCount++;
    if (sCourt) sCount++;
    if (sStatus) sCount++;
    if (sDate) sCount++;

    const sBadge = document.getElementById('searchFilterCountBadge');
    if (sBadge) {
      sBadge.textContent = String(sCount);
      sBadge.style.display = 'inline-flex';
    }

    // All Cases tab active filters
    const aType = document.getElementById('allCasesTypeSelect')?.value || '';
    const aStatus = document.getElementById('allCasesStatusSelect')?.value || '';
    const aCourt = document.getElementById('allCasesCourtSelect')?.value || '';
    let aCount = 0;
    if (aType) aCount++;
    if (aStatus) aCount++;
    if (aCourt) aCount++;

    const aBadge = document.getElementById('allCasesFilterCountBadge');
    if (aBadge) {
      aBadge.textContent = String(aCount);
      aBadge.style.display = aCount > 0 ? 'inline-flex' : 'none';
    }
  } catch (e) {}
}

function toggleMobileFilterDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  if (!drawer) return;
  const isOpen = drawer.classList.toggle('open');
  const card = drawer.closest('.my-cases-filter-card, .all-cases-filter-card');
  const triggerBtn = card ? card.querySelector('.mobile-filter-trigger-btn') : null;
  if (triggerBtn) triggerBtn.classList.toggle('active', isOpen);
}

function openMobileFilterDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  if (!drawer) return;
  drawer.classList.add('open');
  const card = drawer.closest('.my-cases-filter-card, .all-cases-filter-card');
  const triggerBtn = card ? card.querySelector('.mobile-filter-trigger-btn') : null;
  if (triggerBtn) triggerBtn.classList.add('active');
}

function closeMobileFilterDrawer() {
  document.querySelectorAll('.mobile-filter-drawer').forEach(d => {
    d.classList.remove('open');
    const card = d.closest('.my-cases-filter-card, .all-cases-filter-card');
    const triggerBtn = card ? card.querySelector('.mobile-filter-trigger-btn') : null;
    if (triggerBtn) triggerBtn.classList.remove('active');
  });
}

function applyMobileFilters(tab) {
  closeMobileFilterDrawer();
  updateMobileFilterBadges();
  if (tab === 'search') {
    filterCaseTables();
  } else if (tab === 'all') {
    renderAllCasesTableWithFilters();
  }
}

function resetMobileFilters(tab) {
  if (tab === 'search') {
    const sType = document.getElementById('searchTypeFilter');
    const sCourt = document.getElementById('searchCourtFilter');
    const sStatus = document.getElementById('searchStatusFilter');
    const sDate = document.getElementById('searchDateFilter');
    const sSearch = document.getElementById('globalSearch');
    if (sType) sType.value = '';
    if (sCourt) sCourt.value = '';
    if (sStatus) sStatus.value = '';
    if (sDate) sDate.value = '';
    if (sSearch) sSearch.value = '';
    document.querySelectorAll('.quick-filter-chip').forEach(c => c.classList.remove('active'));
    filterCaseTables();
  } else if (tab === 'all') {
    resetAllCasesFilters();
  }
  updateMobileFilterBadges();
  closeMobileFilterDrawer();
}

if (typeof toggleMobileFilterDrawer !== 'undefined') window.toggleMobileFilterDrawer = toggleMobileFilterDrawer;
if (typeof updateMobileFilterBadges !== 'undefined') window.updateMobileFilterBadges = updateMobileFilterBadges;
if (typeof openMobileFilterDrawer !== 'undefined') window.openMobileFilterDrawer = openMobileFilterDrawer;
if (typeof closeMobileFilterDrawer !== 'undefined') window.closeMobileFilterDrawer = closeMobileFilterDrawer;
// ==============================================================================
// Smart Case Suggestion & Live Fuzzy Search
// ==============================================================================

var smartCaseSuggestionsCache = [];
var smartCaseActiveIndex = -1;

function ensureAllCasesHaveParties() {
  if (!Array.isArray(allCaseRecords)) return;
  allCaseRecords.forEach(c => {
    if (!Array.isArray(c.parties) || c.parties.length === 0) {
      const candidateParties = [
        c.clientName,
        c.plaintiff,
        c.defendant,
        c.firstParty,
        c.accusedName,
        c.victimName,
        c.petitioner,
        c.respondent,
        c.applicant,
        c.oppositeParty,
        c.complainant
      ];
      if (c.caseName) {
        const parts = c.caseName.split(/\s+(?:vs\.?|v\.?|versus|and|&)\s+/i);
        parts.forEach(p => {
          if (p.trim()) candidateParties.push(p.trim());
        });
      }
      c.parties = extractCaseParties(c, candidateParties);
      c.title = c.caseName || c.caseNo || '';
      c.case_number = c.caseNo;
      c.court_name = c.courtName;
      c.next_hearing_date = c.nextHearing;
    }
  });
}

function levenshteinDistance(s1, s2) {
  const a = (s1 || '').toLowerCase();
  const b = (s2 || '').toLowerCase();
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;

  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

function matchFuzzyQuery(target, query) {
  if (!target || !query) return { matches: false, score: 0, isExact: false };
  const t = String(target).trim().toLowerCase();
  const q = String(query).trim().toLowerCase();
  if (!t || !q) return { matches: false, score: 0, isExact: false };

  // 1. Exact equality
  if (t === q) {
    return { matches: true, score: 100, isExact: true };
  }

  // 2. Starts with query prefix
  if (t.startsWith(q)) {
    return { matches: true, score: 95, isExact: false };
  }

  // 3. Word boundary prefix match (e.g. "State of U.P. vs Rampal" matching "ra" on "Rampal")
  try {
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wordBoundaryRegex = new RegExp(`(?:^|[\\s/.,_-])${escapedQ}`, 'i');
    if (wordBoundaryRegex.test(t)) {
      return { matches: true, score: 88, isExact: false };
    }
  } catch (e) {}

  // 4. Multi-token match (e.g. "ram pra" matches "Ram Prasad")
  const qTokens = q.split(/\s+/).filter(Boolean);
  const tTokens = t.split(/[\s,\.\-]+/).filter(Boolean);
  const allTokensMatched = qTokens.length > 0 && qTokens.every(qTok => 
    tTokens.some(tTok => tTok.startsWith(qTok) || (qTok.length >= 4 && levenshteinDistance(qTok, tTok) <= 1))
  );

  if (allTokensMatched) {
    return { matches: true, score: 75, isExact: false };
  }

  // 5. Substring match (penalize 2-char substrings in middle of words)
  if (t.includes(q)) {
    const score = q.length <= 2 ? 40 : 65;
    return { matches: true, score, isExact: false };
  }

  // 6. Typo tolerance on whole target if lengths are close
  if (q.length >= 4 && Math.abs(t.length - q.length) <= 2) {
    const dist = levenshteinDistance(t, q);
    if (dist <= 2) {
      return { matches: true, score: 50, isExact: false };
    }
  }

  return { matches: false, score: 0, isExact: false };
}

function getAllKnownClients() {
  const map = new Map();

  (allCaseRecords || []).forEach(c => {
    const name = (c.clientName || '').trim();
    if (name && name !== '—' && name.toLowerCase() !== 'unknown' && name.toLowerCase() !== 'none') {
      const key = name.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          name,
          phone: c.clientNumber || '',
          caseNo: c.caseNo || '',
          caseTitle: c.caseName || c.title || ''
        });
      } else {
        const existing = map.get(key);
        if (!existing.phone && c.clientNumber) existing.phone = c.clientNumber;
        if (!existing.caseNo && c.caseNo) {
          existing.caseNo = c.caseNo;
          existing.caseTitle = c.caseName || c.title || '';
        }
      }
    }
  });

  const accountRecords = (typeof allAccountRecords !== 'undefined') ? allAccountRecords : (window.allAccountRecords || []);
  (accountRecords || []).forEach(a => {
    const name = (a.client_name || '').trim();
    if (name && name !== '—' && name.toLowerCase() !== 'client a' && name.toLowerCase() !== 'client 1' && name.toLowerCase() !== 'client 2') {
      const key = name.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          name,
          phone: a.client_phone || '',
          caseNo: a.case_number || '',
          caseTitle: ''
        });
      } else {
        const existing = map.get(key);
        if (!existing.phone && a.client_phone) existing.phone = a.client_phone;
        if (!existing.caseNo && a.case_number) existing.caseNo = a.case_number;
      }
    }
  });

  // Also include clients from current Paisa transactions
  const paisaTxns = (typeof allPaisaTransactions !== 'undefined') ? allPaisaTransactions : (window.allPaisaTransactions || []);
  (paisaTxns || []).forEach(t => {
    const name = (t.client_payee || '').trim();
    if (name && name !== '—' && name.toLowerCase() !== 'expense' && name.toLowerCase() !== 'client' && !name.toLowerCase().startsWith('transfer to')) {
      const key = name.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          name,
          phone: '',
          caseNo: t.case_no || '',
          caseTitle: ''
        });
      } else {
        const existing = map.get(key);
        if (!existing.caseNo && t.case_no) existing.caseNo = t.case_no;
      }
    }
  });

  // Also include persistent saved clients cache
  try {
    const saved = JSON.parse(localStorage.getItem('cmSavedClients') || '[]');
    if (Array.isArray(saved)) {
      saved.forEach(s => {
        if (!s || !s.name) return;
        const key = s.name.trim().toLowerCase();
        if (!map.has(key)) {
          map.set(key, {
            name: s.name.trim(),
            phone: s.phone || '',
            caseNo: s.caseNo || '',
            caseTitle: ''
          });
        }
      });
    }
  } catch (e) {}

  return Array.from(map.values());
}

function saveClientToSavedList(name, phone = '', caseNo = '') {
  if (!name || !name.trim()) return;
  const cleanName = name.trim();
  try {
    const list = JSON.parse(localStorage.getItem('cmSavedClients') || '[]');
    const existing = list.find(c => (c.name || '').toLowerCase() === cleanName.toLowerCase());
    if (existing) {
      if (phone && !existing.phone) existing.phone = phone;
      if (caseNo && !existing.caseNo) existing.caseNo = caseNo;
    } else {
      list.push({ name: cleanName, phone: phone || '', caseNo: caseNo || '' });
    }
    localStorage.setItem('cmSavedClients', JSON.stringify(list.slice(-200)));
  } catch (e) {}
}

function searchSmartCaseSuggestions(query) {
  if (!query || query.trim().length < 2) return [];
  ensureAllCasesHaveParties();

  const q = query.trim();
  const results = [];
  const seenClients = new Set();
  const caseBestMatch = new Map(); // cNo -> highest scoring match for that case

  // 1. Check Saved Clients
  const clients = getAllKnownClients();
  clients.forEach(client => {
    const res = matchFuzzyQuery(client.name, q);
    if (res.matches) {
      const key = (client.name || '').toLowerCase();
      if (!seenClients.has(key)) {
        seenClients.add(key);
        results.push({
          type: 'client',
          name: client.name,
          partyName: client.name,
          phone: client.phone || '',
          caseNo: client.caseNo || '',
          caseTitle: client.caseTitle || '',
          title: client.caseTitle || (client.caseNo ? `Case #${client.caseNo}` : ''),
          courtName: '',
          isExact: res.isExact,
          score: res.score + (res.isExact ? 25 : 5),
          tag: 'saved client',
          label: `${client.name}`,
          sub: client.caseNo ? `Saved client • Case: #${client.caseNo}${client.phone ? ' • ' + client.phone : ''}` : `Saved client ${client.phone ? '• ' + client.phone : ''}`
        });
      }
    }
  });

  // 2. Check Cases: All party names, case titles, and case numbers
  (allCaseRecords || []).forEach(c => {
    const cNo = c.caseNo || c.criminalCaseNumber || '';
    if (!cNo) return;
    const title = c.caseName || c.title || `${c.plaintiff || ''} vs ${c.defendant || ''}`.trim() || cNo;
    const parties = Array.isArray(c.parties) ? c.parties : [];
    const courtName = c.courtName || '';
    const phone = c.clientNumber || '';
    const clientName = (c.clientName && c.clientName !== '—') ? c.clientName : '';

    // A. Match against Case Number
    const noRes = matchFuzzyQuery(cNo, q);
    if (noRes.matches) {
      const score = noRes.score + (noRes.isExact ? 40 : 25);
      const prev = caseBestMatch.get(cNo);
      if (!prev || score > prev.score) {
        caseBestMatch.set(cNo, {
          type: 'case_title',
          partyName: clientName || (parties[0] || ''),
          caseNo: cNo,
          title,
          courtName,
          nextHearing: c.nextHearing || '',
          phone,
          isExact: noRes.isExact,
          score,
          tag: 'case match',
          label: `${title} — #${cNo}`,
          sub: `Case #${cNo} • ${courtName}`
        });
      }
    }

    // B. Match against Case Title
    const titleRes = matchFuzzyQuery(title, q);
    if (titleRes.matches) {
      const score = titleRes.score + (titleRes.isExact ? 30 : 15);
      const prev = caseBestMatch.get(cNo);
      if (!prev || score > prev.score) {
        caseBestMatch.set(cNo, {
          type: 'case_title',
          partyName: clientName || (parties[0] || ''),
          caseNo: cNo,
          title,
          courtName,
          nextHearing: c.nextHearing || '',
          phone,
          isExact: titleRes.isExact,
          score,
          tag: 'case match',
          label: `${title} — #${cNo}`,
          sub: `Case #${cNo} • ${courtName}`
        });
      }
    }

    // C. Match against each party in the case
    parties.forEach(party => {
      if (!party) return;
      const res = matchFuzzyQuery(party, q);
      if (res.matches) {
        const score = res.score + (res.isExact ? 35 : 15);
        const prev = caseBestMatch.get(cNo);
        if (!prev || score > prev.score) {
          caseBestMatch.set(cNo, {
            type: 'case_party',
            partyName: party,
            caseNo: cNo,
            title,
            courtName,
            nextHearing: c.nextHearing || '',
            phone,
            isExact: res.isExact,
            score,
            tag: res.isExact ? '✓ Party Match' : 'case party match',
            label: `${party} (${title} — #${cNo})`,
            sub: `Party: "${party}" • Case #${cNo} • ${courtName}`
          });
        }
      }
    });
  });

  // Combine client results and best case matches
  caseBestMatch.forEach(val => results.push(val));

  // Sort descending by score
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, 8);
}

function handleAccountClientInput(val) {
  const container = document.getElementById('accountClientSuggestions');
  if (!container) return;

  if (!val || val.trim().length < 2) {
    container.classList.add('hidden');
    container.innerHTML = '';
    smartCaseSuggestionsCache = [];
    smartCaseActiveIndex = -1;
    return;
  }

  const suggestions = searchSmartCaseSuggestions(val);
  smartCaseSuggestionsCache = suggestions;
  smartCaseActiveIndex = -1;

  if (suggestions.length === 0) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  renderAccountClientSuggestions(suggestions);
  container.classList.remove('hidden');

  // Auto-suggest badge if top match is strong
  const top = suggestions[0];
  if (top && top.caseNo && (top.isExact || top.score >= 75)) {
    showSuggestedCaseBadge(top.caseNo, top.title, false);
  }
}

function renderAccountClientSuggestions(suggestions) {
  const container = document.getElementById('accountClientSuggestions');
  if (!container) return;

  let html = '';
  suggestions.forEach((item, idx) => {
    const isClient = item.type === 'client';
    const icon = isClient ? '👤' : '📁';
    let tagClass = 'sugg-tag-client';
    if (item.isExact) tagClass = 'sugg-tag-exact';
    else if (item.type === 'case_party') tagClass = 'sugg-tag-party';

    html += `
      <div class="account-suggestion-item ${idx === smartCaseActiveIndex ? 'active' : ''}" 
           data-index="${idx}" 
           onclick="selectAccountCaseSuggestion(${idx})" 
           onmouseenter="setAccountSuggestionActive(${idx})">
        <span class="sugg-icon">${icon}</span>
        <div class="sugg-info">
          <div class="sugg-title">${escapeHtml(item.label)}</div>
          <div class="sugg-sub">${escapeHtml(item.sub)}</div>
        </div>
        <span class="sugg-tag ${tagClass}">${escapeHtml(item.tag)}</span>
      </div>
    `;
  });

  container.innerHTML = html;
}

function setAccountSuggestionActive(idx) {
  smartCaseActiveIndex = idx;
  const items = document.querySelectorAll('.account-suggestion-item');
  items.forEach((el, i) => {
    el.classList.toggle('active', i === idx);
  });
}

function handleAccountClientKeydown(event) {
  const container = document.getElementById('accountClientSuggestions');
  if (!container || container.classList.contains('hidden') || smartCaseSuggestionsCache.length === 0) {
    return;
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    smartCaseActiveIndex = (smartCaseActiveIndex + 1) % smartCaseSuggestionsCache.length;
    setAccountSuggestionActive(smartCaseActiveIndex);
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    smartCaseActiveIndex = (smartCaseActiveIndex - 1 + smartCaseSuggestionsCache.length) % smartCaseSuggestionsCache.length;
    setAccountSuggestionActive(smartCaseActiveIndex);
  } else if (event.key === 'Enter') {
    if (smartCaseActiveIndex >= 0 && smartCaseActiveIndex < smartCaseSuggestionsCache.length) {
      event.preventDefault();
      selectAccountCaseSuggestion(smartCaseActiveIndex);
    }
  } else if (event.key === 'Escape') {
    container.classList.add('hidden');
  }
}

function selectAccountCaseSuggestion(idx) {
  const item = smartCaseSuggestionsCache[idx];
  if (!item) return;

  const clientInput = document.getElementById('accountClientName');
  const phoneInput = document.getElementById('accountClientPhone');
  const caseSelect = document.getElementById('accountCaseSelect');

  // 1. Fill client/payee name
  if (clientInput) {
    clientInput.value = item.partyName || item.name || clientInput.value;
  }

  // 2. Fill phone if available and empty
  if (phoneInput && item.phone && !phoneInput.value) {
    phoneInput.value = item.phone;
  }

  // 3. Auto-fill and link case
  if (item.caseNo && caseSelect) {
    caseSelect.value = item.caseNo;
    handleAccountCaseSelect(item.caseNo);
    showSuggestedCaseBadge(item.caseNo, item.title, true);
  }

  // Hide suggestions dropdown
  const container = document.getElementById('accountClientSuggestions');
  if (container) {
    container.classList.add('hidden');
    container.innerHTML = '';
  }
}

function showSuggestedCaseBadge(caseNo, caseTitle = '', autoLinked = true) {
  const badge = document.getElementById('accountSuggestedCaseBadge');
  if (!badge) return;

  if (!caseNo) {
    badge.classList.add('hidden');
    badge.innerHTML = '';
    return;
  }

  badge.innerHTML = `
    <span class="badge-text">📁 Link Case: <strong>${escapeHtml(caseNo)}</strong> ✅ (suggested)</span>
    <button type="button" class="badge-dismiss" onclick="dismissAccountCaseSuggestion()" title="Dismiss / Ignore suggestion">✕</button>
  `;
  badge.classList.remove('hidden');

  if (autoLinked) {
    const caseSelect = document.getElementById('accountCaseSelect');
    if (caseSelect) caseSelect.value = caseNo;
  }
}

function dismissAccountCaseSuggestion() {
  const caseSelect = document.getElementById('accountCaseSelect');
  if (caseSelect) caseSelect.value = '';
  const badge = document.getElementById('accountSuggestedCaseBadge');
  if (badge) {
    badge.classList.add('hidden');
    badge.innerHTML = '';
  }
}

// Global click dismiss for suggestions dropdown
if (typeof document !== 'undefined') {
  document.addEventListener('click', function(e) {
    const container = document.getElementById('accountClientSuggestions');
    const input = document.getElementById('accountClientName');
    if (container && !container.classList.contains('hidden')) {
      if (!container.contains(e.target) && e.target !== input) {
        container.classList.add('hidden');
      }
    }
  });
}

function setAccountsDateFilter(preset, customVal = '') {
  accountsDateFilter = preset;
  if (preset === 'custom') {
    if (!customVal) {
      const input = document.getElementById('accountsCustomDateInput');
      if (input && input.value) customVal = input.value;
    }
    if (customVal) {
      accountsCustomDate = customVal;
    }
    const labelEl = document.getElementById('accountsCustomDateLabel');
    if (labelEl) {
      labelEl.textContent = accountsCustomDate ? formatDateDMY(accountsCustomDate) : 'Custom Date';
    }
  } else {
    const labelEl = document.getElementById('accountsCustomDateLabel');
    if (labelEl) {
      labelEl.textContent = 'Custom Date';
    }
  }

  const pills = [
    { id: 'pillDateToday', key: 'today' },
    { id: 'pillDateYesterday', key: 'yesterday' },
    { id: 'pillDateWeek', key: 'this_week' },
    { id: 'pillDateMonth', key: 'this_month' },
    { id: 'pillDateAll', key: 'all' },
    { id: 'pillDateCustom', key: 'custom' }
  ];

  pills.forEach(p => {
    const el = document.getElementById(p.id);
    if (el) el.classList.toggle('active', p.key === preset);
  });

  renderAccountsTab();
}

function triggerAccountsCustomDatePicker(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  const input = document.getElementById('accountsCustomDateInput');
  if (input) {
    if (typeof input.showPicker === 'function') {
      try { input.showPicker(); } catch (err) { input.focus(); input.click(); }
    } else {
      input.focus();
      input.click();
    }
  }
}

function handleAccountsSearchChange(val) {
  accountsSearchQuery = (val || '').toLowerCase().trim();
  renderAccountsTab();
}

function handleAccountsCategoryFilterChange(cat) {
  accountsCategoryFilter = cat || '';
  renderAccountsTab();
}

function handleAccountsWorkStatusFilterChange(status) {
  accountsWorkStatusFilter = status || '';
  renderAccountsTab();
}

function getAccountsPeriodLabel() {
  switch (accountsDateFilter) {
    case 'today': return 'Today';
    case 'yesterday': return 'Yesterday';
    case 'this_week': return 'This Week';
    case 'this_month': return 'This Month';
    case 'custom': return accountsCustomDate ? formatDateDMY(accountsCustomDate) : 'Custom Date';
    case 'all': default: return 'All Time';
  }
}

function getFilteredAccountRecords() {
  const todayStr = getTodayDateString();

  const yDate = new Date();
  yDate.setDate(yDate.getDate() - 1);
  const yesterdayStr = getAccountsDateString(yDate);

  const now = new Date();
  const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6, 0, 0, 0);

  const accountRecords = (typeof allAccountRecords !== 'undefined') ? allAccountRecords : (window.allAccountRecords || []);
  return (accountRecords || []).filter(r => {
    // 1. Date Filter
    const entryDateStr = (r.entry_date || '').slice(0, 10);

    if (accountsDateFilter === 'today') {
      if (entryDateStr !== todayStr) return false;
    } else if (accountsDateFilter === 'yesterday') {
      if (entryDateStr !== yesterdayStr) return false;
    } else if (accountsDateFilter === 'this_week') {
      if (!entryDateStr) return false;
      const d = new Date(entryDateStr + 'T00:00:00');
      if (isNaN(d.getTime()) || d < weekStart || d > now) return false;
    } else if (accountsDateFilter === 'this_month') {
      if (!entryDateStr) return false;
      const d = new Date(entryDateStr + 'T00:00:00');
      if (isNaN(d.getTime()) || d.getFullYear() !== now.getFullYear() || d.getMonth() !== now.getMonth()) return false;
    } else if (accountsDateFilter === 'custom') {
      if (accountsCustomDate && entryDateStr !== accountsCustomDate) return false;
    }

    // 2. Category Filter
    if (accountsCategoryFilter && r.category !== accountsCategoryFilter) {
      return false;
    }

    // 3. Work Status Filter
    if (accountsWorkStatusFilter) {
      const status = (r.work_status || 'Pending').toLowerCase();
      if (status !== accountsWorkStatusFilter.toLowerCase()) return false;
    }

    // 4. Search Query Filter
    if (accountsSearchQuery) {
      const haystack = `${r.client_name || ''} ${r.client_phone || ''} ${r.case_number || ''} ${r.work_title || ''} ${r.notes || ''} ${r.category || ''} ${r.payment_mode || ''} ${r.work_status || ''}`.toLowerCase();
      if (!haystack.includes(accountsSearchQuery)) return false;
    }

    return true;
  });
}


function toggleDocInlinePreview() {

  const container = document.getElementById('aboutDocInlinePreviewContainer');
  const iframe = document.getElementById('aboutDocIframe');
  const btnText = document.getElementById('docPreviewBtnText');
  const toggleBtn = document.getElementById('toggleDocPreviewBtn');
  if (!container) return;

  const isHidden = container.style.display === 'none' || !container.style.display;
  if (isHidden) {
    if (iframe && !iframe.getAttribute('src') && iframe.getAttribute('data-src')) {
      iframe.setAttribute('src', iframe.getAttribute('data-src'));
    }
    container.style.display = 'block';
    if (btnText) btnText.textContent = 'Hide Manual Reader';
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    try {
      container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (e) {}
  } else {
    container.style.display = 'none';
    if (btnText) btnText.textContent = 'Read Manual Here';
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  }
}
if (typeof toggleDocInlinePreview !== 'undefined') window.toggleDocInlinePreview = toggleDocInlinePreview;
if (typeof searchSmartCaseSuggestions !== 'undefined') window.searchSmartCaseSuggestions = searchSmartCaseSuggestions;
if (typeof matchFuzzyQuery !== 'undefined') window.matchFuzzyQuery = matchFuzzyQuery;

if (typeof window !== 'undefined' && window.__VITEST__) {
  // Test mode: initializeApp will be invoked explicitly by test cases as needed
} else if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}
