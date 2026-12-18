import {
  Project,
  SkillCategory,
  JourneyMilestone,
  TransferableCompetency,
  EducationItem,
  CertificationItem,
} from "../types";

export const PERSONAL_INFO = {
  name: "Simangele Tutubala",
  title: "Junior Software Developer",
  badge: "Girl in Tech · Women Techsters Fellow",
  positioningTagline:
    "Junior Software Developer | Building practical, user-focused web applications",
  heroHeadline:
    "I build responsive, user-focused web applications using modern web technologies, combining software development with a background in Mathematics and Technology education.",
  subHeadline:
    "Building practical web applications with React, JavaScript, Python and Node.js.",
  girlInTechMotto:
    "Empowering communities through clean code, mathematical logic, and increasing women's representation in engineering.",
  email: "smangelent@gmail.com",
  github: "https://github.com/simangeletutubala",
  linkedin: "https://linkedin.com/in/simangele-tutubala-05b9a6116/",
  location: "South Africa · Available for Remote & Hybrid Roles",
  availability: "Actively seeking Junior Software Developer & Frontend Roles",
  aboutParagraphs: [
    "I'm a Junior Software Developer with hands-on experience gained through software development bootcamps, internships, collaborative projects and independent application development.",
    "My background in Mathematics and Technology education has strengthened my analytical thinking, problem-solving and communication skills. I now apply these skills to building practical digital solutions.",
    "I enjoy turning ideas into functional applications and continuously improving my skills through hands-on projects.",
    "As a proud woman in tech, I am passionate about leveraging software to create accessible digital spaces and championing greater female representation in engineering and STEM fields.",
  ],
  stats: [
    { label: "Core Projects Built", value: "3+" },
    { label: "Core Technologies", value: "React · JavaScript · Python" },
    { label: "Women in Tech Fellow", value: "Women Techsters" },
    { label: "Analytical Foundation", value: "BEd Math & Technology" },
  ],
};

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: "Frontend Development",
    description:
      "Building responsive, accessible and user-friendly web interfaces.",
    skills: [
      {
        name: "HTML5",
        level: "Web Structure",
        focus: "Semantic HTML and accessible page structure",
      },
      {
        name: "CSS3",
        level: "Styling & Responsive Design",
        focus: "Flexbox, Grid, responsive layouts and Tailwind CSS",
      },
      {
        name: "JavaScript",
        level: "Programming & Application Logic",
        focus: "ES6+, DOM manipulation, functions and asynchronous JavaScript",
      },
      {
        name: "React",
        level: "Frontend Development",
        focus: "Components, hooks, state management and reusable interfaces",
      },
    ],
  },
  {
    category: "Programming & Backend",
    description:
      "Developing application logic and working with server-side technologies.",
    skills: [
      {
        name: "Python",
        level: "Practical Programming",
        focus: "Programming exercises, problem-solving and project development",
      },
      {
        name: "Node.js",
        level: "Backend Foundations",
        focus: "JavaScript runtime and server-side development",
      },
    ],
  },
  {
    category: "Database & Cloud Services",
    description: "Working with application data and cloud-based services.",
    skills: [
      {
        name: "Firebase",
        level: "Practical Project Experience",
        focus: "Firebase Authentication, Firestore and application integration",
      },
    ],
  },
  {
    category: "Development Tools",
    description:
      "Using modern tools to build, manage and maintain software projects.",
    skills: [
      {
        name: "Git",
        level: "Version Control",
        focus: "Commits, branches and managing code changes",
      },
      {
        name: "GitHub",
        level: "Code Repositories",
        focus: "Repository management, project hosting and collaboration",
      },
      {
        name: "VS Code",
        level: "Development Environment",
        focus: "Writing, editing and debugging code",
      },
    ],
  },
  {
    category: "Currently Learning",
    description:
      "Expanding my knowledge of software development and data management.",
    skills: [
      {
        name: "SQL",
        level: "Foundational Knowledge",
        focus: "Learning relational databases and SQL queries",
      },
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "mathspark",
    title: "MathSpark",
    tagline: "Visual Mathematics Learning Platform for Grade 4",
    description:
      "An interactive educational platform designed to help Grade 4 learners understand mathematics through visual explanations and engaging activities.",
    longDescription:
      "MathSpark is an educational web application developed to make mathematics more accessible to Grade 4 learners, particularly those who struggle with foundational concepts. The platform uses visual learning experiences and interactive activities to help learners explore mathematical concepts. My Mathematics teaching experience helped me identify learning challenges and translate them into practical software solutions.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Firebase",
      "Git",
      "Vite",
    ],
    category: "EdTech",
    features: [
      "Visual representations to support understanding of mathematical concepts",
      "Interactive mathematics activities",
      "Learner-friendly interface designed for primary school learners",
      "Educational content informed by South African Grade 4 Mathematics learning needs",
    ],
    transferableStrengths: [
      "Combining educational knowledge with software development",
      "Building reusable React components",
      "Designing accessible and engaging user interfaces",
      "Identifying real-world problems and developing digital solutions",
    ],
    metricsOrOutcome:
      "Live educational platform focused on supporting Grade 4 mathematics learning.",
    githubUrl: "https://github.com/Simangeletutubala/MathSpark",
    liveUrl: "https://mathspark.co.za",
    demoType: "mathspark",
  },

  {
    id: "sdwabazikode",
    title: "Sdwabazikode Transportation & Security Solutions",
    tagline: "Multi-Page Business Website with Enquiry Management",
    description:
      "Responsive business website for a transportation and security services company, with online enquiries and an admin dashboard.",
    longDescription:
      "A multi-page website developed for Sdwabazikode Transportation & Security Solutions. The site presents the company's services and provides an enquiry flow for prospective clients. It also includes an authenticated admin area for reviewing and updating enquiry statuses.",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Firebase",
      "Firestore",
      "Netlify Functions",
    ],
    category: "Full-Stack",
    features: [
      "Responsive pages for company information, transportation, security services and contact details",
      "Contact enquiry form connected to serverless functionality and email notifications",
      "Firestore integration for storing website enquiries",
      "Firebase Email/Password authentication and admin-only enquiry management",
    ],
    transferableStrengths: [
      "Building and organizing a multi-page React application",
      "Connecting frontend forms to serverless backend functions and Firestore",
      "Implementing authenticated access and status updates for admin workflows",
    ],
    metricsOrOutcome:
      "Deployed website with a working enquiry flow and protected admin dashboard.",
    githubUrl: "https://github.com/Simangeletutubala/sdwabazikode-website",
    liveUrl: "https://sdwabazikode.co.za",
  },

  {
    id: "freshbite",
    title: "FreshBite",
    tagline: "Responsive Food-Ordering Application",
    description:
      "A food-ordering application that allows users to explore restaurants, browse menus, customise orders and manage items in a shopping cart.",
    longDescription:
      "FreshBite is a food-ordering application developed to provide a simple online ordering experience. Users can browse restaurants and menus, customise food selections, add items to a cart and proceed through a simulated checkout process. The project helped me develop practical experience with React, application state management and backend development using Node.js and Express.",
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express",
      "Context API",
      "CSS Grid",
      "Flexbox",
    ],
    category: "Full-Stack",
    features: [
      "Restaurant browsing with food categories and search functionality",
      "Interactive menus with food customisation options",
      "Shopping cart with quantity adjustments and automatic price calculations",
      "Simulated checkout with delivery address capture and order summary",
    ],
    transferableStrengths: [
      "Building reusable React components",
      "Managing shared application state using Context API",
      "Connecting frontend functionality with backend technologies",
      "Creating responsive layouts for different screen sizes",
    ],
    metricsOrOutcome:
      "A responsive food-ordering application demonstrating practical frontend and backend development skills.",
    githubUrl: "https://github.com/simangeletutubala/freshbite-order",
    demoType: "freshbite",
  },
];

