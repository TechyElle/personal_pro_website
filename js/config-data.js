// js/config-data.js

export class PortfolioDataHolder {
  // holds structural properties and static state for the portfolio
  constructor(initialData = {}) {
    this.name = initialData.name || "";
    this.handle = initialData.handle || "";
    this.location = initialData.location || "";
    this.roles = initialData.roles || [];
    this.typingPhrases = initialData.typingPhrases || [];
    this.achievements = initialData.achievements || [];
    this.funBadges = initialData.funBadges || [];
    this.about = initialData.about || [];
    this.experience = initialData.experience || [];
    this.techStack = initialData.techStack || {};
    this.projects = initialData.projects || [];
    this.certifications = initialData.certifications || [];
    this.recommendations = initialData.recommendations || [];
    this.organizations = initialData.organizations || [];
    this.socials = initialData.socials || [];
    this.contactLinks = initialData.contactLinks || [];
    this.contactChannels = initialData.contactChannels || [];
    this.gallery = initialData.gallery || [];
    this.coverLetter = initialData.coverLetter || null;
  }
}

const RESUME_PDF_URI =
  "docs/CielleMae_Penamora_Globe_OJT_AI_Privacy_GRC_Resume.pdf";

// static configuration dataset decoupled from view logic
export const portfolioConfig = new PortfolioDataHolder({
  name: "Cielle Mae C. Peñamora",
  handle: "@TechyElle",
  location: "📍 Sampaloc, Manila, Philippines",
  roles: [
    "AI & Privacy GRC",
    "Governance, Risk & Compliance",
    "Backend Development (Python · FastAPI)",
    "Enterprise Networking Cadet",
    "BS Computer Engineering (PUP)",
  ],
  typingPhrases: [
    "I'm Elle",
    "AI & Privacy GRC OJT Applicant",
    "Backend Lead @ TALAS · Python · FastAPI · SQLite",
    "RBAC · RTM · Audit Revision Tracking",
    "Cisco CCNA 200-301 (In Progress)",
    "Quality Planning · QMS · APQP",
    "Technical Documentation & Requirements Scoping",
    "BS Computer Engineering @ PUP Manila",
  ],
  achievements: [
    "BS Computer Engineering",
    "PUP Manila (08/2024 – Present)",
    "Backend Lead – TALAS (11/2026)",
    "Enterprise Networking Cadet (Cisco NetConnect)",
    "CCNA 200-301 In Progress",
    "Cisco NetAcad Certified (Oct 2026)",
    "DataCamp Scholar (May 2026)",
    // FLAGGED: "Harvard CS50P Alum" — the SafeBite project (CS50P Final Project)
    // is in the resume but CS50P is not listed in Certifications & Training.
    // Kept pending your decision — remove this line to drop the pill.
    "Harvard CS50P Alum",
  ],
  funBadges: [
    { label: "ai-privacy-grc", theme: "badge-purple" },
    { label: "backend-lead-talas", theme: "badge-blue" },
    { label: "rbac-rtm-quality", theme: "badge-cyan" },
    { label: "ccna-in-progress", theme: "badge-pink" },
    { label: "technical-documentation", theme: "badge-purple" },
  ],
  about: [
    "Third-year BS Computer Engineering student (Web & Mobile Systems) " +
      "seeking a voluntary internship (minimum 300 hours, part-time) in " +
      "AI and privacy governance, risk and compliance.",
    "Backend lead on a quality-assurance platform with role-based access " +
      "control, traceability records and audit-style revision tracking. " +
      "Experienced in technical documentation, requirements scoping and " +
      "quality planning, with AI fundamentals and networking training.",
    "Reliable, quick to learn, and comfortable working with both technical " +
      "teams and non-technical stakeholders.",
  ],
  experience: [
    {
      title: "Backend Lead, TALAS (Teaching and Learning Alignment System)",
      company:
        "Software Process and Product Quality course project | " +
        "Polytechnic University of the Philippines, Manila",
      year: "11/2026 – Present",
      details: [
        "Lead backend development of a syllabus alignment and " +
          "quality-assurance platform (Python, FastAPI, SQLite) that " +
          "applies deterministic rule checks, revision records and DOCX " +
          "exports, with an AI assistant that is off by default and keeps " +
          "people in the review loop.",
        "Own backend tasks: data model review, an institution-profile " +
          "table with versioned schema migrations, and access-control fixes " +
          "so users cannot view other users' draft syllabi and student-ID " +
          "sign-up is off by default.",
        "Prepare the requirements traceability matrix (RTM) linking " +
          "requirements to screens and tests, and the in-scope coverage " +
          "report used for quality review.",
        "Review teammates' pull requests for defects and release readiness " +
          "before final review, following a GitHub sprint workflow with CI " +
          "tests and contract checks.",
      ],
    },
    {
      title: "Enterprise Networking Cadet",
      company:
        "Cisco NetConnect PUP Manila | " +
        "Polytechnic University of the Philippines, Manila",
      year: "10/2026 – Present",
      details: [
        "Train in routing, switching, and wireless networking toward the " +
          "Cisco CCNA 200-301 certification.",
        "Practice hands-on configuration of OSPF, RSTP, WLC, DHCP " +
          "snooping, and Dynamic ARP Inspection (DAI).",
      ],
    },
    {
      title: "President",
      company:
        "PUP Seeds of the Nations (PUP SONS) | Manila, Philippines",
      year: "08/2025 – 08/2026",
      details: [
        "Led officer committees, setting timelines and tracking progress " +
          "across organization projects.",
        "Scoped requirements and documentation for Harvest, an automated " +
          "member-tracking platform; coordinated with a Deloitte IT " +
          "consultant to run a Python Mentorship Workshop.",
      ],
    },
    {
      title: "Team Leader, Full Stack",
      company:
        "Xontrix — AI-Powered Electronics E-Commerce Platform | Manila",
      year: "04/2026 – 07/2026",
      details: [
        "Led a team in building and deploying a full-stack e-commerce " +
          "platform (TypeScript, React, Node.js); managed the GitHub " +
          "repository with branch protection and backups, and documented " +
          "technical issues and resolutions.",
      ],
    },
    {
      title: "BS Computer Engineering (Web & Mobile Systems)",
      company: "Polytechnic University of the Philippines | Manila",
      year: "08/2024 – Present",
      details: [
        "Third-year student specializing in Web & Mobile Systems, " +
          "Enterprise Networking Cadet at Cisco NetConnect PUP Manila.",
      ],
    },
    {
      title: "ABM Strand • Class & Batch President",
      company: "Northern Quezon College Incorporation",
      year: "With High Honors",
      details: [
        "Graduated With High Honors; served as Class and Batch President.",
      ],
    },
    {
      title: "Special Program in the Arts (Visual Arts)",
      company: "Infanta National High School",
      year: "With High Honors",
      details: [
        "Graduated With High Honors with specialization in Visual Arts.",
      ],
    },
  ],
  techStack: {
    governanceQuality: [
      "Technical Documentation",
      "Requirements Traceability (RTM)",
      "Quality Planning (QMS, APQP)",
      "Access-Control Testing",
      "Issue Logs & Revision Tracking",
      "In-Scope Coverage Reports",
      "PR Review & Release Readiness",
    ],
    aiData: [
      "DataCamp AI Fundamentals",
      "Data Literacy",
      "Python",
      "SQL & MySQL",
      "Excel & Data Reporting",
      "AI-Powered Project Management",
    ],
    programmingDev: [
      "Python & FastAPI",
      "JavaScript & TypeScript",
      "C++",
      "React & Node.js",
      "OpenCV & PyQt6",
      "Git & GitHub (Branch Protection, CI)",
      "SQLite & MySQL",
    ],
    networkingSecurity: [
      "CCNA 200-301 (In Progress)",
      "Routing & Switching",
      "Wireless Networking",
      "OSPF & RSTP",
      "WLC",
      "DHCP Snooping & DAI",
    ],
    toolsLanguages: [
      "Microsoft Word & Excel",
      "PowerPoint & Outlook",
      "English (Fluent)",
      "Filipino (Native)",
    ],
  },
  projects: [
    {
      title: "ocr_multimodal_braille_terminal",
      description:
        "Computer Engineering Thesis: Developing an OCR-integrated, " +
        "multimodal Braille terminal (C++, Python) that makes printed text " +
        "accessible to visually impaired users. Prepared quality planning " +
        "documentation covering team structure, testing, and document " +
        "compilation (QMS and APQP coursework).",
      language: "C++ / Python",
      languageColor: "#f34b7d",
      tags: ["Hardware", "Embedded", "OCR", "Accessibility", "QMS/APQP", "Thesis"],
      link: "https://github.com/TechyElle",
      branch: "main",
      stars: "0",
      forks: "0",
    },
    {
      title: "safebite_bacteria_scanner",
      description:
        "Harvard CS50P Final Project. Built and tested a food safety " +
        "bacteria scanner using Python, PyQt6, and OpenCV.",
      language: "Python",
      languageColor: "#3572A5",
      tags: ["Python", "PyQt6", "OpenCV"],
      link: "https://github.com/TechyElle/food_safety_bacteria_scanner",
      branch: "main",
      stars: "0",
      forks: "0",
    },
    // FLAGGED: xontrix_ecommerce_platform — now listed under Experience in the
    // new resume (not as a standalone project). Kept here pending your decision.
    // Remove this block to drop it from the Projects grid.
    {
      title: "xontrix_ecommerce_platform",
      description:
        "AI-Powered Electronics E-Commerce Platform (TypeScript, React, " +
        "Node.js). Led team, managed GitHub repository with branch " +
        "protection and backups, and documented technical issues and " +
        "resolutions.",
      language: "TypeScript",
      languageColor: "#3178c6",
      tags: ["TypeScript", "React", "Node.js"],
      link: "https://github.com/TechyElle/aipowered_e-commerce_webapp",
      branch: "main",
      stars: "0",
      forks: "1",
    },
    // FLAGGED: harvest_member_tracker — mentioned in PUP SONS experience bullet
    // but not listed as a standalone project in the new resume.
    // Remove this block to drop it from the Projects grid.
    {
      title: "harvest_member_tracker",
      description:
        "Automated member-tracking platform for PUP SONS. Scoped " +
        "requirements and technical documentation bridging operational " +
        "and technical needs.",
      language: "Python / JS",
      languageColor: "#3572A5",
      tags: ["Python", "JavaScript", "SQL"],
      link: "https://github.com/TechyElle",
      branch: "main",
      stars: "0",
      forks: "0",
    },
  ],
  certifications: [
    {
      name: "Cisco CCNA 200-301 (In Progress)",
      issuer: "Cisco",
      date: "In Progress",
      category: "Networking & Security",
    },
    {
      name: "Network Technician Career Path",
      issuer: "Cisco Networking Academy",
      date: "Oct 2026",
      category: "Networking & Support",
    },
    {
      name: "Network Support and Security",
      issuer: "Cisco Networking Academy",
      date: "Oct 2026",
      category: "Networking & Support",
    },
    {
      name: "IT Customer Support Basics",
      issuer: "Cisco Networking Academy",
      date: "Oct 2026",
      category: "Networking & Support",
    },
    {
      name: "AI Fundamentals",
      issuer: "DataCamp",
      date: "May 2026",
      category: "AI & Data",
    },
    {
      name: "Data Literacy",
      issuer: "DataCamp",
      date: "May 2026",
      category: "AI & Data",
    },
    {
      name: "AI-Powered Project Manager Masterclass",
      issuer: "DataCamp",
      date: "Dec 2025",
      category: "AI & Project Management",
    },
    // FLAGGED: CS50P cert — SafeBite (CS50P Final Project) is in the resume but
    // CS50P is not listed in the Certifications & Training section of the new resume.
    // Remove this block to drop it from the Certifications list.
    {
      name: "CS50P: Programming with Python",
      issuer: "Harvard University",
      date: "CS50x Alum",
      category: "Computer Science",
    },
  ],
  recommendations: [],
  organizations: [
    {
      name: "Cisco NetConnect PUP Manila",
      role: "Enterprise Networking Cadet",
      category: "Enterprise Networking Department • PUP Manila",
      badgeType: "purple",
      url: "https://github.com/TechyElle",
    },
    {
      name: "PUP Seeds of the Nations (PUP SONS)",
      role: "President",
      category: "Student Organization • PUP Manila",
      badgeType: "accent",
      url: "https://github.com/TechyElle",
    },
    {
      name: "Deloitte Python Mentorship Workshop",
      role: "Technical Partner & Lead",
      category: "Industry Mentorship & Training",
      badgeType: "blue",
      url: "https://github.com/TechyElle",
    },
  ],
  contactChannels: [
    {
      id: "email",
      label: "Email",
      value: "penamoraciellemae@gmail.com",
      url: "mailto:penamoraciellemae@gmail.com",
      badge: "Primary",
      icon: "mail",
      canCopy: true,
    },
    {
      id: "phone",
      label: "Mobile / Phone",
      value: "0907 582 5520",
      url: "tel:09075825520",
      badge: "Direct",
      icon: "phone",
      canCopy: true,
    },
    {
      id: "website",
      label: "Website",
      value: "ciellemae.is-a.dev",
      url: "https://ciellemae.is-a.dev",
      badge: "Portfolio",
      icon: "website",
      canCopy: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "in/ms-ciellepeñamora",
      url: "https://www.linkedin.com/in/ms-ciellepe%C3%B1amora",
      badge: "Network",
      icon: "linkedin",
      canCopy: false,
    },
    {
      id: "github",
      label: "GitHub",
      value: "@TechyElle",
      url: "https://github.com/TechyElle",
      badge: "Code & Repos",
      icon: "github",
      canCopy: false,
    },
    {
      id: "resume",
      label: "Official Resume",
      value: "CielleMae_Penamora_Globe_OJT_AI_Privacy_GRC_Resume.pdf",
      url: RESUME_PDF_URI,
      badge: "PDF / CV",
      icon: "resume",
      canCopy: false,
    },
  ],
  socials: [
    {
      label: "Resume (PDF)",
      url: RESUME_PDF_URI,
      meta: "Globe OJT AI & Privacy GRC Resume",
    },
    {
      label: "GitHub",
      url: "https://github.com/TechyElle",
      meta: "@TechyElle",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ms-ciellepe%C3%B1amora",
      meta: "in/ms-ciellepeñamora",
    },
    {
      label: "Email",
      url: "mailto:penamoraciellemae@gmail.com",
      meta: "penamoraciellemae@gmail.com",
    },
    {
      label: "Phone",
      url: "tel:09075825520",
      meta: "0907 582 5520",
    },
  ],
  contactLinks: [
    {
      label: "Email Me",
      meta: "penamoraciellemae@gmail.com",
      url: "mailto:penamoraciellemae@gmail.com",
    },
    {
      label: "Download / View Resume",
      meta: "CielleMae_Penamora_Globe_OJT_AI_Privacy_GRC_Resume.pdf",
      url: RESUME_PDF_URI,
    },
    {
      label: "Mobile / Phone",
      meta: "0907 582 5520",
      url: "tel:09075825520",
    },
    {
      label: "Portfolio Website",
      meta: "ciellemae.is-a.dev",
      url: "https://ciellemae.is-a.dev",
    },
    {
      label: "LinkedIn Profile",
      meta: "in/ms-ciellepeñamora",
      url: "https://www.linkedin.com/in/ms-ciellepe%C3%B1amora",
    },
    {
      label: "GitHub Profile",
      meta: "github.com/TechyElle",
      url: "https://github.com/TechyElle",
    },
  ],
  gallery: [
    {
      src: "assets/formal-portrait.png",
      alt: "Formal portrait of Cielle Mae Peñamora with laptop",
      caption: "Formal Portrait",
    },
    {
      src: "assets/profile-photo.png",
      alt: "Headshot portrait of Cielle Mae Peñamora",
      caption: "Profile Photo",
    },
    {
      src: "assets/nu-workshop.jpg",
      alt: "Cielle Mae Peñamora at computer lab workshop",
      caption: "Tech Workshop & Lab Session",
    },
  ],
  coverLetter: {
    title: "AI & Privacy GRC Cover Letter",
    senderName: "Cielle Mae C. Peñamora",
    senderCity: "Sampaloc, Manila, Philippines",
    senderEmail: "penamoraciellemae@gmail.com",
    senderPhone: "0907 582 5520",
    dateText: "Academic Year 2026 – 2027",
    recipientTitle: "AI & Privacy GRC Hiring Team",
    roleTarget: "OJT in AI & Privacy Governance, Risk and Compliance",
    salutation: "Dear Hiring Team,",
    paragraphs: [
      "I am writing to express my strong interest in an On-the-Job " +
        "Training (OJT) position in AI and Privacy Governance, Risk and " +
        "Compliance. I am a third-year BS Computer Engineering student " +
        "(Web & Mobile Systems) at the Polytechnic University of the " +
        "Philippines (PUP Manila), seeking a voluntary internship of at " +
        "least 300 hours where I can contribute to governance, compliance, " +
        "and responsible-AI work while learning from experienced practitioners.",
      "My most directly relevant experience is as Backend Lead on TALAS " +
        "(Teaching and Learning Alignment System), a syllabus " +
        "quality-assurance platform built for our Software Process and " +
        "Product Quality course. I own the backend in Python and FastAPI, " +
        "and I designed the access-control layer so users cannot view " +
        "other users' draft syllabi and student-ID self-registration is " +
        "off by default — a deliberate data-minimisation decision. The " +
        "platform\u2019s AI assistant is off by default, keeping every review " +
        "decision with a human. I prepared the Requirements Traceability " +
        "Matrix (RTM) linking each requirement to screens and test cases, " +
        "and the in-scope coverage report used for quality review, and I " +
        "enforce release readiness through PR reviews and GitHub CI " +
        "contract checks.",
      "I apply the same documentation discipline in my Computer " +
        "Engineering thesis, an OCR-integrated Braille terminal where I " +
        "prepared quality planning documentation (QMS and APQP coursework) " +
        "covering team structure, testing, and document compilation. As " +
        "Team Leader of Xontrix (April \u2013 July 2026), I managed the " +
        "GitHub repository with branch protection and backups and maintained " +
        "a full log of technical issues and resolutions \u2014 the kind of " +
        "audit-trail habit that carries directly into GRC practice.",
      "As President of PUP Seeds of the Nations (August 2025 \u2013 August " +
        "2026), I scoped requirements and documentation for Harvest, an " +
        "automated member-tracking platform, and coordinated with an " +
        "external IT Consultant from Deloitte to plan and deliver a " +
        "Python Mentorship Workshop \u2014 experience in cross-functional " +
        "communication and structured project governance that I would " +
        "bring to your team.",
      "As an Enterprise Networking Cadet at Cisco NetConnect PUP Manila, " +
        "I am actively preparing for the Cisco CCNA 200-301, practising " +
        "OSPF, RSTP, WLC, DHCP snooping, and Dynamic ARP Inspection. " +
        "Network security fundamentals and an understanding of how data " +
        "moves and where controls sit complement any GRC role that covers " +
        "infrastructure risk.",
      "With hands-on experience in access control, audit-style " +
        "traceability, quality planning, and responsible-AI design, I am " +
        "ready to contribute meaningfully to your GRC team. Thank you for " +
        "your time and consideration; I would welcome the chance to discuss " +
        "my qualifications further.",
    ],
    signOff: "Sincerely,",
    signeeName: "Cielle Mae C. Peñamora",
    signeeRole:
      "BS Computer Engineering \u2022 Backend Lead, TALAS | " +
      "Cisco NetConnect Cadet, PUP Manila",
  },
});
