/**
 * SkyLine Travel - Trips & Packages Data
 * بيانات تفاصيل الرحلات والباقات (عربي / إنجليزي)
 */
const TRIPS_DATA = {
  turkey: {
    id: 'turkey',
    type: 'destination',
    bookingDest: 'turkey',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80',
      'https://images.unsplash.com/photo-1527490088039-660dca47f209?w=800&q=80',
      'https://images.unsplash.com/photo-1541432901042-2d8bd64dd4dd?w=800&q=80'
    ],
    price: 899,
    duration: 7,
    rating: 4.8,
    name: { ar: 'تركيا', en: 'Turkey' },
    subtitle: { ar: 'إسطنبول، كابادوكيا والساحل التركي', en: 'Istanbul, Cappadocia & Turkish Coast' },
    overview: {
      ar: 'رحلة متكاملة تجمع بين التاريخ العثماني في إسطنبول، عجائب كابادوكيا الطبيعية، وإقامة فاخرة في فنادق 5 نجوم مع جولات يومية ومرشد عربي.',
      en: 'A complete journey combining Ottoman history in Istanbul, the natural wonders of Cappadocia, and luxury 5-star stays with daily tours and Arabic-speaking guide.'
    },
    highlights: {
      ar: ['جولة البوسفور وزيارة آيا صوفيا', 'منطاد كابادوكيا عند الشروق', 'سوق التوابل والبازار الكبير', 'إقامة 5 نجوم مع إفطار'],
      en: ['Bosphorus cruise & Hagia Sophia', 'Cappadocia sunrise balloon', 'Spice Bazaar & Grand Bazaar', '5-star stay with breakfast']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'الوصول إلى إسطنبول', desc: 'استقبال في المطار ونقل للفندق. جولة مسائية خفيفة على الكورنيش.' },
        { day: 2, title: 'إسطنبول التاريخية', desc: 'آيا صوفيا، المسجد الأزرق، قصر توبكابي وجولة بحرية.' },
        { day: 3, title: 'كابادوكيا', desc: 'طيران داخلي. زيارة الوديان والمدن تحت الأرض.' },
        { day: 4, title: 'منطاد كابادوكيا', desc: 'رحلة المنطاد، ورشة الفخار، ووادي الحب.' },
        { day: 5, title: 'العودة لإسطنبول', desc: 'تسوق حر في البازار وعشاء تركي تقليدي.' },
        { day: 6, title: 'يوم حر', desc: 'اختياري: جزيرة الأميرات أو حمام تركي.' },
        { day: 7, title: 'المغادرة', desc: 'نقل للمطار وتوديع المجموعة.' }
      ],
      en: [
        { day: 1, title: 'Arrival in Istanbul', desc: 'Airport pickup and hotel transfer. Light evening corniche tour.' },
        { day: 2, title: 'Historic Istanbul', desc: 'Hagia Sophia, Blue Mosque, Topkapi Palace & Bosphorus cruise.' },
        { day: 3, title: 'Cappadocia', desc: 'Domestic flight. Valleys and underground cities visit.' },
        { day: 4, title: 'Cappadocia Balloon', desc: 'Balloon ride, pottery workshop & Love Valley.' },
        { day: 5, title: 'Return to Istanbul', desc: 'Free bazaar shopping & traditional Turkish dinner.' },
        { day: 6, title: 'Free Day', desc: 'Optional: Princes Islands or Turkish bath.' },
        { day: 7, title: 'Departure', desc: 'Airport transfer and farewell.' }
      ]
    },
    includes: {
      ar: ['تذاكر طيران ذهاب وعودة', 'فندق 5 نجوم', 'إفطار يومي', 'نقل VIP', 'مرشد عربي', 'تأمين سفر'],
      en: ['Round-trip flights', '5-star hotel', 'Daily breakfast', 'VIP transfers', 'Arabic guide', 'Travel insurance']
    },
    excludes: {
      ar: ['تأشيرة الدخول', 'الغداء والعشاء', 'الأنشطة الاختيارية'],
      en: ['Visa fees', 'Lunch & dinner', 'Optional activities']
    },
    hotel: { ar: 'فندق 5 نجوم', en: '5-Star Hotel' },
    flight: { ar: 'اقتصادي مميز', en: 'Premium Economy' },
    bestTime: { ar: 'مارس – نوفمبر', en: 'March – November' },
    groupSize: '2–20'
  },

  dubai: {
    id: 'dubai',
    type: 'destination',
    bookingDest: 'dubai',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80',
      'https://images.unsplash.com/photo-1582672060017-e9392cd04b54?w=800&q=80'
    ],
    price: 1299,
    duration: 5,
    rating: 5.0,
    name: { ar: 'دبي', en: 'Dubai' },
    subtitle: { ar: 'مدينة الأحلام والفخامة', en: 'City of Dreams & Luxury' },
    overview: {
      ar: 'تجربة فاخرة في دبي تشمل برج خليفة، سفاري الصحراء، جزيرة النخلة، والتسوق في أكبر المولات العالمية.',
      en: 'A luxury Dubai experience including Burj Khalifa, desert safari, Palm Island, and world-class mall shopping.'
    },
    highlights: {
      ar: ['دخول برج خليفة', 'سفاري صحراوي مع عشاء', 'جولة مارينا دبي', 'إقامة 5 نجوم'],
      en: ['Burj Khalifa entry', 'Desert safari with dinner', 'Dubai Marina tour', '5-star accommodation']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'الوصول', desc: 'استقبال وتركيب في فندق داون تاون.' },
        { day: 2, title: 'دبي الحديثة', desc: 'برج خليفة، دبي مول ونافورة الرقص.' },
        { day: 3, title: 'سفاري الصحراء', desc: 'تزلج على الرمال، ركوب جمال وعشاء بدوي.' },
        { day: 4, title: 'جزيرة النخلة', desc: 'ذا فيو نخلة جميرا ومارينا ووك.' },
        { day: 5, title: 'المغادرة', desc: 'تسوق حر ثم نقل المطار.' }
      ],
      en: [
        { day: 1, title: 'Arrival', desc: 'VIP pickup and downtown hotel check-in.' },
        { day: 2, title: 'Modern Dubai', desc: 'Burj Khalifa, Dubai Mall & dancing fountain.' },
        { day: 3, title: 'Desert Safari', desc: 'Dune bashing, camel ride & Bedouin dinner.' },
        { day: 4, title: 'Palm Island', desc: 'The View at The Palm & Marina Walk.' },
        { day: 5, title: 'Departure', desc: 'Free shopping then airport transfer.' }
      ]
    },
    includes: {
      ar: ['طيران', 'فندق 5 نجوم', 'إفطار', 'سفاري', 'تذاكر برج خليفة', 'نقل'],
      en: ['Flights', '5-star hotel', 'Breakfast', 'Safari', 'Burj Khalifa tickets', 'Transfers']
    },
    excludes: {
      ar: ['مصروف شخصي', 'تأشيرة'],
      en: ['Personal expenses', 'Visa']
    },
    hotel: { ar: '5 نجوم داون تاون', en: '5-Star Downtown' },
    flight: { ar: 'اقتصادي', en: 'Economy' },
    bestTime: { ar: 'أكتوبر – أبريل', en: 'October – April' },
    groupSize: '2–25'
  },

  paris: {
    id: 'paris',
    type: 'destination',
    bookingDest: 'paris',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
      'https://images.unsplash.com/photo-1500917294801-0afd40ded4ef?w=800&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80'
    ],
    price: 1499,
    duration: 6,
    rating: 4.9,
    name: { ar: 'باريس', en: 'Paris' },
    subtitle: { ar: 'مدينة الحب والأناقة', en: 'City of Love & Elegance' },
    overview: {
      ar: 'جولة رومانسية في باريس: برج إيفل، اللوفر، قصر فرساي، وكروز على نهر السين.',
      en: 'A romantic Paris tour: Eiffel Tower, Louvre, Versailles Palace & Seine River cruise.'
    },
    highlights: {
      ar: ['برج إيفل', 'متحف اللوفر', 'كروز السين', 'حي مونمارتر'],
      en: ['Eiffel Tower', 'Louvre Museum', 'Seine cruise', 'Montmartre district']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'الوصول', desc: 'نقل للفندق وجولة مسائية.' },
        { day: 2, title: 'باريس الكلاسيكية', desc: 'إيفل، قوس النصر وشانزليزيه.' },
        { day: 3, title: 'اللوفر', desc: 'متحف اللوفر وحدائق التويلري.' },
        { day: 4, title: 'فرساي', desc: 'قصر فرساي وحدائقه.' },
        { day: 5, title: 'مونمارتر', desc: 'كنيسة ساكريه وساحة الفنانين.' },
        { day: 6, title: 'المغادرة', desc: 'تسوق حر ونقل المطار.' }
      ],
      en: [
        { day: 1, title: 'Arrival', desc: 'Hotel transfer & evening tour.' },
        { day: 2, title: 'Classic Paris', desc: 'Eiffel, Arc de Triomphe & Champs-Élysées.' },
        { day: 3, title: 'The Louvre', desc: 'Louvre Museum & Tuileries Gardens.' },
        { day: 4, title: 'Versailles', desc: 'Palace of Versailles & gardens.' },
        { day: 5, title: 'Montmartre', desc: 'Sacré-Cœur & artists\' square.' },
        { day: 6, title: 'Departure', desc: 'Free shopping & airport transfer.' }
      ]
    },
    includes: {
      ar: ['طيران', 'فندق 4 نجوم', 'إفطار', 'كروز السين', 'تذاكر إيفل', 'مترو باريس'],
      en: ['Flights', '4-star hotel', 'Breakfast', 'Seine cruise', 'Eiffel tickets', 'Paris metro pass']
    },
    excludes: {
      ar: ['تأشيرة شنغن', 'وجبات إضافية'],
      en: ['Schengen visa', 'Extra meals']
    },
    hotel: { ar: '4 نجوم وسط المدينة', en: '4-Star City Center' },
    flight: { ar: 'اقتصادي', en: 'Economy' },
    bestTime: { ar: 'أبريل – أكتوبر', en: 'April – October' },
    groupSize: '2–18'
  },

  maldives: {
    id: 'maldives',
    type: 'destination',
    bookingDest: 'maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80',
      'https://images.unsplash.com/photo-1559127320-cdb97a6a856d?w=800&q=80'
    ],
    price: 2199,
    duration: 7,
    rating: 5.0,
    name: { ar: 'المالديف', en: 'Maldives' },
    subtitle: { ar: 'جنة استوائية على الماء', en: 'Tropical Overwater Paradise' },
    overview: {
      ar: 'إقامة في فيلا مائية فاخرة، غطس مع الدلافين، عشاء رومانسي على الشاطئ، وسبا عالمي.',
      en: 'Luxury overwater villa stay, dolphin snorkeling, beach romantic dinner & world-class spa.'
    },
    highlights: {
      ar: ['فيلا مائية', 'غطس ورياضات بحرية', 'عشاء شاطئي', 'سبا فاخر'],
      en: ['Overwater villa', 'Snorkeling & water sports', 'Beach dinner', 'Luxury spa']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'الوصول بالطائرة المائية', desc: 'ترحيب وإقامة في الفيلا.' },
        { day: 2, title: 'استرخاء وغطس', desc: 'جولة غطس في الشعاب المرجانية.' },
        { day: 3, title: 'رحلة دولفين', desc: 'مشاهدة الدلافين وصيد السمك.' },
        { day: 4, title: 'سبا ويوم حر', desc: 'جلسة سبا ومساج للزوجين.' },
        { day: 5, title: 'جزيرة محلية', desc: 'زيارة جزيرة سكنية وثقافة محلية.' },
        { day: 6, title: 'عشاء رومانسي', desc: 'عشاء خاص على الشاطئ.' },
        { day: 7, title: 'المغادرة', desc: 'إفطار ونقل المطار.' }
      ],
      en: [
        { day: 1, title: 'Seaplane Arrival', desc: 'Welcome & villa check-in.' },
        { day: 2, title: 'Relax & Snorkel', desc: 'Coral reef snorkeling tour.' },
        { day: 3, title: 'Dolphin Trip', desc: 'Dolphin watching & fishing.' },
        { day: 4, title: 'Spa Day', desc: 'Couples spa & massage session.' },
        { day: 5, title: 'Local Island', desc: 'Local island culture visit.' },
        { day: 6, title: 'Romantic Dinner', desc: 'Private beach dinner setup.' },
        { day: 7, title: 'Departure', desc: 'Breakfast & airport transfer.' }
      ]
    },
    includes: {
      ar: ['طيران', 'فيلا مائية', 'إقامة كاملة', 'رياضات مائية', 'نقل بحري', 'تأمين'],
      en: ['Flights', 'Overwater villa', 'All-inclusive', 'Water sports', 'Boat transfers', 'Insurance']
    },
    excludes: {
      ar: ['تأشيرة', 'نشاطات إضافية'],
      en: ['Visa', 'Extra activities']
    },
    hotel: { ar: 'منتجع 5 نجوم مائي', en: '5-Star Water Resort' },
    flight: { ar: 'درجة سياحية', en: 'Economy Class' },
    bestTime: { ar: 'نوفمبر – أبريل', en: 'November – April' },
    groupSize: '2–12'
  },

  italy: {
    id: 'italy',
    type: 'destination',
    bookingDest: 'italy',
    image: 'https://images.unsplash.com/photo-1523906834659-ef9f3ab7f4f0?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523906834659-ef9f3ab7f4f0?w=800&q=80',
      'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
      'https://images.unsplash.com/photo-1516483638269-f4dbaf828ad0?w=800&q=80'
    ],
    price: 1599,
    duration: 8,
    rating: 4.9,
    name: { ar: 'إيطاليا', en: 'Italy' },
    subtitle: { ar: 'روما، فلورنسا والبندقية', en: 'Rome, Florence & Venice' },
    overview: {
      ar: 'اكتشف روائع إيطاليا: الكولوسيوم، برج بيزا، قنوات البندقية، وفن عصر النهضة.',
      en: 'Discover Italy\'s wonders: Colosseum, Leaning Tower, Venice canals & Renaissance art.'
    },
    highlights: {
      ar: ['روما القديمة', 'فلورنسا وفنونها', 'جولة البندقية بالقارب', 'تذوق المطبخ الإيطالي'],
      en: ['Ancient Rome', 'Florence art', 'Venice gondola tour', 'Italian cuisine tasting']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'روما', desc: 'الوصول وجولة مسائية.' },
        { day: 2, title: 'روما الكلاسيكية', desc: 'الكولوسيوم والفاتيكان.' },
        { day: 3, title: 'فلورنسا', desc: 'قطار سريع وزيارة أكاديميا.' },
        { day: 4, title: 'بيزا وسيينا', desc: 'برج بيزا ومدينة سيينا.' },
        { day: 5, title: 'البندقية', desc: 'ساحة سان ماركو وجسر ريالتو.' },
        { day: 6, title: 'جزر البندقية', desc: 'جولة مورانو وبورانو.' },
        { day: 7, title: 'يوم حر', desc: 'تسوق وتذوق باستا.' },
        { day: 8, title: 'المغادرة', desc: 'نقل المطار من البندقية.' }
      ],
      en: [
        { day: 1, title: 'Rome', desc: 'Arrival & evening tour.' },
        { day: 2, title: 'Classic Rome', desc: 'Colosseum & Vatican.' },
        { day: 3, title: 'Florence', desc: 'High-speed train & Accademia.' },
        { day: 4, title: 'Pisa & Siena', desc: 'Leaning Tower & Siena city.' },
        { day: 5, title: 'Venice', desc: 'St. Mark\'s Square & Rialto Bridge.' },
        { day: 6, title: 'Islands', desc: 'Murano & Burano tour.' },
        { day: 7, title: 'Free Day', desc: 'Shopping & pasta tasting.' },
        { day: 8, title: 'Departure', desc: 'Venice airport transfer.' }
      ]
    },
    includes: {
      ar: ['طيران', 'فنادق 4 نجوم', 'إفطار', 'قطار بين المدن', 'جولات', 'مرشد'],
      en: ['Flights', '4-star hotels', 'Breakfast', 'Intercity train', 'Tours', 'Guide']
    },
    excludes: {
      ar: ['تأشيرة شنغن', 'غداء وعشاء'],
      en: ['Schengen visa', 'Lunch & dinner']
    },
    hotel: { ar: '4 نجوم', en: '4-Star Hotels' },
    flight: { ar: 'اقتصادي', en: 'Economy' },
    bestTime: { ar: 'أبريل – يونيو / سبتمبر', en: 'April–June / September' },
    groupSize: '2–20'
  },

  saudi: {
    id: 'saudi',
    type: 'destination',
    bookingDest: 'saudi',
    image: 'https://images.unsplash.com/photo-1591604129939-f1efa5560b3f?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591604129939-f1efa5560b3f?w=800&q=80',
      'https://images.unsplash.com/photo-1564760055775-d263ef4c2d26?w=800&q=80',
      'https://images.unsplash.com/photo-1586724237569-f4d1c2c8e0f2?w=800&q=80'
    ],
    price: 799,
    duration: 5,
    rating: 4.7,
    name: { ar: 'السعودية', en: 'Saudi Arabia' },
    subtitle: { ar: 'الرياض، العلا والتراث', en: 'Riyadh, AlUla & Heritage' },
    overview: {
      ar: 'اكتشف السعودية الحديثة والقديمة: بوليفارد الرياض، العلا الأثرية، واحة الأحساء.',
      en: 'Discover modern and ancient Saudi: Riyadh Boulevard, historic AlUla & Al-Ahsa oasis.'
    },
    highlights: {
      ar: ['العلا والحجر', 'بوليفارد الرياض', 'تجربة بدوية', 'متحف الوطني'],
      en: ['AlUla & Hegra', 'Riyadh Boulevard', 'Bedouin experience', 'National Museum']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'الرياض', desc: 'الوصول وجولة بوليفارد.' },
        { day: 2, title: 'الرياض الثقافية', desc: 'المتحف الوطني وديوانية.' },
        { day: 3, title: 'العلا', desc: 'طيران داخلي وزيارة الحجر.' },
        { day: 4, title: 'مغامرة العلا', desc: 'تسلق الصخور ومشاهدة النجوم.' },
        { day: 5, title: 'المغادرة', desc: 'عودة الرياض ونقل المطار.' }
      ],
      en: [
        { day: 1, title: 'Riyadh', desc: 'Arrival & Boulevard tour.' },
        { day: 2, title: 'Cultural Riyadh', desc: 'National Museum & Diriyah.' },
        { day: 3, title: 'AlUla', desc: 'Domestic flight & Hegra visit.' },
        { day: 4, title: 'AlUla Adventure', desc: 'Rock climbing & stargazing.' },
        { day: 5, title: 'Departure', desc: 'Return to Riyadh & airport.' }
      ]
    },
    includes: {
      ar: ['نقل داخلي', 'فندق 5 نجوم', 'إفطار', 'جولات', 'تذاكر مواقع'],
      en: ['Domestic transport', '5-star hotel', 'Breakfast', 'Tours', 'Site tickets']
    },
    excludes: {
      ar: ['طيران دولي', 'غداء وعشاء'],
      en: ['International flights', 'Lunch & dinner']
    },
    hotel: { ar: '5 نجوم', en: '5-Star Hotel' },
    flight: { ar: 'داخلي اقتصادي', en: 'Domestic Economy' },
    bestTime: { ar: 'أكتوبر – مارس', en: 'October – March' },
    groupSize: '2–30'
  },

  thailand: {
    id: 'thailand',
    type: 'destination',
    bookingDest: 'thailand',
    image: 'https://images.unsplash.com/photo-1552465011-b85e89e6b7b0?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552465011-b85e89e6b7b0?w=800&q=80',
      'https://images.unsplash.com/photo-1528183429752-a97d0bf99f5c?w=800&q=80',
      'https://images.unsplash.com/photo-1506665531193-356edfa1e4c2?w=800&q=80'
    ],
    price: 1099,
    duration: 10,
    rating: 4.8,
    name: { ar: 'تايلاند', en: 'Thailand' },
    subtitle: { ar: 'بانكوك، بوكيت وجزر Phi Phi', en: 'Bangkok, Phuket & Phi Phi' },
    overview: {
      ar: 'مغامرة تايلاندية كاملة: معابد بانكوك، شواطئ بوكيت، وجزر Phi Phi الخلابة.',
      en: 'Full Thailand adventure: Bangkok temples, Phuket beaches & stunning Phi Phi islands.'
    },
    highlights: {
      ar: ['معبد وات بو', 'جزر Phi Phi', 'عروض تايلاندية', 'مساج تايلندي'],
      en: ['Wat Pho Temple', 'Phi Phi Islands', 'Thai shows', 'Thai massage']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'بانكوك', desc: 'الوصول وجولة القنوات.' },
        { day: 2, title: 'بانكوك الثقافية', desc: 'القصر الكبير ووات بو.' },
        { day: 3, title: 'بوكيت', desc: 'طيران داخلي وشاطئ باتونغ.' },
        { day: 4, title: 'جزر Phi Phi', desc: 'رحلة بحرية يوم كامل.' },
        { day: 5, title: 'بوكيت', desc: 'رياضات مائية ويوم حر.' },
        { day: 6, title: 'شواطئ الجنوب', desc: 'كاياكينج وغروب الشمس.' },
        { day: 7, title: 'سوق ليلي', desc: 'تسوق وعشاء بحري.' },
        { day: 8, title: 'سبا واسترخاء', desc: 'يوم سبا ومساج.' },
        { day: 9, title: 'العودة بانكوك', desc: 'تسوق سوق تشاتوتشاك.' },
        { day: 10, title: 'المغادرة', desc: 'نقل المطار.' }
      ],
      en: [
        { day: 1, title: 'Bangkok', desc: 'Arrival & canal tour.' },
        { day: 2, title: 'Cultural Bangkok', desc: 'Grand Palace & Wat Pho.' },
        { day: 3, title: 'Phuket', desc: 'Domestic flight & Patong beach.' },
        { day: 4, title: 'Phi Phi Islands', desc: 'Full-day island cruise.' },
        { day: 5, title: 'Phuket', desc: 'Water sports & free day.' },
        { day: 6, title: 'Southern Beaches', desc: 'Kayaking & sunset.' },
        { day: 7, title: 'Night Market', desc: 'Shopping & seafood dinner.' },
        { day: 8, title: 'Spa Day', desc: 'Spa & massage relaxation.' },
        { day: 9, title: 'Return Bangkok', desc: 'Chatuchak market shopping.' },
        { day: 10, title: 'Departure', desc: 'Airport transfer.' }
      ]
    },
    includes: {
      ar: ['طيران', 'فنادق 4 نجوم', 'إفطار', 'جولة Phi Phi', 'نقل', 'مرشد'],
      en: ['Flights', '4-star hotels', 'Breakfast', 'Phi Phi tour', 'Transfers', 'Guide']
    },
    excludes: {
      ar: ['تأشيرة', 'عشاء'],
      en: ['Visa', 'Dinner']
    },
    hotel: { ar: '4 نجوم', en: '4-Star Hotels' },
    flight: { ar: 'اقتصادي', en: 'Economy' },
    bestTime: { ar: 'نوفمبر – فبراير', en: 'November – February' },
    groupSize: '2–22'
  },

  london: {
    id: 'london',
    type: 'destination',
    bookingDest: 'london',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80',
      'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=800&q=80',
      'https://images.unsplash.com/photo-1520986606214-8c456cfac468?w=800&q=80'
    ],
    price: 1399,
    duration: 6,
    rating: 4.8,
    name: { ar: 'لندن', en: 'London' },
    subtitle: { ar: 'عاصمة الثقافة والتاريخ', en: 'Capital of Culture & History' },
    overview: {
      ar: 'جولة بريطانية شاملة: قصر باكنغهام، عين لندن، متحف التاريخ الطبيعي، ووارنر براذرز ستوديو.',
      en: 'Complete UK tour: Buckingham Palace, London Eye, Natural History Museum & Warner Bros Studio.'
    },
    highlights: {
      ar: ['تغيير الحرس', 'عين لندن', 'متحف التاريخ', 'ستوديو هاري بوتر'],
      en: ['Changing of the Guard', 'London Eye', 'History Museum', 'Harry Potter Studio']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'الوصول', desc: 'نقل الفندق وجولة وستمنستر.' },
        { day: 2, title: 'لندن الملكية', desc: 'باكنغهام وقصر وستمنستر.' },
        { day: 3, title: 'المتاحف', desc: 'التاريخ الطبيعي والعلوم.' },
        { day: 4, title: 'هاي بارك', desc: 'هاي بارك وشوبينغ أكسفورد.' },
        { day: 5, title: 'ستوديو هاري بوتر', desc: 'جولة يوم كامل في الاستوديو.' },
        { day: 6, title: 'المغادرة', desc: 'تسوق حر ونقل المطار.' }
      ],
      en: [
        { day: 1, title: 'Arrival', desc: 'Hotel transfer & Westminster tour.' },
        { day: 2, title: 'Royal London', desc: 'Buckingham & Westminster Abbey.' },
        { day: 3, title: 'Museums', desc: 'Natural History & Science Museum.' },
        { day: 4, title: 'Hyde Park', desc: 'Hyde Park & Oxford Street shopping.' },
        { day: 5, title: 'Harry Potter Studio', desc: 'Full-day Warner Bros studio tour.' },
        { day: 6, title: 'Departure', desc: 'Free shopping & airport transfer.' }
      ]
    },
    includes: {
      ar: ['طيران', 'فندق 4 نجوم', 'إفطار', 'عين لندن', 'ستوديو', 'أوستركارد'],
      en: ['Flights', '4-star hotel', 'Breakfast', 'London Eye', 'Studio tour', 'Oyster card']
    },
    excludes: {
      ar: ['تأشيرة UK', 'غداء وعشاء'],
      en: ['UK visa', 'Lunch & dinner']
    },
    hotel: { ar: '4 نجوم مركز لندن', en: '4-Star Central London' },
    flight: { ar: 'اقتصادي', en: 'Economy' },
    bestTime: { ar: 'مايو – سبتمبر', en: 'May – September' },
    groupSize: '2–18'
  },

  honeymoon: {
    id: 'honeymoon',
    type: 'package',
    bookingDest: 'maldives',
    image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd4a70?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1529333166437-7750a6dd4a70?w=800&q=80',
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80'
    ],
    price: 3499,
    duration: 10,
    rating: 5.0,
    name: { ar: 'باقة شهر العسل', en: 'Honeymoon Package' },
    subtitle: { ar: 'رحلة رومانسية فاخرة', en: 'Luxury Romantic Escape' },
    overview: {
      ar: 'باقة شهر عسل حصرية: فيلا مائية، عشاء خاص، سبا للزوجين، وتصوير احترافي.',
      en: 'Exclusive honeymoon: overwater villa, private dinner, couples spa & professional photoshoot.'
    },
    highlights: {
      ar: ['فيلا مائية خاصة', 'عشاء شموع', 'سبا للزوجين', 'تصوير احترافي'],
      en: ['Private overwater villa', 'Candlelit dinner', 'Couples spa', 'Professional photoshoot']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'وصول استوائي', desc: 'ترحيب VIP ومسار وردي.' },
        { day: 2, title: 'استرخاء', desc: 'يوم شاطئ ومساج.' },
        { day: 3, title: 'غروب رومانسي', desc: 'رحلة قارب وعشاء خاص.' }
      ],
      en: [
        { day: 1, title: 'Tropical Arrival', desc: 'VIP welcome & rose petal path.' },
        { day: 2, title: 'Relaxation', desc: 'Beach day & massage.' },
        { day: 3, title: 'Romantic Sunset', desc: 'Boat trip & private dinner.' }
      ]
    },
    includes: {
      ar: ['طيران درجة رجال أعمال', 'فيلا مائية', 'إقامة كاملة', 'سبا', 'تصوير', 'نقل VIP'],
      en: ['Business class flights', 'Overwater villa', 'All-inclusive', 'Spa', 'Photoshoot', 'VIP transfer']
    },
    excludes: {
      ar: ['تسوق شخصي', 'تأشيرة'],
      en: ['Personal shopping', 'Visa']
    },
    hotel: { ar: 'منتجع 5 نجوم', en: '5-Star Resort' },
    flight: { ar: 'درجة رجال أعمال', en: 'Business Class' },
    bestTime: { ar: 'على مدار السنة', en: 'Year-round' },
    groupSize: '2'
  },

  family: {
    id: 'family',
    type: 'package',
    bookingDest: 'dubai',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&q=80',
    gallery: ['https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80'],
    price: 1899,
    duration: 7,
    rating: 4.8,
    name: { ar: 'باقة العائلة', en: 'Family Package' },
    subtitle: { ar: 'متعة للصغار والكبار', en: 'Fun for All Ages' },
    overview: {
      ar: 'باقة عائلية في دبي: مدن الملاهي، حديقة حيوانات، سفاري، وغرف عائلية واسعة.',
      en: 'Dubai family package: theme parks, zoo, safari & spacious family rooms.'
    },
    highlights: {
      ar: ['تذاكر مدن الملاهي', 'غرف عائلية', 'سفاري', 'حديقة مائية'],
      en: ['Theme park tickets', 'Family rooms', 'Safari', 'Water park']
    },
    itinerary: {
      ar: [
        { day: 1, title: 'الوصول', desc: 'استقبال عائلي وتركيب الفندق.' },
        { day: 2, title: 'مدينة ملاهي', desc: 'يوم كامل في المنتزه.' }
      ],
      en: [
        { day: 1, title: 'Arrival', desc: 'Family welcome & hotel check-in.' },
        { day: 2, title: 'Theme Park', desc: 'Full day at the park.' }
      ]
    },
    includes: {
      ar: ['طيران', 'فندق 4 نجوم', 'إفطار', 'تذاكر ملاهي', 'سفاري', 'نقل'],
      en: ['Flights', '4-star hotel', 'Breakfast', 'Park tickets', 'Safari', 'Transfers']
    },
    excludes: {
      ar: ['وجبات إضافية'],
      en: ['Extra meals']
    },
    hotel: { ar: '4 نجوم عائلي', en: '4-Star Family Hotel' },
    flight: { ar: 'اقتصادي', en: 'Economy' },
    bestTime: { ar: 'أكتوبر – أبريل', en: 'October – April' },
    groupSize: '3–8'
  },

  adventure: {
    id: 'adventure',
    type: 'package',
    bookingDest: 'thailand',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80',
    gallery: ['https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80'],
    price: 2299,
    duration: 14,
    rating: 4.9,
    name: { ar: 'باقة المغامرة', en: 'Adventure Package' },
    subtitle: { ar: 'لعشاق الإثارة', en: 'For Thrill Seekers' },
    overview: {
      ar: 'مغامرة 14 يوم: تسلق، رحلات بحرية، غابات، وركوب دراجات جبلية.',
      en: '14-day adventure: climbing, sea trips, jungle treks & mountain biking.'
    },
    highlights: {
      ar: ['تسلق صخور', 'غطس عميق', 'تخييم', 'دراجات جبلية'],
      en: ['Rock climbing', 'Deep diving', 'Camping', 'Mountain biking']
    },
    itinerary: {
      ar: [{ day: 1, title: 'بداية المغامرة', desc: 'إحاطة أمنية وتجهيز المعدات.' }],
      en: [{ day: 1, title: 'Adventure Begins', desc: 'Safety briefing & gear setup.' }]
    },
    includes: {
      ar: ['معدات', 'مرشد محترف', 'إقامة', 'نقل', 'تأمين'],
      en: ['Equipment', 'Pro guide', 'Accommodation', 'Transfers', 'Insurance']
    },
    excludes: {
      ar: ['طيران دولي'],
      en: ['International flights']
    },
    hotel: { ar: 'نزل ومخيمات', en: 'Lodges & Camps' },
    flight: { ar: 'اقتصادي', en: 'Economy' },
    bestTime: { ar: 'نوفمبر – مارس', en: 'November – March' },
    groupSize: '4–12'
  },

  luxury: {
    id: 'luxury',
    type: 'package',
    bookingDest: 'paris',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80',
    gallery: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80'],
    price: 8999,
    duration: 12,
    rating: 5.0,
    name: { ar: 'باقة الفخامة', en: 'Luxury Package' },
    subtitle: { ar: 'تجربة VIP لا مثيل لها', en: 'Unmatched VIP Experience' },
    overview: {
      ar: 'أرقى باقة: طيران خاص أو أولى، فنادق قصور، طهاة خاصون، ومرافق شخصي.',
      en: 'Ultimate package: private/first class flights, palace hotels, private chefs & personal concierge.'
    },
    highlights: {
      ar: ['طيران أولى', 'فندق قصر', 'ليموزين', 'كونسيرج 24/7'],
      en: ['First class flight', 'Palace hotel', 'Limousine', '24/7 concierge']
    },
    itinerary: {
      ar: [{ day: 1, title: 'VIP Arrival', desc: 'استقبال في الصالة الخاصة.' }],
      en: [{ day: 1, title: 'VIP Arrival', desc: 'Private lounge reception.' }]
    },
    includes: {
      ar: ['كل شيء فاخر', 'مرافق شخصي', 'حجوزات حصرية'],
      en: ['All luxury inclusions', 'Personal attendant', 'Exclusive reservations']
    },
    excludes: {
      ar: ['لا شيء أساسي'],
      en: ['Nothing essential excluded']
    },
    hotel: { ar: '7 نجوم / قصر', en: '7-Star / Palace' },
    flight: { ar: 'درجة أولى', en: 'First Class' },
    bestTime: { ar: 'على مدار السنة', en: 'Year-round' },
    groupSize: '1–6'
  }
};

