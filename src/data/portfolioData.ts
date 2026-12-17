export interface NavItem {
  id: string;
  index: string;
  label: string;
  subtitle: string;
}

export interface HeroMetric {
  value: string;
  numericTarget: number;
  suffix: string;
  decimals?: number;
  label: string;
  targetSection: string;
}

export interface SkillItem {
  title: string;
  description: string;
  proof: string;
}

export type ToolKey = 'python' | 'excel' | 'sheets' | 'powerbi' | 'looker' | 'tableau';

export type ProjectId = 'tracer-study-2025' | 'cafe-sales' | 'jakarta-house-price';

export interface ToolProjectLink {
  projectId: ProjectId;
  label: string;
}

export interface ToolItem {
  id: ToolKey;
  name: string;
  category: string;
  focus: string;
  highlights: string[];
  usedIn: string;
  primaryProjectId: ProjectId;
  linkedProjects: ToolProjectLink[];
  proficiency: number;
}

export type ProjectCategory = 'ALL' | 'BI & DASHBOARD' | 'EDA' | 'MACHINE LEARNING';

export interface ProjectOverviewBlock {
  number: string;
  label: string;
  text: string;
}

export interface ProjectCaseStudy {
  id: ProjectId;
  number: string;
  title: string;
  subtitle: string;
  tag: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  year: string;
  image: string;
  imageAlt: string;
  summary: string;
  overviewBlocks: ProjectOverviewBlock[];
  confidentialityNote?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  businessInsights: string[];
  businessRecommendations: string[];
  keyTakeaway: string;
}

export interface ExperienceRole {
  id: string;
  badge: string;
  period: string;
  role: string;
  organization: string;
  responsibilities: string[];
  image?: string;
  imageAlt?: string;
  imageCaptionLeft?: string;
  imageCaptionRight?: string;
  focusAreas?: string[];
}

export interface CertificateEntry {
  id: string;
  index: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  image: string;
  imageAlt: string;
  description?: string;
  url?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'cover', index: '01', label: 'COVER', subtitle: 'Introduction & Key Metrics' },
  { id: 'skills', index: '02', label: 'SKILLS', subtitle: 'Technical & Soft Skills' },
  { id: 'tools', index: '03', label: 'TOOLS & STACK', subtitle: 'Analytics & BI Technologies' },
  { id: 'about', index: '04', label: 'ABOUT ME', subtitle: 'Background & Philosophy' },
  { id: 'experience', index: '05', label: 'EXPERIENCE', subtitle: 'Leadership & Mentorship' },
  { id: 'projects', index: '06', label: 'PORTFOLIO', subtitle: 'Selected Case Studies' },
  { id: 'certificates', index: '07', label: 'CERTIFICATES', subtitle: 'Verified Credentials' },
  { id: 'contact', index: '08', label: 'CONTACT', subtitle: 'Connect & Collaborate' },
];

export const HERO_DATA = {
  brand: 'HAYYAN',
  greeting: "Hey, I'm Hayyan,",
  intro:
    'Exploring data, sharing knowledge, and growing together. Turning raw datasets into clear, actionable business insights.',
  portrait: '/images/profile.jpeg',
  portraitAlt: 'Portrait of Gemma Althaf Hayyan Naqi, Data & Analytics Specialist',
  metrics: [
    { value: '50K+', numericTarget: 50, suffix: 'K+', label: 'Records Analyzed', targetSection: 'projects' },
    { value: '3+', numericTarget: 3, suffix: '+', label: 'Featured Projects', targetSection: 'projects' },
    { value: '6+', numericTarget: 6, suffix: '+', label: 'Analytics Tools', targetSection: 'tools' },
  ] as HeroMetric[],
};

export const SKILLS_DATA: SkillItem[] = [
  {
    title: 'DATA ANALYSIS',
    description: 'Extracting sales patterns, housing price drivers, and statistical insights from raw datasets.',
    proof: '50K+ Cleaned Records',
  },
  {
    title: 'DATA VISUALIZATION',
    description: 'Designing clear, executive one-page dashboards with Power BI and Looker Studio.',
    proof: 'Power BI • Looker Studio',
  },
  {
    title: 'COMMUNICATION',
    description: 'Translating analytical findings into clear business recommendations for stakeholders.',
    proof: 'Pusat Karier Lead',
  },
  {
    title: 'KNOWLEDGE SHARING',
    description: 'Creating engaging learning environments to help others apply data analytics to real problems.',
    proof: 'HITLAB Data Mentor',
  },
];

