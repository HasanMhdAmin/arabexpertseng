export interface ServicePillar {
  id: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  iconName: string;
}

export interface NavLink {
  label: string;
  path: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'HOME', path: '/' },
  { label: 'PROJECTS', path: '/projects' },
  { label: 'TEAM', path: '/team' },
  { label: 'CONTACT US', path: '/contact-us' },
];

export const SITE_INFO = {
  nameEn: 'Al Khobara Al Arab Engineering Consultants',
  nameAr: 'الخبراء العرب للاستشارات الهندسية',
  shortName: 'AREX',
  taglineEn: 'Engineering Consultants',
  taglineAr: 'للاستشارات الهندسية',
  experienceYears: 36,
  address: {
    line1: 'Union Tower Office No. 303',
    landmark: 'Near Expo RAK and Commercial Chamber RAK',
    city: 'Ras Al Khaimah',
    country: 'United Arab Emirates',
  },
  phones: [
    { display: '+971 7 2431307', raw: '+97172431307', label: 'Office Telephone' },
    { display: '+971 50 4909620', raw: '+971504909620', label: 'Mobile / WhatsApp' },
  ],
  emails: [
    'info@arabexpertseng.com',
    'gm@arabexpertseng.com',
  ],
  website: 'www.arabexpertseng.com',
  coordinates: {
    lat: 25.7953,
    lng: 55.9678,
  },
};

export const SERVICES_SUMMARY = {
  arabicHeading: 'تصميم، اشراف، استشارات، ادارة المشاريع، تمثيل المالك، عمل دراسات الجدوى الاقتصادية، ديكور، لاند سكيب، مواقف السيارات الاتوماتيكي',
  englishHeading: 'Design, Supervision, Projects Management, Owner Representative, Feasibility studies, Interior Design, Landscaping, Automated Car Parking',
  arabicDetails: 'لكافة انواع المباني: فيلل، ملاحق، مساجد، مراكز صحية، فنادق، مراكز تجارية، شبرات صناعية دراسات صيانة المباني من التشققات والصدأ ومعالجة رشوحات المياه من الاسقف او الاقبية، والاضافات والاشراف على اصلاحها وتقويتها ترخيص مخططات حسب الواقع في البلدية والجهات الرسمية للمحلات والسكن وغيرها ...',
  englishDetails: 'For all building categories: Luxury Villas, Residential Annexes, Mosques, Healthcare Facilities, Hotels, Commercial Shopping Moles, and Industrial Sheds. Comprehensive structural diagnostic studies addressing cracks, corrosion, water ingress remediation from roofs or basements, building extensions, and supervisory remediation. Complete statutory permitting & as-built drawings approval across UAE municipalities and regulatory authorities.',
};

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'architecture-interior',
    titleEn: 'Architectural & Interior Design',
    titleAr: 'التصميم المعماري والديكور الداخلي',
    descriptionEn: 'Innovative villas, towers, and commercial concepts combining modern aesthetics with functional engineering.',
    descriptionAr: 'تصميم معماري وديكور داخلي متميز للفيلل والمباني التجارية والسكنية.',
    iconName: 'Compass',
  },
  {
    id: 'supervision-management',
    titleEn: 'Supervision & Project Management',
    titleAr: 'الإشراف الهندسي وإدارة المشاريع',
    descriptionEn: 'Strict on-site quality assurance, schedule tracking, contractor coordination, and structural compliance.',
    descriptionAr: 'إشراف ميداني دقيق وضمان جودة التنفيذ والالتزام بالمواصفات الهندسية.',
    iconName: 'Building2',
  },
  {
    id: 'feasibility-owner-rep',
    titleEn: 'Feasibility & Owner Representation',
    titleAr: 'دراسات الجدوى وتمثيل المالك',
    descriptionEn: 'Comprehensive cost-benefit analysis, value engineering, and safeguarding the owner’s commercial interests.',
    descriptionAr: 'دراسات جدوى اقتصادية متكاملة وتمثيل المالك أمام المقاولين والجهات الرسمية.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'structural-maintenance-permits',
    titleEn: 'Maintenance, Repairs & Permitting',
    titleAr: 'صيانة المباني وترخيص المخططات',
    descriptionEn: 'Specialized diagnosis of cracks, rust, water leakage, structural reinforcement, and municipality approvals.',
    descriptionAr: 'معالجة التشققات ورشوحات المياه وتقوية المنشآت وترخيص المخططات في البلديات.',
    iconName: 'Wrench',
  },
];

