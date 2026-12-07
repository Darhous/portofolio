import { siteConfig } from "../config/site";

export type Locale = "en" | "ar";

export type Localized<T = string> = Record<Locale, T>;

export const profile = {
  name: "Ahmed Darhous",
  location: {
    en: "Cairo, Egypt",
    ar: "القاهرة، مصر",
  },
  headline: {
    en: "Officer, Legal Professional, and MBA Candidate — Software and AI Systems Builder.",
    ar: "ضابط، قانوني، ومرشح ماجستير إدارة أعمال — باني أنظمة برمجية وذكاء اصطناعي.",
  },
  positioning: {
    en: "Officer. Legal professional. MBA candidate. Software and AI systems builder.",
    ar: "ضابط. قانوني. مرشح ماجستير إدارة أعمال. باني أنظمة برمجية وذكاء اصطناعي.",
  },
  coreStatement: {
    en: "I combine operational discipline, legal analysis, strategic thinking, and technical execution to build secure, practical digital systems.",
    ar: "أجمع بين الانضباط التشغيلي والتحليل القانوني والتفكير الاستراتيجي والتنفيذ التقني لبناء أنظمة رقمية آمنة وعملية.",
  },
  systemsStatement: {
    en: "Ahmed treats every product as an operational system, not just a software interface — one that has to hold up under real constraints: security, accountability, maintainability, and the specific problem it exists to solve.",
    ar: "يتعامل أحمد مع كل منتج كنظام تشغيلي، لا مجرد واجهة برمجية — نظام يجب أن يتحمل القيود الحقيقية: الأمان، والمساءلة، وقابلية الصيانة، والمشكلة الفعلية التي وُجد من أجلها.",
  },
  identityDimensions: [
    { en: "Officer", ar: "ضابط" },
    { en: "Investigator", ar: "محقق" },
    { en: "Strategist", ar: "استراتيجي" },
    { en: "Builder", ar: "بانٍ" },
  ] as Localized<string>[],
  summary: {
    en: "Ahmed Darhous runs two careers in parallel. As a Ministry of Interior officer, he has spent 8+ years commanding field deployments, leading criminal investigations, and coordinating crisis response — a record he is now sharpening with an MBA in progress at The American University in Cairo. Off duty, entirely self-taught, he has designed and shipped forty-plus software projects: AI-assisted legal research tools, automation platforms, learning systems, and applied security engineering — built with the same discipline that runs a field operation. He is not just an officer. He is an officer who builds.",
    ar: "يدير أحمد درهوس مسارين في آنٍ واحد. فعلى الصعيد الرسمي، هو ضابط بوزارة الداخلية بخبرة تتجاوز 8 سنوات في قيادة الانتشار الميداني وإدارة التحقيقات الجنائية وتنسيق الاستجابة للأزمات، يصقلها الآن بدراسة ماجستير إدارة الأعمال بالجامعة الأمريكية بالقاهرة. وفي وقته الخاص، وبمجهود ذاتي بالكامل، صمّم وأطلق أكثر من أربعين مشروعًا برمجيًا: أدوات بحث قانوني مدعومة بالذكاء الاصطناعي، ومنصات أتمتة، وأنظمة تعليمية، وتطبيقات هندسة أمنية — بنفس الانضباط الذي يدير به عملية ميدانية. فهو ليس مجرد ضابط، بل ضابط مبدع يبني.",
  },
  cta: {
    primary: {
      en: "Explore the Flagship Work",
      ar: "استعرض الأعمال الرئيسية",
    },
    secondary: {
      en: "Download CV",
      ar: "تحميل السيرة الذاتية",
    },
    contact: {
      en: "Get in Touch",
      ar: "تواصل معي",
    },
  },
  contacts: siteConfig.contact,
} as const;