export const JOURNEY_DATA: JourneyMilestone[] = [
  {
    year: "2024",
    role: "Software Engineering Training",
    organization: "Women Techsters",
    type: "training",
    description:
      "Selected for intensive software engineering curriculum focusing on full-stack web development fundamentals, software design patterns, and collaborative code practices.",
    skillsGained: [
      "JavaScript ES6+",
      "HTML5/CSS3",
      "Version Control with Git",
      "Agile Team Collaboration",
    ],
  },
  {
    year: "2024",
    role: "Web Development Internship",
    organization: "CodSoft",
    type: "internship",
    description:
      "Completed practical development tasks and feature builds within a structured internship setting, translating real design briefs into responsive client-side web applications.",
    skillsGained: [
      "Responsive Web Design",
      "Cross-Browser Compatibility",
      "Task Automation",
      "Independent Debugging",
    ],
  },
  {
    year: "2024",
    role: "Software Development Training",
    organization: "Tech4Dev",
    type: "training",
    description:
      "Deepened software engineering capabilities with hands-on labs in API integration, backend architectural concepts, and database operations.",
    skillsGained: [
      "Backend Basics (Node.js/Python)",
      "RESTful Endpoints",
      "Data Modeling",
      "Code Reviews",
    ],
  },
  {
    year: "2024 - Present",
    role: "Independent Application Development",
    organization: "MathSpark · Sdwabazikode · FreshBite",
    type: "development",
    description:
      "Built and improved user-focused web applications, including an educational maths platform, a business website with enquiry management, and a food-ordering application.",
    skillsGained: [
      "React Hooks & Context",
      "State Synchronization",
      "Full Project Lifecycle",
      "UX Architecture",
    ],
  },
  {
    year: "Present",
    role: "Junior Software Developer",
    organization: "Ready to contribute to engineering teams",
    type: "milestone",
    description:
      "Equipped with disciplined training, practical project evidence, and strong problem-solving acumen, actively seeking opportunities to deliver value to modern engineering teams.",
    skillsGained: [
      "Production Readiness",
      "Continuous Learning",
      "Team Integration",
      "Practical Problem Solving",
    ],
  },
];

