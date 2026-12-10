export const projects = [
  {
    id: 'techniche',
    slug: 'techniche',
    name: 'Techniche Platform',
    tagline: 'Web · Backend · DevOps · Mobile',
    categories: ['Web', 'Mobile', 'Backend', 'DevOps'],
    status: 'Production',
    shortDesc: 'Production event technology ecosystem for IIT Guwahati\'s annual technical festival.',
    metrics: [{ value: '81K+', label: 'Visitors' }, { value: '2.3M', label: 'Requests' }],
    tech: ['AWS EC2', 'Nginx', 'Docker', 'React', 'Node.js', 'Flutter'],
    featured: true,
    links: [
      { label: 'Live Site', url: 'https://techniche.org.in/' },
      { label: 'App Store', url: 'https://apps.apple.com/in/app/techniche/id6751044164' },
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.techniche.techniche_app' }
    ]
  },
  {
    id: 'pims',
    slug: 'pims',
    name: 'PIMS / Ease Exit',
    tagline: 'Mobile · Backend · Workflow Automation',
    categories: ['Mobile', 'Backend'],
    status: 'Production',
    shortDesc: 'Smart leave management and student verification system with multi-stage approval workflow.',
    metrics: [{ value: '2K+', label: 'Downloads' }],
    tech: ['Flutter', 'Node.js', 'MongoDB', 'Firebase'],
    featured: true,
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/in/app/ease-exit/id6749087386' },
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.pims.pims_app' }
    ]
  },
  {
    id: 'lotus-traders',
    slug: 'lotus-traders',
    name: 'Lotus Traders Machinery',
    tagline: 'Web · Full Stack · Client Project',
    categories: ['Web'],
    status: 'Production',
    shortDesc: 'Construction machinery catalogue and B2B enquiry routing platform for a real client.',
    metrics: [{ value: '150+', label: 'Products' }],
    tech: ['Next.js', 'React', 'TypeScript', 'MongoDB'],
    featured: true,
    links: [
      { label: 'Live Site', url: 'https://www.lotustradersmachinery.com/' }
    ]
  },
  {
    id: 'nss',
    slug: 'nss',
    name: 'NSS IIT Guwahati',
    tagline: 'Web · API Integration',
    categories: ['Web'],
    status: 'Production',
    shortDesc: 'Official NSS website with a self-service work-hours lookup system for students.',
    metrics: [{ value: 'Real-time', label: 'Lookup' }],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Google Sheets API', 'Google Apps Script'],
    featured: false,
    links: [
      { label: 'Live Site', url: 'https://www.iitg.ac.in/nss/' }
    ]
  },
  {
    id: 'udgam',
    slug: 'udgam',
    name: 'Udgam 2025',
    tagline: 'Web · Event Platform',
    categories: ['Web'],
    status: 'Production',
    shortDesc: 'Official website for IIT Guwahati\'s Entrepreneurship Summit with GSAP animations.',
    metrics: [{ value: 'Summit', label: 'Platform' }],
    tech: ['React', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
    featured: false
  },
  {
    id: 'school-management',
    slug: 'school-management',
    name: 'School Management App',
    tagline: 'Mobile · Full Stack',
    categories: ['Mobile'],
    status: 'Freelance',
    shortDesc: 'Flutter Multi-Role School Management System — 4 user roles, 7 modules.',
    metrics: [{ value: '4 Roles', label: 'Modules' }],
    tech: ['Flutter', 'Dart', 'Provider', 'Firebase Auth', 'Firestore'],
    featured: false,
    links: [
      { label: 'Backend', url: 'https://backendschool.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/Ash469/school_management_app' }
    ]
  },
  {
    id: 'application-management',
    slug: 'application-management',
    name: 'Jan Sambad Assam',
    tagline: 'Civic Tech · Web & Mobile Grievance Portal',
    categories: ['Web', 'Mobile'],
    status: 'Production',
    shortDesc: 'Public civic grievance redressal portal and Flutter app for all Assam districts with real-time tracking.',
    metrics: [{ value: 'All Districts', label: 'Assam' }],
    tech: ['React', 'Flutter', 'Firebase Auth', 'Firestore', 'FCM'],
    featured: false,
    links: [
      { label: 'Live Site', url: 'https://assam-intern-web.vercel.app/' },
      { label: 'Web GitHub', url: 'https://github.com/Ash469/AssamInternWeb' },
      { label: 'App GitHub', url: 'https://github.com/Ash469/AssamApp' }
    ]
  },
  {
    id: 'bulk-email-runner',
    slug: 'bulk-email-runner',
    name: 'Bulk Email BullMQ Runner',
    tagline: 'Backend · Distributed Systems',
    categories: ['Backend'],
    status: 'Completed',
    shortDesc: 'High-throughput distributed email queue runner processing large volumes of CSV records.',
    metrics: [{ value: '100+', label: 'Downloads' }],
    tech: ['BullMQ', 'Redis', 'Node.js', 'Nodemailer', 'SMTP', 'CSV Parser'],
    featured: false
  },
  {
    id: 'step-wars',
    slug: 'step-wars',
    name: 'Step Wars',
    tagline: 'Mobile · Gamification · Real-Time Systems',
    categories: ['Mobile'],
    status: 'Archived',
    shortDesc: 'Original gamified step battle and reward platform with 1v1 challenges.',
    metrics: [{ value: '1v1', label: 'Battles' }],
    tech: ['Flutter', 'Dart', 'Cloudinary', 'Step Tracking', 'Gamification Engine'],
    featured: false,
    links: [
      { label: 'Backend', url: 'https://backendstepwars.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/Ash469/stepWars' }
    ]
  },
  {
    id: 'smart-return',
    slug: 'smart-return',
    name: 'Smart Return Predictor',
    tagline: 'ML · Data Science',
    categories: ['ML / Data'],
    status: 'Completed',
    shortDesc: 'Predictive modeling engine and data pipeline for identifying and predicting high-probability product returns.',
    metrics: [{ value: '94%', label: 'Accuracy' }],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Feature Engineering', 'EDA'],
    featured: false
  },
  {
    id: 'groundwater-prediction',
    slug: 'groundwater-prediction',
    name: 'HydroForecaster India',
    tagline: 'ML · Data · Pan-India Groundwater Intelligence',
    categories: ['ML / Data'],
    status: 'Production',
    shortDesc: 'Pan-India groundwater, rainfall, and telemetry analytical prediction system deployed on Streamlit.',
    metrics: [{ value: 'Pan-India', label: 'Telemetry' }],
    tech: ['Python', 'XGBoost', 'Pandas', 'Streamlit', 'Telemetry APIs'],
    featured: false,
    links: [
      { label: 'Live App', url: 'https://hydroforecaster.streamlit.app/' },
      { label: 'GitHub', url: 'https://github.com/Ash469/HydroForecaster-India' }
    ]
  }
];