export const FOUNDER_DATA = {
  name: 'DR. NEBRAS SKOUTI',
  nameAr: 'د. نبراس السقوطي',
  credential: 'Ph.D. Civil Eng.',
  roleEn: 'Chairman & General Manager',
  roleAr: 'رئيس مجلس الإدارة والمدير العام',
  image: '/assets/images/nebras.png',
  summaryEn: 'Established in RAK, with big experience more than 36 years. 26 years of them in Dubai & Abu Dhabi – United Arab Emirates, more than 18 years of them with AREX mainly in Dubai.',
  summaryAr: 'تأسس في رأس الخيمة، مع خبرة تتجاوز 36 عاماً، منها 26 عاماً في دبي وأبوظبي، وأكثر من 18 عاماً مديراً عاماً في الخبراء العرب (AREX) دبي.',
  education: [
    { year: '1990', degree: 'Ph.D. in Civil Engineering', institution: 'MIIT (Moscow, Russia)' },
    { year: '1979', degree: 'Bachelor of Science in Civil Engineering', institution: 'Damascus University' },
  ],
  serviceRecord: [
    {
      period: 'May 2000 – Dec 2016 & 1995 – 1998',
      role: 'Manager (GM & Head of Projects Implementation Dept.)',
      company: 'Arab Experts Engineering Consultants (AREX) – Jaddaf, Dubai, UAE (Unlimited Consultant License)',
      description: 'Managed all projects executed by AREX across design, tendering, and construction supervision: residential and commercial towers, offices, hotels, healthcare clinics, luxury villas, industrial developments, mosques, automated car parking facilities, schools, and infrastructure maintenance.',
    },
    {
      period: '1998 – 2000',
      role: 'Consultant Engineer',
      company: 'International Engineering Center, Fujairah',
      description: 'Supervised major villa compounds and public maintenance projects.',
    },
    {
      period: '1993 – 1995',
      role: 'Project Engineer',
      company: 'T.K.B. Gulf, Abu Dhabi',
      description: 'Engineering consultancy and site execution management.',
    },
    {
      period: '1992 – 1993',
      role: 'Civil Consultant',
      company: 'Dalma Consultant, Dubai',
      description: 'Design analysis and site engineering.',
    },
    {
      period: '1991 – 1992',
      role: 'Site & Projects Manager',
      company: 'Al Adid Contractor Company, Abu Dhabi',
      description: 'Supervision and contractor execution.',
    },
    {
      period: '1990 – 1991',
      role: 'Structural Engineer',
      company: 'General Company of Railway Construction',
      description: 'Railway infrastructure engineering.',
    },
    {
      period: '1979 – 1984',
      role: 'Civil Engineer',
      company: 'Construction Works Company',
      description: 'Civil and structural engineering works, including bridge works in Damascus (President\'s Bridge and October Bridge).',
    },
    {
      period: 'Academic Experience',
      role: 'Part-Time Lecturer',
      company: 'Damascus University – Faculty of Civil Engineering',
      description: 'Lectured undergraduate students in civil and structural engineering topics.',
    },
  ],
  languages: [
    { name: 'Arabic', proficiency: 'Native / Mother tongue' },
    { name: 'English', proficiency: 'Professional Working Proficiency' },
    { name: 'Russian', proficiency: 'Fluent (Ph.D. Studies in Moscow)' },
  ],
};
