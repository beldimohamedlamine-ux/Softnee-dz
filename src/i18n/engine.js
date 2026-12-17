import { EN_TRANSLATIONS } from './en.js';
import { AR_TRANSLATIONS } from './ar.js';

const STORAGE_KEY = 'softneer-lang';
const SUPPORTED_LANGS = ['fr', 'en', 'ar'];
const DICTIONARIES = {
  en: EN_TRANSLATIONS,
  ar: AR_TRANSLATIONS
};

const originalTextNodes = new WeakMap();
const originalAttrs = new WeakMap();
let originalTitle = null;
let currentLang = 'fr';

function normalizeKey(str) {
  return String(str || '')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getLanguage() {
  return currentLang;
}

export function t(frText, vars = null) {
  const key = normalizeKey(frText);
  let result = frText;
  if (currentLang !== 'fr') {
    const dict = DICTIONARIES[currentLang];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
      result = dict[key];
    }
  }
  if (vars && typeof vars === 'object') {
    for (const [k, v] of Object.entries(vars)) {
      result = result.replaceAll(`{${k}}`, String(v));
    }
  }
  return result;
}

function translateStringPreservePadding(raw, dict) {
  const key = normalizeKey(raw);
  if (!key || !dict || !Object.prototype.hasOwnProperty.call(dict, key)) {
    return raw;
  }
  const leading = raw.match(/^\s*/)?.[0] || '';
  const trailing = raw.match(/\s*$/)?.[0] || '';
  return `${leading}${dict[key]}${trailing}`;
}

export function applyTranslations(root = document.body) {
  if (!root) return;
  const dict = currentLang === 'fr' ? null : DICTIONARIES[currentLang];

  if (originalTitle === null) {
    originalTitle = document.title;
  }
  document.title = dict
    ? translateStringPreservePadding(originalTitle, dict)
    : originalTitle;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'SVG') {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.closest('[data-no-i18n], svg')) {
        return NodeFilter.FILTER_REJECT;
      }
      if (!normalizeKey(node.nodeValue)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const textNodes = [];
  let current;
  while ((current = walker.nextNode())) {
    textNodes.push(current);
  }

  for (const node of textNodes) {
    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue);
    }
    const orig = originalTextNodes.get(node);
    node.nodeValue = dict ? translateStringPreservePadding(orig, dict) : orig;
  }

  const attrNames = ['placeholder', 'data-label', 'title', 'aria-label'];
  const elements = root.querySelectorAll('[placeholder], [data-label], [title], [aria-label]');
  for (const el of elements) {
    if (el.closest('[data-no-i18n]')) continue;
    let saved = originalAttrs.get(el);
    if (!saved) {
      saved = {};
      for (const attr of attrNames) {
        if (el.hasAttribute(attr)) {
          saved[attr] = el.getAttribute(attr);
        }
      }
      originalAttrs.set(el, saved);
    }
    for (const [attr, origVal] of Object.entries(saved)) {
      el.setAttribute(attr, dict ? translateStringPreservePadding(origVal, dict) : origVal);
    }
  }
}

