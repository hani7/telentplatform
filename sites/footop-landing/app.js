(() => {
  'use strict';

  const translations = {
    en: {
      page_title: 'FOOTOP — Football Recruitment & Talent Platform',
      nav_screens: 'App Preview',
      nav_workflow: 'How It Works',
      nav_roles: "Who It's For",
      nav_download: 'iOS & Android',
      btn_signin: 'Sign In',
      btn_open_app: 'Open App',
      hero_eyebrow: 'Football Recruitment Ecosystem',
      hero_title_1: 'Elevate Your',
      hero_title_2: 'Football Career',
      hero_desc: 'Bridging the gap between talent and opportunity. A smart platform where players showcase their stats, agents scout verified talent, and clubs send direct trial offers.',
      hero_cta_start: 'Get Started Free',
      hero_cta_stores: 'iOS & Google Play',
      metric_roles: 'Dedicated Portals',
      metric_langs: 'Trilingual RTL & LTR',
      metric_platforms: 'Cross-Platform Sync',
      tab_player: 'Player Card',
      tab_scout: 'Scouting',
      tab_coach: 'Coach Tactics',
      tab_offers: 'Direct Offers',
      web_live_radar: 'Live Talent Radar',
      toast_offer_title: 'New Trial Offer',
      toast_offer_sub: 'FC Atlas • U23 First Team',
      toast_otp_title: 'Verified Profile',
      scr_player_pos: 'RW • Winger',
      scr_player_club: 'Free Agent • 20 yrs • 1.79m',
      stat_pace: 'Pace',
      stat_dribble: 'Dribbling',
      stat_shoot: 'Shooting',
      stat_vision: 'Passing & Vision',
      scr_goals: 'Goals',
      scr_assists: 'Assists',
      scr_offers_count: 'Offers',
      scr_search_query: 'Midfielder • U21 • Right Foot',
      chip_free: 'Free Agent',
      scr_scout_1: 'CM • 19 yrs • 96% Match',
      scr_scout_2: 'CAM • 20 yrs • 92% Match',
      scr_scout_3: 'CB • 21 yrs • 89% Match',
      scr_coach_title: 'Coach Dashboard',
      scr_coach_sub: 'Formation 4-3-3 • CAF A License',
      scr_coach_note: 'Shortlist: 12 Active Targets',
      offer_trial: 'Trial Invitation',
      status_new: 'New',
      offer_desc_1: '7-day official camp • Expense covered',
      btn_accept: 'Accept',
      btn_details: 'Details',
      offer_agent: 'Agent Representation',
      status_accepted: 'Accepted',
      offer_desc_2: 'Verified FIFA Licensed Agent',
      tick_1: '⚽ Player Career Profiles',
      tick_2: '🎯 Direct Club Trials',
      tick_3: '🤝 Verified Football Agents',
      tick_4: '📋 Tactical Coach Portals',
      tick_5: '🔒 Instant OTP Security',
      tick_6: '🌍 English • Français • العربية',
      tick_7: '📱 iOS App Store & Google Play',
      cnt_roles: 'Dedicated Role Portals',
      cnt_countries: 'Countries & Nationalities',
      cnt_otp: 'OTP Verified Profiles',
      cnt_langs: 'Live Languages (EN/FR/AR)',
      screens_kicker: 'Inside FOOTOP',
      screens_title: 'Designed for Fast Scouting & Real Decisions',
      screens_sub: 'Explore animated previews of the web portal, iOS app, and Google Play app across every stage of recruitment.',
      card_web_tag: 'Desktop & Tablet Web Portal',
      card_web_title: 'Smart Search & Instant Shortlisting',
      card_web_desc: 'Filter players and coaches by position, nationality, preferred foot, age bracket, and availability in seconds—then send official trial or contract offers directly.',
      card_web_cta: 'Explore Web App →',
      otp_badge: 'OTP Verified',
      otp_title: 'Multi-Role Account',
      card_otp_title: 'Secure Role Onboarding',
      card_otp_desc: 'One unified account email works across Player, Coach, Agent, or Club roles with instant email OTP verification.',
      notif_badge: 'Real-Time Offers',
      notif_1_t: 'Club Trial Received',
      notif_1_s: 'Tap to review terms',
      notif_2_t: 'Offer Accepted',
      notif_2_s: 'Medical scheduled',
      card_offer_title: 'Direct Offer Pipeline',
      card_offer_desc: 'Track every trial invitation, club suggestion, and agent proposal in one transparent timeline with one-tap responses.',
      card_vid_tag: 'Media & Performance Showcase',
      card_vid_title: 'Match Reels & Scout-Ready Highlights',
      card_vid_desc: 'Attach highlight reels, biometric stats, preferred positions, and career history so clubs and agents evaluate your real level on the pitch immediately.',
      card_vid_cta: 'Build Player Profile →',
      wf_kicker: 'Fast & Transparent Process',
      wf_title: 'From Sign-Up to Official Trial in 3 Steps',
      wf_sub: 'Every step is streamlined so talent gets noticed quickly without endless intermediaries.',
      wf_1_t: 'Create & Verify Profile',
      wf_1_d: 'Choose Player, Coach, Agent, or Club, verify via instant email OTP, and publish your complete sports CV.',
      wf_2_t: 'Smart Radar Discovery',
      wf_2_d: 'Scouts, agents, and clubs filter talent by exact attributes, position, age, and match readiness.',
      wf_3_t: 'Send & Accept Offers',
      wf_3_d: 'Receive trial invitations or representation proposals directly in your portal and respond in one tap.',
      roles_kicker: 'Built for Everyone on the Pitch',
      roles_title: 'Four Specialized Portals in One App',
      role_player_t: 'Players',
      role_player_d: 'Build a pro CV with stats, position, videos, and receive direct club & agent offers.',
      role_join: 'Join as Player →',
      role_coach_t: 'Coaches',
      role_coach_d: 'Showcase coaching licenses, tactical philosophy, and connect with ambitious clubs.',
      role_join_coach: 'Join as Coach →',
      role_agent_t: 'Agents',
      role_agent_d: 'Search verified talent pools, shortlist prospects, and manage player suggestions effortlessly.',
      role_join_agent: 'Join as Agent →',
      role_club_t: 'Clubs',
      role_club_d: 'Recruit targeted profiles, invite players for trials, and manage squad recruitment online.',
      role_join_club: 'Join as Club →',
      dl_sub: 'App Store (iOS) • Google Play • Web App',
      dl_title: 'FOOTOP in Your Pocket — iOS & Android',
      dl_desc: 'Launch the web app instantly from any browser, or get FOOTOP on the Apple App Store and Google Play Store.',
      store_ios_top: 'Download on the',
      store_gp_top: 'GET IT ON',
      dl_btn_web: 'Launch Web App',
      footer_tag: 'Football Talent & Recruitment Platform',
      footer_app: 'Web App'
    },
    fr: {
      page_title: 'FOOTOP — Plateforme de Recrutement Football',
      nav_screens: "Aperçu de l'App",
      nav_workflow: 'Fonctionnement',
      nav_roles: 'Pour Qui',
      nav_download: 'iOS & Android',
      btn_signin: 'Se connecter',
      btn_open_app: "Ouvrir l'App",
      hero_eyebrow: 'Écosystème de Recrutement Football',
      hero_title_1: 'Élevez Votre',
      hero_title_2: 'Carrière Football',
      hero_desc: 'Rapprocher les talents et les opportunités. Une plateforme intelligente où les joueurs présentent leurs statistiques, les agents repèrent les talents et les clubs envoient des offres d’essai.',
      hero_cta_start: 'Commencer Gratuitement',
      hero_cta_stores: 'iOS & Google Play',
      metric_roles: 'Portails Dédiés',
      metric_langs: 'Trilingue RTL & LTR',
      metric_platforms: 'Synchronisation Multi-Appareils',
      tab_player: 'Profil Joueur',
      tab_scout: 'Scouting',
      tab_coach: 'Tactique Coach',
      tab_offers: 'Offres Directes',
      web_live_radar: 'Radar Talents Live',
      toast_offer_title: 'Nouvelle Offre d’Essai',
      toast_offer_sub: 'FC Atlas • Équipe U23',
      toast_otp_title: 'Profil Vérifié',
      scr_player_pos: 'AD • Ailier Droit',
      scr_player_club: 'Libre • 20 ans • 1,79m',
      stat_pace: 'Vitesse',
      stat_dribble: 'Dribble',
      stat_shoot: 'Tir',
      stat_vision: 'Passes & Vision',
      scr_goals: 'Buts',
      scr_assists: 'Passes D.',
      scr_offers_count: 'Offres',
      scr_search_query: 'Milieu • U21 • Pied Droit',
      chip_free: 'Joueur Libre',
      scr_scout_1: 'MC • 19 ans • 96% Match',
      scr_scout_2: 'MOC • 20 ans • 92% Match',
      scr_scout_3: 'DC • 21 ans • 89% Match',
      scr_coach_title: 'Tableau Coach',
      scr_coach_sub: 'Système 4-3-3 • Licence CAF A',
      scr_coach_note: 'Shortlist : 12 Cibles Actives',
      offer_trial: 'Invitation Essai',
      status_new: 'Nouveau',
      offer_desc_1: 'Stage officiel 7 jours • Frais couverts',
      btn_accept: 'Accepter',
      btn_details: 'Détails',
      offer_agent: 'Représentation Agent',
      status_accepted: 'Acceptée',
      offer_desc_2: 'Agent Licencié FIFA Vérifié',
      tick_1: '⚽ Profils & CV Joueurs',
      tick_2: '🎯 Essais Clubs Directs',
      tick_3: '🤝 Agents Vérifiés',
      tick_4: '📋 Portails Coachs Tactiques',
      tick_5: '🔒 Sécurité OTP Instantanée',
      tick_6: '🌍 English • Français • العربية',
      tick_7: '📱 App Store iOS & Google Play',
      cnt_roles: 'Portails Spécialisés',
      cnt_countries: 'Pays & Nationalités',
      cnt_otp: 'Profils Vérifiés OTP',
      cnt_langs: 'Langues Actives (EN/FR/AR)',
      screens_kicker: 'Dans FOOTOP',
      screens_title: 'Conçu pour le Scouting Rapide & Décisif',
      screens_sub: "Découvrez des aperçus animés du portail web et des applications iOS & Google Play à chaque étape du recrutement.",
      card_web_tag: 'Portail Web Desktop & Tablette',
      card_web_title: 'Recherche Intelligente & Shortlists',
      card_web_desc: 'Filtrez joueurs et entraîneurs par poste, nationalité, pied fort, âge et disponibilité en quelques secondes—puis envoyez vos offres directement.',
      card_web_cta: "Explorer l'App Web →",
      otp_badge: 'Vérifié OTP',
      otp_title: 'Compte Multi-Rôles',
      card_otp_title: 'Inscription Sécurisée par Rôle',
      card_otp_desc: 'Un même e-mail fonctionne pour vos comptes Joueur, Coach, Agent ou Club avec vérification OTP instantanée.',
      notif_badge: 'Offres en Temps Réel',
      notif_1_t: 'Essai Club Reçu',
      notif_1_s: 'Touchez pour voir les termes',
      notif_2_t: 'Offre Acceptée',
      notif_2_s: 'Visite médicale planifiée',
      card_offer_title: 'Suivi Direct des Offres',
      card_offer_desc: 'Suivez chaque invitation d’essai, suggestion de club et proposition d’agent dans un fil transparent.',
      card_vid_tag: 'Médias & Performances',
      card_vid_title: 'Vidéos de Match & Temps Forts',
      card_vid_desc: 'Ajoutez vos vidéos de match, données physiques, postes clés et historique pour permettre aux recruteurs d’évaluer votre vrai niveau immédiatement.',
      card_vid_cta: 'Créer mon Profil Joueur →',
      wf_kicker: 'Processus Rapide & Transparent',
      wf_title: 'De l’Inscription à l’Essai Officiel en 3 Étapes',
      wf_sub: 'Chaque étape est optimisée pour révéler les talents sans intermédiaires inutiles.',
      wf_1_t: 'Créer & Vérifier le Profil',
      wf_1_d: 'Choisissez Joueur, Coach, Agent ou Club, validez par OTP e-mail et publiez votre CV sportif.',
      wf_2_t: 'Découverte Radar Intelligente',
      wf_2_d: 'Recruteurs, agents et clubs filtrent les talents selon vos attributs, poste, âge et disponibilité.',
      wf_3_t: 'Recevoir & Accepter les Offres',
      wf_3_d: 'Recevez vos invitations d’essai ou mandats directement dans votre portail et répondez en un clic.',
      roles_kicker: 'Pensé pour Tous les Acteurs',
      roles_title: 'Quatre Portails Spécialisés en Une App',
      role_player_t: 'Joueurs',
      role_player_d: 'Créez un CV pro avec statistiques, vidéos et recevez des offres directes de clubs et d’agents.',
      role_join: 'Rejoindre (Joueur) →',
      role_coach_t: 'Entraîneurs',
      role_coach_d: 'Mettez en avant vos diplômes, votre philosophie de jeu et connectez-vous aux clubs.',
      role_join_coach: 'Rejoindre (Coach) →',
      role_agent_t: 'Agents',
      role_agent_d: 'Explorez des profils vérifiés, constituez vos shortlists et gérez vos propositions facilement.',
      role_join_agent: 'Rejoindre (Agent) →',
      role_club_t: 'Clubs',
      role_club_d: 'Recrutez des profils ciblés, invitez des joueurs aux détections et gérez votre effectif en ligne.',
      role_join_club: 'Rejoindre (Club) →',
      dl_sub: 'App Store (iOS) • Google Play • App Web',
      dl_title: 'FOOTOP dans Votre Poche — iOS & Android',
      dl_desc: "Lancez l'application web instantanément depuis votre navigateur, ou retrouvez FOOTOP sur l'App Store d'Apple et Google Play.",
      store_ios_top: 'Télécharger dans',
      store_gp_top: 'DISPONIBLE SUR',
      dl_btn_web: "Lancer l'App Web",
      footer_tag: 'Plateforme de Talents & Recrutement Football',
      footer_app: 'App Web'
    },
    ar: {
      page_title: 'FOOTOP — منصة استكشاف وتوظيف مواهب كرة القدم',
      nav_screens: 'معاينة التطبيق',
      nav_workflow: 'كيف يعمل',
      nav_roles: 'الفئات المستهدفة',
      nav_download: 'iOS و Android',
      btn_signin: 'تسجيل الدخول',
      btn_open_app: 'افتح التطبيق',
      hero_eyebrow: 'منظومة التوظيف الرياضي لكرة القدم',
      hero_title_1: 'ارتقِ بمسيرتك',
      hero_title_2: 'في كرة القدم',
      hero_desc: 'نربط المواهب بالفرص الحقيقية. منصة ذكية يعرض فيها اللاعبون إحصائياتهم ومهاراتهم، ويستكشف الوكلاء المواهب الموثقة، وترسل الأندية عروض الاختبار مباشرة.',
      hero_cta_start: 'ابدأ مجاناً الآن',
      hero_cta_stores: 'iOS و Google Play',
      metric_roles: 'بوابات متخصصة',
      metric_langs: 'عربي / إنجليزي / فرنسي',
      metric_platforms: 'متوفر على الويب والهواتف',
      tab_player: 'بطاقة اللاعب',
      tab_scout: 'الاستكشاف',
      tab_coach: 'تكتيك المدرب',
      tab_offers: 'العروض المباشرة',
      web_live_radar: 'رادار المواهب المباشر',
      toast_offer_title: 'عرض تجربة أداء جديد',
      toast_offer_sub: 'نادي أطلس • الفريق الأول تحت 23',
      toast_otp_title: 'حساب موثق',
      scr_player_pos: 'جناح أيمن • RW',
      scr_player_club: 'لاعب حر • 20 سنة • 1.79م',
      stat_pace: 'السرعة',
      stat_dribble: 'المراوغة',
      stat_shoot: 'التسديد',
      stat_vision: 'التمرير والرؤية',
      scr_goals: 'أهداف',
      scr_assists: 'صناعة',
      scr_offers_count: 'عروض',
      scr_search_query: 'خط وسط • تحت 21 • القدم اليمنى',
      chip_free: 'لاعب حر',
      scr_scout_1: 'وسط • 19 سنة • تطابق 96%',
      scr_scout_2: 'صانع ألعاب • 20 سنة • 92%',
      scr_scout_3: 'مدافع • 21 سنة • 89%',
      scr_coach_title: 'لوحة المدرب',
      scr_coach_sub: 'خطة 4-3-3 • رخصة CAF A',
      scr_coach_note: 'القائمة المختصرة: 12 هدفاً نشطاً',
      offer_trial: 'دعوة معايشة واختبار',
      status_new: 'جديد',
      offer_desc_1: 'معسكر رسمي لمدة 7 أيام • شامل التكاليف',
      btn_accept: 'قبول',
      btn_details: 'التفاصيل',
      offer_agent: 'تمثيل وكيل لاعبين',
      status_accepted: 'مقبول',
      offer_desc_2: 'وكيل معتمد وموثق',
      tick_1: '⚽ ملفات وسير ذاتية للاعبين',
      tick_2: '🎯 اختبارات مباشرة مع الأندية',
      tick_3: '🤝 وكلاء كرة قدم موثقون',
      tick_4: '📋 بوابات تكتيكية للمدربين',
      tick_5: '🔒 تحقق فوري برمز OTP',
      tick_6: '🌍 العربية • English • Français',
      tick_7: '📱 App Store و Google Play',
      cnt_roles: 'بوابات أدوار متخصصة',
      cnt_countries: 'دولة وجنسية مدعومة',
      cnt_otp: 'حسابات موثقة بـ OTP',
      cnt_langs: 'لغات متكاملة (عربي/EN/FR)',
      screens_kicker: 'من داخل FOOTOP',
      screens_title: 'مصمم للاستكشاف السريع وصناعة القرار',
      screens_sub: 'استعرض نماذج حية ومتحركة لبوابة الويب وتطبيقات iOS و Google Play في كل خطوة من خطوات التعاقد.',
      card_web_tag: 'بوابة الويب للحاسوب والأجهزة اللوحية',
      card_web_title: 'بحث ذكي وقوائم ترشيح فورية',
      card_web_desc: 'صفّ اللاعبين والمدربين حسب المركز، الجنسية، القدم المفضلة، العمر والجاهزية خلال ثوانٍ—وأرسل عروض التجربة أو التعاقد مباشرة.',
      card_web_cta: 'تصفح تطبيق الويب ←',
      otp_badge: 'تحقق فوري OTP',
      otp_title: 'حساب متعدد الأدوار',
      card_otp_title: 'تسجيل آمن لكل دور رياضي',
      card_otp_desc: 'بريد إلكتروني موحد يعمل عبر حسابات اللاعب والمدرب والوكيل والنادي مع تحقق فوري برمز OTP.',
      notif_badge: 'عروض فورية',
      notif_1_t: 'تم استلام دعوة تجربة',
      notif_1_s: 'اضغط لمراجعة التفاصيل',
      notif_2_t: 'تم قبول العرض',
      notif_2_s: 'تحديد موعد الفحص الطبي',
      card_offer_title: 'متابعة العروض والترشيحات',
      card_offer_desc: 'تابع جميع دعوات المعايشة واقتراحات الأندية وعروض الوكلاء في مسار واضح واستجابة بضغطة واحدة.',
      card_vid_tag: 'عروض الفيديو والأداء',
      card_vid_title: 'مقاطع المباريات وأبرز المهارات',
      card_vid_desc: 'أرفق مقاطع الفيديو والمهارات والإحصائيات البدنية وتاريخك الكروي ليتمكن الكشافون والأندية من تقييم مستواك الحقيقي فوراً.',
      card_vid_cta: 'أنشئ ملفك كلاعب ←',
      wf_kicker: 'آلية عمل سريعة وواضحة',
      wf_title: 'من التسجيل إلى الاختبار الرسمي في 3 خطوات',
      wf_sub: 'كل خطوة مصممة لتوصيل الموهبة إلى الفرصة الحقيقية دون تعقيد.',
      wf_1_t: 'أنشئ حسابك ووثّقه',
      wf_1_d: 'اختر دورك (لاعب، مدرب، وكيل أو نادٍ)، فعّل الحساب برمز OTP، وانشر سيرتك الرياضية كاملة.',
      wf_2_t: 'اكتشاف ذكي عبر الرادار',
      wf_2_d: 'يبحث الكشافون والوكلاء والأندية بدقة حسب المركز والعمر والقدم المفضلة والجاهزية.',
      wf_3_t: 'استقبل العروض ووافق مباشرة',
      wf_3_d: 'تصل دعوات المعايشة وعروض الوكلاء مباشرة إلى لوحتك مع إمكانية القبول بضغطة واحدة.',
      roles_kicker: 'مصمم لكل عناصر المنظومة الكروية',
      roles_title: 'أربع بوابات متخصصة في تطبيق واحد',
      role_player_t: 'اللاعبون',
      role_player_d: 'أنشئ سيرة ذاتية احترافية بالإحصائيات والفيديوهات واستقبل عروض الأندية والوكلاء مباشرة.',
      role_join: 'سجّل كلاعب ←',
      role_coach_t: 'المدربون',
      role_coach_d: 'اعرض رخصك التدريبية وفلسفتك التكتيكية وتواصل مع الأندية الطموحة.',
      role_join_coach: 'سجّل كمدرب ←',
      role_agent_t: 'الوكلاء',
      role_agent_d: 'ابحث في قاعدة المواهب الموثقة وأدر قوائمك المختصرة واقتراحاتك بسهولة.',
      role_join_agent: 'سجّل كوكيل ←',
      role_club_t: 'الأندية',
      role_club_d: 'استقطب العناصر المناسبة ووجّه دعوات الاختبار وأدر التعاقدات إلكترونياً.',
      role_join_club: 'سجّل كنادٍ ←',
      dl_sub: 'App Store (iOS) • Google Play • تطبيق الويب',
      dl_title: 'FOOTOP في متناول يدك — iOS و Android',
      dl_desc: 'افتح تطبيق الويب مباشرة من أي متصفح أو حمّل FOOTOP عبر متجر Apple App Store و Google Play.',
      store_ios_top: 'حمّل من متجر',
      store_gp_top: 'احصل عليه من',
      dl_btn_web: 'تشغيل تطبيق الويب',
      footer_tag: 'منصة مواهب وتوظيف كرة القدم',
      footer_app: 'تطبيق الويب'
    }
  };

  function setLanguage(lang) {
    const chosen = Object.prototype.hasOwnProperty.call(translations, lang) ? lang : 'en';
    const dict = translations[chosen];
    document.documentElement.lang = chosen;
    document.documentElement.dir = chosen === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === chosen));
    });

    try {
      localStorage.setItem('footop_landing_lang', chosen);
    } catch (_) {}
  }

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // Interactive Phone Screen Tabs + Auto-Cycle
  const screenOrder = ['player', 'scouting', 'coach', 'offers'];
  const tabs = Array.from(document.querySelectorAll('.screen-tab'));
  const panels = Array.from(document.querySelectorAll('[data-screen-panel]'));
  const dots = Array.from(document.querySelectorAll('.bbar-dot'));
  let activeIndex = 0;
  let autoCycleTimer = null;

  function showScreen(screenName) {
    const idx = screenOrder.indexOf(screenName);
    if (idx !== -1) activeIndex = idx;

    tabs.forEach((t) => {
      const isMatch = t.dataset.screen === screenName;
      t.classList.toggle('is-active', isMatch);
      t.setAttribute('aria-selected', String(isMatch));
    });

    panels.forEach((p) => {
      p.classList.toggle('is-active', p.dataset.screenPanel === screenName);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === activeIndex);
    });
  }

  function startAutoCycle() {
    stopAutoCycle();
    autoCycleTimer = window.setInterval(() => {
      activeIndex = (activeIndex + 1) % screenOrder.length;
      showScreen(screenOrder[activeIndex]);
    }, 4200);
  }

  function stopAutoCycle() {
    if (autoCycleTimer) {
      window.clearInterval(autoCycleTimer);
      autoCycleTimer = null;
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      showScreen(tab.dataset.screen);
      startAutoCycle();
    });
  });

  const mockupStage = document.querySelector('.mockup-stage');
  if (mockupStage) {
    mockupStage.addEventListener('mouseenter', stopAutoCycle);
    mockupStage.addEventListener('mouseleave', startAutoCycle);
  }

  // Subtle 3D tilt parallax on fine-pointer desktop screens
  const stageParallax = document.getElementById('stageParallax');
  const phoneFrame = document.querySelector('.phone-frame');
  if (stageParallax && phoneFrame && window.matchMedia('(pointer: fine)').matches) {
    stageParallax.addEventListener('mousemove', (e) => {
      const rect = stageParallax.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      phoneFrame.style.transform = `rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg)`;
    });
    stageParallax.addEventListener('mouseleave', () => {
      phoneFrame.style.transform = '';
    });
  }

  // Animated Number Counters
  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  // IntersectionObserver for smooth scroll reveals + counters
  const revealEls = document.querySelectorAll('.reveal');
  const counterEls = document.querySelectorAll('.counter-num');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            window.setTimeout(() => entry.target.classList.add('is-visible'), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    counterEls.forEach((el) => {
      el.textContent = `${el.dataset.target || 0}${el.dataset.suffix || ''}`;
    });
  }

  let initialLang = 'en';
  try {
    initialLang = localStorage.getItem('footop_landing_lang') || 'en';
  } catch (_) {}
  setLanguage(initialLang);
  startAutoCycle();
})();