export const experience = [
  {
    role: {
      en: "Senior Liaison & External Relations Officer",
      ar: "ضابط أول اتصال وعلاقات خارجية",
    },
    organization: {
      en: "Ministry of Interior",
      ar: "وزارة الداخلية",
    },
    period: {
      en: "July 2025 - Present",
      ar: "يوليو 2025 - حتى الآن",
    },
    highlights: {
      en: [
        "Primary focal point for strategic coordination between the Ministry and external governmental and non-governmental entities.",
        "Managed personnel affairs, ensuring seamless communication on staff requirements, administrative compliance, and resource planning.",
        "Facilitated cross-functional cooperation to streamline administrative processes and resolve inter-departmental challenges.",
      ],
      ar: [
        "نقطة الاتصال الرئيسية للتنسيق الاستراتيجي بين الوزارة والجهات الحكومية وغير الحكومية الخارجية.",
        "إدارة شؤون الأفراد وضمان تواصل سلس حول احتياجات الموظفين والامتثال الإداري وتخطيط الموارد.",
        "تسهيل التعاون بين الإدارات لتبسيط العمليات الإدارية وحل التحديات المشتركة بين الأقسام.",
      ],
    },
  },
  {
    role: {
      en: "Operations & Deployment Coordinator",
      ar: "منسق العمليات والانتشار",
    },
    organization: {
      en: "Ministry of Interior",
      ar: "وزارة الداخلية",
    },
    period: {
      en: "2023 - July 2025",
      ar: "2023 - يوليو 2025",
    },
    highlights: {
      en: [
        "Directed daily operational plans and managed deployment rosters for officers across multiple sectors.",
        "Coordinated field operations, ensuring readiness for mission-critical tasks and routine patrols.",
        "Monitored operational performance with data-driven insights to improve response times and efficiency.",
      ],
      ar: [
        "توجيه الخطط التشغيلية اليومية وإدارة جداول انتشار الضباط عبر قطاعات متعددة.",
        "تنسيق العمليات الميدانية لضمان الجاهزية للمهام الحرجة والدوريات الروتينية.",
        "متابعة الأداء التشغيلي عبر رؤى مبنية على البيانات لتحسين أوقات الاستجابة والكفاءة.",
      ],
    },
  },
  {
    role: {
      en: "Criminal Investigation Officer",
      ar: "ضابط تحقيق جنائي",
    },
    organization: {
      en: "Ministry of Interior",
      ar: "وزارة الداخلية",
    },
    period: {
      en: "2018 - 2023",
      ar: "2018 - 2023",
    },
    highlights: {
      en: [
        "Conducted high-level investigations, gathering intelligence and evidence for legal proceedings and risk assessments.",
        "Managed crisis situations and high-stress field operations focused on public safety and asset protection.",
        "Prepared detailed technical and legal reports on security incidents, crime trends, and mitigation strategies.",
      ],
      ar: [
        "إجراء تحقيقات رفيعة المستوى وجمع المعلومات والأدلة للإجراءات القانونية وتقييمات المخاطر.",
        "إدارة الأزمات والعمليات الميدانية عالية الضغط بتركيز على السلامة العامة وحماية الأصول.",
        "إعداد تقارير فنية وقانونية مفصلة حول الحوادث الأمنية واتجاهات الجريمة واستراتيجيات التخفيف.",
      ],
    },
  },
] as const;

export const education = [
  {
    school: "Police Academy",
    credential: {
      en: "Bachelor of Law & Police Sciences",
      ar: "ليسانس الحقوق وعلوم الشرطة",
    },
    period: "2015",
  },
  {
    school: "L'Institut français d'Égypte",
    credential: {
      en: "Diploma in French Administrative Law (French Cultural Center Mission, Cairo)",
      ar: "دبلوم القانون الإداري الفرنسي (بعثة المركز الثقافي الفرنسي بالقاهرة)",
    },
    period: "2016",
  },
  {
    school: "Banha University",
    credential: {
      en: "Diploma in Public Law",
      ar: "دبلوم القانون العام",
    },
    period: "2023",
  },
  {
    school: "The American University in Cairo (AUC)",
    credential: {
      en: "Master of Business Administration (MBA) - Strategic Management & Business Operations",
      ar: "ماجستير إدارة الأعمال (MBA) - التركيز: الإدارة الاستراتيجية وعمليات الأعمال",
    },
    period: "2024 - Present (Expected 2027)",
  },
  {
    school: "South Valley University",
    credential: {
      en: "Diploma in Private Law",
      ar: "دبلوم القانون الخاص",
    },
    period: "2026",
  },
  {
    school: "South Valley University",
    credential: {
      en: "Master of Public Law (Thesis: The Use of Cryptocurrencies in Financing Terrorism Crimes)",
      ar: "ماجستير في القانون العام (رسالة: استخدام العملات المشفرة في تمويل جرائم الإرهاب)",
    },
    period: "2026",
  },
  {
    school: "South Valley University",
    credential: {
      en: "Diploma in Public Law, Grade: Excellent (Thesis: Employing Artificial Intelligence Applications in Combating Crime — A Public Law Study)",
      ar: "دبلوم القانون العام بتقدير امتياز (رسالة: توظيف تطبيقات الذكاء الاصطناعي في مكافحة الجرائم — دراسة في ضوء القانون العام)",
    },
    period: "2026",
  },
] as const;