export const MARQUEE_PHRASES = [
  'DATA ANALYSIS',
  'DATA VISUALIZATION',
  'DATA CLEANING',
  'MACHINE LEARNING',
  'LOOKER STUDIO',
  'POWER BI',
  'PYTHON',
];

export const TOOLS_DATA: ToolItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'ML & Regression',
    focus: 'Used for data cleaning, outlier filtering, feature importance analysis, and Random Forest house price prediction.',
    highlights: ['Outlier & Null Filtering', 'Random Forest Regressor', 'R² = 0.8531 Evaluation'],
    usedIn: 'Jakarta House Price Prediction',
    primaryProjectId: 'jakarta-house-price',
    linkedProjects: [
      { projectId: 'jakarta-house-price', label: 'Jakarta House Price Prediction' },
    ],
    proficiency: 90,
  },
  {
    id: 'excel',
    name: 'Microsoft Excel',
    category: 'Cleaning & Modeling',
    focus: 'Used across both Cafe Sales and Jakarta House Price datasets for structured cleaning, validation, and exploratory summaries.',
    highlights: ['Dataset Auditing & Cleaning', 'Sales Pivot Summaries', 'Property Data Prep'],
    usedIn: 'Cafe Sales Performance & Jakarta House Price Prediction',
    primaryProjectId: 'cafe-sales',
    linkedProjects: [
      { projectId: 'cafe-sales', label: 'Cafe Sales Performance' },
      { projectId: 'jakarta-house-price', label: 'Jakarta House Price Prediction' },
    ],
    proficiency: 95,
  },
  {
    id: 'sheets',
    name: 'Google Sheets',
    category: 'Alumni Data Pipeline',
    focus: 'Used to manage, validate, and coordinate 7,535 alumni tracer study records collaboratively for Pusat Karier.',
    highlights: ['7,535 Alumni Tracking', '5,040 Response Validation', 'Looker Studio Sync'],
    usedIn: 'Pusat Karier Tracer Study 2025',
    primaryProjectId: 'tracer-study-2025',
    linkedProjects: [
      { projectId: 'tracer-study-2025', label: 'Pusat Karier Tracer Study 2025' },
    ],
    proficiency: 94,
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    category: 'Sales BI Dashboard',
    focus: 'Used to build the one-page Coffee Sales Performance dashboard highlighting revenue trends, top products, and channel splits.',
    highlights: ['One-Page Executive View', 'Monthly Revenue Trend', 'Product & Channel KPIs'],
    usedIn: 'Cafe Sales Performance',
    primaryProjectId: 'cafe-sales',
    linkedProjects: [
      { projectId: 'cafe-sales', label: 'Cafe Sales Performance' },
    ],
    proficiency: 90,
  },
  {
    id: 'looker',
    name: 'Looker Studio',
    category: 'Institutional Dashboard',
    focus: 'Used to develop interactive Tracer Study dashboards presenting alumni career outcomes for UIN Syarif Hidayatullah Jakarta.',
    highlights: ['Interactive Alumni Outcomes', 'Executive Stakeholder View', 'Live Sheet Connection'],
    usedIn: 'Pusat Karier Tracer Study 2025',
    primaryProjectId: 'tracer-study-2025',
    linkedProjects: [
      { projectId: 'tracer-study-2025', label: 'Pusat Karier Tracer Study 2025' },
    ],
    proficiency: 95,
  },
  {
    id: 'tableau',
    name: 'Tableau',
    category: 'Visual Storytelling',
    focus: 'Used for exploratory visual analytics and crafting clean narrative charts to communicate distribution patterns.',
    highlights: ['Exploratory Charts', 'Calculated Fields', 'Visual Storytelling'],
    usedIn: 'Cafe Sales Performance',
    primaryProjectId: 'cafe-sales',
    linkedProjects: [
      { projectId: 'cafe-sales', label: 'Cafe Sales Performance' },
    ],
    proficiency: 84,
  },
];