export const TRANSFERABLE_EXPERIENCE: TransferableCompetency[] = [
  {
    title: "Problem Solving & Analytical Thinking",
    subtitle: "From Mathematical Proofs to Algorithmic Code",
    description:
      "Mathematics demands rigorous proof, decomposition of complex structures into fundamental theorems, and logical consistency. In software engineering, this translates into clean algorithmic problem breakdown, debugging tenacity, and systematic edge-case consideration.",
    developerApplication:
      "Breaking down large features into modular components, isolating state bugs, and crafting clean conditional logic.",
    iconName: "Binary",
  },
  {
    title: "Communication & Technical Translation",
    subtitle: "Explaining Complex Logic with Clarity",
    description:
      "As an educator, conveying abstract mathematical principles to non-experts required exceptional empathy, clarity, and adaptive communication. In a development team, this fosters clear pull request descriptions, documentation, and healthy cross-functional alignment.",
    developerApplication:
      "Writing readable, self-documenting code, constructive PR comments, and aligning technical specs with business needs.",
    iconName: "MessageSquareText",
  },
  {
    title: "Technology Integration & Digital Resources",
    subtitle: "Bridging Software with User Needs",
    description:
      "Integrated digital educational tools and designed interactive learning materials to elevate comprehension. This experience grounded software development in actual user behavior rather than theoretical design.",
    developerApplication:
      "Intuitive user interface flows, accessibility considerations, and empathetic frontend state feedback.",
    iconName: "Cpu",
  },
  {
    title: "Project Planning & Structured Execution",
    subtitle: "Milestone-Driven Delivery",
    description:
      "Curriculum delivery requires meticulous backward planning, objective setting, and structured milestone tracking—directly analogous to agile sprint planning and iterative software releases.",
    developerApplication:
      "Scoped task breakdown, time estimation, and adherence to clean git branching workflows.",
    iconName: "CalendarCheck",
  },
];

export const EDUCATION_DATA: {
  degree: EducationItem;
  certifications: CertificationItem[];
} = {
  degree: {
    degree: "Bachelor of Education (B.Ed)",
    institution: "University of Pretoria",
    field: "Senior Phase Mathematics & Technology Education",
    highlights: [
      "Comprehensive study of analytical mathematics, curriculum engineering, and instructional design",
      "Applied technological integration in classroom and educational software contexts",
      "Fostered advanced competencies in critical thinking, logical sequencing, and quantitative analysis",
    ],
  },
  certifications: [
    {
      name: "Software Engineering Training Program",
      issuer: "Women Techsters",
      year: "2024",
      badge: "Certified",
      skillsVerified: [
        "JavaScript",
        "HTML5/CSS3",
        "Git/GitHub",
        "Web Architecture",
        "Agile Principles",
      ],
    },
    {
      name: "Web Development Internship Certificate",
      issuer: "CodSoft",
      year: "2024",
      badge: "Completed",
      skillsVerified: [
        "Responsive Layouts",
        "Client-side Interactivity",
        "DOM Manipulation",
        "UI Engineering",
      ],
    },
    {
      name: "Software Development Program",
      issuer: "Tech4Dev",
      year: "2024",
      badge: "Certified",
      skillsVerified: [
        "Full-Stack Fundamentals",
        "Backend Concepts",
        "RESTful Services",
        "Database Design",
      ],
    },
  ],
};
