/* =========================================================
   EDIT YOUR DETAILS HERE
   Everything on the site is generated from this file.
   Edit, save, and refresh the browser.
   Content taken from Joan's resumes (E:\joan, software + core versions).
   ========================================================= */

const PORTFOLIO = {
  name: "Joan T",
  initials: "JT",
  roles: ["Full-Stack Developer", "VLSI & Embedded Enthusiast", "ECE Student"], // typed one after another in the hero
  tagline:
    "Third-year Electronics and Communication Engineering student who builds full-stack web and mobile apps, and designs hardware from RTL to GDSII. Seeking a software or VLSI / embedded internship.",
  location: "Coimbatore, India",
  email: "joanece07@gmail.com",
  resume: "resume.pdf", // software version
  resumeCore: "resume-core.pdf", // core / VLSI version — set to "" to hide this button
  photo: "", // e.g. "assets/me.jpg" — leave empty to show initials

  socials: {
    github: "https://github.com/JOANT3",
    linkedin: "https://www.linkedin.com/in/joan-t-7404b2355",
  },

  about: [
    "I'm a third-year B.E. Electronics and Communication Engineering student at Hindusthan College of Engineering and Technology, Coimbatore, with a CGPA of 8.2.",
    "I work on both sides of the stack: React, TypeScript, Node.js and FastAPI for web and Android apps, and Verilog, Cadence and Synopsys tools, ESP32 and KiCad on the hardware side.",
    "I've led teams in three hackathons, taking each one from a problem statement to a working product, including a Top 10 finish at Young Indians (Yi).",
  ],

  stats: [
    { value: "8.2", label: "CGPA" },
    { value: "3", label: "Hackathon teams led" },
    { value: "Top 10", label: "Young Indians (Yi)" },
  ],

  skills: [
    { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "C", "Verilog HDL", "C++ (basics)"] },
    { group: "Frontend", items: ["HTML", "CSS", "React", "Vite", "Tailwind CSS", "Three.js"] },
    { group: "Backend & Mobile", items: ["Node.js", "Express", "Socket.IO", "FastAPI", "REST APIs", "Capacitor (Android)"] },
    { group: "Databases", items: ["MySQL", "MongoDB", "SQLite"] },
    { group: "VLSI / Digital", items: ["RTL Design", "Functional Simulation", "Logic Synthesis", "Physical Design", "Timing Analysis", "FPGA Flow"] },
    { group: "Embedded & Electronics", items: ["ESP32", "Arduino", "Sensor Interfacing", "UART / SPI / I2C", "PCB Design", "Hardware Debugging"] },
    { group: "EDA Tools", items: ["Synopsys VCS", "Design Compiler", "Cadence Xcelium", "Genus", "Innovus", "KiCad", "Multisim", "MATLAB"] },
    { group: "Tools", items: ["Git", "GitHub", "VS Code", "Linux", "GitHub Copilot"] },
  ],

  // Software projects
  projects: [
    {
      title: "RainPool",
      description:
        "Parametric crop insurance for small farmers (HACKS 4.0, FinTech, ongoing). Mobile-first React app in English and Tamil, a FastAPI backend that verifies signed sensor readings and flags fraud with an IsolationForest model, and automatic payouts through a Solidity smart contract. Team lead & frontend developer.",
      tags: ["React", "TypeScript", "Tailwind", "Capacitor", "FastAPI", "Solidity"],
      github: "https://github.com/JOANT3",
      live: "",
      image: "",
    },
    {
      title: "Smart SOS Emergency Button",
      description:
        "Child-safety system, Top 10 at Young Indians (Yi). An ESP32 button sends live GPS every 15 s and an audio clip; a Node.js / Socket.IO server pushes alerts in real time to parent and police dashboards, packaged as the Sentinel 360 Android app. Team lead & full-stack developer.",
      tags: ["Node.js", "Express", "Socket.IO", "Capacitor", "ESP32"],
      github: "https://github.com/JOANT3",
      live: "",
      image: "",
    },
    {
      title: "Packaging Data DNA",
      description:
        "PPWR readiness assistant (TECHgium, ongoing). Imports packaging data from ERP files and supplier PDFs, flags conflicting or missing fields, and keeps full lineage for every value. FastAPI backend with PDF extraction and a React + Three.js frontend with a 3D packaging view. Team lead & full-stack developer.",
      tags: ["Python", "FastAPI", "SQLite", "React 19", "TypeScript", "Three.js"],
      github: "https://github.com/JOANT3",
      live: "",
      image: "",
    },
  ],

  // Hardware / VLSI section (filterable by category)
  hardwareTitle: "Hardware & VLSI",
  designs: [
    {
      title: "CardioSentinel — ECG Classifier ASIC",
      category: "VLSI",
      description:
        "Low-power chip in Verilog that sorts each ECG heartbeat into 5 classes with an on-chip neural-network engine, early exit, clock gating and SECDED ECC. Self-checking Xcelium testbench against a Python golden model; synthesized in Genus at 100 MHz and placed & routed in Innovus.",
      tags: ["Verilog", "Xcelium", "Genus", "Innovus", "Python"],
      image: "",
      link: "",
    },
    {
      title: "Smart SOS — Wearable Device & PCB",
      category: "Embedded",
      description:
        "Wearable child-safety button: first press starts an alert, the ESP32 streams GPS and a recorded audio clip, second press ends it. Designed the device PCB in KiCad.",
      tags: ["ESP32", "GPS", "KiCad", "PCB"],
      image: "",
      link: "",
    },
    {
      title: "RainPool — ESP32 Field Nodes",
      category: "IoT",
      description:
        "Field nodes with rain, soil-moisture and water-level sensors send signed readings that are cross-checked with weather data to catch fake values before any payout.",
      tags: ["ESP32", "Sensors", "IoT"],
      image: "",
      link: "",
    },
  ],

  // Education and achievements (newest first)
  timeline: [
    {
      when: "2024 — Present",
      title: "B.E. Electronics and Communication Engineering",
      place: "Hindusthan College of Engineering and Technology, Coimbatore",
      detail: "CGPA 8.2 / 10.",
    },
    {
      when: "Ongoing",
      title: "Team Lead — HACKS 4.0 & TECHgium (Team TG10)",
      place: "Hackathons",
      detail: "Leading RainPool (FinTech track) and Packaging Data DNA.",
    },
    {
      when: "Achievement",
      title: "Top 10 — Young Indians (Yi), Child Safety",
      place: "Hackathon",
      detail: "Led the team that built the Smart SOS Emergency Button.",
    },
    {
      when: "2024",
      title: "Class XII — 82%",
      place: "Lakshmi Matriculation Higher Secondary School",
      detail: "",
    },
    {
      when: "2022",
      title: "Class X — 68.4%",
      place: "A.P.C. Veerabahu Matriculation Higher Secondary School",
      detail: "",
    },
  ],

  // image opens when the card is clicked; leave it empty for a card that doesn't open
  certifications: [
    { issuer: "NPTEL", title: "Fundamentals of Artificial Intelligence", date: "Jul–Oct 2026", logo: "assets/logos/nptel.webp", image: "assets/certs/nptel-ai.webp" },
    { issuer: "NPTEL", title: "Introduction to Industry 4.0 and Industrial Internet of Things", date: "Jan–Apr 2026", logo: "assets/logos/nptel.webp", image: "assets/certs/nptel-industry-4-iiot.webp" },
    { issuer: "NPTEL", title: "Introduction to Internet of Things", date: "Jul–Oct 2025", logo: "assets/logos/nptel.webp", image: "assets/certs/nptel-iot.webp" },
    { issuer: "Intel · India Semiconductor Mission", title: "Introduction to Semiconductors", date: "Dec 2026", logo: "assets/logos/intel.webp", image: "assets/certs/intel-semiconductors.webp" },
    { issuer: "Microsoft", title: "Explore Microsoft 365 security foundations", date: "Dec 2026", logo: "assets/logos/microsoft.webp", image: "assets/certs/ms365-security.webp" },
    { issuer: "Microsoft", title: "Introduction to Microsoft 365 core services and admin controls", date: "Dec 2026", logo: "assets/logos/microsoft.webp", image: "assets/certs/ms365-core-services.webp" },
    { issuer: "Microsoft", title: "Describe cloud computing", date: "Dec 2026", logo: "assets/logos/microsoft.webp", image: "assets/certs/ms-cloud-computing.webp" },
    { issuer: "Microsoft", title: "Describe the benefits of using cloud services", date: "Dec 2026", logo: "assets/logos/microsoft.webp", image: "assets/certs/ms-cloud-benefits.webp" },
    { issuer: "Microsoft", title: "Describe cloud service types", date: "Dec 2026", logo: "assets/logos/microsoft.webp", image: "assets/certs/ms-cloud-service-types.webp" },
    { issuer: "IBM", title: "Beyond the Basics: Istio and IBM Cloud Kubernetes Service", date: "Dec 2026", logo: "assets/logos/ibm.webp", image: "assets/certs/ibm-istio-kubernetes.webp" },
    { issuer: "LinkedIn Learning", title: "Node.js Essential Training", date: "Nov 2026", logo: "assets/logos/linkedin.webp", image: "assets/certs/linkedin-nodejs.webp" },
    { issuer: "LinkedIn Learning", title: "CSS Fundamentals", date: "Nov 2026", logo: "assets/logos/linkedin.webp", image: "assets/certs/linkedin-css.webp" },
    { issuer: "LinkedIn Learning", title: "AI Pair Programming with GitHub Copilot", date: "Nov 2026", logo: "assets/logos/linkedin.webp", image: "assets/certs/linkedin-copilot.webp" },
    { issuer: "LinkedIn Learning", title: "Introduction to Linux", date: "Nov 2026", logo: "assets/logos/linkedin.webp", image: "assets/certs/linkedin-linux.webp" },
    { issuer: "Intel · IndiaAI", title: "AI Sashakt badge", logo: "assets/logos/intel.webp", image: "assets/certs/intel-ai-sashakt.webp" },
    { issuer: "TCS iON", title: "Telephone Etiquette", date: "Mar 2026", logo: "assets/logos/tcs.webp", image: "assets/certs/tcs-telephone-etiquette.webp" },
    { issuer: "TCS iON", title: "Write Effective Resume and Cover Letter", date: "Mar 2026", logo: "assets/logos/tcs.webp", image: "assets/certs/tcs-resume-cover-letter.webp" },
    { issuer: "TCS iON", title: "Email Etiquette", date: "Aug 2025", logo: "assets/logos/tcs.webp", image: "assets/certs/tcs-email-etiquette.webp" },
    { issuer: "Young Indians (Yi) · CII", title: "Child Safety Ambassador — Project Masoom", date: "Nov 2026", logo: "assets/logos/yi.webp", image: "assets/certs/yi-child-safety.webp" },
    { issuer: "Government of Tamil Nadu", title: "Pledge Against Drug Abuse Campaign", date: "Aug 2026", logo: "assets/logos/tn.webp", image: "assets/certs/drug-free-tn.webp" },
    { issuer: "NISM · SEBI", title: "National Financial Literacy Quiz 2026 — Online Round", date: "2026", logo: "assets/logos/nism.webp", image: "assets/certs/nflq-online.webp" },
    { issuer: "NISM · SEBI", title: "National Financial Literacy Quiz 2026 — College Round", date: "2026", logo: "assets/logos/nism.webp", image: "assets/certs/nflq-college.webp" },
  ],
};