export type CertificationGroup = {
  category: Localized<string>;
  items: Localized<string>[];
};

export const certificationGroups: CertificationGroup[] = [
  {
    category: { en: "Health, Safety & Environment", ar: "الصحة والسلامة والبيئة" },
    items: [
      {
        en: "NEBOSH International General Certificate (IGC), 2023",
        ar: "شهادة NEBOSH الدولية العامة (IGC)، 2023",
      },
      { en: "First Aid Certification, Police Academy, 2024", ar: "شهادة الإسعافات الأولية، أكاديمية الشرطة، 2024" },
      {
        en: "Firefighting & Civil Protection, Police Academy, 2016",
        ar: "مكافحة الحرائق والحماية المدنية، أكاديمية الشرطة، 2016",
      },
    ],
  },
  {
    category: { en: "Management & Operations", ar: "الإدارة والعمليات" },
    items: [
      {
        en: "Crisis & Disaster Management Workshop, AUC, 2025",
        ar: "ورشة إدارة الأزمات والكوارث، الجامعة الأمريكية بالقاهرة، 2025",
      },
      {
        en: "Logistics & Supply Chain Management, Police Academy, 2025",
        ar: "إدارة اللوجستيات وسلسلة الإمداد، أكاديمية الشرطة، 2025",
      },
      {
        en: "Human Resources Management (HRM), Police Academy, 2024",
        ar: "إدارة الموارد البشرية، أكاديمية الشرطة، 2024",
      },
      { en: "Crisis & Disaster Management, Police Academy, 2024", ar: "إدارة الأزمات والكوارث، أكاديمية الشرطة، 2024" },
      {
        en: "Behavioral Skills & Stress Management, Police Academy, 2024",
        ar: "المهارات السلوكية وإدارة الضغوط، أكاديمية الشرطة، 2024",
      },
    ],
  },
  {
    category: { en: "Specialized Security Training", ar: "تدريب أمني متخصص" },
    items: [
      {
        en: "Criminal Investigation Techniques, General Security Institute, 2018",
        ar: "تقنيات التحقيق الجنائي، معهد الأمن العام، 2018",
      },
    ],
  },
];

export const languages = [
  { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "لغة أم" } },
  {
    name: { en: "English", ar: "الإنجليزية" },
    level: { en: "Advanced (C1) - AUC & Armed Forces Language Institute", ar: "متقدم (C1) - الجامعة الأمريكية ومعهد لغات القوات المسلحة" },
  },
  { name: { en: "French", ar: "الفرنسية" }, level: { en: "Intermediate - Institut Français d'Égypte", ar: "متوسط - المعهد الفرنسي بمصر" } },
] as const;

export type CompetencyGroup = {
  title: Localized<string>;
  items: string[];
};

export const competencyGroups: CompetencyGroup[] = [
  {
    title: { en: "Operational Management", ar: "الإدارة التشغيلية" },
    items: ["Logistics Planning", "Fleet Management", "Resource Allocation"],
  },
  {
    title: { en: "Risk & Safety", ar: "المخاطر والسلامة" },
    items: ["Crisis Management", "Risk Assessment", "Incident Command", "Emergency Response"],
  },
  {
    title: { en: "Administration", ar: "الإدارة" },
    items: ["HR Management", "Stakeholder Relations", "Regulatory Compliance", "Legal Reporting"],
  },
  {
    title: { en: "Technical & Automation", ar: "التقنية والأتمتة" },
    items: [
      "Visual Basic (VB)",
      "HTML",
      "Java",
      "Operating Systems & Software Lifecycle",
      "Process Scripting",
      "Data Analysis",
    ],
  },
  {
    title: { en: "Leadership", ar: "القيادة" },
    items: ["Problem-Solving", "Negotiation", "Time Management", "Adaptability"],
  },
];
