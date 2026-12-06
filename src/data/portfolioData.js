// Verified portfolio data combining Abinaya G C's Resume PDF and Old Portfolio records.
// No fabricated awards, CGPA, dates, responsibilities, or synthetic metrics.

export const PROFILE = {
  name: 'ABINAYA G C',
  degree: 'Computer Science and Business Systems Student',
  roles: 'AI & Machine Learning | Data Analytics | Developer',
  tagline: 'ideas, meet execution.',
  voiceGreeting:
    "Hey there! Welcome to my portfolio. I'm Abinaya G C, a Computer Science and Business Systems student passionate about Artificial Intelligence, Machine Learning, Data Analytics, and Software Development. I love transforming creative ideas into practical technology solutions. Come on, let me take you through my journey!",
  aboutVoice:
    "I'm Abinaya, a Computer Science and Business Systems student interested in Artificial Intelligence, Machine Learning, Data Analytics and Software Development. I enjoy exploring new technologies and building practical solutions through projects.",
  projectsVoice:
    "Here are my AI, Machine Learning, Data Analytics, Web, and C programming projects. Open any project to see the problem, solution, and technologies.",
  aboutIntro:
    "I'm Abinaya, a Computer Science and Business Systems student interested in Artificial Intelligence, Machine Learning, Data Analytics and Software Development. I enjoy exploring new technologies and building practical solutions through projects.",
  careerGoals:
    'I want to grow as an AI, Machine Learning, and Data Analytics practitioner who ships practical software — turning ideas into working systems.',
  email: 'aabi95887@gmail.com',
  phone: '+91 9345289164',
  location: 'Tamil Nadu, India',
  githubUrl: 'https://github.com/ab19536',
  linkedinUrl: '', // Pending confirmation from Abinaya
  resumePath: '/Abinaya_GC_Resume.pdf',
  characterModelPath: '/models/abinaya.glb',
  photos: [
    {
      id: 'photo-1',
      src: '/photos/abinaya-1.jpg',
      caption: 'Abinaya G C — Real Portrait',
    },
    {
      id: 'photo-2',
      src: '/photos/abinaya-2.jpg',
      caption: 'Building Ideas into Execution',
    },
  ],
};

export const EDUCATION = {
  degree: 'B.Tech – Computer Science and Business Systems (CSBS)',
  institution: 'Ramco Institute of Technology, Tamil Nadu, India',
  period: '2024–2028',
};

