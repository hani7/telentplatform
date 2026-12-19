(() => {
  'use strict';
  const translations = {
    en: {
      eyebrow: 'Football recruitment platform', title: 'Elevate Your', accent: 'Career',
      description: 'Bridging the gap between talent and opportunity. A smart platform where players get discovered, agents recruit talent, and coaches build winning teams.',
      for: 'For', players: 'Players', agents: 'Agents', coaches: 'Coaches', start: 'Get Started', signin: 'Sign In',
      profile: 'My Profile', dashboard: 'Dashboard', offers: 'My Offers', signout: 'Sign out'
    },
    fr: {
      eyebrow: 'Plateforme de recrutement football', title: 'Élevez Votre', accent: 'Carrière',
      description: 'Rapprocher les talents et les opportunités. Une plateforme où les joueurs se font repérer, les agents recrutent des talents et les entraîneurs bâtissent des équipes gagnantes.',
      for: 'Pour les', players: 'Joueurs', agents: 'Agents', coaches: 'Coachs', start: 'Commencer', signin: 'Se connecter',
      profile: 'Mon profil', dashboard: 'Tableau de bord', offers: 'Mes offres', signout: 'Déconnexion'
    },
    ar: {
      eyebrow: 'منصة التوظيف في كرة القدم', title: 'ارتقِ بمسيرتك', accent: 'المهنية',
      description: 'نربط المواهب بالفرص. منصة ذكية يكتشف فيها اللاعبون فرصهم، ويستقطب الوكلاء المواهب، ويبني المدربون فرقاً تحقق الانتصارات.',
      for: 'من أجل', players: 'اللاعبين', agents: 'الوكلاء', coaches: 'المدربين', start: 'ابدأ الآن', signin: 'تسجيل الدخول',
      profile: 'ملفي الشخصي', dashboard: 'لوحة التحكم', offers: 'عروضي', signout: 'تسجيل الخروج'
    }
  };
  function setLanguage(language) {
    const lang = Object.hasOwn(translations, language) ? language : 'en';
    const copy = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `FOOTOP — ${copy.title} ${copy.accent}`;
    document.querySelectorAll('[data-copy]').forEach(element => {
      element.textContent = copy[element.dataset.copy];
    });
    document.querySelectorAll('[data-lang]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
    try { localStorage.setItem('footop_lang', lang); } catch { /* Storage may be disabled. */ }
    try { document.cookie = `footop_lang=${lang}; path=/; max-age=31536000; SameSite=Lax`; } catch { /* Cookies may be disabled. */ }
  }
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });
  let language = 'en';
  let hasStoredLanguage = false;
  try {
    const storedLanguage = localStorage.getItem('footop_lang');
    hasStoredLanguage = Boolean(storedLanguage);
    language = storedLanguage || language;
  } catch { /* Use the cookie/default below. */ }
  if (!Object.hasOwn(translations, language)) language = 'en';
  if (!hasStoredLanguage) {
    const match = document.cookie.match(/(?:^|;\s*)footop_lang=(fr|en|ar)(?:;|$)/);
    if (match) language = match[1];
  }
  setLanguage(language);
  window.addEventListener('storage', event => {
    if (event.key === 'footop_lang' && Object.hasOwn(translations, event.newValue)) setLanguage(event.newValue);
  });
})();