const GLOBE_SVG = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`;

const LANG_META = [
  { code: 'fr', short: 'FR', name: 'Français' },
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'ar', short: 'AR', name: 'العربية' }
];

function closeAllLangDropdowns() {
  document.querySelectorAll('.lang-dropdown.is-open').forEach((dropdown) => {
    dropdown.classList.remove('is-open');
    const trigger = dropdown.querySelector('.lang-globe-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  });
}

function updateSwitcherButtons() {
  document.querySelectorAll('.lang-switcher-btn[data-lang]').forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  document.querySelectorAll('.lang-option[data-lang]').forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', active ? 'true' : 'false');
  });
  document.querySelectorAll('.lang-globe-trigger').forEach((trigger) => {
    trigger.setAttribute('title', `Langue : ${currentLang.toUpperCase()}`);
  });
}

function createSwitcherElement(isMobile = false) {
  if (isMobile) {
    const wrap = document.createElement('div');
    wrap.className = 'lang-switcher lang-switcher--mobile';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language selector');
    wrap.setAttribute('data-no-i18n', '');

    const globe = document.createElement('span');
    globe.className = 'lang-switcher-globe';
    globe.innerHTML = GLOBE_SVG;
    wrap.appendChild(globe);

    for (const item of LANG_META) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lang-switcher-btn';
      btn.dataset.lang = item.code;
      btn.textContent = item.short;
      btn.setAttribute('aria-pressed', item.code === currentLang ? 'true' : 'false');
      if (item.code === currentLang) btn.classList.add('is-active');
      btn.addEventListener('click', () => {
        setLanguage(item.code);
      });
      wrap.appendChild(btn);
    }
    return wrap;
  }

  const dropdown = document.createElement('div');
  dropdown.className = 'lang-dropdown';
  dropdown.setAttribute('data-no-i18n', '');

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'lang-globe-trigger';
  trigger.setAttribute('aria-haspopup', 'true');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-label', 'Choisir la langue');
  trigger.setAttribute('title', `Langue : ${currentLang.toUpperCase()}`);
  trigger.innerHTML = GLOBE_SVG;

  const menu = document.createElement('div');
  menu.className = 'lang-dropdown-menu';
  menu.setAttribute('role', 'menu');

  for (const item of LANG_META) {
    const opt = document.createElement('button');
    opt.type = 'button';
    opt.className = 'lang-option';
    opt.setAttribute('role', 'menuitemradio');
    opt.dataset.lang = item.code;
    opt.setAttribute('aria-checked', item.code === currentLang ? 'true' : 'false');
    if (item.code === currentLang) opt.classList.add('is-active');
    opt.innerHTML = `<span>${item.name}</span><span class="lang-option-code">${item.short}</span>`;
    opt.addEventListener('click', () => {
      setLanguage(item.code);
      closeAllLangDropdowns();
    });
    menu.appendChild(opt);
  }

  trigger.addEventListener('click', (event) => {
    event.stopPropagation();
    const willOpen = !dropdown.classList.contains('is-open');
    closeAllLangDropdowns();
    dropdown.classList.toggle('is-open', willOpen);
    trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  });

  dropdown.appendChild(trigger);
  dropdown.appendChild(menu);
  return dropdown;
}

let langListenersBound = false;

function mountSwitchers() {
  const headerActions = document.querySelector('.header-actions');
  if (headerActions && !headerActions.querySelector('.lang-dropdown')) {
    headerActions.prepend(createSwitcherElement(false));
  }
  const mobileActions = document.querySelector('.mobile-drawer-actions');
  if (mobileActions && !mobileActions.querySelector('.lang-switcher')) {
    mobileActions.prepend(createSwitcherElement(true));
  }
  if (!langListenersBound) {
    langListenersBound = true;
    document.addEventListener('click', (event) => {
      if (!event.target.closest('.lang-dropdown')) {
        closeAllLangDropdowns();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeAllLangDropdowns();
      }
    });
  }
}

export function setLanguage(lang, { persist = true } = {}) {
  const next = SUPPORTED_LANGS.includes(lang) ? lang : 'fr';
  currentLang = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  }
  applyTranslations(document.body);
  updateSwitcherButtons();
  window.dispatchEvent(new CustomEvent('softneer:langchange', { detail: { lang: next } }));
}

export function initI18n() {
  let initial = 'fr';
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    const savedLang = window.localStorage.getItem(STORAGE_KEY);
    if (urlLang && SUPPORTED_LANGS.includes(urlLang)) {
      initial = urlLang;
    } else if (savedLang && SUPPORTED_LANGS.includes(savedLang)) {
      initial = savedLang;
    }
  } catch {
    initial = 'fr';
  }

  mountSwitchers();
  setLanguage(initial, { persist: true });
  window.softneerI18n = { getLanguage, setLanguage, t, applyTranslations };
}