export const ABOUT_DATA = {
  headlineLines: ['TURNING RAW DATA', 'INTO MEANINGFUL', 'INSIGHTS & DECISIONS'],
  image: '/images/about.jpeg',
  imageAlt: 'Gemma Althaf Hayyan Naqi speaking at Tracer Study UIN Syarif Hidayatullah Jakarta',
  imageCaption: 'GEMMA ALTHAF HAYYAN NAQI • UIN JAKARTA',
  leadParagraph:
    "Hallo! I'm Gemma Althaf Hayyan Naqi, an Information Systems student at UIN Syarif Hidayatullah Jakarta with a strong interest in Data Analytics and Data Management.",
  bodyParagraph:
    'Skilled in data processing, data cleaning, analysis, and visualization using tools such as Microsoft Excel, Python, Power BI, and Looker Studio. Passionate about exploring data-driven solutions, developing analytical thinking, and sharing knowledge with others. Committed to continuous learning and creating an engaging learning environment to help others understand data analytics concepts and apply them to real-world problems.',
};

export const EXPERIENCE_DATA = {
  sectionTitle: 'EXPERIENCE',
  meta: 'Leadership & Mentorship',
  roles: [
    {
      id: 'tracer-study-lead',
      badge: 'LEADERSHIP ROLE',
      period: '2026',
      role: 'DATA SPECIALIST TEAM LEAD',
      organization: 'Pusat Karier (UIN Syarif Hidayatullah Jakarta)',
      image: '/images/experience.jpeg',
      imageAlt: 'Data Specialist Team Lead at Pusat Karier UIN Syarif Hidayatullah Jakarta',
      imageCaptionLeft: 'PUSAT KARIER • ALUMNI DATA PIPELINE & LOOKER STUDIO',
      imageCaptionRight: 'UIN JAKARTA • 2026',
      responsibilities: [
        'Leading and coordinating the Data Specialist team.',
        'Managing, cleaning, and validating alumni data.',
        'Developing interactive dashboards using Looker Studio.',
        'Supporting data analysis and reporting for Tracer Study 2026.',
      ],
    },
    {
      id: 'hitlab-mentor',
      badge: 'MENTORSHIP ROLE',
      period: '2026',
      role: 'DATA ANALYST MENTOR',
      organization: 'HITLAB (UIN Syarif Hidayatullah Jakarta)',
      focusAreas: ['Excel & Spreadsheets', 'Python & EDA', 'Looker Studio', 'Knowledge Sharing'],
      responsibilities: [
        'Mentoring students on end-to-end data analytics workflows, from raw dataset cleaning to insight storytelling.',
        'Facilitating hands-on technical sessions covering Microsoft Excel, Python data processing, and Looker Studio dashboards.',
        'Reviewing mentee analytical projects and providing structured feedback on data validation, KPI framing, and visual clarity.',
        'Creating an engaging learning environment with real-world case studies to help others apply data analytics effectively.',
      ],
    },
  ] as ExperienceRole[],
};

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    id: 'tracer-study-2025',
    number: '01',
    title: 'PUSAT KARIER TRACER STUDY 2025',
    subtitle: 'ALUMNI DATA MANAGEMENT & INTERACTIVE DASHBOARD',
    tag: 'Institutional BI & Dashboard',
    category: 'BI & DASHBOARD',
    year: '2025',
    image: '/images/project-tracer.jpg',
    imageAlt: 'Pusat Karier UIN Syarif Hidayatullah Jakarta Tracer Study 2025 executive dashboard showcase',
    summary:
      'Managing 7,535 alumni records for Pusat Karier UIN Syarif Hidayatullah Jakarta (2025 cohort) to track post-graduation career outcomes via Google Sheets and Looker Studio.',
    overviewBlocks: [
      {
        number: '01',
        label: 'Project Overview',
        text: 'Managing and analyzing 2025 alumni tracer study records for Pusat Karier UIN Syarif Hidayatullah Jakarta to evaluate graduate career readiness.',
      },
      {
        number: '02',
        label: 'Dataset Information',
        text: '7,535 official 2025 alumni records reaching 5,040 verified respondents (66.89% response rate), maintained collaboratively in Google Sheets.',
      },
      {
        number: '03',
        label: 'Data Cleaning',
        text: 'Resolved duplicate entries, validated respondent statuses, and safeguarded confidential personal credentials prior to dashboard aggregation.',
      },
      {
        number: '04',
        label: 'Analysis Objectives',
        text: 'Visualizing post-graduation activity distribution across Working, Not Yet Working, Further Study, Entrepreneurship, and Study & Working.',
      },
    ],
    confidentialityNote:
      'Confidentiality Scope: Only the aggregated executive dashboard can be displayed; underlying micro-level alumni datasets contain protected personal credentials and cannot be shared publicly.',
    liveUrl: 'https://datastudio.google.com/reporting/3afac2d7-db96-4bd6-8586-3e7da4b3ed29',
    liveLabel: 'OPEN DASHBOARD',
    metrics: [
      { label: 'Total Alumni Data', value: '7,535' },
      { label: 'Respondents', value: '5,040' },
      { label: 'Response Rate', value: '66.89%' },
      { label: 'Employed Alumni', value: '2,733' },
    ],
    stack: ['Google Sheets', 'Looker Studio', 'Data Validation'],
    businessInsights: [
      'Achieved 5,040 verified respondents out of 7,535 total 2025 alumni (66.89% institutional coverage).',
      '2,733 alumni (54.23%) are employed, 486 (9.64%) pursue further study, 216 (4.29%) are entrepreneurs, and 17 (0.34%) combine study & work.',
      '1,588 alumni (31.51%) are not yet working, highlighting a clear opportunity for targeted career placement support.',
    ],
    businessRecommendations: [
      'Expand career-bridging, CV clinics, and job-matching initiatives focused on the 1,588 alumni seeking employment.',
      'Maintain live Google Sheets to Looker Studio monitoring to push response coverage above 70% in Tracer Study 2026.',
      'Strengthen entrepreneurship incubation and postgraduate mentorship programs aligned with graduate demand.',
    ],
    keyTakeaway:
      '68.49% (3,452 of 5,040 respondents) are actively employed, studying, or running businesses, led by 2,733 employed graduates.',
  },
  {
    id: 'cafe-sales',
    number: '02',
    title: 'CAFE SALES PERFORMANCE',
    subtitle: 'DATA CLEANING & EXPLORATORY DATA ANALYSIS',
    tag: 'EDA & Power BI',
    category: 'EDA',
    year: '2025',
    image: '/images/project-cafe.jpg',
    imageAlt: 'Cafe Sales Performance Power BI analytics dashboard showcase',
    summary:
      'Analyzing coffee shop sales data using Microsoft Excel and Power BI to identify sales patterns, product performance, and actionable business insights.',
    overviewBlocks: [
      {
        number: '01',
        label: 'Project Overview',
        text: 'Analyzing coffee shop sales data to identify sales patterns, product performance, and business insights.',
      },
      {
        number: '02',
        label: 'Dataset Information',
        text: '10,000 raw records containing transaction details, products, quantities, payment methods, and sales locations.',
      },
      {
        number: '03',
        label: 'Data Cleaning',
        text: 'Processed missing values, unknown categories, and data inconsistencies in Microsoft Excel, resulting in 9,943 cleaned records.',
      },
      {
        number: '04',
        label: 'Analysis Objectives',
        text: 'Exploring revenue trends, top-selling products, payment preferences, and sales location performance via Power BI.',
      },
    ],
    liveUrl: 'https://github.com/yaann1234',
    liveLabel: 'OPEN PROJECT',
    repoUrl: 'https://github.com/yaann1234',
    metrics: [
      { label: 'Cleaned Records', value: '9,943 / 10K' },
      { label: 'Total Revenue', value: '88,828' },
      { label: 'Items Sold', value: '30,091' },
      { label: 'Peak Month (June)', value: '7,350' },
    ],
    stack: ['Microsoft Excel', 'Power BI', 'Data Cleaning', 'EDA'],
    businessInsights: [
      'Salad generates the highest product revenue (17,315), followed by Sandwich (13,644) and Smoothie (13,296).',
      'June records the highest monthly revenue (7,350), while October records the most transactions.',
      'Takeaway (30.21%) and In-store (30.16%) transactions show nearly equal contributions across valid records.',
    ],
    businessRecommendations: [
      'Prioritize promotions and combo bundling for high-performing products such as Salad, Sandwich, and Smoothie.',
      'Optimize inventory planning and staffing schedules based on monthly sales trends peaking around June.',
      'Maintain consistent service quality and speed across both Takeaway and In-store sales channels.',
    ],
    keyTakeaway:
      'Cleaned 99.43% of 10,000 raw cafe records into a clear one-page Power BI dashboard revealing Salad (17,315) and June (7,350) as primary revenue drivers.',
  },
  {
    id: 'jakarta-house-price',
    number: '03',
    title: 'JAKARTA HOUSE PRICE PREDICTION',
    subtitle: 'PREDICTION & REGRESSION ANALYSIS',
    tag: 'Python & Machine Learning',
    category: 'MACHINE LEARNING',
    year: '2026',
    image: '/images/project-house.jpg',
    imageAlt: 'Jakarta House Price Prediction machine learning case study showcase',
    summary:
      'Analyzing Jakarta housing data with Python and Microsoft Excel to identify key factors influencing property prices and deploy a Random Forest predictive model.',
    overviewBlocks: [
      {
        number: '01',
        label: 'Project Overview',
        text: 'Analyzing Jakarta housing data to identify key factors influencing property prices and develop a predictive model.',
      },
      {
        number: '02',
        label: 'Dataset Information',
        text: '10,000 property records across five Jakarta cities, containing housing prices and property characteristics.',
      },
      {
        number: '03',
        label: 'Data Cleaning',
        text: 'Handled missing values, removed irrelevant columns, filtered outliers, and transformed data using Excel & Python, resulting in 9,209 records.',
      },
      {
        number: '04',
        label: 'Analysis Objectives',
        text: 'Exploring property price patterns, comparing regression models, and predicting house prices using Machine Learning.',
      },
    ],
    liveUrl: 'https://houseprediction-38vs2dtufcuybvk8yps2tr.streamlit.app/',
    liveLabel: 'OPEN LIVE APP',
    repoUrl: 'https://github.com/yaann1234',
    metrics: [
      { label: 'Cleaned Listings', value: '9,209 / 10K' },
      { label: 'Random Forest R²', value: '0.8531' },
      { label: 'Linear Reg. R²', value: '0.7411' },
      { label: 'Land Area Weight', value: '71.49%' },
    ],
    stack: ['Python', 'Microsoft Excel', 'Scikit-Learn', 'Random Forest'],
    businessInsights: [
      "Land area contributes 71.49% of the model's feature importance, making it the most influential feature in house price prediction.",
      "Building area accounts for 18.29% of feature importance, indicating its substantial contribution to the model's predictions.",
      'Random Forest outperforms Linear Regression, achieving an R² score of 0.8531 compared to 0.7411.',
    ],
    businessRecommendations: [
      'Consider land area as the primary benchmark factor when evaluating property prices and developing valuation strategies.',
      'Incorporate building area, room facilities, and regional location to support more comprehensive price estimations.',
      'Apply the Random Forest estimator as a supporting tool for transparent, data-driven real estate pricing decisions.',
    ],
    keyTakeaway:
      'Random Forest Regressor (R² = 0.8531) outperformed Linear Regression (0.7411) by +0.1120, confirming Land Area (71.49%) and Building Area (18.29%) drive ~90% of valuation variance.',
  },
];

export const CERTIFICATES_DATA: CertificateEntry[] = [
  {
    id: 'cert-1',
    index: '01',
    title: 'Certificate of Appreciation: Data Specialist Division Leader',
    issuer: 'Pusat Karier UIN Syarif Hidayatullah Jakarta',
    year: '2026',
    credentialId: '3396/STR/PK-UIN/XII/2026',
    image: '/images/certificate-1.jpg',
    imageAlt: 'Certificate of Appreciation as Data Specialist Division Leader for Gemma Althaf Hayyan Naqi',
    description:
      'Awarded in recognition of dedication, leadership, and successful completion of the 2026 Internship Program as Data Specialist Division Leader at Pusat Karier UIN Syarif Hidayatullah Jakarta.',
    url: '',
  },
];

export const CONTACT_DATA = {
  fullName: 'Gemma Althaf Hayyan Naqi',
  email: 'gemma.althaf@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gemma-althaf-hayyan-naqi-094682323/',
  github: 'https://github.com/yaann1234',
  year: '2026',
};
