export const companyData = {
  name: "هتاف العقارية",
  nameEn: "Hettaf Real Estate",
  tagline: "صروحٌ ترتقي بالحياة.. واستثمارات تصنع الغد",
  subtagline: "نبتكر مجتمعات سكنية وتجارية فاخرة تجمع بين روعة العمارة وجودة الحياة واستدامة العوائد الاستثمارية",
  license: "مرخص من الهيئة العامة للعقار (فال: 1234567890 - وافي)",
  address: "المملكة العربية السعودية، الرياض - طريق الملك فهد، برج هتاف للأعمال",

  stats: [
    { value: "4.8+", suffix: "مليار ريال", label: "حجم المحفظة الاستثمارية", icon: "TrendingUp" },
    { value: "3,400+", suffix: "وحدة عقارية", label: "وحدات سكنية وتجارية مطورة", icon: "Building2" },
    { value: "1.9M+", suffix: "م²", label: "مساحات تم تطويرها وتخطيطها", icon: "Layers" },
    { value: "98.7%", suffix: "", label: "نسبة رضا الملاك والمستثمرين", icon: "ShieldCheck" },
    { value: "100%", suffix: "", label: "التزام بمواعيد التسليم المعتمدة", icon: "Clock" }
  ],

  about: {
    vision: "أن نكون المطور العقاري الرائد في صياغة مجتمعات عصرية مستدامة تُعزز جودة الحياة وتخلق قيمة استثمارية ممتدة للأجيال.",
    mission: "تطوير بيئات عمرانية متكاملة بمعايير عالمية تجمع بين الفخامة المعمارية وحلول الاستدامة الذكية وشراكات الثقة مع عملائنا ومستثمرينا.",
    values: [
      {
        title: "الإتقان المعماري",
        desc: "نصمم كل مساحة بعناية فائقة لتكون تحفة معمارية تنبض بالجمال والراحة والوظيفة.",
        icon: "Compass"
      },
      {
        title: "الاستدامة والابتكار",
        desc: "تبني تقنيات البناء الأخضر والحلول الذكية التي تقلل استهلاك الطاقة وتوفر بيئة صحية.",
        icon: "Leaf"
      },
      {
        title: "الشفافية والالتزام",
        desc: "أعلى معايير الحوكمة والالتزام الدقيق بالجداول الزمنية وضمانات البناء الممتدة لسنوات.",
        icon: "Award"
      },
      {
        title: "تعظيم العائد الاستثماري",
        desc: "اختيار استراتيجي للمواقع الواعدة بالنمو لتأمين أعلى عوائد تأجيرية ورأسمالية للمستثمرين.",
        icon: "BadgePercent"
      }
    ]
  },

  projects: [
    {
      id: "hettaf-residence-malqa",
      title: "هتاف ريزيدنس (الملقا)",
      titleEn: "Hettaf Residence Al-Malqa",
      category: "residential",
      categoryLabel: "سكني فاخر",
      status: "under_construction",
      statusLabel: "قيد الإنشاء - متاح للبيع",
      completionRate: 75,
      location: "شمال الرياض - حي الملقا",
      startingPrice: "1,850,000",
      unitsCount: "68 شقة وبنتهاوس فاخر",
      areaRange: "145 م² - 320 م²",
      deliveryYear: "الربع الرابع 2026",
      featured: true,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
      ],
      description: "تحفة معمارية في قلب أرقى أحياء شمال الرياض، تقدم مفهوماً جديداً للشقق الذكية متكاملة الخدمات مع نوادٍ صحية ومسابح خاصة وإطلالات بانورامية.",
      features: ["أنظمة المنزل الذكي بالكامل", "تكييف مخفي موفر للطاقة", "مواقف خاصة وسفلية مع شواحن EV", "لاونج خاص بالملاك ونادي رياضي", "ضمانات إنشائية حتى 10 سنوات"]
    },
    {
      id: "hettaf-villas-hittin",
      title: "قصور وفلل السمو (حطين)",
      titleEn: "Al-Sumou Villas Hittin",
      category: "villas",
      categoryLabel: "فلل وقصور",
      status: "ready",
      statusLabel: "جاهز للتسليم الفوري",
      completionRate: 100,
      location: "شمال الرياض - حي حطين النموذجي",
      startingPrice: "4,900,000",
      unitsCount: "24 فيلا مستقلة",
      areaRange: "450 م² - 650 م²",
      deliveryYear: "جاهز للتسليم",
      featured: true,
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
      ],
      description: "فلل مستقلة ذات طابع معماري سلماني معاصر، تدمج بين الأصالة النجدية وقمة الرفاهية العالمية مع مسابح ومصاعد خاصة وتراسات خارجية رحبة.",
      features: ["مسبح وحديقة داخلية خاصة", "مصعد إيطالي مجهز بالكامل", "مجلس ضيافة مستقل بمدخل خاص", "غرفة سينما وقبو ترفيهي", "تشطيبات رخامية إيطالية نخب أول"]
    },
    {
      id: "hettaf-financial-tower",
      title: "برج هتاف للأعمال (طريق الملك فهد)",
      titleEn: "Hettaf Business Tower",
      category: "commercial",
      categoryLabel: "أبراج وتجاري",
      status: "under_construction",
      statusLabel: "قيد الإنشاء - حجز استثماري",
      completionRate: 50,
      location: "الرياض - محور طريق الملك فهد",
      startingPrice: "3,200,000",
      unitsCount: "110 مكاتب ومعارض تجارية",
      areaRange: "110 م² - 1,200 م²",
      deliveryYear: "منتصف 2027",
      featured: true,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
      ],
      description: "وجهة الأعمال الرائدة بتصميم زجاجي أيقوني وشهادة LEED الذهبية للمباني الخضراء، مكاتب بمساحات مفتوحة تناسب مقرات الشركات الإقليمية.",
      features: ["شهادة LEED الذهبية للاستدامة", "أنظمة اتصال وألياف ضوئية فائقة", "12 مصعد ذكي فائق السرعة", "قاعات مؤتمرات ومركز أعمال VIP", "عائد استثماري مستهدف يفوق 9.5%"]
    },
    {
      id: "hettaf-oasis-narjis",
      title: "واحة هتاف السكنية (النرجس)",
      titleEn: "Hettaf Oasis Al-Narjis",
      category: "residential",
      categoryLabel: "مجتمع سكني متكامل",
      status: "under_construction",
      statusLabel: "مرحلة الطرح الأولي",
      completionRate: 35,
      location: "شمال الرياض - حي النرجس (مخطط القمة)",
      startingPrice: "1,250,000",
      unitsCount: "180 تاون هاوس وشقة عائلية",
      areaRange: "160 م² - 280 م²",
      deliveryYear: "الربع الأول 2027",
      featured: false,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
      ],
      description: "مجتمع مسوّر مخصص للعائلات، يضم ممرات مشاة خضراء ومناطق ألعاب آمنة ومسجداً ومحلات تجارية لخدمة السكان.",
      features: ["مجتمع مسوّر بنظام حراسة 24/7", "حدائق ومسارات مشي ودراجات", "حضانة أطفال وسوبرماركت مجتمعي", "تصاميم مرنة قابلة للتعديل", "حلول تمويل ميسرة مع كبرى البنوك"]
    },
    {
      id: "hettaf-diriyah-heritage",
      title: "نُزل هتاف (بوابة الدرعية)",
      titleEn: "Hettaf Diriyah Heritage Living",
      category: "villas",
      categoryLabel: "فاخر - طراز تراثي",
      status: "under_construction",
      statusLabel: "مخصص للنخبة",
      completionRate: 40,
      location: "الدرعية التاريخية - الرياض",
      startingPrice: "6,500,000",
      unitsCount: "18 قصر وفيلا حصرية",
      areaRange: "500 م² - 900 م²",
      deliveryYear: "الربع الثاني 2027",
      featured: true,
      image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-16005852220-90363fe7e115?auto=format&fit=crop&w=1200&q=80"
      ],
      description: "مستوحى من روح الدرعية العريقة مع أرقى مفاهيم الضيافة السكنية الخاصة، إطلالات ساحرة على وادي حنيفة وحدائق الطراز الطيني المطور.",
      features: ["إطلالة مباشرة على أفق الدرعية", "خصوصية تامة وحدائق غنّاء", "خدمات كونسيرج وصيانة فندقية", "تصاميم تحافظ على الهوية المعمارية"]
    }
  ],

  interactiveModels: [
    {
      id: "villa-elite",
      name: "فيلا النخبة (Model A)",
      type: "فيلا مستقلة طابقين + روف",
      area: "480 م²",
      bedrooms: "5 غرف نوم ماستر",
      bathrooms: "7 دورات مياه",
      price: "4,900,000 ريال",
      status: "متاح",
      planSvg: "villa-a",
      highlights: ["مجلس ضيوف 9×6م", "مسبح خارجي 8×4م", "مصعد بانورامي", "روف مجهز بباربيكيو", "جناح خادمة وغسيل"]
    },
    {
      id: "penthouse-sky",
      name: "بنتهاوس الأفق (Model B)",
      type: "بنتهاوس دورين مع تراس معلق",
      area: "310 م²",
      bedrooms: "4 غرف نوم ماستر",
      bathrooms: "5 دورات مياه",
      price: "2,450,000 ريال",
      status: "متاح (آخر وحدتين)",
      planSvg: "penthouse-b",
      highlights: ["إطلالة بانورامية 270 درجة", "تراس خارجي مع جاكوزي", "مطبخ مفتوح بنظام جزيرة", "مدخل مصعد خاص للشقة"]
    },
    {
      id: "townhouse-garden",
      name: "تاون هاوس الروضة (Model C)",
      type: "تاون هاوس أرضي بحديقة خاصة",
      area: "220 م²",
      bedrooms: "3 غرف نوم",
      bathrooms: "4 دورات مياه",
      price: "1,450,000 ريال",
      status: "محجوز بنسبة 90%",
      planSvg: "townhouse-c",
      highlights: ["حديقة خاصة 60 م²", "موقفين سيارة مظللة", "صالة معيشة مفتوحة", "مستودع وغرفة غسيل"]
    }
  ],

  lifestyleFeatures: [
    {
      title: "عمارة إنسانية مستدامة",
      desc: "توزيع مدروس لضوء الشمس والرياح الطبيعية يقلل استهلاك الطاقة ويخلق بيئة داخلية مفعمة بالحيوية.",
      icon: "Sun"
    },
    {
      title: "بنية تحتية ذكية IoT",
      desc: "تحكم كامل بالإضاءة والتكييف ودخول المبنى عبر الهاتف، مع محطات شحن للسيارات الكهربائية.",
      icon: "Cpu"
    },
    {
      title: "واحات خضراء ومسارات مشي",
      desc: "أكثر من 35% من مساحات مشاريعنا مخصصة للغطاء النباتي والمتنزهات ومسارات اللياقة البدنية.",
      icon: "Trees"
    },
    {
      title: "أمان متكامل على مدار الساعة",
      desc: "منظومة كاميرات ذكية ودوريات أمنية ونقاط وصول إلكترونية لضمان طمأنينة العائلة التامة.",
      icon: "ShieldAlert"
    }
  ],

  news: [
    {
      date: "14 فبراير 2026",
      tag: "صناديق استثمارية",
      title: "هتاف العقارية تؤسس صندوقاً استثمارياً بقيمة 1.5 مليار ريال لتطوير مجتمعات شمال الرياض",
      summary: "بالشراكة مع كبرى المؤسسات المالية المرخصة، الصندوق يستهدف تطوير أكثر من 600 وحدة سكنية وتجارية نموذجية."
    },
    {
      date: "28 يناير 2026",
      tag: "إنجازات",
      title: "اكتمال الأعمال الإنشائية في مشروع قصور السمو بحطين بنسبة 100% وبدء تسليم المفاتيح للملاك",
      summary: "التزاماً بالجداول الزمنية، احتفلت هتاف بتسليم الدفعة الأولى من الوحدات الفاخرة وسط إشادة واسعة بجودة التشطيبات."
    },
    {
      date: "10 يناير 2026",
      tag: "شراكات استراتيجية",
      title: "توقيع اتفاقية حلول تمويلية حصرية مع البنوك الرائدة لتقديم نسب مرابحة تنافسية لعملاء هتاف",
      summary: "الاتفاقية تتيح فترات سداد ميسرة وإجراءات موافقة فورية للراغبين بتملك وحداتهم السكنية والاستثمارية."
    }
  ]
};
