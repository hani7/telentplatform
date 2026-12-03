(() => {
  'use strict';

  const translations = {
    ar: {
      page_title: 'ميتافو للخدمات البحرية | Metafo Marine Services',
      brand_name: 'ميتافو للخدمات البحرية',
      nav_services: 'الخدمات البحرية',
      nav_portcall: 'مراحل رسو السفن',
      nav_why: 'لماذا ميتافو',
      nav_contact: 'طلب خدمة',
      btn_quote: 'اطلب عرض رسو',
      hero_eyebrow: 'وكالة بحرية وخدمات موانئ متكاملة 24/7',
      hero_title_1: 'Metafo Marine Services',
      hero_title_2: 'عمليات رسو وخدمة السفن باحترافية',
      hero_desc: 'ذراع ميتافو المتخصص في استقبال السفن، تقديم خدمات الكشف الصحي البحري، تسوية رسوم المرسى، التموين الغذائي والـ Catering، وأعمال الإنزال والتحميل داخل الميناء بأعلى معايير الدقة والسرعة.',
      hero_cta_primary: 'إخطار وصول سفينة / طلب خدمة',
      hero_cta_secondary: 'استعرض كافة الخدمات',
      hb_1: 'منظومات خدمة بحرية',
      hb_2: 'غرفة عمليات الميناء',
      hb_3: 'امتثال صحي ومينائي',
      tab_arrival: 'استقبال والرسو',
      tab_clearance: 'الكشف والرسوم',
      tab_cargo: 'Catering والإنزال',
      pc_header: 'غرفة عمليات ميتافو — الميناء',
      pc_live: 'متصل الآن',
      pc_s1_lbl: 'حالة الاستقبال',
      pc_s1_val: 'المرشد والقاطرات في الموقع',
      pc_s2_lbl: 'تصريح الرسو',
      pc_s2_val: 'معتمد — رصيف 04',
      cl_1_t: 'لجنة الكشف الصحي البحري',
      cl_1_s: 'إصدار شهادة Free Pratique وفحص الطاقم',
      tag_done: 'مكتمل ✓',
      cl_2_t: 'تسوية رسوم المرسى والميناء',
      cl_2_s: 'رسوم الرسو، الإرشاد، القطر والأرصفة',
      tag_paid: 'مسدّد ✓',
      cl_3_t: 'تخليص أوراق الميناء والجمارك',
      cl_3_s: 'مراجعة كاملة واعتماد فوري',
      tag_active: 'نشط',
      cb_1_t: '🍽️ تموين السفن (Ship Catering)',
      cb_1_s: 'جاهز للتسليم على الرصيف',
      cb_2_t: '🏗️ الإنزال والتحميل (Stevedoring)',
      cb_2_s: 'الأوناش والعمالة قيد التشغيل',
      cb_p1: 'أغذية طازجة ومجمدة',
      cb_p2: 'تأمين وتربيط البضائع',
      cb_p3: 'مياه عذبة ووقود',
      mk_1: '⚓ استقبال السفن والوكالة البحرية',
      mk_2: '🩺 خدمات الكشف الصحي والحجر البحري',
      mk_3: '🧾 سداد ومراجعة رسوم المرسى',
      mk_4: '🍽️ تموين السفن والـ Catering',
      mk_5: '🏗️ أعمال الإنزال والتحميل والمناولة',
      mk_6: '🚢 كافة خدمات رسو السفن في الميناء',
      srv_kicker: 'حزمة خدمات الموانئ المتكاملة',
      srv_title: 'كل ما تحتاجه السفينة من لحظة الاقتراب حتى الإبحار',
      srv_sub: 'نقدّم حلولاً تشغيلية ولوجستية متكاملة للسفن التجارية، ناقلات البضائع، والوحدات البحرية على مدار الساعة.',
      srv_req: 'اطلب هذه الخدمة ←',
      s1_t: 'استقبال السفن والوكالة الملاحية',
      s1_d: 'إدارة دخول السفن إلى الميناء منذ لحظة الإخطار المسبق وحتى تمام الرسو والمغادرة بسلاسة.',
      s1_l1: 'تنسيق الإخطار المسبق للوصول (ETA) وحجز الأرصفة',
      s1_l2: 'ترتيب خدمات المرشد البحري وقاطرات السحب',
      s1_l3: 'تخليص جميع مستندات الدخول والخروج الرسمية',
      s2_t: 'تقديم خدمات الكشف الصحي البحري',
      s2_d: 'تنسيق كامل مع سلطات الحجر الصحي والموانئ لإنهاء كافة الفحوصات الطبية والبيئية للسفينة والطاقم.',
      s2_l1: 'استصدار تصريح الممارسة الحرة (Free Pratique)',
      s2_l2: 'فحص الشهادات الصحية الدولية وسجلات التطعيم',
      s2_l3: 'خدمات التطهير والتعقيم والإسعاف الطبي للطاقم',
      s3_t: 'إدارة وسداد رسوم المرسى والميناء',
      s3_d: 'حساب دقيق، مراجعة مالية، وسداد فوري لكافة الرسوم المينائية وضمان عدم تأخير حركة السفينة.',
      s3_l1: 'إعداد كشف الحساب التقديري (PDA) قبل الوصول',
      s3_l2: 'سداد رسوم الرسو، المخطاف، الإرشاد، والرباط',
      s3_l3: 'تقارير مالية موثقة بالفواتير الرسمية (FDA)',
      s4_t: 'كافة خدمات رسو السفن في الميناء',
      s4_d: 'دعم ميداني متكامل للسفينة وطاقمها طوال فترة التواجد على الرصيف أو في منطقة المخطاف.',
      s4_l1: 'أعمال الرباط والفك (Mooring) وتأمين الحبال',
      s4_l2: 'تبديل الطواقم البحرية، التصاريح، والنقل البري',
      s4_l3: 'توريد المياه العذبة، الوقود، وسحب المخلفات',
      s5_t: 'تموين السفن وخدمات الـ Catering',
      s5_d: 'تجهيز وتوريد الإعاشة الغذائية والمستلزمات البحرية بأعلى معايير الجودة والسلامة الغذائية.',
      s5_l1: 'وجبات جاهزة ومواد غذائية طازجة ومجمدة وجافة',
      s5_l2: 'مياه شرب ومشروبات ومستلزمات مطبخ ومعيشة',
      s5_l3: 'توصيل مباشر ومبرّد إلى الرصيف أو عبر اللنشات',
      s6_t: 'الإنزال والتحميل ومناولة البضائع',
      s6_d: 'إدارة احترافية لعمليات الشحن والتفريغ لضمان أسرع معدل دوران للسفينة داخل الميناء.',
      s6_l1: 'أعمال الإنزال والتحميل (Stevedoring) للحاويات والبضائع',
      s6_l2: 'توفير الأوناش، المعدات، وفرق التربيط والتأمين',
      s6_l3: 'جرد وعدّ الشحنات (Tallying) ومتابعة المخازن',
      pc_kicker: 'رحلة السفينة في الميناء',
      pc_title: 'تنسيق متسلسل يختصر زمن المكوث ويزيد الكفاءة',
      pc_sub: 'منظومة تشغيلية واضحة تضمن جاهزية كل جهة قبل وصول السفينة.',
      tl_1_t: 'قبل الوصول (Pre-Arrival)',
      tl_1_d: 'تقديم الإخطارات الملاحية، حجز الرصيف، وإصدار تقدير رسوم المرسى المبدئي.',
      tl_2_t: 'الاستقبال والكشف الصحي',
      tl_2_d: 'مرافقة المرشد والقاطرات، صعود لجنة الكشف الصحي، واعتماد شهادة السلامة الصحية.',
      tl_3_t: 'الإنزال والتحميل والتموين',
      tl_3_d: 'بدء الشحن والتفريغ على مدار الساعة بالتوازي مع تسليم الـ Catering والمياه والوقود.',
      tl_4_t: 'التسوية والإبحار',
      tl_4_d: 'إتمام تصريح المغادرة وسداد رسوم المرسى وتسليم التقرير المالي الختامي الموثق.',
      cnt_1: 'غرفة عمليات ومراقبة بحرية',
      cnt_2: 'أقسام خدمة ميناء متخصصة',
      cnt_3: 'شفافية في فواتير رسوم المرسى',
      cnt_4: 'متوسط زمن الاستجابة الميدانية',
      ct_kicker: 'تواصل مباشر مع فريق العمليات',
      ct_title: 'احجز خدمات الرسو أو اطلب عرض رسوم مبدئي (PDA)',
      ct_desc: 'أرسل بيانات السفينة والخدمة المطلوبة (استقبال، كشف صحي، رسوم مرسى، Catering، إنزال وتحميل) ليقوم منسق الميناء بالتواصل الفوري.',
      cc_group: 'المجموعة الأم',
      cc_desk: 'قسم الخدمات البحرية',
      cc_email_lbl: 'البريد التشغيلي',
      f_vessel: 'اسم السفينة / رقم IMO',
      f_company: 'الشركة / المالك / الربان',
      f_service: 'الخدمة المطلوبة',
      f_eta: 'موعد الوصول المتوقع (ETA)',
      f_notes: 'تفاصيل الحمولة / الاحتياجات والتموين',
      f_submit: 'إرسال إخطار الطلب الآن',
      form_ok: 'تم استلام إخطار الخدمة بنجاح! سيقوم فريق العمليات البحرية في ميتافو بمراجعة تفاصيل السفينة والتواصل معكم فوراً.'
    },
    en: {
      page_title: 'Metafo Marine Services | METAFU MULTI ACTIVITIES CO.LTD',
      brand_name: 'Metafo Marine Services',
      nav_services: 'Marine Services',
      nav_portcall: 'Port Call Flow',
      nav_why: 'Why Metafo',
      nav_contact: 'Request Service',
      btn_quote: 'Request PDA / Berth',
      hero_eyebrow: '24/7 Port Agency & Maritime Operations',
      hero_title_1: 'Metafo Marine Services',
      hero_title_2: 'Precision Vessel Reception & Port Husbandry',
      hero_desc: 'Metafu’s dedicated marine division handling vessel reception, maritime health inspection & Free Pratique, port & anchorage dues, ship catering & provisions, and full cargo loading/unloading operations.',
      hero_cta_primary: 'Submit Pre-Arrival / Request',
      hero_cta_secondary: 'Explore All Services',
      hb_1: 'Core Port Service Suites',
      hb_2: 'Live Operations Desk',
      hb_3: 'Port & Health Compliance',
      tab_arrival: 'Vessel Reception',
      tab_clearance: 'Health & Port Dues',
      tab_cargo: 'Catering & Cargo',
      pc_header: 'Metafo Marine — Port Control Desk',
      pc_live: 'LIVE DESK',
      pc_s1_lbl: 'Reception Status',
      pc_s1_val: 'Pilot & Tugs Positioned',
      pc_s2_lbl: 'Berth Clearance',
      pc_s2_val: 'Approved — Berth #04',
      cl_1_t: 'Maritime Health Inspection',
      cl_1_s: 'Free Pratique issuance & crew medical clearance',
      tag_done: 'Cleared ✓',
      cl_2_t: 'Berth & Anchorage Port Dues',
      cl_2_s: 'Pilotage, tuggage, berthage & port tariff settlement',
      tag_paid: 'Settled ✓',
      cl_3_t: 'Port Authority & Customs Papers',
      cl_3_s: 'End-to-end documentation & inward clearance',
      tag_active: 'Active',
      cb_1_t: '🍽️ Ship Catering & Chandling',
      cb_1_s: 'Ready for quayside delivery',
      cb_2_t: '🏗️ Stevedoring (Load & Unload)',
      cb_2_s: 'Cranes & tally teams active',
      cb_p1: 'Fresh & Frozen Provisions',
      cb_p2: 'Cargo Lashing & Securing',
      cb_p3: 'Fresh Water & Bunkers',
      mk_1: '⚓ Vessel Reception & Port Agency',
      mk_2: '🩺 Maritime Health & Quarantine Clearance',
      mk_3: '🧾 Berth & Port Dues Management',
      mk_4: '🍽️ Ship Catering & Provisions Supply',
      mk_5: '🏗️ Stevedoring, Loading & Unloading',
      mk_6: '🚢 Complete Port Call Husbandry',
      srv_kicker: 'Integrated Port Services Suite',
      srv_title: 'Every Operation Covered from Approach to Departure',
      srv_sub: '24/7 operational and logistics coordination for commercial vessels, cargo carriers, and marine units.',
      srv_req: 'Request This Service →',
      s1_t: 'Vessel Reception & Port Agency',
      s1_d: 'End-to-end coordination from Pre-Arrival notice through safe berthing and inward/outward clearance.',
      s1_l1: 'Pre-Arrival (ETA) filing and berth allocation',
      s1_l2: 'Pilotage & tugboat dispatch coordination',
      s1_l3: 'Full port, immigration, and inward/outward clearance',
      s2_t: 'Maritime Health Inspection & Pratique',
      s2_d: 'Seamless coordination with port health & quarantine authorities for rapid vessel and crew medical clearance.',
      s2_l1: 'Free Pratique certification & health declarations',
      s2_l2: 'International crew health & vaccination verification',
      s2_l3: 'Vessel sanitation, disinfection, and crew medical aid',
      s3_t: 'Port Dues, Berth & Anchorage Fees',
      s3_d: 'Accurate calculation, auditing, and settlement of all port tariffs with transparent disbursement accounts.',
      s3_l1: 'Pre-arrival Proforma Disbursement Account (PDA)',
      s3_l2: 'Berth, anchorage, pilotage, tug & mooring dues settlement',
      s3_l3: 'Audited Final Disbursement Account (FDA) with receipts',
      s4_t: 'Complete Port Berthing & Husbandry Services',
      s4_d: 'Full on-berth and anchorage operational support throughout the vessel’s stay in port.',
      s4_l1: 'Mooring, unmooring gangs & line handling',
      s4_l2: 'Crew change, shore passes & port transfers',
      s4_l3: 'Fresh water supply, bunkers & sludge/waste disposal',
      s5_t: 'Marine Catering & Ship Chandling',
      s5_d: 'High-standard food catering, provisions, and galley supplies delivered promptly to berth or anchorage.',
      s5_l1: 'Prepared meals plus fresh, frozen & dry provisions',
      s5_l2: 'Potable water, beverages, galley & cabin stores',
      s5_l3: 'Chilled quayside or supply-launch delivery',
      s6_t: 'Loading, Unloading & Cargo Stevedoring',
      s6_d: 'Fast, safe cargo handling operations engineered to minimize vessel port turnaround time.',
      s6_l1: 'Container, bulk & general cargo loading/discharging',
      s6_l2: 'Cranes, rigging gear, lashing & securing crews',
      s6_l3: 'Certified cargo tallying & terminal transfer',
      pc_kicker: 'Structured Port Call Execution',
      pc_title: 'Seamless 4-Stage Turnaround at Berth',
      pc_sub: 'Every authority, supplier, and stevedoring team aligned before your vessel arrives.',
      tl_1_t: 'Pre-Arrival Planning',
      tl_1_d: 'File arrival notices, lock berth window, and issue accurate Proforma Disbursement (PDA).',
      tl_2_t: 'Reception & Health Clearance',
      tl_2_d: 'Pilot/tug escort to berth, coordinate health inspection team, and secure Free Pratique.',
      tl_3_t: 'Catering & Cargo Operations',
      tl_3_d: 'Run 24/7 loading/unloading alongside catering provisions, fresh water & crew services.',
      tl_4_t: 'Settlement & Departure',
      tl_4_d: 'Finalize port clearance, settle berth dues, and deliver audited Final Disbursement (FDA).',
      cnt_1: '24/7 Marine Operations Desk',
      cnt_2: 'Specialized Port Service Divisions',
      cnt_3: 'Port Dues Billing Transparency',
      cnt_4: 'Average Field Dispatch Response',
      ct_kicker: 'Direct Operations Desk',
      ct_title: 'Book Berth Services or Request a Proforma (PDA)',
      ct_desc: 'Send your vessel details and required port services (reception, health clearance, berth dues, catering, loading/unloading) for immediate coordination.',
      cc_group: 'Parent Group',
      cc_desk: 'Marine Division',
      cc_email_lbl: 'Operations Email',
      f_vessel: 'Vessel Name / IMO Number',
      f_company: 'Company / Owner / Master',
      f_service: 'Required Service',
      f_eta: 'Estimated Arrival (ETA)',
      f_notes: 'Cargo / Catering / Port Call Details',
      f_submit: 'Submit Port Service Request',
      form_ok: 'Port service notice logged! Metafo Marine Services operations desk will review your vessel details and respond promptly.'
    }
  };

  function setLanguage(lang) {
    const chosen = Object.prototype.hasOwnProperty.call(translations, lang) ? lang : 'ar';
    const dict = translations[chosen];
    document.documentElement.lang = chosen;
    document.documentElement.dir = chosen === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-placeholder-ar]').forEach((input) => {
      input.placeholder = chosen === 'ar' ? input.dataset.placeholderAr : input.dataset.placeholderEn;
    });

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === chosen));
    });

    try {
      localStorage.setItem('metafo_marine_lang', chosen);
    } catch (_) {}
  }

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // Console tabs + auto-cycle
  const tabOrder = ['arrival', 'clearance', 'cargo'];
  const tabs = Array.from(document.querySelectorAll('.c-tab'));
  const panels = Array.from(document.querySelectorAll('[data-panel]'));
  let activeIdx = 0;
  let timer = null;

  function showTab(name) {
    const idx = tabOrder.indexOf(name);
    if (idx !== -1) activeIdx = idx;

    tabs.forEach((t) => {
      const match = t.dataset.tab === name;
      t.classList.toggle('is-active', match);
      t.setAttribute('aria-selected', String(match));
    });

    panels.forEach((p) => {
      p.classList.toggle('is-active', p.dataset.panel === name);
    });
  }

  function startCycle() {
    stopCycle();
    timer = window.setInterval(() => {
      activeIdx = (activeIdx + 1) % tabOrder.length;
      showTab(tabOrder[activeIdx]);
    }, 4500);
  }

  function stopCycle() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      showTab(t.dataset.tab);
      startCycle();
    });
  });

  const consoleWrap = document.querySelector('.port-console-wrap');
  if (consoleWrap) {
    consoleWrap.addEventListener('mouseenter', stopCycle);
    consoleWrap.addEventListener('mouseleave', startCycle);
  }

  // Quick-select service from card CTA into form
  const serviceSelect = document.getElementById('serviceSelect');
  document.querySelectorAll('[data-select-service]').forEach((link) => {
    link.addEventListener('click', () => {
      if (serviceSelect) {
        serviceSelect.value = link.dataset.selectService;
      }
    });
  });

  // Interactive Form Feedback
  const form = document.getElementById('marineForm');
  const feedback = document.getElementById('formFeedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
      feedback.textContent = translations[lang].form_ok;
      feedback.classList.add('is-visible');
      form.reset();
    });
  }

  // Counters + Scroll Reveal
  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 900;

    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const reveals = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('.counter-num');

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            window.setTimeout(() => entry.target.classList.add('is-visible'), delay);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => obs.observe(el));

    const cObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((el) => cObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
    counters.forEach((el) => {
      el.textContent = `${el.dataset.target || 0}${el.dataset.suffix || ''}`;
    });
  }

  let initialLang = 'ar';
  try {
    initialLang = localStorage.getItem('metafo_marine_lang') || 'ar';
  } catch (_) {}
  setLanguage(initialLang);
  startCycle();
})();