/** Get trip by URL id param */
function getTripById(id) {
  return TRIPS_DATA[id] || null;
}

/** مزامنة الصور المحلية assets/images/ */
function syncTripImagesFromConfig() {
  const base = 'assets/images/';
  const galleryExtras = {
    turkey: ['turkey.jpg', 'turkey.jpg', 'travel.jpg'],
    dubai: ['dubai.jpg', 'dubai.jpg', 'travel.jpg'],
    paris: ['paris.jpg', 'paris.jpg', 'travel.jpg'],
    maldives: ['maldives.jpg', 'maldives.jpg', 'beach.jpg'],
    italy: ['italy.jpg', 'italy.jpg', 'travel.jpg'],
    saudi: ['saudi.jpg', 'saudi.jpg', 'travel.jpg'],
    thailand: ['thailand.jpg', 'thailand.jpg', 'beach.jpg'],
    london: ['london.jpg', 'london.jpg', 'travel.jpg'],
    honeymoon: ['honeymoon.jpg', 'maldives.jpg', 'beach.jpg'],
    family: ['family.jpg', 'dubai.jpg', 'travel.jpg'],
    adventure: ['adventure.jpg', 'thailand.jpg', 'mountain.jpg'],
    luxury: ['luxury.jpg', 'paris.jpg', 'travel.jpg']
  };

  Object.entries(TRIPS_DATA).forEach(([id, trip]) => {
    const mainFile = base + id + '.jpg';
    trip.image = mainFile;
    trip.gallery = (galleryExtras[id] || [id + '.jpg', 'travel.jpg', 'beach.jpg']).map((f) => base + f);
  });
}

syncTripImagesFromConfig();
