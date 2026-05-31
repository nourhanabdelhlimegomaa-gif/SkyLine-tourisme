/**
 * SkyLine Travel - Main JavaScript
 * Features: i18n (AR/EN), Dark/Light Mode, Animations, Forms, Gallery, etc.
 */

(function () {
  'use strict';

  /* ==========================================================================
     TRANSLATIONS - Arabic & English
     ========================================================================== */
  const translations = {
    ar: {
      // Nav
      nav_home: 'الرئيسية',
      nav_about: 'من نحن',
      nav_destinations: 'الوجهات',
      nav_packages: 'الباقات',
      nav_services: 'الخدمات',
      nav_gallery: 'المعرض',
      nav_blog: 'المدونة',
      nav_booking: 'الحجز',
      nav_contact: 'تواصل معنا',
      // Hero
      hero_badge: '✈ رحلتك تبدأ من هنا',
      hero_title: 'اكتشف العالم مع',
      hero_brand: 'SkyLine Travel',
      hero_desc: 'نقدم لك تجارب سفر فاخرة لا تُنسى إلى أجمل الوجهات العالمية. احجز رحلتك القادمة بثقة وراحة.',
      hero_btn_book: 'احجز الآن',
      hero_btn_contact: 'تواصل معنا',
      hero_stat_dest: 'وجهة',
      hero_stat_clients: 'عميل سعيد',
      hero_stat_years: 'سنوات خبرة',
      hero_typed_label: 'وجهتك القادمة:',
      hero_feat_secure: 'حجز آمن',
      hero_feat_support: 'دعم 24/7',
      hero_feat_price: 'أفضل الأسعار',
      hero_rating_label: 'تقييم العملاء',
      hero_scroll: 'اكتشف المزيد',
      footer_designed_by: 'صمم بواسطة',
      // Search
      search_title: 'ابحث عن رحلتك المثالية',
      search_destination: 'الوجهة',
      search_select_dest: 'اختر الوجهة',
      search_departure: 'تاريخ المغادرة',
      search_return: 'تاريخ العودة',
      search_travelers: 'عدد المسافرين',
      search_btn: 'بحث',
      // Sections
      sec_destinations: 'أشهر الوجهات السياحية',
      sec_destinations_sub: 'استكشف أجمل الوجهات حول العالم مع باقاتنا الحصرية',
      sec_packages: 'الباقات والعروض',
      sec_packages_sub: 'باقات سياحية متكاملة بأسعار تنافسية',
      sec_services: 'خدماتنا',
      sec_services_sub: 'نقدم مجموعة شاملة من خدمات السفر والسياحة',
      sec_testimonials: 'آراء عملائنا',
      sec_testimonials_sub: 'ماذا يقول عملاؤنا عن تجربتهم معنا',
      sec_partners: 'شركاؤنا',
      sec_partners_sub: 'نفتخر بشراكتنا مع أفضل الشركات العالمية',
      sec_newsletter: 'اشترك في نشرتنا البريدية',
      sec_newsletter_sub: 'احصل على أحدث العروض والوجهات السياحية',
      sec_faq: 'الأسئلة الشائعة',
      sec_faq_sub: 'إجابات على أكثر الأسئلة شيوعاً',
      sec_gallery: 'معرض الصور',
      sec_gallery_sub: 'لحظات لا تُنسى من رحلاتنا',
      sec_videos: 'فيديوهات سياحية',
      sec_videos_sub: 'شاهد تجارب حقيقية من رحلاتنا',
      sec_blog: 'المدونة السياحية',
      sec_blog_sub: 'نصائح وأخبار من عالم السياحة',
      // Common
      view_all: 'عرض الكل',
      book_now: 'احجز الآن',
      read_more: 'اقرأ المزيد',
      days: 'أيام',
      from: 'من',
      per_person: '/ للشخص',
      rating: 'تقييم',
      view_details: 'عرض التفاصيل',
      trip_overview: 'نظرة عامة',
      trip_gallery: 'معرض الصور',
      trip_highlights: 'أبرز المعالم',
      trip_itinerary: 'برنامج الرحلة',
      trip_includes: 'يشمل',
      trip_excludes: 'لا يشمل',
      trip_best_time: 'أفضل وقت للسفر',
      trip_price_from: 'السعر يبدأ من',
      trip_related: 'رحلات مشابهة',
      trip_day: 'اليوم',
      trip_not_found: 'الرحلة غير موجودة',
      trip_not_found_desc: 'تأكد من الرابط أو اختر رحلة أخرى.',
      // Destinations
      dest_turkey: 'تركيا',
      dest_turkey_desc: 'استكشف إسطنبول والساحل التركي الرائع',
      dest_dubai: 'دبي',
      dest_dubai_desc: 'مدينة الأحلام والفخامة في قلب الخليج',
      dest_paris: 'باريس',
      dest_paris_desc: 'مدينة الحب والأناقة الفرنسية',
      dest_maldives: 'المالديف',
      dest_maldives_desc: 'جزر استوائية وشواطئ فيروزية',
      dest_italy: 'إيطاليا',
      dest_italy_desc: 'روما وفلورنسا والبندقية الساحرة',
      dest_saudi: 'السعودية',
      dest_saudi_desc: 'اكتشف التراث والمشاريع الضخمة',
      dest_thailand: 'تايلاند',
      dest_thailand_desc: 'ثقافة غنية وشواطئ خلابة',
      dest_london: 'لندن',
      dest_london_desc: 'عاصمة الثقافة والتاريخ البريطاني',
      // Packages
      pkg_honeymoon: 'باقة شهر العسل',
      pkg_family: 'باقة العائلة',
      pkg_adventure: 'باقة المغامرة',
      pkg_luxury: 'باقة الفخامة',
      pkg_hotel: 'الفندق',
      pkg_flight: 'الطيران',
      pkg_includes: 'يشمل',
      // Services
      svc_flights: 'حجز الطيران',
      svc_flights_desc: 'أفضل أسعار تذاكر الطيران لجميع الوجهات',
      svc_hotels: 'حجز الفنادق',
      svc_hotels_desc: 'فنادق فاخرة واقتصادية حول العالم',
      svc_cars: 'تأجير سيارات',
      svc_cars_desc: 'سيارات حديثة ومريحة لرحلتك',
      svc_cruise: 'رحلات بحرية',
      svc_cruise_desc: 'رحلات بحرية فاخرة لا تُنسى',
      svc_visa: 'استخراج التأشيرات',
      svc_visa_desc: 'خدمة سريعة وموثوقة للتأشيرات',
      svc_tours: 'تنظيم الرحلات',
      svc_tours_desc: 'برامج سياحية مصممة خصيصاً لك',
      svc_honeymoon: 'شهر العسل',
      svc_honeymoon_desc: 'باقات رومانسية استثنائية',
      svc_medical: 'السياحة العلاجية',
      svc_medical_desc: 'رعاية صحية عالمية بأسعار منافسة',
      // Testimonials
      test1_text: 'تجربة رائعة! فريق SkyLine محترف جداً ونظم لنا رحلة لا تُنسى إلى المالديف.',
      test1_name: 'أحمد محمد',
      test1_country: 'الإمارات',
      test2_text: 'أفضل شركة سياحة تعاملت معها. الأسعار ممتازة والخدمة فوق التوقعات.',
      test2_name: 'سارة العلي',
      test2_country: 'السعودية',
      test3_text: 'رحلة باريس كانت حلم تحقق! شكراً SkyLine Travel على الاهتمام بكل التفاصيل.',
      test3_name: 'John Smith',
      test3_country: 'UK',
      // FAQ
      faq1_q: 'كيف يمكنني الحجز؟',
      faq1_a: 'يمكنك الحجز عبر موقعنا أو الاتصال بنا مباشرة. فريقنا سيساعدك في اختيار الباقة المناسبة.',
      faq2_q: 'ما طرق الدفع المتاحة؟',
      faq2_a: 'نقبل الدفع النقدي، التحويل البنكي، وبطاقات الائتمان (Visa, Mastercard).',
      faq3_q: 'هل يمكن إلغاء الحجز؟',
      faq3_a: 'نعم، سياسة الإلغاء تختلف حسب الباقة. تواصل معنا لمعرفة التفاصيل.',
      faq4_q: 'هل تقدمون تأمين سفر؟',
      faq4_a: 'نعم، نوفر تأمين سفر شامل مع جميع باقاتنا.',
      // Newsletter
      newsletter_placeholder: 'أدخل بريدك الإلكتروني',
      newsletter_btn: 'اشترك',
      // Footer
      footer_about: 'عن الشركة',
      footer_about_text: 'SkyLine Travel - شريكك الموثوق في عالم السفر والسياحة منذ أكثر من 15 عاماً.',
      footer_links: 'روابط سريعة',
      footer_contact: 'تواصل',
      footer_rights: 'جميع الحقوق محفوظة © 2026 SkyLine Travel',
      // About page
      about_title: 'من نحن',
      about_subtitle: 'قصة SkyLine Travel',
      about_p1: 'تأسست SkyLine Travel بهدف تقديم تجارب سفر استثنائية تجمع بين الفخامة والراحة والأسعار التنافسية.',
      about_p2: 'فريقنا من الخبراء يعمل على مدار الساعة لضمان رحلة مثالية لكل عميل.',
      about_mission: 'رسالتنا',
      about_mission_text: 'جعل السفر تجربة سهلة وممتعة ولا تُنسى لكل مسافر.',
      about_vision: 'رؤيتنا',
      about_vision_text: 'أن نكون الخيار الأول للسياحة والسفر في المنطقة.',
      // Booking
      booking_title: 'حجز رحلتك',
      booking_subtitle: 'املأ النموذج وسنتواصل معك في أقرب وقت',
      form_name: 'الاسم الكامل',
      form_phone: 'رقم الهاتف',
      form_email: 'البريد الإلكتروني',
      form_travelers: 'عدد الأشخاص',
      form_destination: 'الوجهة',
      form_departure: 'تاريخ السفر',
      form_return: 'تاريخ العودة',
      form_trip_type: 'نوع الرحلة',
      form_notes: 'ملاحظات إضافية',
      form_submit: 'إرسال الطلب',
      trip_leisure: 'سياحة',
      trip_business: 'عمل',
      trip_honeymoon: 'شهر عسل',
      trip_medical: 'علاجية',
      // Contact
      contact_title: 'تواصل معنا',
      contact_subtitle: 'نحن هنا لمساعدتك',
      contact_address: 'الرياض، المملكة العربية السعودية - شارع الملك فهد',
      contact_phone: '+966 50 123 4567',
      contact_email: 'info@skylinetravel.com',
      form_subject: 'الموضوع',
      form_message: 'الرسالة',
      form_send: 'إرسال الرسالة',
      // Validation
      val_required: 'هذا الحقل مطلوب',
      val_email: 'يرجى إدخال بريد إلكتروني صحيح',
      val_phone: 'يرجى إدخال رقم هاتف صحيح',
      // Toast
      toast_success: 'تم الإرسال بنجاح! سنتواصل معك قريباً.',
      toast_newsletter: 'شكراً لاشتراكك في نشرتنا البريدية!',
      // Video labels
      video_dest: 'الوجهات السياحية',
      video_trips: 'الرحلات',
      video_hotels: 'الفنادق',
      video_activities: 'الأنشطة',
      // Blog
      blog1_title: 'أفضل 10 وجهات سياحية لعام 2026',
      blog1_desc: 'اكتشف الوجهات الأكثر طلباً هذا العام ونصائح للتخطيط لرحلتك.',
      blog2_title: 'دليل السفر إلى دبي',
      blog2_desc: 'كل ما تحتاج معرفته قبل زيارة مدينة الأحلام.',
      blog3_title: 'نصائح لتوفير المال أثناء السفر',
      blog3_desc: 'طرق ذكية لجعل رحلتك اقتصادية دون التضحية بالجودة.',
      // Page headers
      page_destinations: 'الوجهات السياحية',
      page_packages: 'الباقات السياحية',
      page_services: 'خدماتنا',
      page_gallery: 'معرض الصور',
      page_blog: 'المدونة',
      page_booking: 'حجز رحلة',
      page_contact: 'تواصل معنا',
      breadcrumb_home: 'الرئيسية'
    },
    en: {
      nav_home: 'Home',
      nav_about: 'About',
      nav_destinations: 'Destinations',
      nav_packages: 'Packages',
      nav_services: 'Services',
      nav_gallery: 'Gallery',
      nav_blog: 'Blog',
      nav_booking: 'Booking',
      nav_contact: 'Contact',
      hero_badge: '✈ Your Journey Starts Here',
      hero_title: 'Discover the World with',
      hero_brand: 'SkyLine Travel',
      hero_desc: 'We offer unforgettable luxury travel experiences to the world\'s most beautiful destinations. Book your next trip with confidence.',
      hero_btn_book: 'Book Now',
      hero_btn_contact: 'Contact Us',
      hero_stat_dest: 'Destinations',
      hero_stat_clients: 'Happy Clients',
      hero_stat_years: 'Years Experience',
      hero_typed_label: 'Your next destination:',
      hero_feat_secure: 'Secure Booking',
      hero_feat_support: '24/7 Support',
      hero_feat_price: 'Best Prices',
      hero_rating_label: 'Client Rating',
      hero_scroll: 'Discover More',
      footer_designed_by: 'Designed by',
      search_title: 'Find Your Perfect Trip',
      search_destination: 'Destination',
      search_select_dest: 'Select destination',
      search_departure: 'Departure Date',
      search_return: 'Return Date',
      search_travelers: 'Travelers',
      search_btn: 'Search',
      sec_destinations: 'Popular Destinations',
      sec_destinations_sub: 'Explore the world\'s most beautiful places with our exclusive packages',
      sec_packages: 'Packages & Offers',
      sec_packages_sub: 'All-inclusive travel packages at competitive prices',
      sec_services: 'Our Services',
      sec_services_sub: 'Comprehensive travel and tourism services',
      sec_testimonials: 'Client Reviews',
      sec_testimonials_sub: 'What our clients say about their experience',
      sec_partners: 'Our Partners',
      sec_partners_sub: 'Proud to partner with leading global companies',
      sec_newsletter: 'Subscribe to Our Newsletter',
      sec_newsletter_sub: 'Get the latest offers and travel destinations',
      sec_faq: 'FAQ',
      sec_faq_sub: 'Answers to the most common questions',
      sec_gallery: 'Photo Gallery',
      sec_gallery_sub: 'Unforgettable moments from our trips',
      sec_videos: 'Travel Videos',
      sec_videos_sub: 'Watch real experiences from our journeys',
      sec_blog: 'Travel Blog',
      sec_blog_sub: 'Tips and news from the world of travel',
      view_all: 'View All',
      book_now: 'Book Now',
      read_more: 'Read More',
      days: 'days',
      from: 'From',
      per_person: '/ person',
      rating: 'Rating',
      view_details: 'View Details',
      trip_overview: 'Overview',
      trip_gallery: 'Photo Gallery',
      trip_highlights: 'Highlights',
      trip_itinerary: 'Itinerary',
      trip_includes: 'Included',
      trip_excludes: 'Not Included',
      trip_best_time: 'Best Time to Visit',
      trip_price_from: 'Price from',
      trip_related: 'Similar Trips',
      trip_day: 'Day',
      trip_not_found: 'Trip Not Found',
      trip_not_found_desc: 'Check the link or choose another trip.',
      dest_turkey: 'Turkey',
      dest_turkey_desc: 'Explore Istanbul and the stunning Turkish coast',
      dest_dubai: 'Dubai',
      dest_dubai_desc: 'The city of dreams and luxury in the Gulf',
      dest_paris: 'Paris',
      dest_paris_desc: 'The city of love and French elegance',
      dest_maldives: 'Maldives',
      dest_maldives_desc: 'Tropical islands and turquoise beaches',
      dest_italy: 'Italy',
      dest_italy_desc: 'Rome, Florence and charming Venice',
      dest_saudi: 'Saudi Arabia',
      dest_saudi_desc: 'Discover heritage and mega projects',
      dest_thailand: 'Thailand',
      dest_thailand_desc: 'Rich culture and stunning beaches',
      dest_london: 'London',
      dest_london_desc: 'Capital of British culture and history',
      pkg_honeymoon: 'Honeymoon Package',
      pkg_family: 'Family Package',
      pkg_adventure: 'Adventure Package',
      pkg_luxury: 'Luxury Package',
      pkg_hotel: 'Hotel',
      pkg_flight: 'Flight',
      pkg_includes: 'Includes',
      svc_flights: 'Flight Booking',
      svc_flights_desc: 'Best flight prices to all destinations',
      svc_hotels: 'Hotel Booking',
      svc_hotels_desc: 'Luxury and budget hotels worldwide',
      svc_cars: 'Car Rental',
      svc_cars_desc: 'Modern comfortable cars for your trip',
      svc_cruise: 'Cruise Trips',
      svc_cruise_desc: 'Unforgettable luxury cruises',
      svc_visa: 'Visa Services',
      svc_visa_desc: 'Fast and reliable visa processing',
      svc_tours: 'Tour Organization',
      svc_tours_desc: 'Custom-designed travel programs',
      svc_honeymoon: 'Honeymoon',
      svc_honeymoon_desc: 'Exceptional romantic packages',
      svc_medical: 'Medical Tourism',
      svc_medical_desc: 'World-class healthcare at competitive prices',
      test1_text: 'Amazing experience! SkyLine team is very professional and organized an unforgettable Maldives trip.',
      test1_name: 'Ahmed Mohammed',
      test1_country: 'UAE',
      test2_text: 'Best travel agency I\'ve dealt with. Great prices and service beyond expectations.',
      test2_name: 'Sarah Al-Ali',
      test2_country: 'Saudi Arabia',
      test3_text: 'Paris trip was a dream come true! Thanks SkyLine Travel for every detail.',
      test3_name: 'John Smith',
      test3_country: 'UK',
      faq1_q: 'How can I book?',
      faq1_a: 'You can book through our website or contact us directly. Our team will help you choose the right package.',
      faq2_q: 'What payment methods are available?',
      faq2_a: 'We accept cash, bank transfer, and credit cards (Visa, Mastercard).',
      faq3_q: 'Can I cancel my booking?',
      faq3_a: 'Yes, cancellation policy varies by package. Contact us for details.',
      faq4_q: 'Do you offer travel insurance?',
      faq4_a: 'Yes, we provide comprehensive travel insurance with all packages.',
      newsletter_placeholder: 'Enter your email',
      newsletter_btn: 'Subscribe',
      footer_about: 'About Us',
      footer_about_text: 'SkyLine Travel - Your trusted partner in travel and tourism for over 15 years.',
      footer_links: 'Quick Links',
      footer_contact: 'Contact',
      footer_rights: 'All Rights Reserved © 2026 SkyLine Travel',
      about_title: 'About Us',
      about_subtitle: 'The SkyLine Travel Story',
      about_p1: 'SkyLine Travel was founded to deliver exceptional travel experiences combining luxury, comfort, and competitive prices.',
      about_p2: 'Our team of experts works around the clock to ensure a perfect trip for every client.',
      about_mission: 'Our Mission',
      about_mission_text: 'Making travel an easy, enjoyable, and unforgettable experience for every traveler.',
      about_vision: 'Our Vision',
      about_vision_text: 'To be the first choice for tourism and travel in the region.',
      booking_title: 'Book Your Trip',
      booking_subtitle: 'Fill out the form and we\'ll contact you shortly',
      form_name: 'Full Name',
      form_phone: 'Phone Number',
      form_email: 'Email Address',
      form_travelers: 'Number of Travelers',
      form_destination: 'Destination',
      form_departure: 'Departure Date',
      form_return: 'Return Date',
      form_trip_type: 'Trip Type',
      form_notes: 'Additional Notes',
      form_submit: 'Submit Request',
      trip_leisure: 'Leisure',
      trip_business: 'Business',
      trip_honeymoon: 'Honeymoon',
      trip_medical: 'Medical',
      contact_title: 'Contact Us',
      contact_subtitle: 'We\'re here to help',
      contact_address: 'Riyadh, Saudi Arabia - King Fahd Road',
      contact_phone: '+966 50 123 4567',
      contact_email: 'info@skylinetravel.com',
      form_subject: 'Subject',
      form_message: 'Message',
      form_send: 'Send Message',
      val_required: 'This field is required',
      val_email: 'Please enter a valid email',
      val_phone: 'Please enter a valid phone number',
      toast_success: 'Sent successfully! We\'ll contact you soon.',
      toast_newsletter: 'Thank you for subscribing to our newsletter!',
      video_dest: 'Destinations',
      video_trips: 'Trips',
      video_hotels: 'Hotels',
      video_activities: 'Activities',
      blog1_title: 'Top 10 Travel Destinations for 2026',
      blog1_desc: 'Discover the most popular destinations this year and planning tips.',
      blog2_title: 'Dubai Travel Guide',
      blog2_desc: 'Everything you need to know before visiting the city of dreams.',
      blog3_title: 'Money-Saving Travel Tips',
      blog3_desc: 'Smart ways to make your trip economical without sacrificing quality.',
      page_destinations: 'Destinations',
      page_packages: 'Travel Packages',
      page_services: 'Our Services',
      page_gallery: 'Photo Gallery',
      page_blog: 'Blog',
      page_booking: 'Book a Trip',
      page_contact: 'Contact Us',
      breadcrumb_home: 'Home'
    }
  };

  /* ==========================================================================
     STATE & DOM CACHE
     ========================================================================== */
  let currentLang = localStorage.getItem('skyline-lang') || 'ar';
  let currentTheme = localStorage.getItem('skyline-theme') || 'light';
  let typedInstance = null;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ==========================================================================
     LANGUAGE (i18n + RTL/LTR)
     ========================================================================== */
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('skyline-lang', lang);
    const t = translations[lang];
    const html = document.documentElement;

    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          if (el.hasAttribute('placeholder')) el.placeholder = t[key];
        } else {
          el.textContent = t[key];
        }
      }
    });

    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key]) el.placeholder = t[key];
    });

    const langBtn = $('#lang-toggle');
    if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';

    document.dispatchEvent(new CustomEvent('skyline:langChange', { detail: { lang } }));

    // Re-init Typed.js with new strings if on home page
    initTyped();
  }

  function toggleLanguage() {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  }

  /* ==========================================================================
     THEME (Dark / Light)
     ========================================================================== */
  function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('skyline-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);

    const icon = $('#theme-toggle i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
  }

  function toggleTheme() {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  }

  /* ==========================================================================
     LOADING SCREEN
     ========================================================================== */
  function initLoading() {
    const loader = $('#loading-screen');
    if (!loader) return;

    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 800);
    });
  }

  /* ==========================================================================
     NAVBAR SCROLL
     ========================================================================== */
  function initNavbar() {
    const navbar = $('.navbar-skyline');
    if (!navbar) return;

    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Active nav link based on current page
    const path = window.location.pathname.split('/').pop() || 'index.html';
    $$('.nav-link').forEach((link) => {
      const href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ==========================================================================
     SCROLL TO TOP
     ========================================================================== */
  function initScrollTop() {
    const btn = $('#scroll-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     CUSTOM CURSOR
     ========================================================================== */
  function initCustomCursor() {
    if (window.matchMedia('(max-width: 991px)').matches) return;

    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    if (!dot || !ring) return;

    document.body.classList.add('custom-cursor-active');

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    $$('a, button, .card-3d, .gallery-item, .video-card').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }

  /* ==========================================================================
     HERO BACKGROUND SLIDESHOW
     ========================================================================== */
  function initHeroSlideshow() {
    const slides = $$('.hero-bg-slide');
    if (!slides.length) return;

    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 6000);
  }

  /* ==========================================================================
     PARTICLES BACKGROUND
     ========================================================================== */
  function initParticles() {
    const canvas = $('#particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function createParticles() {
      particles = [];
      const count = Math.min(80, Math.floor(canvas.width / 15));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2 + 1,
          dx: (Math.random() - 0.5) * 0.5,
          dy: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.2
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      animationId = requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    return () => cancelAnimationFrame(animationId);
  }

  /* ==========================================================================
     TYPED.JS
     ========================================================================== */
  function initTyped() {
    const el = $('#typed-destinations');
    if (!el || typeof Typed === 'undefined') return;

    if (typedInstance) typedInstance.destroy();

    const words = currentLang === 'ar'
      ? ['دبي', 'باريس', 'المالديف', 'تركيا', 'لندن']
      : ['Dubai', 'Paris', 'Maldives', 'Turkey', 'London'];

    typedInstance = new Typed(el, {
      strings: words,
      typeSpeed: 80,
      backSpeed: 50,
      backDelay: 1500,
      loop: true
    });
  }

  /* ==========================================================================
     3D TILT CARDS
     ========================================================================== */
  function init3DCards() {
    $$('.card-3d, .hero-card-inner, .service-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ==========================================================================
     SWIPER (Testimonials)
     ========================================================================== */
  function initSwiper() {
    const el = $('.testimonials-swiper');
    if (!el || typeof Swiper === 'undefined') return;

    new Swiper(el, {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 3 }
      }
    });
  }

  /* ==========================================================================
     AOS
     ========================================================================== */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80
      });
    }
  }

  /* ==========================================================================
     GALLERY LIGHTBOX
     ========================================================================== */
  function initLightbox() {
    const lightbox = $('#lightbox');
    const lightboxImg = $('#lightbox-img');
    if (!lightbox || !lightboxImg) return;

    $$('.gallery-item').forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    const close = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    $('.lightbox-close', lightbox)?.addEventListener('click', close);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  /* ==========================================================================
     VIDEO MODAL
     ========================================================================== */
  function initVideoModal() {
    const modal = $('#video-modal');
    const iframe = $('#video-iframe');
    if (!modal || !iframe) return;

    $$('.video-card').forEach((card) => {
      card.addEventListener('click', () => {
        const videoId = card.dataset.video;
        if (videoId) {
          iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    const close = () => {
      modal.classList.remove('active');
      iframe.src = '';
      document.body.style.overflow = '';
    };

    $('.video-modal-close', modal)?.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
  }

  /* ==========================================================================
     FORM VALIDATION
     ========================================================================== */
  function validateField(field) {
    const value = field.value.trim();
    let valid = true;
    let message = translations[currentLang].val_required;

    if (field.hasAttribute('required') && !value) {
      valid = false;
    } else if (field.type === 'email' && value) {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(value)) {
        valid = false;
        message = translations[currentLang].val_email;
      }
    } else if (field.type === 'tel' && value) {
      const phoneRe = /^[\d\s+\-()]{8,}$/;
      if (!phoneRe.test(value)) {
        valid = false;
        message = translations[currentLang].val_phone;
      }
    }

    const feedback = field.parentElement.querySelector('.invalid-feedback');
    if (!valid) {
      field.classList.add('is-invalid');
      if (feedback) feedback.textContent = message;
    } else {
      field.classList.remove('is-invalid');
    }
    return valid;
  }

  function initForms() {
    $$('form[data-validate]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        form.querySelectorAll('[required], [type="email"], [type="tel"]').forEach((field) => {
          if (!validateField(field)) isValid = false;
        });

        if (isValid) {
          showToast(translations[currentLang].toast_success);
          form.reset();
        }
      });

      form.querySelectorAll('input, textarea, select').forEach((field) => {
        field.addEventListener('blur', () => validateField(field));
      });
    });

    const newsletterForm = $('#newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]');
        if (email && validateField(email)) {
          showToast(translations[currentLang].toast_newsletter);
          newsletterForm.reset();
        }
      });
    }

    const searchForm = $('#search-form');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        window.location.href = 'booking.html';
      });
    }
  }

  /* ==========================================================================
     TOAST NOTIFICATION
     ========================================================================== */
  function showToast(message) {
    let toast = $('.toast-skyline');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast-skyline';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  /* ==========================================================================
     EVENT LISTENERS
     ========================================================================== */
  function bindEvents() {
    $('#lang-toggle')?.addEventListener('click', toggleLanguage);
    $('#theme-toggle')?.addEventListener('click', toggleTheme);
  }

  /* ==========================================================================
     BOOKING - Pre-fill destination from URL
     ========================================================================== */
  function initBookingPrefill() {
    const dest = new URLSearchParams(window.location.search).get('dest');
    const select = document.querySelector('#booking-form select[name="destination"], form[data-validate] select[name="destination"]');
    if (dest && select) {
      const option = select.querySelector(`option[value="${dest}"]`);
      if (option) select.value = dest;
    }
  }

  /* ==========================================================================
     INIT
     ========================================================================== */
  function init() {
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    bindEvents();
    initLoading();
    initNavbar();
    initScrollTop();
    initHeroSlideshow();
    initCustomCursor();
    initParticles();
    init3DCards();
    initSwiper();
    initAOS();
    initLightbox();
    initVideoModal();
    initForms();
    initBookingPrefill();

    // Typed after short delay for DOM ready
    setTimeout(initTyped, 500);
  }

  // Expose for trip-details page
  window.SkylineTravel = { translations, getLang: () => currentLang };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
