// Mock data for Alvian Zaqia Nurdin's Portfolio

export const profileData = {
  name: "Alvian Zaqia Nurdin",
  title: "Production Planning & Data Management Specialist",
  tagline: "Driving operational excellence through precise planning and data-driven insights",
  email: "zaqianurdinalvian@gmail.com",
  phone: "0831-9398-6045",
  linkedin: "https://www.linkedin.com/in/alvian-zaqia-nurdin-1649aa242?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  github: "https://github.com/alvian-nurdin",
  location: "Cikarang, Indonesia",
  profileImage: "https://customer-assets.emergentagent.com/job_alvian-pro-site/artifacts/kwzifpx0_GROW%20YOUR%20START-UP_20251102_102423_0000.png",
  resumeUrl: "/resume.pdf"
};

export const aboutData = {
  summary: "I am a detail-oriented professional specializing in production planning, inventory management, and data analysis. With a strong foundation in optimizing operational workflows and implementing data-driven solutions, I help organizations achieve efficiency and reliability in their production processes.",
  highlights: [
    { label: "Years of Experience", value: "3+" },
    { label: "Projects Completed", value: "25+" },
    { label: "Efficiency Improvement", value: "40%" },
    { label: "Cost Reduction", value: "30%" }
  ]
};

export const skillsData = [
  {
    category: "Production Planning",
    skills: [
      { name: "Production Scheduling", level: 90 },
      { name: "Capacity Planning", level: 85 },
      { name: "Inventory Management", level: 88 },
      { name: "Supply Chain Coordination", level: 82 }
    ]
  },
  {
    category: "Data Management",
    skills: [
      { name: "Excel & Advanced Analytics", level: 95 },
      { name: "SQL & Database Management", level: 85 },
      { name: "Power BI & Tableau", level: 80 },
      { name: "Python for Data Analysis", level: 75 }
    ]
  },
  {
    category: "Process Improvement",
    skills: [
      { name: "Lean Manufacturing", level: 85 },
      { name: "Six Sigma Methodologies", level: 80 },
      { name: "ERP Systems (SAP)", level: 82 },
      { name: "KPI Development", level: 88 }
    ]
  }
];

export const experienceData = [
  {
    id: 1,
    title: "Production Planning Analyst",
    company: "PT Manufacturing Excellence",
    location: "Jakarta, Indonesia",
    period: "Jan 2022 - Present",
    type: "Full-time",
    description: "Lead production planning initiatives and data analysis for a manufacturing facility with 200+ employees.",
    achievements: [
      "Reduced production lead time by 35% through optimized scheduling systems",
      "Implemented data-driven forecasting model improving accuracy by 42%",
      "Managed inventory worth $2M+ with 98% accuracy rate",
      "Coordinated cross-functional teams to streamline production workflows"
    ]
  },
  {
    id: 2,
    title: "Junior Production Planner",
    company: "PT Industrial Solutions",
    location: "Jakarta, Indonesia",
    period: "Jun 2021 - Dec 2021",
    type: "Full-time",
    description: "Assisted in production scheduling and inventory control for automotive parts manufacturing.",
    achievements: [
      "Supported daily production planning for 5 production lines",
      "Maintained material availability at 99.2% through proactive monitoring",
      "Created automated reports reducing manual work by 60%",
      "Collaborated with procurement team to optimize material flow"
    ]
  },
  {
    id: 3,
    title: "Data Analysis Intern",
    company: "PT Data Insights Corp",
    location: "Jakarta, Indonesia",
    period: "Jan 2021 - May 2021",
    type: "Internship",
    description: "Conducted data analysis and created visualization dashboards for operational metrics.",
    achievements: [
      "Analyzed production data sets containing 100K+ records",
      "Developed Power BI dashboards for real-time monitoring",
      "Identified bottlenecks resulting in 15% throughput improvement",
      "Presented insights to senior management team"
    ]
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Smart Production Scheduling System",
    category: "Production Planning",
    duration: "6 months",
    description: "Developed and implemented an intelligent production scheduling system using data analytics and optimization algorithms.",
    challenge: "The manufacturing facility faced frequent production delays and inefficient resource allocation, resulting in missed deadlines and increased costs.",
    solution: "Created a dynamic scheduling system that considers machine capacity, material availability, and priority levels. Integrated real-time data feeds from production floor to enable adaptive scheduling.",
    impact: [
      "35% reduction in production lead time",
      "92% on-time delivery rate (up from 68%)",
      "25% improvement in machine utilization",
      "$500K+ annual cost savings"
    ],
    technologies: ["Python", "Excel VBA", "SAP", "Power BI"],
    featured: true
  },
  {
    id: 2,
    title: "Inventory Optimization Dashboard",
    category: "Data Management",
    duration: "3 months",
    description: "Built a comprehensive inventory management dashboard providing real-time visibility and predictive insights.",
    challenge: "Lack of real-time inventory visibility led to overstocking (tying up $800K capital) and occasional stockouts causing production disruptions.",
    solution: "Developed an integrated dashboard connecting multiple data sources (ERP, warehouse systems, procurement). Implemented predictive analytics for demand forecasting and automated reorder point calculations.",
    impact: [
      "40% reduction in excess inventory",
      "98% inventory accuracy rate",
      "Zero stockout incidents in 6 months",
      "$320K capital freed from inventory"
    ],
    technologies: ["Power BI", "SQL", "Python", "Excel"],
    featured: true
  },
  {
    id: 3,
    title: "Process Efficiency Analysis",
    category: "Process Improvement",
    duration: "4 months",
    description: "Conducted comprehensive analysis of production processes to identify and eliminate inefficiencies using Lean Six Sigma methodologies.",
    challenge: "Production processes had hidden inefficiencies causing 20% capacity loss and quality issues.",
    solution: "Applied Lean Six Sigma DMAIC methodology to analyze workflow, identify bottlenecks, and implement improvements. Used statistical analysis to validate results.",
    impact: [
      "22% increase in production capacity",
      "30% reduction in defect rate",
      "15% decrease in cycle time",
      "Achieved Six Sigma Green Belt certification"
    ],
    technologies: ["Minitab", "Excel", "Process Mapping", "Statistical Analysis"],
    featured: false
  },
  {
    id: 4,
    title: "Automated Reporting System",
    category: "Data Management",
    duration: "2 months",
    description: "Automated manual reporting processes to provide timely insights and reduce administrative burden.",
    challenge: "Production reports were generated manually taking 15+ hours weekly, prone to errors, and often delayed.",
    solution: "Built automated reporting system using Python and Excel VBA that extracts data from multiple sources, performs calculations, and generates formatted reports.",
    impact: [
      "90% reduction in reporting time",
      "100% accuracy in data calculations",
      "Daily reports instead of weekly",
      "Enabled faster decision-making"
    ],
    technologies: ["Python", "Excel VBA", "SQL", "Task Scheduler"],
    featured: false
  }
];

export const certificationsData = [
  { name: "Six Sigma Green Belt", issuer: "ASQ", year: 2023 },
  { name: "SAP Production Planning Certification", issuer: "SAP", year: 2022 },
  { name: "Data Analysis with Python", issuer: "IBM", year: 2022 },
  { name: "Lean Manufacturing Fundamentals", issuer: "SME", year: 2021 }
];