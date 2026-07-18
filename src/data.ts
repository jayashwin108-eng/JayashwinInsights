/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, ExperienceItem, EducationItem, SkillItem } from './types';

export const PERSONAL_INFO = {
  name: "Jayashwin Avinash Dal",
  title: "Business Intelligence & Marketing Analytics Specialist",
  subTitle: "MBA Graduate from Stevens Institute of Technology | Former IIT Roorkee MBA",
  email: "jayashwin108@gmail.com",
  phone: "+91-9959332108",
  linkedin: "https://www.linkedin.com/in/jayashwindal",
  github: "https://github.com",
  summary: "Results-driven Business Intelligence and Analytics MBA graduate with a strong quantitative foundation and double-master’s credentials in Marketing & Finance. Proven track record leading marketing strategy capstones, building advanced analytical pipelines, and designing interactive executive dashboards (Tableau, Gephi, Excel). Expert in turning complex, multi-dimensional datasets into actionable growth strategies.",
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "edu-1",
    institution: "Stevens Institute of Technology",
    degree: "Master of Business Administration",
    major: "Business Intelligence and Analytics",
    gpa: "3.7 / 4.0",
    date: "Graduated May 2024",
    location: "Hoboken, NJ",
    coursework: [
      "Operations Management",
      "Marketing Management",
      "Project Management Fundamentals",
      "Supply Chain Analytics",
      "Marketing Analytics",
      "Healthcare Analytics"
    ]
  },
  {
    id: "edu-2",
    institution: "Indian Institute of Technology (IIT), Roorkee",
    degree: "Master of Business Administration",
    major: "Marketing and Finance",
    gpa: "6.66 / 10",
    date: "Graduated May 2022",
    location: "Roorkee, India",
    coursework: [
      "Consumer Behavior Analysis",
      "Digital Marketing",
      "Brand Management",
      "Corporate Finance",
      "Lean Six Sigma",
      "Retail Management",
      "Services Marketing",
      "Organizational Behavior"
    ]
  },
  {
    id: "edu-3",
    institution: "University of Hyderabad",
    degree: "Bachelor of Arts",
    major: "Political Science",
    gpa: "7.6 / 10",
    date: "Graduated May 2019",
    location: "Hyderabad, India",
    coursework: []
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // Technical
  { name: "Tableau", category: "technical", icon: "BarChart3" },
  { name: "Python (NumPy, Pandas)", category: "technical", icon: "Code2" },
  { name: "SQL", category: "technical", icon: "Database" },
  { name: "Microsoft Excel (Advanced)", category: "technical", icon: "Table" },
  { name: "Gephi (Network Analysis)", category: "technical", icon: "Network" },
  { name: "Microsoft PowerPoint", category: "technical", icon: "Presentation" },
  { name: "SEO (Search Engine Optimization)", category: "technical", icon: "SearchCode" },
  { name: "Matplotlib", category: "technical", icon: "LineChart" },
  { name: "KPMG Lean Six Sigma", category: "technical", icon: "CheckSquare" },
  
  // Soft
  { name: "Strategic Marketing & Brand Management", category: "soft", icon: "Lightbulb" },
  { name: "Data-Driven Decision Making", category: "soft", icon: "Brain" },
  { name: "Team Leadership & Collaboration", category: "soft", icon: "Users2" },
  { name: "Problem Solving & Analysis", category: "soft", icon: "Sparkles" },
  { name: "Flexibility & Adaptability", category: "soft", icon: "TrendingUp" },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "Labelmaster (Industry Capstone Project)",
    role: "MBA Strategy Lead",
    duration: "Jan 2024 - May 2024",
    location: "Chicago, IL (Remote / Capstone)",
    description: "Led strategic marketing and operational analysis as part of an Industry Capstone Project for Labelmaster, a premium compliance solution provider shipping hazardous materials.",
    bullets: [
      "Collaborated with a cross-functional team of analysts to inspect sales data, website traffic data, and build future growth forecasting models.",
      "Coordinated successfully between academic faculty, students, and Labelmaster executive contacts to formulate an end-to-end digital marketing strategy.",
      "Delivered high-impact marketing recommendations including technical SEO audits, social media engagement plans, email marketing sequences, and industry-specific B2B strategies."
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-5",
    title: "Secure Candidate Verification Hub & Portfolio Platform",
    description: "Designed and developed an end-to-end professional showcase with a Firebase-authenticated recruiter portal, safeguarding personal identifiable information (PII) and providing verified credentials.",
    date: "Jul 2026",
    tags: ["React 18", "TypeScript", "Firebase Auth", "Tailwind CSS", "Vite", "Motion"],
    category: "analytics",
    bullets: [
      "Architected a custom professional portal using React, Vite, and Tailwind CSS configured with responsive dark/light mode layout variants.",
      "Integrated secure Firebase Authentication to protect sensitive contact assets, permitting access to verified hiring managers and recruiters only.",
      "Engineered fluid framer-motion transitions, robust form validation, and optimized build-time pipelines."
    ]
  },
  {
    id: "proj-1",
    title: "Medicare Claims Data Analysis",
    description: "An interactive market trend analysis of the injectable anesthesia market to optimize resource allocation and stop market share erosion.",
    date: "Sep 2023 - Dec 2023",
    tags: ["Tableau", "Market Analysis", "Healthcare BI", "Data Mining"],
    category: "analytics",
    bullets: [
      "Analyzed national healthcare claim trends in the injectable anesthesia market, focusing on Healthcare Providers (HCPs), age segments, and geographic territories.",
      "Designed highly interactive executive Tableau dashboards to visually isolate demographic pockets showing accelerating patient volumes.",
      "Formulated strategic playbooks to arrest market share erosion, optimize local pharmaceutical marketing resources, and gain commercial traction."
    ]
  },
  {
    id: "proj-2",
    title: "Fast Food Nutrition Network Mapping",
    description: "An advanced nutritional network analysis mapping 515 menu items across 8 fast-food giants using Gephi and Tableau.",
    date: "Sep 2023 - Dec 2023",
    tags: ["Gephi", "Tableau", "Network Analysis", "Data Categorization"],
    category: "marketing",
    bullets: [
      "Acquired and cleaned raw nutritional datasets covering 515 menu items from 8 major fast-food restaurant chains.",
      "Built multi-dimensional network graphs in Gephi to map similarities in ingredient clusters, high-sodium clusters, and caloric density.",
      "Categorized nutritional profiles based on FDA guidelines and formulated health-focused, alternative consumer choices presented to industry panel."
    ]
  },
  {
    id: "proj-3",
    title: "Corporate Financial & Loss Performance Dashboard",
    description: "A comprehensive corporate financial diagnostic analyzing multi-year budget vs. actual expenses, profits, and losses.",
    date: "May 2022 - Aug 2022",
    tags: ["Tableau", "Corporate Finance", "Financial Modeling", "Excel"],
    category: "finance",
    bullets: [
      "Conducted a rigorous audit of a multi-regional company's financial records spanning three consecutive years of operation.",
      "Engineered an executive Tableau dashboard presenting real-time comparisons of expenses, profit margins, and actual losses against quarterly budget targets.",
      "Presented recommendations for operational cost curtailment and profit enhancement, highlighting specific underperforming product segments."
    ]
  },
  {
    id: "proj-4",
    title: "Baseball Performance Regression Analysis",
    description: "A quantitative research project analyzing MLB pitcher performances over three seasons using advanced correlation models.",
    date: "May 2022 - Aug 2022",
    tags: ["Excel", "Regression Analysis", "Statistical Modeling", "Correlation"],
    category: "analytics",
    bullets: [
      "Compiled pitching statistics of Major League Baseball (MLB) players over three consecutive seasons (2019-2021).",
      "Calculated core regression outputs including correlation coefficients (r) and statistical p-values inside Microsoft Excel.",
      "Mapped quantitative dependencies between Average WHIP, Average ERA, and total Wins to isolate key metrics indicating pitcher consistency."
    ]
  }
];