export const JOURNEY = [
  {
    id: 'rit-csbs',
    period: '2024–2028',
    title: 'B.Tech – Computer Science and Business Systems (CSBS)',
    organization: 'Ramco Institute of Technology, Tamil Nadu, India',
    category: 'Education',
    description:
      'Building a strong foundation across computer science, business systems, Artificial Intelligence, Machine Learning, Data Analytics, and Software Development.',
  },
  {
    id: 'smarted',
    period: '3 Months • Virtual (Start: 15-June-2026)',
    title: 'Data Science with Python Intern',
    organization: 'SmartED Innovations (Offer Dated: 15-April-2026)',
    category: 'Internship',
    description:
      'Offered Virtual Internship on 15-April-2026 (starting 15-June-2026). Worked on data collection, preprocessing, data cleaning, and exploratory data analysis to identify meaningful patterns using Python.',
  },
  {
    id: 'hitasoft',
    period: '1 Month • Offline (Madurai)',
    title: 'AI/ML Intern',
    organization: 'Hita Soft Private Limited, Madurai, Tamil Nadu',
    category: 'Internship',
    description:
      'Gained practical exposure to Artificial Intelligence and Machine Learning concepts, participated in AI/ML project development, and applied machine learning concepts to technology-based problems.',
  },
  {
    id: 'internzvalley',
    period: '4 Months • Work from Office (Dec 14, 2026 – Apr 13, 2027)',
    title: 'Business Development Intern (Offer No: IV04991)',
    organization: 'Internzvalley OPC Private Limited, Bengaluru',
    category: 'Internship',
    description:
      'Received Offer of Internship/Probation as Business Development Intern / Associate at Bengaluru-based ed-tech startup Internzvalley OPC Private Limited (internzvalley.com), featuring structured 10-day On-the-Job Training, lead generation, client counselling, and revenue operations.',
  },
  {
    id: 'ideathon-26',
    period: "IDEATHON '26",
    title: 'Second Prize – AI Failure Memory Network (AFMN)',
    organization: 'Team Leader (with Abirami R V and Jencirai T)',
    category: 'Achievement',
    description:
      'Led the team to build an AI-Powered Startup Failure Prediction & Decision Support System, winning Second Prize.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    accent: '#e6b86a',
    skills: ['Python', 'C', 'SQL', 'Java'],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    accent: '#3e7c75',
    skills: ['Artificial Intelligence', 'AI Concepts', 'NLP Fundamentals'],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    accent: '#e6b86a',
    skills: ['Machine Learning', 'Scikit-learn', 'CatBoost', 'Feature Engineering', 'Model Evaluation', 'SMOTE'],
  },
  {
    id: 'analytics',
    title: 'Data Analytics',
    accent: '#3e7c75',
    skills: [
      'Pandas',
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Data Visualization',
      'Power BI',
      'Plotly',
      'Streamlit',
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    accent: '#c79040',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Flask', 'Spring'],
  },
  {
    id: 'databases',
    title: 'Databases',
    accent: '#3e7c75',
    skills: ['MySQL', 'SQL'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    accent: '#e6b86a',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Anaconda'],
  },
];

export const PROJECTS = [
  // AI / ML
  {
    id: 'afmn',
    title: 'AI Failure Memory Network (AFMN)',
    subtitle: 'AI-Powered Startup Failure Prediction & Decision Support System',
    category: 'AI / ML',
    badge: "Second Prize – IDEATHON '26 (NextGen Predictors)",
    problemStatement:
      'Early-stage startups often lack structured historical insight into recurring failure patterns and operational risk factors.',
    description:
      'Explores startup failure prediction using Artificial Intelligence and Machine Learning (Risk Classification, Failure Pattern Analysis, NLP) to identify potential business risk factors, uncover startup failure patterns, and support data-driven decision-making.',
    contribution: 'Team Leader (with Abirami R V and Jencirai T) • IDEATHON \'26 – NextGen Predictors',
    technologies: ['AI/ML', 'Risk Classification', 'Failure Pattern Analysis', 'NLP', 'Python'],
    githubUrl: '',
    accent: '#E67E66',
  },
  {
    id: 'academic-risk-tutor',
    title: 'Academic Risk Tutor',
    subtitle: 'Academic Risk Predictor & LLM Virtual Tutor',
    category: 'AI / ML',
    problemStatement:
      'Students need timely visibility into academic risk based on internal assessments along with structured, syllabus-aligned study guidance.',
    description:
      'An AI-assisted learning project for helping students understand academic risk using internal assessment scores, identify weak academic areas, and receive personalized study recommendations using course syllabi.',
    contribution: 'Designed risk analysis workflow and syllabus-guided learning recommendations.',
    technologies: ['AI Concepts', 'Python'],
    githubUrl: 'https://github.com/ab19536/academic-risk-tutor',
    accent: '#2E5A44',
  },
  {
    id: 'ai-travel-planner',
    title: 'AI Travel Planner',
    subtitle: 'Preference-Based Trip Planning Experience',
    category: 'AI / ML',
    problemStatement:
      'Planning personalized travel itineraries manually across interests and constraints can be time-consuming.',
    description:
      'A trip-planning experience based on personal preferences.',
    contribution: 'Built preference-driven itinerary logic and web interface.',
    technologies: ['AI Concepts', 'Python', 'Flask basics'],
    githubUrl: '',
    accent: '#D99B38',
  },
  {
    id: 'movie-night-matcher',
    title: 'Movie Night Matcher',
    subtitle: 'Group Movie Decision Assistant',
    category: 'AI / ML',
    problemStatement:
      'Groups often struggle to agree on a movie that satisfies everyone’s mood and genre preferences.',
    description:
      'A matching experience for group movie decisions.',
    contribution: 'Implemented interactive matching logic and frontend.',
    technologies: ['JavaScript', 'AI Concepts'],
    githubUrl: '',
    accent: '#E67E66',
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume & Portfolio Analyzer',
    subtitle: 'Clarity, Evidence & Career Alignment Assistant',
    category: 'AI / ML',
    problemStatement:
      'Students and early-career applicants need structured feedback on how clearly their resumes and portfolios present verified evidence.',
    description:
      'An assistant concept highlighting clarity, evidence and career alignment.',
    contribution: 'Designed evaluation structure and Flask-based prototype.',
    technologies: ['AI Concepts', 'Python', 'Flask basics'],
    githubUrl: '',
    accent: '#4F7F60',
  },

  // DATA ANALYTICS
  {
    id: 'upi-analytics',
    title: 'UPI Transactions & Digital Payments Analytics',
    subtitle: 'Payment Trends & Digital Finance Insights',
    category: 'Data Analytics',
    problemStatement:
      'Understanding digital payment adoption and transaction patterns across regions and time periods.',
    description:
      'Analyzed UPI Transactions & Digital Payments datasets to uncover actionable insights on payment trends.',
    contribution: 'Data cleaning, analysis, and dashboard visualization.',
    technologies: ['Python', 'Pandas', 'Power BI'],
    githubUrl: '',
    accent: '#4F7F60',
  },
  {
    id: 'linkedin-analytics',
    title: 'LinkedIn Job Market Analytics',
    subtitle: 'In-Demand Skills & Employment Patterns',
    category: 'Data Analytics',
    problemStatement:
      'Job seekers need clarity on which technical skills and roles are most in demand across the market.',
    description:
      'Analyzed LinkedIn job market datasets to uncover in-demand skills and employment patterns.',
    contribution: 'Exploratory data analysis and interactive Plotly charts.',
    technologies: ['Python', 'EDA', 'Plotly'],
    githubUrl: '',
    accent: '#2E5A44',
  },
  {
    id: 'ecommerce-analytics',
    title: 'E-commerce Customer Analytics',
    subtitle: 'Purchasing Behavior & Customer Segmentation',
    category: 'Data Analytics',
    problemStatement:
      'Identifying distinct customer purchasing behaviors to support better product and retention decisions.',
    description:
      'Analyzed e-commerce customer datasets to uncover purchasing behavior and segmentation insights.',
    contribution: 'SQL querying, Pandas preprocessing, and exploratory analysis.',
    technologies: ['Pandas', 'SQL', 'EDA'],
    githubUrl: '',
    accent: '#E67E66',
  },
  {
    id: 'food-delivery-analytics',
    title: 'Food Delivery Analytics',
    subtitle: 'Order & Delivery Trends',
    category: 'Data Analytics',
    problemStatement:
      'Understanding order volume peaks and delivery patterns across food delivery operations.',
    description:
      'Analyzed food delivery datasets to uncover order and delivery trends.',
    contribution: 'Data analysis and visual reporting with Plotly and Power BI.',
    technologies: ['Python', 'Plotly', 'Power BI'],
    githubUrl: '',
    accent: '#D99B38',
  },
  {
    id: 'airbnb-analytics',
    title: 'Airbnb Price & Occupancy Analysis',
    subtitle: 'Hospitality Pricing & Occupancy Insights',
    category: 'Data Analytics',
    problemStatement:
      'Exploring how listing attributes relate to nightly pricing and occupancy trends.',
    description:
      'Analyzed Airbnb listing datasets to uncover pricing and occupancy insights.',
    contribution: 'Data cleaning, EDA, and visual storytelling.',
    technologies: ['Python', 'Pandas', 'Visualization'],
    githubUrl: '',
    accent: '#5A463B',
  },
  {
    id: 'personal-finance-dashboard',
    title: 'Personal Finance Dashboard',
    subtitle: 'Interactive Expense & Budget Analytics',
    category: 'Data Analytics',
    problemStatement:
      'Visualizing personal income, expenses, and savings categories in an accessible interactive dashboard.',
    description:
      'An interactive personal finance analytics dashboard built with Streamlit and Plotly.',
    contribution: 'Built interactive dashboard views and charts.',
    technologies: ['Python', 'Streamlit', 'Plotly'],
    githubUrl: '',
    accent: '#2E5A44',
  },

  // WEB & SOFTWARE DEVELOPMENT
  {
    id: 'blood-bank',
    title: 'Blood Bank Management System',
    subtitle: 'Real-Time Donor & Inventory Management',
    category: 'Web & Software',
    problemStatement:
      'Blood banks need reliable, real-time tracking of donor records, blood groups, and inventory availability.',
    description:
      'Developed a Blood Bank Management System to manage blood donor information, organize blood group records, and maintain real-time blood availability and inventory information.',
    contribution: 'Application logic and MySQL database management.',
    technologies: ['Java', 'MySQL'],
    githubUrl: '',
    accent: '#E67E66',
  },
  {
    id: 'habit-garden',
    title: 'Habit Tracker That Grows a Garden',
    subtitle: 'Visual Habit-Building Experience',
    category: 'Web & Software',
    problemStatement:
      'Maintaining daily habits is easier when progress feels rewarding and visually tangible.',
    description:
      'A habit-building experience where daily actions grow into a visual garden.',
    contribution: 'Designed interactive React UI and garden growth UX.',
    technologies: ['React', 'CSS', 'UX'],
    githubUrl: 'https://github.com/ab19536/habit-garden',
    accent: '#4F7F60',
  },
  {
    id: 'live-sports-tracker',
    title: 'Live Sports Tracker',
    subtitle: 'Real-Time Match & Score Tracking UI',
    category: 'Web & Software',
    problemStatement:
      'Providing a clean web interface for following live sports scores and match updates.',
    description:
      'A web-based sports tracking interface built with core web technologies.',
    contribution: 'Frontend layout and interactive JavaScript logic.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: '',
    accent: '#D99B38',
  },
  {
    id: 'campus-study-spot-finder',
    title: 'Campus Study Spot Finder',
    subtitle: 'Discover Quiet Study Spaces on Campus',
    category: 'Web & Software',
    problemStatement:
      'Helping students quickly find suitable study spots across campus based on availability and environment.',
    description:
      'A web experience for discovering and filtering campus study locations.',
    contribution: 'Built responsive web interface and filtering.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: '',
    accent: '#5A463B',
  },

  // C PROGRAMMING
  {
    id: 'c-masteryx-1',
    title: 'C-MasteryX Submit 1.0',
    subtitle: 'C Programming Practice & Problem Solving',
    category: 'C Programming',
    problemStatement: 'Strengthening core C programming fundamentals through structured submissions.',
    description: 'C programming exercises and foundational problem-solving submissions.',
    contribution: 'Implemented C solutions.',
    technologies: ['C'],
    githubUrl: 'https://github.com/ab19536/C-MasteryX-Submit-1.0',
    accent: '#2E5A44',
  },
  {
    id: 'c-masteryx-2',
    title: 'C-MasteryX Submit 2.0',
    subtitle: 'C Programming Practice & Problem Solving',
    category: 'C Programming',
    problemStatement: 'Advancing C programming skills with structured algorithmic tasks.',
    description: 'C programming problem-solving submission repository.',
    contribution: 'Implemented C solutions.',
    technologies: ['C'],
    githubUrl: 'https://github.com/ab19536/C-MasteryX-Submit-2.0',
    accent: '#4F7F60',
  },
  {
    id: 'c-masteryx-8',
    title: 'C-MasteryX Submit 8.0',
    subtitle: 'C Programming Practice & Problem Solving',
    category: 'C Programming',
    problemStatement: 'Continued mastery of C programming concepts and logic.',
    description: 'C programming problem-solving submission repository.',
    contribution: 'Implemented C solutions.',
    technologies: ['C'],
    githubUrl: 'https://github.com/ab19536/C-MasteryX-Submit-8.0',
    accent: '#D99B38',
  },
  {
    id: 'c-masteryx-9',
    title: 'C-MasteryX Submit 9.0',
    subtitle: 'C Programming Practice & Problem Solving',
    category: 'C Programming',
    problemStatement: 'Continued mastery of C programming concepts and logic.',
    description: 'C programming problem-solving submission repository.',
    contribution: 'Implemented C solutions.',
    technologies: ['C'],
    githubUrl: 'https://github.com/ab19536/C-MasteryX-Submit-9.0',
    accent: '#E67E66',
  },
];

// Concept explorations from old portfolio — clearly separated from completed projects
export const PROJECT_CONCEPTS = [
  {
    id: 'concept-recipe',
    title: 'Recipe & Meal Prep Generator',
    category: 'Concept Exploration',
    description: 'Idea exploration for personalized meal prep and recipe planning.',
  },
  {
    id: 'concept-remote-jobs',
    title: 'Remote Job Board & Application Tracker',
    category: 'Concept Exploration',
    description: 'Idea exploration for organizing remote opportunities and application status.',
  },
  {
    id: 'concept-concert',
    title: 'Concert & Festival Finder',
    category: 'Concept Exploration',
    description: 'Idea exploration for discovering live music and festival events.',
  },
  {
    id: 'concept-coffee',
    title: 'Coffee Shop Finder',
    category: 'Concept Exploration',
    description: 'Idea exploration for finding nearby study-friendly coffee spots.',
  },
  {
    id: 'concept-hiking',
    title: 'Hiking Trail Explorer',
    category: 'Concept Exploration',
    description: 'Idea exploration for exploring outdoor trails and routes.',
  },
];

export const INTERNSHIPS = [
  {
    id: 'hita-soft',
    company: 'Hita Soft Private Limited',
    role: 'AI/ML Intern',
    duration: '1 Month',
    mode: 'Offline',
    location: 'Madurai, Tamil Nadu',
    domain: 'Artificial Intelligence and Machine Learning',
    highlights: [
      'Gained practical exposure to Artificial Intelligence and Machine Learning concepts and participated in AI/ML project development.',
      'Explored practical applications of intelligent technologies and applied machine learning concepts to technology-based problems.',
    ],
  },
  {
    id: 'smarted',
    company: 'SmartED Innovations',
    role: 'Data Science with Python Intern',
    duration: '3 Months',
    mode: 'Virtual / Online',
    location: 'Bengaluru, Karnataka (Virtual)',
    domain: 'Data Analytics / Data Science with Python',
    offerDate: '15-April-2026',
    startDate: '15-June-2026',
    offerLetterUrl: '/documents/SmartED_Offer_Letter.pdf',
    highlights: [
      'Virtual Internship Offer dated 15-April-2026 (Start Date: 15-June-2026) issued by SmartED Innovations.',
      'Worked on a data analytics project involving data collection, preprocessing, data cleaning, and exploratory data analysis to identify meaningful patterns.',
      'Applied Python concepts to analyze datasets, derive useful insights, and strengthen problem-solving and project development skills.',
    ],
  },
  {
    id: 'internzvalley',
    company: 'Internzvalley OPC Private Limited',
    role: 'Business Development Intern (Associate)',
    duration: '4 Months (Dec 14, 2026 – Apr 13, 2027)',
    mode: 'Work from Office',
    location: 'Bengaluru, Karnataka',
    domain: 'Ed-Tech Startup • Business Development & Operations',
    companyAbout:
      'Indian ed-tech and upskilling startup based in Bengaluru (internzvalley.com) focused on bridging academic learning and industry readiness through practical training and project programs.',
    offerNo: 'IV04991',
    offerLetterUrl: '/documents/Internzvalley_Offer_Letter.pdf',
    highlights: [
      'Offer Letter No: IV04991 for Business Development Intern / Business Development Associate (Reporting: Dec 14, 2026; End Date: Apr 13, 2027).',
      'Includes structured 10-day On-the-Job Training (Dec 14–23, 2026), lead generation, client counselling, sales reporting, and revenue target execution.',
      'Probationary compensation: ₹15,000/month fixed + up to ₹15,000/month performance incentives (Full-time post-probation CTC up to ₹8,50,000/annum).',
    ],
  },
];

// Kept strictly separate — never merge awards from different institutions
export const ACHIEVEMENTS = [
  {
    id: 'ideathon-26',
    prize: 'Second Prize',
    event: "IDEATHON '26",
    institution: 'AI Failure Memory Network (AFMN)',
    highlight: true,
  },
  {
    id: 'afmn-psr',
    prize: 'Second Prize',
    event: 'AI Fractal Memory Network Model',
    institution: 'PSR Engineering College',
    highlight: true,
  },
  {
    id: 'afmn-aaa',
    prize: 'Second Prize',
    event: 'AI Fractal Memory Network Model',
    institution: 'AAA College of Engineering',
    highlight: true,
  },
  {
    id: 'paper-presentation-rit',
    prize: 'Second Prize',
    event: 'Paper Presentation',
    institution: 'Ramco Institute of Technology',
    highlight: false,
  },
  {
    id: 'brand-fest-psr',
    prize: 'Second Prize',
    event: 'Brand Fest',
    institution: 'PSR Engineering College',
    highlight: false,
  },
  {
    id: 'project-presentation-rit',
    prize: 'Third Prize',
    event: 'Project Presentation',
    institution: 'Ramco Institute of Technology',
    highlight: false,
  },
  {
    id: 'treasure-hunt-rit',
    prize: 'Third Prize',
    event: 'English Club Treasure Hunt',
    institution: 'Ramco Institute of Technology',
    highlight: false,
  },
];

export const STUDENT_ACTIVITIES = [
  {
    id: 'clubs',
    category: 'Student Clubs',
    items: ['ACM', 'ASI', 'Electoral Literacy Club'],
  },
  {
    id: 'coordination',
    category: 'Event Coordination',
    items: ['CSBS', 'CSI', 'TechnoBuzz', 'ACM'],
  },
  {
    id: 'participation',
    category: 'Other Participation',
    items: ['Hackathons', 'Workshops', 'Paper presentations', 'Project presentations'],
  },
];

export const INITIAL_CERTIFICATES = [
  {
    id: 'init-cert-1',
    title: 'Complete C Programming Course',
    organization: 'Udemy',
    issueDate: 'Recorded on Resume & Portfolio',
    credentialUrl: '',
    description: 'Foundational C programming certification record. Upload certificate image when ready.',
    isPlaceholderRecord: true,
  },
  {
    id: 'init-cert-2',
    title: 'Ethical Hacking',
    organization: 'Cisco Networking Academy',
    issueDate: 'Recorded on Resume & Portfolio',
    credentialUrl: '',
    description: 'Cybersecurity & ethical hacking certification record. Upload certificate image when ready.',
    isPlaceholderRecord: true,
  },
  {
    id: 'init-cert-3',
    title: 'Cisco Learning Certificates',
    organization: 'Cisco',
    issueDate: 'Recorded on Resume & Portfolio',
    credentialUrl: '',
    description: 'Cisco learning track certification record. Upload certificate image when ready.',
    isPlaceholderRecord: true,
  },
  {
    id: 'init-cert-4',
    title: 'Tata Qrius Pebble Campus Pitch 2025',
    organization: 'Tata Qrius',
    issueDate: '2025',
    credentialUrl: '',
    description: 'Campus pitch participation record. Upload certificate image when ready.',
    isPlaceholderRecord: true,
  },
  {
    id: 'init-cert-5',
    title: 'The Final Algorithm',
    organization: 'Competition / Event Record',
    issueDate: 'Recorded in Portfolio',
    credentialUrl: '',
    description: 'Algorithmic event participation record. Upload certificate image when ready.',
    isPlaceholderRecord: true,
  },
  {
    id: 'init-cert-6',
    title: 'Build with India Hackathon',
    organization: 'Build with India',
    issueDate: 'Recorded in Portfolio',
    credentialUrl: '',
    description: 'Hackathon participation record. Upload certificate image when ready.',
    isPlaceholderRecord: true,
  },
  {
    id: 'init-cert-7',
    title: 'GeeksforGeeks Certificates',
    organization: 'GeeksforGeeks',
    issueDate: 'Recorded on Resume & Portfolio',
    credentialUrl: '',
    description: 'GeeksforGeeks learning certificates record. Upload certificate image when ready.',
    isPlaceholderRecord: true,
  },
  {
    id: 'init-cert-8',
    title: 'Cybersecurity, Blockchain & C Mastery X Workshops',
    organization: 'Technical Workshops',
    issueDate: 'Recorded in Portfolio',
    credentialUrl: '',
    description: 'Workshop participation record. Upload certificate image when ready.',
    isPlaceholderRecord: true,
  },
];
