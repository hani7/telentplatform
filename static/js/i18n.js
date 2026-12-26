/**
 * FOOTOP i18n — Unified Global Frontend Translation & Persistence
 * Preserves the language chosen on the landing/auth screens (localStorage "footop_lang")
 * across every page, dashboard, search view, offer screen, and profile form (FR / EN / AR).
 */

"use strict";

(function () {
  const STORAGE_KEY = "footop_lang";
  const RTL_LANGS = ["ar"];

  // ─── Keyed translations (data-i18n="key") ─────────────────────────────────
  const TRANSLATIONS = {
    fr: {
      "nav.home": "Accueil",
      "nav.my_profile": "Mon Profil",
      "nav.search": "Rechercher Joueurs",
      "nav.search_short": "Rechercher",
      "nav.dashboard": "Tableau de bord",
      "nav.logout": "Déconnexion",
      "nav.login": "Connexion",
      "nav.register": "Inscription",
      "footer.offers": "Offres",
      "footer.profile": "Profil",
      "footer.edit": "Modifier",
      "footer.logout": "Déconnexion",
      "footer.dashboard": "Tableau de bord",
      "sidebar.welcome": "Bienvenue sur FOOTOP",
      "sidebar.guest": "Invité",
      "sidebar.copyright": "Tous droits réservés.",
      "preloader.loading": "Chargement...",
      "lang.selector": "Langue",
      "lang.fr": "Français",
      "lang.en": "English",
      "lang.ar": "العربية",
      "edit.title": "Profil Joueur",
      "edit.subtitle": "Complétez les informations de votre profil pour accéder à toutes les fonctionnalités.",
      "edit.tab_infos": "Infos",
      "edit.tab_clubs": "Clubs",
      "edit.tab_files": "Fichiers",
      "edit.tab_consent": "Commentaires",
      "edit.step1_title": "Informations du joueur",
      "edit.step2_title": "Clubs précédents",
      "edit.step2_sub": "Ajoute tes expériences dans des clubs",
      "edit.step3_title": "Fichiers (CV / Photos / Vidéos)",
      "edit.step3_sub": "Ajoute tes vidéos, CV ou documents",
      "edit.prev": "Précédent",
      "edit.next": "Suivant",
      "edit.submit": "Valider",
      "edit.add_club": "Ajouter un club",
      "edit.add_file": "Ajouter un fichier",
      "edit.remove": "Supprimer",
      "edit.consent_adult": "J’accepte que les données de mon profil soient consultées par les clubs, leurs représentants et les agents de football autorisés, dans le cadre du recrutement, conformément aux règlements applicables de la FIFA et des fédérations concernées. En validant, je confirme l’exactitude des informations fournies.",
      "edit.consent_minor": "En tant que parent / tuteur légal, j’autorise la création et/ou la mise à jour du profil de mon enfant sur cette plateforme, par moi-même ou par mon enfant sous ma responsabilité. Je confirme avoir pris connaissance des informations saisies et j’accepte qu’elles puissent être consultées par des clubs, leurs représentants et des agents de football autorisés, conformément aux règles applicables. Ce consentement sera envoyé à votre adresse e-mail pour validation.",
      "dock.home": "Accueil",
      "dock.explore": "Explorer",
      "dock.edit": "Éditer",
      "dock.offers": "Mes offres",
      "dock.claims": "Réclamations",
      "account": "Compte",
      "complete.tab_infos": "Infos",
      "complete.tab_clubs": "Clubs",
      "complete.tab_stats": "Stats",
      "complete.tab_files": "Fichiers",
      "complete.modify": "Modifier",
      "success.eyebrow": "DERNIÈRE ÉTAPE",
      "success.title": "Vous y êtes presque ! Félicitations !",
      "success.message": "Votre profil de joueur a bien été créé. Il est maintenant soumis à une vérification et à une validation par notre équipe d’experts. Une fois validé, votre profil pourra être consulté par les clubs, les agents de football et les recruteurs autorisés.",
      "success.view_profile": "Consulter mon profil",
      "success.edit_profile": "Modifier mes informations"
    },
    en: {
      "nav.home": "Home",
      "nav.my_profile": "My Profile",
      "nav.search": "Search Players",
      "nav.search_short": "Search",
      "nav.dashboard": "Dashboard",
      "nav.logout": "Logout",
      "nav.login": "Login",
      "nav.register": "Register",
      "footer.offers": "Offers",
      "footer.profile": "Profile",
      "footer.edit": "Edit",
      "footer.logout": "Logout",
      "footer.dashboard": "Dashboard",
      "sidebar.welcome": "Welcome to FOOTOP",
      "sidebar.guest": "Guest",
      "sidebar.copyright": "All rights reserved.",
      "preloader.loading": "Loading...",
      "lang.selector": "Language",
      "lang.fr": "Français",
      "lang.en": "English",
      "lang.ar": "العربية",
      "edit.title": "Player Profile",
      "edit.subtitle": "Complete your profile information to access all features.",
      "edit.tab_infos": "Infos",
      "edit.tab_clubs": "Clubs",
      "edit.tab_files": "Files",
      "edit.tab_consent": "Comments",
      "edit.step1_title": "Player Information",
      "edit.step2_title": "Previous Clubs",
      "edit.step2_sub": "Add your club experiences",
      "edit.step3_title": "Files (CV / Photos / Videos)",
      "edit.step3_sub": "Add your videos, CV or documents",
      "edit.prev": "Previous",
      "edit.next": "Next",
      "edit.submit": "Submit",
      "edit.add_club": "Add a club",
      "edit.add_file": "Add a file",
      "edit.remove": "Remove",
      "edit.consent_adult": "I agree that my profile information may be viewed by clubs, their representatives, and authorised football agents for recruitment purposes, in accordance with the applicable regulations of FIFA and the relevant federations. By submitting, I confirm that the information provided is accurate.",
      "edit.consent_minor": "As a parent / legal guardian, I authorise the creation and/or update of my child’s profile on this platform by me or by my child under my responsibility. I confirm that I have reviewed the information entered and agree that it may be viewed by clubs, their representatives, and authorised football agents in accordance with the applicable rules. This consent will be sent to your email address for validation.",
      "dock.home": "Home",
      "dock.explore": "Explore",
      "dock.edit": "Edit",
      "dock.offers": "My offers",
      "dock.claims": "Claims",
      "account": "Account",
      "complete.tab_infos": "Info",
      "complete.tab_clubs": "Clubs",
      "complete.tab_stats": "Stats",
      "complete.tab_files": "Files",
      "complete.modify": "Edit",
      "success.eyebrow": "FINAL STEP",
      "success.title": "You’re almost there! Congratulations!",
      "success.message": "Your player profile has been created successfully. It is now being reviewed and approved by our team of experts. Once approved, your profile can be viewed by clubs, football agents and authorised recruiters.",
      "success.view_profile": "View my profile",
      "success.edit_profile": "Edit my information"
    },
    ar: {
      "nav.home": "الرئيسية",
      "nav.my_profile": "ملفي الشخصي",
      "nav.search": "البحث عن لاعبين",
      "nav.search_short": "بحث",
      "nav.dashboard": "لوحة التحكم",
      "nav.logout": "تسجيل الخروج",
      "nav.login": "تسجيل الدخول",
      "nav.register": "إنشاء حساب",
      "footer.offers": "العروض",
      "footer.profile": "الملف",
      "footer.edit": "تعديل",
      "footer.logout": "خروج",
      "footer.dashboard": "لوحة التحكم",
      "sidebar.welcome": "مرحباً بك في FOOTOP",
      "sidebar.guest": "زائر",
      "sidebar.copyright": "جميع الحقوق محفوظة.",
      "preloader.loading": "جارٍ التحميل...",
      "lang.selector": "اللغة",
      "lang.fr": "Français",
      "lang.en": "English",
      "lang.ar": "العربية",
      "edit.title": "ملف اللاعب",
      "edit.subtitle": "أكمل معلومات ملفك الشخصي للوصول إلى جميع الميزات.",
      "edit.tab_infos": "معلومات",
      "edit.tab_clubs": "الأندية",
      "edit.tab_files": "الملفات",
      "edit.tab_consent": "تعليقات",
      "edit.step1_title": "معلومات اللاعب",
      "edit.step2_title": "الأندية السابقة",
      "edit.step2_sub": "أضف تجاربك في الأندية",
      "edit.step3_title": "الملفات (السيرة الذاتية / الصور / الفيديوهات)",
      "edit.step3_sub": "أضف مقاطع الفيديو أو السيرة الذاتية",
      "edit.prev": "السابق",
      "edit.next": "التالي",
      "edit.submit": "إرسال",
      "edit.add_club": "إضافة نادٍ",
      "edit.add_file": "إضافة ملف",
      "edit.remove": "حذف",
      "edit.consent_adult": "أوافق على أن تتمكن الأندية وممثلوها ووكلاء كرة القدم المعتمدون من الاطلاع على معلومات ملفي الشخصي لأغراض التوظيف، وفقًا للوائح المعمول بها لدى الفيفا والاتحادات المعنية. وبإرسال المعلومات، أؤكد دقتها.",
      "edit.consent_minor": "بصفتي أحد الوالدين / الوصي القانوني، أصرح بإنشاء ملف طفلي و/أو تحديثه على هذه المنصة بواسطتي أو بواسطة طفلي تحت مسؤوليتي. أؤكد أنني راجعت المعلومات المدخلة وأوافق على أن تطلع عليها الأندية وممثلوها ووكلاء كرة القدم المعتمدون وفقًا للقواعد المعمول بها. سيتم إرسال هذه الموافقة إلى بريدك الإلكتروني للتحقق.",
      "dock.home": "الرئيسية",
      "dock.explore": "استكشف",
      "dock.edit": "تعديل",
      "dock.offers": "عروضي",
      "dock.claims": "شكاوى",
      "account": "الحساب",
      "complete.tab_infos": "معلومات",
      "complete.tab_clubs": "الأندية",
      "complete.tab_stats": "إحصاءات",
      "complete.tab_files": "الملفات",
      "complete.modify": "تعديل",
      "success.eyebrow": "الخطوة الأخيرة",
      "success.title": "لقد اقتربت من النهاية! تهانينا!",
      "success.message": "تم إنشاء ملف اللاعب الخاص بك بنجاح. يخضع الآن للمراجعة والموافقة من فريق الخبراء لدينا. بعد الموافقة، يمكن للأندية ووكلاء كرة القدم والكشافين المعتمدين الاطلاع على ملفك.",
      "success.view_profile": "عرض ملفي الشخصي",
      "success.edit_profile": "تعديل معلوماتي"
    }
  };

  // ─── Canonical French -> EN / AR Phrase Dictionary for all Profiles & Pages ─
  const PHRASES = {
    // Headings & Titles
    "Profil": { en: "Profile", ar: "الملف" },
    "Joueur": { en: "Player", ar: "اللاعب" },
    "Profil Joueur": { en: "Player Profile", ar: "ملف اللاعب" },
    "Profil Entraîneur": { en: "Coach Profile", ar: "ملف المدرب" },
    "Profil Agent": { en: "Agent Profile", ar: "ملف الوكيل" },
    "Profil Club": { en: "Club Profile", ar: "ملف النادي" },
    "Mon Profil": { en: "My Profile", ar: "ملفي الشخصي" },
    "Aperçu Profil": { en: "Profile Overview", ar: "معاينة الملف" },
    "Aperçu": { en: "Overview", ar: "معاينة" },
    "Editer": { en: "Edit", ar: "تعديل" },
    "Éditer": { en: "Edit", ar: "تعديل" },
    "Modifier": { en: "Edit", ar: "تعديل" },
    "Tableau de bord": { en: "Dashboard", ar: "لوحة التحكم" },
    "Tableau de bord Agent": { en: "Agent Dashboard", ar: "لوحة تحكم الوكيل" },
    "Tableau de bord Club": { en: "Club Dashboard", ar: "لوحة تحكم النادي" },
    "Dashboard": { fr: "Tableau de bord", en: "Dashboard", ar: "لوحة التحكم" },
    "Logout": { fr: "Déconnexion", en: "Logout", ar: "تسجيل الخروج" },
    "Edit": { fr: "Modifier", en: "Edit", ar: "تعديل" },
    "Navigation principale": { en: "Main navigation", ar: "التنقل الرئيسي" },
    "Profil créé": { en: "Profile created", ar: "تم إنشاء الملف الشخصي" },
    "Profil agent créé": { en: "Agent profile created", ar: "تم إنشاء ملف الوكيل" },
    "Compte joueur": { en: "Player account", ar: "حساب اللاعب" },
    "Succès !": { en: "Success!", ar: "تم بنجاح!" },
    "Retour à la connexion": { en: "Back to sign in", ar: "العودة إلى تسجيل الدخول" },
    "Nous vous avons envoyé des instructions par e-mail pour définir votre mot de passe. Vous devriez les recevoir sous peu.": { en: "We emailed you instructions to set your password. They should arrive shortly.", ar: "أرسلنا إليك تعليمات تعيين كلمة المرور عبر البريد الإلكتروني. يُفترض أن تصلك قريبًا." },
    "Si vous ne recevez pas d'e-mail, assurez-vous que vous avez saisi la bonne adresse e-mail et vérifiez votre dossier de spam.": { en: "If you don’t receive an email, check that you entered the correct address and look in your spam folder.", ar: "إذا لم يصلك البريد، فتأكد من صحة العنوان الذي أدخلته وتحقق من مجلد الرسائل غير المرغوب فيها." },
    "Le lien de réinitialisation du mot de passe est invalide, peut-être parce qu'il a déjà été utilisé.": { en: "The password reset link is invalid. It may have already been used.", ar: "رابط إعادة تعيين كلمة المرور غير صالح. ربما سبق استخدامه." },
    "Demander une nouvelle réinitialisation": { en: "Request a new reset link", ar: "اطلب رابطًا جديدًا لإعادة التعيين" },
    "Principal": { en: "Main", ar: "الرئيسية" },
    "Vue d’ensemble": { en: "Overview", ar: "نظرة عامة" },
    "Communauté": { en: "Community", ar: "المجتمع" },
    "Système": { en: "System", ar: "النظام" },
    "Administrateur": { en: "Administrator", ar: "مسؤول النظام" },
    "Administration": { en: "Administration", ar: "الإدارة" },
    "Gestion des profils": { en: "Profile management", ar: "إدارة الملفات الشخصية" },
    "Voir le site": { en: "View site", ar: "عرض الموقع" },
    "Rechercher": { en: "Search", ar: "بحث" },
    "Rechercher par nom ou e-mail…": { en: "Search by name or email…", ar: "ابحث بالاسم أو البريد الإلكتروني…" },
    "Tous les statuts": { en: "All statuses", ar: "جميع الحالات" },
    "Actifs": { en: "Active", ar: "نشط" },
    "Mes Offres": { en: "My Offers", ar: "عروضي" },
    "Mes offres": { en: "My Offers", ar: "عروضي" },
    "Mes Suggestions": { en: "My Suggestions", ar: "ترشيحاتي" },
    "Nouvelle Offre": { en: "New Offer", ar: "عرض جديد" },
    "Nouvelle": { en: "New", ar: "جديد" },
    "Offres": { en: "Offers", ar: "العروض" },
    "Déconnexion": { en: "Logout", ar: "خروج" },
    "Complétez votre profil pour commencer": { en: "Complete your profile to get started", ar: "أكمل ملفك الشخصي للبدء" },
    "Complète ton profil pour le rendre visible aux clubs et agents": { en: "Complete your profile to become visible to clubs and agents", ar: "أكمل ملفك ليصبح مرئياً للأندية والوكلاء" },
    "Complétez les informations de votre profil pour accéder à toutes les fonctionnalités.": { en: "Complete your profile information to access all features.", ar: "أكمل معلومات ملفك الشخصي للوصول إلى جميع الميزات." },
    "Profil joueur mis à jour ✅": { en: "Player profile updated ✅", ar: "تم تحديث ملف اللاعب ✅" },
    "Compte vérifié": { en: "Account verified", ar: "تم التحقق من الحساب" },
    "Compte": { en: "Account", ar: "الحساب" },
    "Informations du joueur": { en: "Player Information", ar: "معلومات اللاعب" },
    "Informations de l'entraîneur": { en: "Coach Information", ar: "معلومات المدرب" },
    "Informations personnelles": { en: "Personal Information", ar: "المعلومات الشخصية" },
    "Informations football": { en: "Football Information", ar: "معلومات كرة القدم" },
    "Informations coaching": { en: "Coaching Information", ar: "معلومات التدريب" },
    "Clubs précédents": { en: "Previous Clubs", ar: "الأندية السابقة" },
    "Ajoute tes expériences dans des clubs": { en: "Add your club experiences", ar: "أضف تجاربك في الأندية" },
    "Statistiques par saison": { en: "Season Statistics", ar: "إحصائيات المواسم" },
    "Saisons & Stats": { en: "Seasons & Stats", ar: "المواسم والإحصاءات" },
    "Club": { en: "Club", ar: "النادي" },
    "Saison": { en: "Season", ar: "الموسم" },
    "Fichier": { en: "File", ar: "ملف" },
    "Matchs": { en: "Matches", ar: "المباريات" },
    "Tacles": { en: "Tackles", ar: "التدخلات" },
    "Interceptions": { en: "Interceptions", ar: "الاعتراضات" },
    "Passes décisives": { en: "Assists", ar: "تمريرات حاسمة" },
    "Buts": { en: "Goals", ar: "الأهداف" },
    "Clean sheets": { en: "Clean Sheets", ar: "شباك نظيفة" },
    "Arrêts": { en: "Saves", ar: "تصديات" },
    "Buts encaissés": { en: "Goals Conceded", ar: "الأهداف المستقبلة" },
    "Passes clés": { en: "Key Passes", ar: "تمريرات حاسمة" },
    "Dribbles": { en: "Dribbles", ar: "المراوغات" },
    "Tirs": { en: "Shots", ar: "التسديدات" },
    "Compétitions disputées": { en: "Competitions Played", ar: "المسابقات الملعوبة" },
    "Résultats collectifs": { en: "Collective Results", ar: "النتائج الجماعية" },
    "Finances & Objectifs": { en: "Finances & Objectives", ar: "المالية والأهداف" },
    "Archives & Médias": { en: "Archives & Media", ar: "الأرشيف والوسائط" },
    "Représentant légal": { en: "Legal Representative", ar: "الممثل القانوني" },
    "Compte créé avec succès !": { en: "Account created successfully!", ar: "تم إنشاء الحساب بنجاح!" },
    "Voir mon profil": { en: "View my profile", ar: "عرض ملفي الشخصي" },
    "Profil enregistré": { en: "Profile saved", ar: "تم حفظ الملف" },
    "Tout est ": { en: "Everything is ", ar: "كل شيء " },
    "prêt !": { en: "ready!", ar: "جاهز!" },
    "Tout est prêt !": { en: "Everything is ready!", ar: "كل شيء جاهز!" },
    "Félicitations, votre profil joueur a bien été créé.": { en: "Congratulations, your player profile has been created.", ar: "تهانينا، تم إنشاء ملف اللاعب الخاص بك." },
    "Il est maintenant enregistré et pourra être consulté par les clubs, agents et recruteurs autorisés.": { en: "It is now saved and can be viewed by authorized clubs, agents and recruiters.", ar: "تم حفظه الآن ويمكن للأندية والوكلاء والمستكشفون المعتمدون عرضه." },
    "Modifier mes informations": { en: "Edit my information", ar: "تعديل معلوماتي" },
    "Votre profil d’agent a bien été créé.": { en: "Your agent profile has been created successfully.", ar: "تم إنشاء ملف الوكيل الخاص بك بنجاح." },
    "Votre profil d’entraîneur a bien été créé.": { en: "Your coach profile has been created successfully.", ar: "تم إنشاء ملف المدرب الخاص بك بنجاح." },
    "Il est maintenant soumis à une vérification et à une validation par notre équipe d’experts. Une fois validé, vous pourrez consulter les profils des joueurs et des entraîneurs autorisés.": { en: "It is now being reviewed and approved by our team of experts. Once approved, you can view authorised player and coach profiles.", ar: "يخضع الآن للمراجعة والموافقة من فريق الخبراء لدينا. بعد الموافقة، يمكنك عرض ملفات اللاعبين والمدربين المصرح بها." },
    "Il est maintenant soumis à une vérification et à une validation par notre équipe d’experts. Une fois validé, votre profil pourra être consulté par les clubs, les agents de football et les recruteurs autorisés.": { en: "It is now being reviewed and approved by our team of experts. Once approved, your profile can be viewed by clubs, football agents and authorised recruiters.", ar: "يخضع الآن للمراجعة والموافقة من فريق الخبراء لدينا. بعد الموافقة، يمكن للأندية ووكلاء كرة القدم والكشافين المعتمدين الاطلاع على ملفك." },
    "Accéder au tableau de bord": { en: "Go to dashboard", ar: "الانتقال إلى لوحة التحكم" },

    // Form Field Labels (Player / Coach / Agent / Club)
    "Prénom": { en: "First Name", ar: "الاسم الأول" },
    "Nom": { en: "Last Name", ar: "اسم العائلة" },
    "Date de naissance": { en: "Date of Birth", ar: "تاريخ الميلاد" },
    "Âge": { en: "Age", ar: "العمر" },
    "Lieu de naissance": { en: "Place of Birth", ar: "مكان الميلاد" },
    "Nationalité": { en: "Nationality", ar: "الجنسية" },
    "Sexe": { en: "Gender", ar: "الجنس" },
    "Genre": { en: "Gender", ar: "الجنس" },
    "Photo de profil": { en: "Profile Photo", ar: "الصورة الشخصية" },
    "Photo": { en: "Photo", ar: "صورة" },
    "Vidéo": { en: "Video", ar: "فيديو" },
    "CV (PDF)": { en: "CV (PDF)", ar: "السيرة الذاتية (PDF)" },
    "Autre": { en: "Other", ar: "أخرى" },
    "Statut": { en: "Status", ar: "الحالة" },
    "Poste": { en: "Position", ar: "المركز" },
    "Pied": { en: "Preferred Foot", ar: "القدم المفضلة" },
    "Pied fort": { en: "Preferred Foot", ar: "القدم المفضلة" },
    "Taille (cm)": { en: "Height (cm)", ar: "الطول (سم)" },
    "Taille": { en: "Height", ar: "الطول" },
    "Taille min": { en: "Min Height", ar: "أقل طول" },
    "Taille max": { en: "Max Height", ar: "أقصى طول" },
    "Poids (kg)": { en: "Weight (kg)", ar: "الوزن (كغ)" },
    "Poids": { en: "Weight", ar: "الوزن" },
    "Disponibilité actuelle": { en: "Current Availability", ar: "التوفر الحالي" },
    "Disponibilité": { en: "Availability", ar: "التوفر" },
    "Club actuel": { en: "Current Club", ar: "النادي الحالي" },
    "Nom du club": { en: "Club Name", ar: "اسم النادي" },
    "Pays": { en: "Country", ar: "البلد" },
    "Division": { en: "Division", ar: "الدرجة / القسم" },
    "Date début": { en: "Start Date", ar: "تاريخ البداية" },
    "Date fin": { en: "End Date", ar: "تاريخ النهاية" },
    "Début contrat": { en: "Contract Start", ar: "بداية العقد" },
    "Fin contrat": { en: "Contract End", ar: "نهاية العقد" },
    "Salaire souhaité": { en: "Desired Salary", ar: "الراتب المطلوب" },
    "Salaire minimum": { en: "Minimum Salary", ar: "الحد الأدنى للراتب" },
    "Salaire maximum": { en: "Maximum Salary", ar: "الحد الأقصى للراتب" },
    "Salaire min": { en: "Min Salary", ar: "أقل راتب" },
    "Salaire max": { en: "Max Salary", ar: "أقصى راتب" },
    "Valeur du joueur": { en: "Market Value", ar: "القيمة السوقية" },
    "Valeur joueur": { en: "Market Value", ar: "القيمة السوقية" },
    "Valeur joueur": { en: "Player Value", ar: "قيمة اللاعب" },
    "Devise": { en: "Currency", ar: "العملة" },
    "Je cherche...": { en: "Looking for...", ar: "أبحث عن..." },
    "Objectif": { en: "Objective", ar: "الهدف" },
    "Contrat avec un Agent ?": { en: "Agent Contract?", ar: "عقد مع وكيل؟" },
    "Contrat agent": { en: "Agent Contract", ar: "عقد وكيل" },
    "Nom complet": { en: "Full Name", ar: "الاسم الكامل" },
    "Nom de l'agent": { en: "Agent Name", ar: "اسم الوكيل" },
    "Cherchez-vous un agent ?": { en: "Looking for an agent?", ar: "هل تبحث عن وكيل؟" },
    "Avez-vous un profil sur Transfermarkt ?": { en: "Transfermarkt Profile?", ar: "هل لديك حساب Transfermarkt؟" },
    "Username ou lien": { en: "Username or Link", ar: "اسم المستخدم أو الرابط" },
    "Vous visez quel club ? (notes)": { en: "Target Clubs (notes)", ar: "الأندية المستهدفة (ملاحظات)" },
    "Clubs visés (notes)": { en: "Target Clubs (notes)", ar: "الأندية المستهدفة (ملاحظات)" },
    "Clubs visés": { en: "Target Clubs", ar: "الأندية المستهدفة" },
    "Diplômes & Certificats": { en: "Diplomas & Certificates", ar: "الشهادات والرخص التدريبية" },
    "Diplôme": { en: "Diploma", ar: "الشهادة" },
    "Réalisations & Palmarès": { en: "Achievements & Honors", ar: "الإنجازات والألقاب" },
    "Joueur mineur ?": { en: "Minor player?", ar: "لاعب قاصر؟" },
    "Joueur mineur": { en: "Minor Player", ar: "لاعب قاصر" },
    "Je suis mineur": { en: "I am a minor", ar: "أنا قاصر" },
    "Nom et prénom du parent ou tuteur légal": { en: "Parent / Legal Guardian Full Name", ar: "اسم الولي أو الوصي القانوني" },
    "Nom complet du représentant légal": { en: "Legal Representative Full Name", ar: "الاسم الكامل للممثل القانوني" },
    "Lien avec le joueur": { en: "Relationship", ar: "صلة القرابة" },
    "Lien de parenté": { en: "Relationship", ar: "صلة القرابة" },
    "Autre (Précisez)": { en: "Other (Specify)", ar: "أخرى (يرجى التحديد)" },
    "Précisez (Autre)": { en: "Specify (Other)", ar: "حدد (أخرى)" },
    "Adresse": { en: "Address", ar: "العنوان" },
    "Adresse complète du représentant": { en: "Representative Full Address", ar: "عنوان الممثل القانوني" },
    "Téléphone": { en: "Phone", ar: "الهاتف" },
    "Téléphone du représentant": { en: "Representative Phone", ar: "هاتف الممثل القانوني" },
    "Email": { en: "Email", ar: "البريد الإلكتروني" },
    "Email du représentant": { en: "Representative Email", ar: "بريد الممثل القانوني" },
    "Renseignements / Notes des parents": { en: "Parent Notes", ar: "ملاحظات الأولياء" },
    "Remarques (optionnel)": { en: "Notes (optional)", ar: "ملاحظات (اختياري)" },
    "Numéro de licence (FIFA / fédérale)": { en: "License Number (FIFA / National)", ar: "رقم الرخصة (FIFA / اتحادية)" },
    "N° Licence": { en: "License No.", ar: "رقم الرخصة" },
    "Nom de l'agence": { en: "Agency Name", ar: "اسم الوكالة" },
    "Nom d'agence": { en: "Agency Name", ar: "اسم الوكالة" },
    "Spécialisation": { en: "Specialization", ar: "التخصص" },
    "Années d'expérience": { en: "Years of Experience", ar: "سنوات الخبرة" },
    "Biographie": { en: "Biography", ar: "السيرة الذاتية" },
    "Informations professionnelles": { en: "Professional Information", ar: "المعلومات المهنية" },
    "Licence": { en: "License", ar: "الرخصة" },
    "Agence": { en: "Agency", ar: "الوكالة" },
    "Années d’expérience": { en: "Years of Experience", ar: "سنوات الخبرة" },
    "Licence non renseignée": { en: "License not provided", ar: "الرخصة غير محددة" },
    "Agence non renseignée": { en: "Agency not provided", ar: "الوكالة غير محددة" },
    "Fonction": { en: "Role / Function", ar: "الصفة / الوظيفة" },
    "Directeur sportif": { en: "Sporting Director", ar: "المدير الرياضي" },
    "Directeur technique": { en: "Technical Director", ar: "المدير الفني" },
    "Recruteur": { en: "Scout", ar: "كشاف المواهب" },
    "Précisez votre fonction": { en: "Specify your role", ar: "حدد وظيفتك" },
    "Précisez votre fonction.": { en: "Please specify your role.", ar: "يرجى تحديد وظيفتك." },
    "E-mail": { en: "Email", ar: "البريد الإلكتروني" },
    "Créer mon profil": { en: "Create my profile", ar: "أنشئ ملفي الشخصي" },
    "Partager le club": { en: "Share the club", ar: "مشاركة النادي" },
    "← Retour aux informations du club": { en: "← Back to club information", ar: "العودة إلى معلومات النادي" },
    "Indicatif pays": { en: "Country calling code", ar: "رمز الاتصال الدولي" },
    "Indicatif": { en: "Code", ar: "الرمز" },
    "Sélectionner": { en: "Select", ar: "اختر" },
    "Sélectionnez": { en: "Select", ar: "اختر" },
    "Rechercher…": { en: "Search…", ar: "بحث…" },
    "Aucun résultat": { en: "No results", ar: "لا توجد نتائج" },
    "Fermer": { en: "Close", ar: "إغلاق" },

    // Actions, Buttons, Tabs, Filters, Offers & Search
    "Enregistrer": { en: "Save", ar: "حفظ" },
    "Retour": { en: "Back", ar: "رجوع" },
    "Modifier mot de passe": { en: "Change password", ar: "تغيير كلمة المرور" },
    "Précédent": { en: "Previous", ar: "السابق" },
    "Suivant": { en: "Next", ar: "التالي" },
    "Valider": { en: "Submit", ar: "تأكيد" },
    "Filtrer": { en: "Filter", ar: "تصفية" },
    "Filtres": { en: "Filters", ar: "الفلاتر" },
    "Réinitialiser": { en: "Reset", ar: "إعادة تعيين" },
    "Résultats": { en: "Results", ar: "النتائج" },
    "Annuler": { en: "Cancel", ar: "إلغاء" },
    "Envoyer": { en: "Send", ar: "إرسال" },
    "Vider": { en: "Clear", ar: "مسح" },
    "Supprimer": { en: "Remove", ar: "حذف" },
    "Sauvegarde...": { en: "Saving...", ar: "جارٍ الحفظ..." },
    "Sauvegardé !": { en: "Saved!", ar: "تم الحفظ!" },
    "Sauvegarder ce fichier": { en: "Save this file", ar: "حفظ هذا الملف" },
    "Cliquez ici pour choisir une photo": { en: "Click here to choose a photo", ar: "انقر هنا لاختيار صورة" },
    "Ajoute au moins un fichier pour compléter ton profil": { en: "Add at least one file to complete your profile", ar: "أضف ملفاً واحداً على الأقل لإكمال ملفك" },
    "Informations du club actuel": { en: "Current Club Information", ar: "معلومات النادي الحالي" },
    "Consentement": { en: "Consent", ar: "الموافقة" },
    "Confirme tes informations et donne ton accord": { en: "Confirm your information and give consent", ar: "أكد معلوماتك ووافق" },
    "Informations Parentales Obligatoires": { en: "Required Parent Information", ar: "معلومات الولي المطلوبة" },
    "Accord de représentation": { en: "Representation Agreement", ar: "اتفاق التفويض" },
    "Ajouter un club": { en: "Add a club", ar: "إضافة نادٍ" },
    "Ajouter une saison": { en: "Add a season", ar: "إضافة موسم" },
    "Ajouter un fichier": { en: "Add a file", ar: "إضافة ملف" },
    "Type de fichier": { en: "File Type", ar: "نوع الملف" },
    "Titre (optionnel)": { en: "Title (optional)", ar: "العنوان (اختياري)" },
    "Aller au Tableau de bord →": { en: "Go to Dashboard →", ar: "الانتقال إلى لوحة التحكم ←" },
    "Tous": { en: "All", ar: "الكل" },
    "Toutes": { en: "All", ar: "الكل" },
    "Joueurs": { en: "Players", ar: "اللاعبون" },
    "Entraîneurs": { en: "Coaches", ar: "المدربون" },
    "Joueurs & Entraîneurs": { en: "Players & Coaches", ar: "اللاعبون والمدربون" },
    "En attente": { en: "Pending", ar: "قيد الانتظار" },
    "Acceptées": { en: "Accepted", ar: "المقبولة" },
    "Refusées": { en: "Declined", ar: "المرفوضة" },
    "Accepter": { en: "Accept", ar: "قبول" },
    "Refuser": { en: "Decline", ar: "رفض" },
    "Envoyer une offre": { en: "Send an Offer", ar: "إرسال عرض" },
    "Envoyer l'offre": { en: "Send Offer", ar: "إرسال العرض" },
    "Envoyez une offre à un joueur ou entraîneur": { en: "Send an offer to a player or coach", ar: "أرسل عرضاً إلى لاعب أو مدرب" },
    "Type de destinataire": { en: "Recipient Type", ar: "نوع المستلم" },
    "Joueur": { en: "Player", ar: "اللاعب" },
    "Entraîneur": { en: "Coach", ar: "المدرب" },
    "Titre de l'offre": { en: "Offer Title", ar: "عنوان العرض" },
    "Saison": { en: "Season", ar: "الموسم" },
    "Message": { en: "Message", ar: "الرسالة" },
    "Destinataire :": { en: "Recipient:", ar: "المستلم :" },
    "Envoyées": { en: "Sent", ar: "المرسلة" },
    "Total": { en: "Total", ar: "الإجمالي" },
    "Aucun profil trouvé": { en: "No profiles found", ar: "لم يتم العثور على أي ملف" },
    "Envoyer ma première suggestion": { en: "Send my first suggestion", ar: "إرسال أول ترشيح لي" },
    "Recherche Joueurs": { en: "Search Players", ar: "البحث عن لاعبين" },
    "Recherche Entraîneurs": { en: "Search Coaches", ar: "البحث عن مدربين" },
    "Infos": { en: "Info", ar: "معلومات" },
    "Clubs": { en: "Clubs", ar: "الأندية" },
    "Stats": { en: "Stats", ar: "إحصائيات" },
    "Fichiers": { en: "Files", ar: "الملفات" },
    "Archives": { en: "Archives", ar: "الأرشيف" },
    "Commentaires": { en: "Comments", ar: "تعليقات" },
    "Oui": { en: "Yes", ar: "نعم" },
    "Non": { en: "No", ar: "لا" },

    // Select Options & Football Choices
    "-- Sélectionner une nationalité --": { en: "-- Select nationality --", ar: "-- اختر الجنسية --" },
    "-- Sélectionner un pays --": { en: "-- Select country --", ar: "-- اختر البلد --" },
    "-- Nationalité du parent --": { en: "-- Parent nationality --", ar: "-- جنسية الولي --" },
    "-- Sélectionner un poste --": { en: "-- Select position --", ar: "-- اختر المركز --" },
    "-- Sélectionner --": { en: "-- Select --", ar: "-- اختر --" },
    "-- Sélectionner un joueur --": { en: "-- Select player --", ar: "-- اختر لاعباً --" },
    "-- Sélectionner un entraîneur --": { en: "-- Select coach --", ar: "-- اختر مدرباً --" },
    "Aucun joueur disponible": { en: "No players available", ar: "لا يوجد لاعبون متاحون" },
    "Aucun entraîneur disponible": { en: "No coaches available", ar: "لا يوجد مدربون متاحون" },
    "Gardien de but": { en: "Goalkeeper", ar: "حارس مرمى" },
    "Défenseur central": { en: "Center Back", ar: "مدافع مركزي" },
    "Arrière droit": { en: "Right Back", ar: "ظهير أيمن" },
    "Arrière gauche": { en: "Left Back", ar: "ظهير أيسر" },
    "Piston droit": { en: "Right Wing-Back", ar: "جناح دفاعي أيمن" },
    "Piston gauche": { en: "Left Wing-Back", ar: "جناح دفاعي أيسر" },
    "Milieu défensif": { en: "Defensive Midfielder", ar: "وسط دفاعي" },
    "Milieu central": { en: "Central Midfielder", ar: "وسط ميدان" },
    "Milieu droit": { en: "Right Midfielder", ar: "وسط أيمن" },
    "Milieu gauche": { en: "Left Midfielder", ar: "وسط أيسر" },
    "Milieu offensif": { en: "Attacking Midfielder", ar: "وسط هجومي" },
    "Ailier droit": { en: "Right Winger", ar: "جناح أيمن" },
    "Ailier gauche": { en: "Left Winger", ar: "جناح أيسر" },
    "Deuxième attaquant": { en: "Second Striker", ar: "مهاجم ثانٍ" },
    "Avant-centre / Attaquant": { en: "Striker / Forward", ar: "مهاجم صريح" },
    "Masculin": { en: "Male", ar: "ذكر" },
    "Féminin": { en: "Female", ar: "أنثى" },
    "Gauche": { en: "Left", ar: "يسار" },
    "Droit": { en: "Right", ar: "يمين" },
    "Les 2": { en: "Both", ar: "كلتاهما" },
    "Opportunités sportives": { en: "Sports Opportunities", ar: "فرص رياضية" },
    "Contrats": { en: "Contracts", ar: "عقود" },
    "Développement": { en: "Development", ar: "تطوير" },
    "Visibilité": { en: "Visibility", ar: "ظهور إعلامي" },
    "Relance de carrière": { en: "Career Relaunch", ar: "إعادة إطلاق المسيرة" },
    "Accompagnement": { en: "Mentoring / Support", ar: "مرافقة" },

    // Placeholders
    "Votre prénom": { en: "Your first name", ar: "اسمك الأول" },
    "Votre nom": { en: "Your last name", ar: "اسم عائلتك" },
    "Votre lieu de naissance": { en: "Your place of birth", ar: "مكان ميلادك" },
    "Nom de votre club": { en: "Your club name", ar: "اسم ناديك" },
    "Nom de l'agent": { en: "Agent name", ar: "اسم الوكيل" },
    "Identifiant agent": { en: "Agent ID", ar: "معرف الوكيل" },
    "Lien ou profil Transfermarkt": { en: "Transfermarkt profile or link", ar: "رابط أو حساب Transfermarkt" },
    "Notes et préférences...": { en: "Notes and preferences...", ar: "ملاحظات وتفضيلات..." },
    "Nom complet du parent": { en: "Parent full name", ar: "الاسم الكامل للولي" },
    "Adresse complète": { en: "Full address", ar: "العنوان الكامل" },
    "Téléphone du parent": { en: "Parent phone", ar: "هاتف الولي" },
    "Email du parent": { en: "Parent email", ar: "بريد الولي" },
    "Rechercher...": { en: "Search...", ar: "بحث..." },
    "Ville": { en: "City", ar: "المدينة" },
    "Parlez de vous...": { en: "Tell us about yourself...", ar: "تحدث عن نفسك..." },
    "Parlez de vous, votre expérience, vos spécialités...": { en: "Tell us about yourself, experience, specialties...", ar: "تحدث عن خبرتك وتخصصاتك..." },
    "Ex: Offre de transfert": { en: "e.g. Transfer offer", ar: "مثال: عرض انتقال" },
    "Décrivez votre offre...": { en: "Describe your offer...", ar: "اشرح تفاصيل عرضك..." },
    "Décrivez votre offre en détail...": { en: "Describe your offer in detail...", ar: "اشرح تفاصيل عرضك بدقة..." },
    "Ex: Attaquant": { en: "e.g. Striker", ar: "مثال: مهاجم" },
    "Ex: Algérie": { en: "e.g. Algeria", ar: "مثال: الجزائر" },
    "Tapez le nom du club...": { en: "Type club name...", ar: "اكتب اسم النادي..." },

    // Password reset
    "Mot de passe oublié": { en: "Forgot Password", ar: "نسيت كلمة المرور" },
    "Entrez votre adresse e-mail pour recevoir un lien de réinitialisation.": { en: "Enter your email address to receive a reset link.", ar: "أدخل بريدك الإلكتروني لتلقي رابط إعادة التعيين." },
    "Adresse e-mail": { en: "Email address", ar: "البريد الإلكتروني" },
    "Envoyer le lien": { en: "Send reset link", ar: "إرسال الرابط" },
    "E-mail envoyé": { en: "Email Sent", ar: "تم إرسال البريد" },
    "Vérifiez votre boîte de réception.": { en: "Check your inbox.", ar: "تحقق من صندوق الوارد." },
    "Nouveau mot de passe": { en: "New Password", ar: "كلمة مرور جديدة" },
    "Veuillez entrer votre nouveau mot de passe deux fois.": { en: "Please enter your new password twice.", ar: "يرجى إدخال كلمة المرور الجديدة مرتين." },
    "Changer le mot de passe": { en: "Change Password", ar: "تغيير كلمة المرور" },
    "Mot de passe réinitialisé": { en: "Password Reset", ar: "تمت إعادة تعيين كلمة المرور" },
    "Modifier le mot de passe": { en: "Change Password", ar: "تغيير كلمة المرور" },
    "Mot de passe modifié": { en: "Password Changed", ar: "تم تغيير كلمة المرور" },
    "Votre nouveau mot de passe est actif.": { en: "Your new password is now active.", ar: "كلمة المرور الجديدة مفعلة الآن." },
    "Retour au profil": { en: "Back to profile", ar: "العودة إلى الملف الشخصي" },
    "Votre mot de passe a été défini. Vous pouvez maintenant vous connecter.": { en: "Your password has been set. You may now sign in.", ar: "تم تعيين كلمة المرور بنجاح. يمكنك الآن تسجيل الدخول." },
    "Se connecter": { en: "Sign In", ar: "تسجيل الدخول" },
    "DERNIÈRE ÉTAPE": { en: "FINAL STEP", ar: "الخطوة الأخيرة" },
    "Vous y êtes presque !": { en: "You’re almost there!", ar: "لقد اقتربت من النهاية!" },
    "Félicitations ! Le profil de votre club a bien été créé.": { en: "Congratulations! Your club profile has been created.", ar: "تهانينا! تم إنشاء ملف ناديك بنجاح." },
    "Il est maintenant soumis à une vérification et validation par notre équipe d’experts. Une fois validé, vous pourrez consulter tous les profils de joueurs et d’entraîneurs disponibles sur notre plateforme.": { en: "Our team of experts will now review your profile for approval. Once approved, you’ll be able to view all player and coach profiles available on our platform.", ar: "سيقوم فريق الخبراء لدينا الآن بمراجعة ملفك واعتماده. بعد الاعتماد، ستتمكن من الاطلاع على جميع ملفات اللاعبين والمدربين المتاحة على منصتنا." },
    "Vous y êtes presque ! Félicitations !": { en: "You’re almost there! Congratulations!", ar: "لقد اقتربت من النهاية! تهانينا!" },
    "Votre profil de joueur a bien été créé. Il est maintenant soumis à une vérification et à une validation par notre équipe d’experts. Une fois validé, votre profil pourra être consulté par les clubs, les agents de football et les recruteurs autorisés.": { en: "Your player profile has been created successfully. It is now subject to review and approval by our team of experts. Once approved, your profile may be viewed by clubs, football agents and authorised recruiters.", ar: "تم إنشاء ملف اللاعب الخاص بك بنجاح. يخضع الآن للمراجعة والموافقة من فريق الخبراء لدينا. بعد الموافقة، يمكن للأندية ووكلاء كرة القدم والكشافين المعتمدين الاطلاع على ملفك." },
    "Consulter mon profil": { en: "View my profile", ar: "الاطلاع على ملفي الشخصي" },
    "Modifier mes informations": { en: "Edit my information", ar: "تعديل معلوماتي" }
  };

  const origTextMap = new WeakMap();
  const origAttrMap = new WeakMap();
  let isApplying = false;

  function detectLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch (_) {}

    const cookieMatch = document.cookie.match(/(?:^|;\s*)footop_lang=(fr|en|ar)(?:;|$)/);
    if (cookieMatch && TRANSLATIONS[cookieMatch[1]]) return cookieMatch[1];

    const navLang = (navigator.language || navigator.userLanguage || "fr")
      .toLowerCase()
      .split("-")[0];
    if (TRANSLATIONS[navLang]) return navLang;
    return "fr";
  }

  function translateTextNodes(root, lang) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        const parent = node.parentNode;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest && parent.closest("[data-i18n], .lang-switcher, .footop-lang-switcher, .top-lang-pill")) {
          return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue && node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) nodes.push(current);

    nodes.forEach(function (textNode) {
      let orig = origTextMap.get(textNode);
      if (orig === undefined) {
        orig = textNode.nodeValue;
        origTextMap.set(textNode, orig);
      }
      const trimmed = orig.trim();
      const entry = PHRASES[trimmed];
      if (!entry) return;

      const translated = entry[lang] || trimmed;
      const leading = orig.match(/^\s*/)[0];
      const trailing = orig.match(/\s*$/)[0];
      if (textNode.nodeValue !== leading + translated + trailing) {
        textNode.nodeValue = leading + translated + trailing;
      }
    });
  }

  function translateAttributes(root, lang) {
    const attributes = ["placeholder", "aria-label", "title"];
    root.querySelectorAll("[placeholder], [aria-label], [title]").forEach(function (el) {
      let store = origAttrMap.get(el);
      if (!store) { store = {}; origAttrMap.set(el, store); }
      for (const attribute of attributes) {
        if (!el.hasAttribute(attribute)) continue;
        if (attribute === "placeholder" && el.hasAttribute("data-i18n-placeholder")) continue;
        if (attribute === "aria-label" && el.hasAttribute("data-i18n-aria")) continue;
        store[attribute] ??= el.getAttribute(attribute);
        const entry = PHRASES[store[attribute].trim()];
        if (entry) el.setAttribute(attribute, entry[lang] || store[attribute]);
      }
    });
  }

  function translateDocumentTitle(lang) {
    if (!origAttrMap.has(document.documentElement)) {
      origAttrMap.set(document.documentElement, { title: document.title });
    }
    const baseTitle = origAttrMap.get(document.documentElement).title;
    const heading = baseTitle.split(/\s+[-–—]\s+/)[0];
    const entry = PHRASES[heading.trim()];
    if (entry) document.title = (entry[lang] || heading) + baseTitle.slice(heading.length);
  }

  function applyLanguage(lang) {
    const chosen = TRANSLATIONS[lang] ? lang : "fr";
    const dict = TRANSLATIONS[chosen];
    isApplying = true;

    try {
      document.documentElement.lang = chosen;
      const dir = RTL_LANGS.includes(chosen) ? "rtl" : "ltr";
      document.documentElement.setAttribute("dir", dir);
      const rtlSwitch = document.getElementById("rtlSwitch");
      if (rtlSwitch) rtlSwitch.checked = dir === "rtl";

      // 1. Explicit [data-i18n] elements
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        const key = el.getAttribute("data-i18n");
        if (dict[key] === undefined) return;
        const directTexts = Array.from(el.childNodes).filter((n) => n.nodeType === Node.TEXT_NODE && n.nodeValue.trim());
        if (el.children.length > 0) {
          if (directTexts.length > 0) {
            directTexts[0].nodeValue = " " + dict[key] + (el.children.length > 1 ? " " : "");
          } else {
            el.insertAdjacentText("beforeend", " " + dict[key]);
          }
        } else {
          if (el.textContent !== dict[key]) el.textContent = dict[key];
        }
      });

      // 2. Explicit placeholders & aria labels
      document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key] !== undefined) el.placeholder = dict[key];
      });
      document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
        const key = el.getAttribute("data-i18n-aria");
        if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
      });

      // 3. Phrase-level translation for all standalone profile & dashboard pages
      if (document.body) {
        translateTextNodes(document.body, chosen);
        translateAttributes(document.body, chosen);
      }
      translateDocumentTitle(chosen);

      // 4. Sync switcher buttons across the page
      document.querySelectorAll(".lang-switcher-btn, .lang-btn, [data-lang]").forEach(function (btn) {
        const isMatch = btn.dataset.lang === chosen;
        btn.classList.toggle("active", isMatch);
        if (btn.hasAttribute("aria-pressed")) {
          btn.setAttribute("aria-pressed", String(isMatch));
        }
      });

      try {
        localStorage.setItem(STORAGE_KEY, chosen);
      } catch (_) {}
      try {
        document.cookie = STORAGE_KEY + "=" + chosen + "; path=/; max-age=31536000; SameSite=Lax";
      } catch (_) {}
    } finally {
      isApplying = false;
    }
  }

  function createLangSwitcher() {
    const existingSwitcher = document.querySelector(".lang-switcher, .top-lang-pill");
    if (existingSwitcher) {
      existingSwitcher.querySelectorAll(".lang-btn, [data-lang]").forEach(function (btn) {
        btn.removeAttribute("onclick");
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        newBtn.addEventListener("click", function () {
          applyLanguage(newBtn.dataset.lang);
        });
      });
      return;
    }

    // Inject switcher inside sidebar if present (base.html layout)
    const target = document.querySelector(".copyright-info") || document.querySelector(".sidenav-nav");
    if (!target || document.getElementById("footopLangSwitcher")) return;

    const container = document.createElement("div");
    container.id = "footopLangSwitcher";
    container.className = "footop-lang-switcher";
    container.setAttribute("role", "group");
    container.setAttribute("aria-label", "Language selector");

    [
      { code: "fr", label: "FR", flag: "🇫🇷" },
      { code: "en", label: "EN", flag: "🇬🇧" },
      { code: "ar", label: "AR", flag: "🇩🇿" }
    ].forEach(function (l) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-switcher-btn";
      btn.dataset.lang = l.code;
      btn.textContent = l.flag + " " + l.label;
      btn.title = TRANSLATIONS[l.code]["lang." + l.code] || l.label;
      btn.addEventListener("click", function () {
        applyLanguage(l.code);
      });
      container.appendChild(btn);
    });

    target.parentNode.insertBefore(container, target);
  }

  function injectStyles() {
    if (document.getElementById("footop-i18n-styles")) return;
    const style = document.createElement("style");
    style.id = "footop-i18n-styles";
    style.textContent = `
      .footop-lang-switcher {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 12px 16px;
        margin: 8px 0;
      }
      .lang-switcher-btn {
        background: rgba(255,255,255,0.08);
        border: 1.5px solid rgba(255,255,255,0.18);
        color: rgba(255,255,255,0.75);
        border-radius: 20px;
        padding: 5px 12px;
        font-size: 0.75rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.18s ease;
      }
      .lang-switcher-btn:hover {
        background: rgba(255,255,255,0.18);
        color: #fff;
      }
      .lang-switcher-btn.active {
        background: #1db95b;
        border-color: #1db95b;
        color: #fff;
      }
    `;
    document.head.appendChild(style);
  }

  function observeDynamicContent() {
    if (!("MutationObserver" in window) || !document.body) return;
    let scheduled = false;
    const obs = new MutationObserver(function () {
      if (isApplying || scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(function () {
        scheduled = false;
        applyLanguage(detectLanguage());
      });
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  function init() {
    injectStyles();
    const lang = detectLanguage();
    createLangSwitcher();
    applyLanguage(lang);
    observeDynamicContent();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Keep already-open pages synchronized with a language change in another tab.
  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY && event.newValue && TRANSLATIONS[event.newValue]) {
      applyLanguage(event.newValue);
    }
  });

  window.FOOTOP_I18N = {
    sourceText: function (element) {
      return Array.from(element.childNodes, function (node) {
        return origTextMap.get(node) ?? node.textContent;
      }).join("").trim();
    },
    t: function (key) {
      const lang = detectLanguage();
      const dict = TRANSLATIONS[lang] || TRANSLATIONS["fr"];
      return dict[key] || (PHRASES[key] && PHRASES[key][lang]) || key;
    },
    setLang: applyLanguage,
    getLang: detectLanguage
  };
})();
