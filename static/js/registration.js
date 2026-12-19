(() => {
  'use strict';
  const dictionaries = {
    en: {
      login_title: 'Welcome back', login_subtitle: 'Your next opportunity starts here.', login_identifier: 'Username, email or phone', placeholder_login_identifier: 'Enter your login details', login_forgot: 'Forgot password?', login_new: 'New to FOOTOP?', login_create: 'Create an account', login_tagline: 'Connect. Get discovered. Go further.',
      back: 'Back', step: 'STEP', role_title: 'Your next chapter', role_accent: 'starts here.', role_subtitle: 'Choose your role to get started.', popular: 'POPULAR',
      PLAYER: 'Player', COACH: 'Coach', CLUB: 'Club', AGENT: 'Agent',
      player_description: 'Show your talent.\nGet discovered.', coach_description: 'Build your profile.\nFind your next team.', club_description: 'Discover talent.\nBuild your squad.', agent_description: 'Represent talent.\nCreate opportunities.',
      continue: 'Continue as', already: 'Already have an account?', signin: 'Sign in', creation: 'ACCOUNT CREATION', account_title: 'Your future\nstarts here.',
      subtitle_PLAYER: 'Create your player account and show your talent.', subtitle_COACH: 'Create your coach account and find your next team.', subtitle_CLUB: 'Create your club account and discover your next talent.', subtitle_AGENT: 'Create your agent account and connect talent with opportunity.',
      email: 'Email address', username: 'Username', first_name: 'First name', last_name: 'Last name', club_name: 'Club name', password1: 'Password', password2: 'Confirm password',
      placeholder_email: 'you@example.com', placeholder_username: 'Choose a username', placeholder_first_name: 'Your first name', placeholder_last_name: 'Your last name', placeholder_club_name: 'Your club name',
      password_hint: 'At least 8 characters', accept: 'I accept the', terms: 'terms of use', and: 'and the', privacy: 'privacy policy', create: 'Create my account', errors: 'Please correct the fields below.', show: 'Show password', hide: 'Hide password',
      verification: 'VERIFICATION', otp_title: 'Verify your email address.', otp_subtitle_pre: 'A 6-digit confirmation code was sent to', otp_verify: 'Verify my account', otp_not_received: "Didn't receive the code?", otp_resend: 'Resend code'
    },
    fr: {
      login_title: 'Bon retour', login_subtitle: 'Votre prochaine opportunité commence ici.', login_identifier: 'Identifiant, e-mail ou téléphone', placeholder_login_identifier: 'Saisissez vos identifiants', login_forgot: 'Mot de passe oublié ?', login_new: 'Nouveau sur FOOTOP ?', login_create: 'Créer un compte', login_tagline: 'Rencontrez. Faites-vous repérer. Allez plus loin.',
      back: 'Retour', step: 'ÉTAPE', role_title: 'Votre prochain chapitre', role_accent: 'commence ici.', role_subtitle: 'Choisissez votre rôle pour commencer.', popular: 'POPULAIRE',
      PLAYER: 'Joueur', COACH: 'Entraîneur', CLUB: 'Club', AGENT: 'Agent',
      player_description: 'Montrez votre talent.\nFaites-vous repérer.', coach_description: 'Créez votre profil.\nTrouvez votre équipe.', club_description: 'Découvrez des talents.\nBâtissez votre équipe.', agent_description: 'Représentez des talents.\nCréez des opportunités.',
      continue: 'Continuer :', already: 'Déjà inscrit ?', signin: 'Se connecter', creation: 'CRÉATION DU COMPTE', account_title: 'Votre avenir\ncommence ici.',
      subtitle_PLAYER: 'Créez votre compte joueur et révélez votre talent.', subtitle_COACH: 'Créez votre compte entraîneur et trouvez votre prochaine équipe.', subtitle_CLUB: 'Créez votre compte club et découvrez de nouveaux talents.', subtitle_AGENT: 'Créez votre compte agent et ouvrez de nouvelles opportunités.',
      email: 'Adresse e-mail', username: 'Nom d’utilisateur', first_name: 'Prénom', last_name: 'Nom de famille', club_name: 'Nom du club', password1: 'Mot de passe', password2: 'Confirmer le mot de passe',
      placeholder_email: 'vous@exemple.com', placeholder_username: 'Choisissez un identifiant', placeholder_first_name: 'Votre prénom', placeholder_last_name: 'Votre nom', placeholder_club_name: 'Nom de votre club',
      password_hint: 'Au moins 8 caractères', accept: 'J’accepte les', terms: 'conditions d’utilisation', and: 'et la', privacy: 'politique de confidentialité', create: 'Créer mon compte', errors: 'Veuillez corriger les champs indiqués ci-dessous.', show: 'Afficher le mot de passe', hide: 'Masquer le mot de passe',
      verification: 'VÉRIFICATION', otp_title: 'Vérifiez votre adresse email.', otp_subtitle_pre: 'Un code de confirmation à 6 chiffres a été envoyé à', otp_verify: 'Vérifier mon compte', otp_not_received: "Vous n'avez pas reçu le code ?", otp_resend: 'Renvoyer le code'
    },
    ar: {
      login_title: 'مرحباً بعودتك', login_subtitle: 'فرصتك القادمة تبدأ هنا.', login_identifier: 'اسم المستخدم أو البريد الإلكتروني أو الهاتف', placeholder_login_identifier: 'أدخل بيانات تسجيل الدخول', login_forgot: 'نسيت كلمة المرور؟', login_new: 'جديد على FOOTOP؟', login_create: 'إنشاء حساب', login_tagline: 'تواصل. دع الآخرين يكتشفونك. انطلق أبعد.',
      back: 'رجوع', step: 'الخطوة', role_title: 'فصلك القادم', role_accent: 'يبدأ هنا.', role_subtitle: 'اختر دورك للبدء.', popular: 'الأكثر شيوعاً',
      PLAYER: 'لاعب', COACH: 'مدرب', CLUB: 'نادٍ', AGENT: 'وكيل',
      player_description: 'أظهر موهبتك.\nدع الأندية تكتشفك.', coach_description: 'أنشئ ملفك.\nاعثر على فريقك القادم.', club_description: 'اكتشف المواهب.\nابنِ فريقك.', agent_description: 'مثّل المواهب.\nاصنع الفرص.',
      continue: 'المتابعة بصفة', already: 'لديك حساب بالفعل؟', signin: 'تسجيل الدخول', creation: 'إنشاء الحساب', account_title: 'مستقبلك\nيبدأ هنا.',
      subtitle_PLAYER: 'أنشئ حسابك كلاعب وأظهر موهبتك.', subtitle_COACH: 'أنشئ حسابك كمدرب واعثر على فريقك القادم.', subtitle_CLUB: 'أنشئ حساب ناديك واكتشف المواهب.', subtitle_AGENT: 'أنشئ حسابك كوكيل وافتح أبواب الفرص.',
      email: 'البريد الإلكتروني', username: 'اسم المستخدم', first_name: 'الاسم الأول', last_name: 'اسم العائلة', club_name: 'اسم النادي', password1: 'كلمة المرور', password2: 'تأكيد كلمة المرور',
      placeholder_email: 'you@example.com', placeholder_username: 'اختر اسم المستخدم', placeholder_first_name: 'اسمك الأول', placeholder_last_name: 'اسم عائلتك', placeholder_club_name: 'اسم ناديك',
      password_hint: 'ثمانية أحرف على الأقل', accept: 'أوافق على', terms: 'شروط الاستخدام', and: 'و', privacy: 'سياسة الخصوصية', create: 'إنشاء حسابي', errors: 'يرجى تصحيح الحقول أدناه.', show: 'إظهار كلمة المرور', hide: 'إخفاء كلمة المرور',
      verification: 'التحقق', otp_title: 'تحقق من بريدك الإلكتروني.', otp_subtitle_pre: 'تم إرسال رمز تأكيد مكون من 6 أرقام إلى', otp_verify: 'تأكيد حسابي', otp_not_received: 'لم يصلك الرمز؟', otp_resend: 'إعادة إرسال الرمز'
    }
  };
  let language = document.documentElement.lang;
  try { language = localStorage.getItem('footop_lang') || language; } catch {}
  if (!Object.hasOwn(dictionaries, language)) {
    const match = document.cookie.match(/(?:^|;\s*)footop_lang=(fr|en|ar)(?:;|$)/);
    language = match ? match[1] : 'fr';
  }
  const role = document.body.dataset.role;
  function updateContinue() {
    const label = document.getElementById('continue-label');
    const selected = document.querySelector('input[name="role"]:checked');
    if (label && selected) label.textContent = `${dictionaries[language].continue} ${dictionaries[language][selected.value]}`;
  }
  function setLanguage(value) {
    language = Object.hasOwn(dictionaries, value) ? value : 'fr';
    const copy = dictionaries[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(element => {
      let key = element.dataset.i18n;
      if (key === 'account_subtitle') key = `subtitle_${role}`;
      if (key === 'first_name' && role === 'CLUB') key = 'club_name';
      if (copy[key]) element.textContent = copy[key];
    });
    document.querySelectorAll('[data-placeholder]').forEach(input => {
      let key = input.dataset.placeholder;
      if (key === 'first_name' && role === 'CLUB') key = 'club_name';
      if (copy[`placeholder_${key}`]) input.placeholder = copy[`placeholder_${key}`];
    });
    document.querySelectorAll('[data-aria]').forEach(el => el.setAttribute('aria-label', copy[el.dataset.aria]));
    document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
    document.querySelectorAll('[data-password]').forEach(button => button.setAttribute('aria-label', copy[button.getAttribute('aria-pressed') === 'true' ? 'hide' : 'show']));
    updateContinue();
    try { localStorage.setItem('footop_lang', language); } catch {}
    try { document.cookie = `footop_lang=${language}; path=/; max-age=31536000; SameSite=Lax`; } catch {}
  }
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  document.querySelectorAll('input[name="role"]').forEach(input => input.addEventListener('change', updateContinue));
  document.querySelectorAll('[data-password]').forEach(button => button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.password);
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    button.setAttribute('aria-pressed', String(visible));
    button.setAttribute('aria-label', dictionaries[language][visible ? 'hide' : 'show']);
    button.querySelector('i').className = visible ? 'ti ti-eye-off' : 'ti ti-eye';
  }));
  setLanguage(language);
  window.addEventListener('storage', event => {
    if (event.key === 'footop_lang' && Object.hasOwn(dictionaries, event.newValue)) setLanguage(event.newValue);
  });
})();
