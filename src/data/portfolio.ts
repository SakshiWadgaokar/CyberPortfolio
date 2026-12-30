// ============================================================================
// Central Editable Portfolio Data File — Sakshi Wadgaokar
// Single source of truth for all 10 sections and project detail pages.
//
// AUTHENTICITY RULES:
// - Never invent dates, metrics, screenshots, accuracy percentages, revenue,
//   client counts, employee counts, or publication statuses.
// - Keep unconfirmed fields `undefined` with `audit.state = 'pending-confirmation'`.
// - Phone number is kept strictly private and omitted from public bundles.
// ============================================================================

export type VerificationState = "verified" | "pending-confirmation";

export interface AuditMeta {
  state: VerificationState;
  pendingFields?: readonly string[];
  authenticityNote?: string;
}

export type ProjectId =
  | "aegisx"
  | "android-malware-classification"
  | "sca-ueba"
  | "llm-soc-analyst"
  | "master-vapt-tool"
  | "neuro-symbolic-forensics";

export type ProjectStatus = "completed" | "prototype" | "research";

export type ExperienceCategory =
  | "internship"
  | "entrepreneurship"
  | "leadership";

export type PublicationStatus =
  | "published"
  | "accepted"
  | "under-review"
  | "preprint"
  | "manuscript"
  | "unconfirmed";

export type ContactBackendStrategy =
  | "resend"
  | "smtp"
  | "formspree"
  | "mailto-fallback";

export interface SiteConfig {
  siteTitle: string;
  metaDescription: string;
  locale: string;
  canonicalUrl?: string;
  contactDelivery: {
    strategy: ContactBackendStrategy;
    endpointOrProviderNote?: string;
  };
  privacy: {
    /** Strictly private — MUST remain false */
    showPhonePublicly: boolean;
    /** Resume is currently being prepared — keep inactive */
    enablePublicResumeDownload: boolean;
  };
  audit: AuditMeta;
}

export interface ProfileData {
  fullName: string;
  monogram: string;
  primaryTagline: string;
  heroHeadline: {
    line1: string;
    line2Prefix: string;
    line2Emphasis: string;
    line2Suffix: string;
  };
  supportingSummary: string;
  identityRoles: readonly string[];
  email: string;
  linkedInUrl: string;
  githubUrl: string;
  secureForgeUrl: string;
  locationLabel?: string;
  profilePhoto: {
    /** Provide an authentic approved photo path (e.g., "/images/sakshi.webp"). Never use AI-generated portraits. */
    src?: string;
    alt: string;
    isVerifiedAuthenticPhoto: boolean;
  };
  resume: {
    /** Resume is currently being prepared — keep inactive */
    filePath?: string;
    statusLabel: string;
    lastUpdatedLabel?: string;
    isLatestApproved: boolean;
  };
  audit: AuditMeta;
}

export interface AboutChapter {
  number: string; // "01".."06"
  id: string;
  title: string;
  label: string;
  narrative: string;
  focusTag: string;
  audit: AuditMeta;
}

export type SkillCategoryCode = "01" | "02" | "03" | "04" | "05" | "06";

export interface SkillItem {
  name: string;
  confirmedPracticed: boolean;
}

export interface SkillHighlight {
  number: string; // "01", "02", "03"
  title: string;
  description: string;
  practicalApplication: string;
  relevantContext: string;
}

export interface SkillCategory {
  code: SkillCategoryCode;
  id: string;
  title: string;
  summary: string;
  highlights: readonly SkillHighlight[];
  items: readonly SkillItem[];
  audit: AuditMeta;
}

export interface HighlightItem {
  id: string;
  label: string;
  iconKey:
    | "shield"
    | "terminal"
    | "building"
    | "graduation-cap"
    | "cpu"
    | "search"
    | "code"
    | "network";
}

export interface ProjectVisual {
  src: string;
  alt: string;
  caption: string;
  kind: "screenshot" | "architecture-diagram" | "workflow-diagram";
  isVerifiedAuthentic: boolean;
}

export interface ProjectArchitectureStep {
  step: string; // "01", "02", "03", "04"
  label: string;
  detail: string;
}

export interface ProjectEntry {
  id: ProjectId;
  slug: string;
  number: string; // "01".."06"
  status: ProjectStatus;
  statusLabel: string;
  category: string;
  title: string;
  subtitle: string;
  shortIntro: string;
  problemStatement: string;
  objective: string;
  individualContribution?: string;
  confirmedFacts: readonly string[];
  previousNameOrEvolutionNote?: string;
  architectureSteps: readonly ProjectArchitectureStep[];
  implementationDetails: readonly string[];
  techStack: readonly string[];
  datasetDetails?: string;
  evaluationNote: string;
  links?: {
    repoUrl?: string;
    demoUrl?: string;
    documentationUrl?: string;
  };
  visuals?: readonly ProjectVisual[];
  audit: AuditMeta;
}

export interface ExperienceEntry {
  id: string;
  category: ExperienceCategory;
  role: string;
  organization: string;
  location?: string;
  organizationUrl?: string;
  verifiedScopeAreas: readonly string[];
  startDate?: string;
  endDate?: string;
  durationLabel?: string;
  workMode?: "onsite" | "remote" | "hybrid";
  verifiedAccomplishments?: readonly string[];
  audit: AuditMeta;
}

export interface EducationEntry {
  id: string;
  level: "postgraduate" | "undergraduate" | "higher-secondary" | "secondary";
  degreeOrCredential: string;
  specialization?: string;
  institutionOrBoard: string;
  location?: string;
  scoreLabel: "CGPA" | "Percentage";
  scoreValue: string;
  scoreNote?: string;
  period?: string;
  scoreVerifiedLatest: boolean;
  audit: AuditMeta;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  completionYear?: string;
  credentialId?: string;
  credentialUrl?: string;
  audit: AuditMeta;
}

export interface ResearchEntry {
  id: string;
  title: string;
  status: PublicationStatus;
  venue?: string;
  publicationYear?: string;
  doiOrPaperUrl?: string;
  individualContribution?: string;
  abstractSummary?: string;
  audit: AuditMeta;
}

export interface ContactSectionContent {
  headlinePrefix: string;
  headlineEmphasis: string;
  headlineSuffix: string;
  supportingText: string;
  footerCopyright: string;
}

export interface PortfolioData {
  siteConfig: SiteConfig;
  profile: ProfileData;
  aboutChapters: readonly AboutChapter[];
  skillCategories: readonly [
    SkillCategory,
    SkillCategory,
    SkillCategory,
    SkillCategory,
    SkillCategory,
    SkillCategory,
  ];
  highlights: readonly HighlightItem[];
  featuredProjects: readonly ProjectEntry[];
  experience: readonly ExperienceEntry[];
  education: readonly EducationEntry[];
  certifications: readonly CertificationEntry[];
  research: readonly ResearchEntry[];
  contactSection: ContactSectionContent;
}

export const portfolioData: PortfolioData = {
  siteConfig: {
    siteTitle: "Sakshi Wadgaokar | Cybersecurity Engineer & Security Researcher",
    metaDescription:
      "M.Tech Cyber Security and Digital Forensics student, cybersecurity practitioner, and founder of Secure Forge Technologies focused on threat detection, network security, and intelligent security systems.",
    locale: "en_IN",
    canonicalUrl: undefined,
    contactDelivery: {
      strategy: "resend",
      endpointOrProviderNote:
        "Uses /api/contact with Resend when RESEND_API_KEY is configured, otherwise provides a transparent mailto + copy fallback.",
    },
    privacy: {
      showPhonePublicly: false,
      enablePublicResumeDownload: true,
    },
    audit: {
      state: "verified",
      authenticityNote:
        "Phone number intentionally omitted from public data bundle.",
    },
  },

  profile: {
    fullName: "Sakshi Wadgaokar",
    monogram: "SW",
    primaryTagline:
      "Securing Systems. Investigating Threats. Building Intelligent Defenses.",
    heroHeadline: {
      line1: "Engineering Security.",
      line2Prefix: "Building ",
      line2Emphasis: "Intelligent Defenses",
      line2Suffix: ".",
    },
    supportingSummary:
      "M.Tech Cyber Security and Digital Forensics student, cybersecurity practitioner and technology builder focused on information security, threat detection and intelligent security systems.",
    identityRoles: [
      "Cybersecurity Engineer",
      "Security Researcher",
      "Information Security",
      "Security Automation",
    ],
    email: "sakshiwadgaokar1@gmail.com",
    linkedInUrl: "https://linkedin.com/in/sakshi-wadgaonkar-5bb4ab308",
    githubUrl: "https://github.com/SakshiWadgaokar",
    secureForgeUrl: "https://secureforgetechnologies.com",
    locationLabel: undefined,
    profilePhoto: {
      src: undefined, // Authentic photo pending — monogram placeholder rendered until provided
      alt: "Sakshi Wadgaokar portrait",
      isVerifiedAuthenticPhoto: false,
    },
    resume: {
      filePath: "/resume/Sakshi-Wadgaokar-Resume.pdf",
      statusLabel: "Download Resume",
      lastUpdatedLabel: "2026",
      isLatestApproved: true,
    },
    audit: {
      state: "pending-confirmation",
      pendingFields: ["profilePhoto.src"],
      authenticityNote:
        "Never use an AI-generated portrait as a substitute for Sakshi's real photograph. Resume PDF approved and active; phone remains hidden from web UI/JSON-LD.",
    },
  },

  aboutChapters: [
    {
      number: "01",
      id: "foundation",
      title: "Foundation",
      label: "B.E. Computer Engineering",
      narrative:
        "Started with Computer Engineering at Keystone School of Engineering, Pune, developing a strong interest in programming, computer systems and technology.",
      focusTag: "Systems & Fundamentals",
      audit: { state: "verified" },
    },
    {
      number: "02",
      id: "cybersecurity",
      title: "Cybersecurity",
      label: "Defensive Thinking",
      narrative:
        "Developed a focused interest in cybersecurity, vulnerability assessment, network security and threat analysis — examining how systems fail and how they can be hardened.",
      focusTag: "VAPT & Network Security",
      audit: { state: "verified" },
    },
    {
      number: "03",
      id: "leadership",
      title: "Leadership",
      label: "Cyber Security Cell President",
      narrative:
        "Served as Cyber Security Cell President at Keystone School of Engineering, organizing cybersecurity workshops and Capture The Flag (CTF) activities.",
      focusTag: "Community & CTF",
      audit: { state: "verified" },
    },
    {
      number: "04",
      id: "industry-exposure",
      title: "Industry Exposure",
      label: "Applied Internships",
      narrative:
        "Worked across cybersecurity analysis, Python development and web development internships at Pratishri IT Solutions Pvt. Ltd. and CodSoft, bridging security assessments with software engineering.",
      focusTag: "Security & Software Engineering",
      audit: { state: "verified" },
    },
    {
      number: "05",
      id: "research-and-engineering",
      title: "Research and Engineering",
      label: "VIT Bhopal University",
      narrative:
        "Currently pursuing an M.Tech in Computer Science and Engineering — Cyber Security and Digital Forensics at VIT Bhopal University, focusing on cybersecurity research and intelligent security systems.",
      focusTag: "M.Tech Research · 2026–2028",
      audit: { state: "verified" },
    },
    {
      number: "06",
      id: "building",
      title: "Building",
      label: "Founder & CEO",
      narrative:
        "Founded Secure Forge Technologies to work on cybersecurity and VAPT, secure architecture consulting, security auditing, custom software development and technology solutions.",
      focusTag: "Secure Forge Technologies",
      audit: {
        state: "verified",
        authenticityNote:
          "Do not invent company revenue, number of clients, employee count, or business achievements.",
      },
    },
  ],

  skillCategories: [
    {
      code: "01",
      id: "cybersecurity-infosec",
      title: "Cybersecurity and Information Security",
      summary:
        "Core defensive engineering, security assessments, vulnerability analysis, and forensic foundations.",
      highlights: [
        {
          number: "01",
          title: "Vulnerability Assessment & Penetration Testing",
          description:
            "Identifying security weaknesses, evaluating exposure severity, and conducting structured assessment activities.",
          practicalApplication:
            "Threat analysis, vulnerability scanning workflows, and risk-informed security reporting.",
          relevantContext: "Pratishri IT Solutions Internship & Secure Forge Technologies",
        },
        {
          number: "02",
          title: "Web Application & Network Security",
          description:
            "Protecting web-facing services and networked environments against malicious traffic and common attack vectors.",
          practicalApplication:
            "Request inspection, defensive traffic classification, and security auditing.",
          relevantContext: "AegisX (AI-Powered WAF) & Security Assessment Activities",
        },
        {
          number: "03",
          title: "Digital Forensics & Risk Management",
          description:
            "Systematic artifact examination, incident-oriented thinking, and risk prioritization across software and infrastructure.",
          practicalApplication:
            "Static APK analysis, malware family investigation, and insider-threat anomaly monitoring.",
          relevantContext: "M.Tech Cyber Security & Digital Forensics · Android Malware Analysis",
        },
      ],
      items: [
        { name: "Vulnerability Assessment and Penetration Testing", confirmedPracticed: true },
        { name: "Threat Analysis", confirmedPracticed: true },
        { name: "Risk Assessment", confirmedPracticed: true },
        { name: "Network Security", confirmedPracticed: true },
        { name: "Web Application Security", confirmedPracticed: true },
        { name: "Security Fundamentals", confirmedPracticed: true },
        { name: "Digital Forensics", confirmedPracticed: true },
        { name: "Security Auditing", confirmedPracticed: true },
        { name: "SOC & SIEM Concepts", confirmedPracticed: true },
        { name: "Incident Triage", confirmedPracticed: true },
        { name: "Log & Alert Analysis", confirmedPracticed: true },
        { name: "UEBA & Database Activity Monitoring (DAM)", confirmedPracticed: true },
      ],
      audit: { state: "verified" },
    },
    {
      code: "02",
      id: "security-tools",
      title: "Security Tools and Platforms",
      summary:
        "Hands-on platforms personally practiced across reconnaissance, packet analysis, web testing, scanning, and lab virtualization.",
      highlights: [
        {
          number: "01",
          title: "Reconnaissance & Traffic Inspection",
          description:
            "Host discovery, service enumeration, and packet-level inspection to understand exposed surfaces and network behavior.",
          practicalApplication:
            "Network scanning with Nmap and protocol inspection using Wireshark.",
          relevantContext: "Cybersecurity Practice & Network Security Labs",
        },
        {
          number: "02",
          title: "Web Testing & Vulnerability Scanning",
          description:
            "Intercepting HTTP/HTTPS traffic, testing web application logic, and running structured vulnerability scans.",
          practicalApplication:
            "Web application security testing with Burp Suite, Metasploit, and Nessus / OpenVAS.",
          relevantContext: "VAPT Workflows & Security Assessments",
        },
        {
          number: "03",
          title: "Isolated Security Lab Environments",
          description:
            "Operating dedicated testing distributions and virtualized sandboxes for safe assessment and experimentation.",
          practicalApplication:
            "Security lab management with Kali Linux and VMware virtualization.",
          relevantContext: "Academic Labs & Malware Analysis Environment",
        },
      ],
      items: [
        { name: "Nmap", confirmedPracticed: true },
        { name: "Wireshark", confirmedPracticed: true },
        { name: "Burp Suite", confirmedPracticed: true },
        { name: "Metasploit", confirmedPracticed: true },
        { name: "Nessus / OpenVAS", confirmedPracticed: true },
        { name: "Kali Linux", confirmedPracticed: true },
        { name: "VMware", confirmedPracticed: true },
      ],
      audit: { state: "verified" },
    },
    {
      code: "03",
      id: "network-infrastructure",
      title: "Network and Infrastructure Security",
      summary:
        "Protocol-level fundamentals, perimeter controls, monitoring concepts, and Linux system administration.",
      highlights: [
        {
          number: "01",
          title: "Core Protocols & Traffic Mechanics",
          description:
            "Understanding packet flow, name resolution, transport reliability, and encrypted web communications.",
          practicalApplication:
            "Analyzing TCP/IP, DNS, and HTTP/HTTPS behavior during troubleshooting and security checks.",
          relevantContext: "Network Security Studies & Internship Work",
        },
        {
          number: "02",
          title: "Perimeter Defense & Monitoring",
          description:
            "Applying layered defense through traffic filtering, routing awareness, and intrusion detection/prevention concepts.",
          practicalApplication:
            "Firewall rule concepts, IDS/IPS positioning, and routing/switching fundamentals.",
          relevantContext: "AegisX WAF & Pratishri IT Solutions Internship",
        },
        {
          number: "03",
          title: "Linux Systems & Troubleshooting",
          description:
            "Working comfortably in Linux environments for diagnostics, tooling, and security lab operations.",
          practicalApplication:
            "Command-line system navigation, service verification, and network troubleshooting.",
          relevantContext: "Kali Linux Labs & Deployment Fundamentals",
        },
      ],
      items: [
        { name: "TCP/IP", confirmedPracticed: true },
        { name: "DNS", confirmedPracticed: true },
        { name: "HTTP/HTTPS", confirmedPracticed: true },
        { name: "Network protocols", confirmedPracticed: true },
        { name: "Routing and switching", confirmedPracticed: true },
        { name: "Firewalls", confirmedPracticed: true },
        { name: "IDS/IPS", confirmedPracticed: true },
        { name: "Network troubleshooting", confirmedPracticed: true },
        { name: "Linux systems", confirmedPracticed: true },
      ],
      audit: { state: "verified" },
    },
    {
      code: "04",
      id: "programming-development",
      title: "Programming and Development",
      summary:
        "Full-stack software engineering foundations supporting security automation, web applications, and data-backed systems.",
      highlights: [
        {
          number: "01",
          title: "Backend Logic & Security Scripting",
          description:
            "Writing structured programs for automation, problem-solving, and data analysis across Python, Java, and SQL.",
          practicalApplication:
            "Utility development (calculator, text editor, contact organizer), database querying, and ML pipelines.",
          relevantContext: "CodSoft Python Internship & Academic Projects",
        },
        {
          number: "02",
          title: "Modern Web Application Engineering",
          description:
            "Building responsive frontend interfaces and server-side services with clean component architecture.",
          practicalApplication:
            "HTML, CSS, JavaScript, React.js, and Node.js web applications.",
          relevantContext: "CodSoft Web Development Internship & Secure Forge Technologies",
        },
        {
          number: "03",
          title: "Relational & Document Databases",
          description:
            "Modeling application state, querying structured records, and understanding database access patterns.",
          practicalApplication:
            "Working with MySQL and MongoDB across software projects and database security research.",
          relevantContext: "SCA-UEBA & Full-Stack Web Applications",
        },
      ],
      items: [
        { name: "Python", confirmedPracticed: true },
        { name: "pycryptodome (AES-128-CBC, DES-CBC, RSA-2048/OAEP)", confirmedPracticed: true },
        { name: "TypeScript", confirmedPracticed: true },
        { name: "JavaScript", confirmedPracticed: true },
        { name: "Java", confirmedPracticed: true },
        { name: "SQL", confirmedPracticed: true },
        { name: "HTML", confirmedPracticed: true },
        { name: "CSS", confirmedPracticed: true },
        { name: "React.js", confirmedPracticed: true },
        { name: "Node.js", confirmedPracticed: true },
        { name: "MySQL", confirmedPracticed: true },
        { name: "MongoDB", confirmedPracticed: true },
      ],
      audit: { state: "verified" },
    },
    {
      code: "05",
      id: "ai-security-research",
      title: "AI and Security Research",
      summary:
        "Combining machine learning and behavioural analytics with defensive security engineering.",
      highlights: [
        {
          number: "01",
          title: "Attack & Malware Classification",
          description:
            "Applying machine learning techniques to distinguish benign activity from malicious traffic and software samples.",
          practicalApplication:
            "Web attack classification concepts and Android APK malware family categorization.",
          relevantContext: "AegisX & Android Malware Analysis System",
        },
        {
          number: "02",
          title: "Anomaly & Insider-Threat Detection",
          description:
            "Modeling user and entity baselines to surface unusual access behavior inside sensitive environments.",
          practicalApplication:
            "Behavioural profiling and anomaly detection for real-time database monitoring.",
          relevantContext: "SCA-UEBA Project",
        },
        {
          number: "03",
          title: "Security Automation & Python Tooling",
          description:
            "Developing Python-based workflows that reduce manual triage and assist threat analysis.",
          practicalApplication:
            "Automated data preparation, classification pipelines, and defensive decision workflows.",
          relevantContext: "M.Tech Research & Intelligent Security Systems",
        },
      ],
      items: [
        { name: "Machine Learning", confirmedPracticed: true },
        { name: "Anomaly Detection", confirmedPracticed: true },
        { name: "Intrusion Detection", confirmedPracticed: true },
        { name: "Behavioural Analytics", confirmedPracticed: true },
        { name: "Security Automation", confirmedPracticed: true },
        { name: "Python-based security development", confirmedPracticed: true },
        { name: "AI-powered security systems", confirmedPracticed: true },
        { name: "Firebase Genkit (gemini-2.5-flash)", confirmedPracticed: true },
        { name: "Zod Schema Validation", confirmedPracticed: true },
        { name: "Cyber Knowledge Graphs & Neuro-Symbolic Reasoning", confirmedPracticed: true },
      ],
      audit: { state: "verified" },
    },
    {
      code: "06",
      id: "development-infrastructure",
      title: "Development and Infrastructure",
      summary:
        "Version control, virtualized environments, databases, and application deployment workflows.",
      highlights: [
        {
          number: "01",
          title: "Version Control & Developer Tooling",
          description:
            "Managing iterative engineering work cleanly with reproducible source history and structured editors.",
          practicalApplication:
            "Daily source management via Git/GitHub and development inside VS Code.",
          relevantContext: "All Software & Security Projects",
        },
        {
          number: "02",
          title: "Virtualization & Lab Infrastructure",
          description:
            "Isolating operating systems and testing environments safely before production or research runs.",
          practicalApplication:
            "Managing virtual machines and sandboxed setups with VMware.",
          relevantContext: "Cybersecurity & Digital Forensics Labs",
        },
        {
          number: "03",
          title: "Web Systems & Deployment",
          description:
            "Taking database-backed web applications from local development to live hosted environments.",
          practicalApplication:
            "Database systems integration, web application development, and application deployment.",
          relevantContext: "Secure Forge Technologies & Full-Stack Projects",
        },
      ],
      items: [
        { name: "Git and GitHub", confirmedPracticed: true },
        { name: "VS Code", confirmedPracticed: true },
        { name: "VMware", confirmedPracticed: true },
        { name: "Database systems", confirmedPracticed: true },
        { name: "Web application development", confirmedPracticed: true },
        { name: "Application deployment", confirmedPracticed: true },
      ],
      audit: { state: "verified" },
    },
  ],

  highlights: [
    { id: "cell-president", label: "Cyber Security Cell President", iconKey: "shield" },
    { id: "internship", label: "Cybersecurity Internship", iconKey: "terminal" },
    { id: "founder", label: "Founder and CEO of Secure Forge Technologies", iconKey: "building" },
    { id: "mtech", label: "M.Tech Cyber Security and Digital Forensics", iconKey: "graduation-cap" },
    { id: "ai-security", label: "AI-Powered Security Development", iconKey: "cpu" },
    { id: "research", label: "Security Research", iconKey: "search" },
    { id: "python-dev", label: "Python Development", iconKey: "code" },
    { id: "network-sec", label: "Network Security", iconKey: "network" },
  ],

  featuredProjects: [
    {
      id: "aegisx",
      slug: "aegisx",
      number: "01",
      status: "completed",
      statusLabel: "Completed",
      category: "Web Application Security / AI Security",
      title: "AegisX",
      subtitle: "AI-Powered Web Application Firewall",
      shortIntro:
        "An AI-powered Web Application Firewall designed to detect and defend against malicious web traffic using machine-learning-assisted inspection.",
      problemStatement:
        "Modern web applications face continuously evolving request-level attacks that bypass rigid, signature-only filtering rules while demanding low-latency defensive visibility.",
      objective:
        "Engineer an intelligent Web Application Firewall that inspects incoming web traffic, supports threat classification and IP reputation workflows, and enables proactive defense against malicious requests.",
      confirmedFacts: [
        "Completed AI-powered Web Application Firewall project focused on detecting and defending against malicious web traffic.",
        "Evolved from earlier Guardian AI work covering web security monitoring, ML-based attack classification, and threat-intelligence concepts.",
      ],
      previousNameOrEvolutionNote:
        "Earlier prototype (Guardian AI) used Next.js, TypeScript, Firebase Genkit (gemini-2.5-flash), and Zod schemas with four LLM-driven flows, an interactive attack simulator, threat event logs view, and IP blocklist/allowlist dashboard.",
      architectureSteps: [
        {
          step: "01",
          label: "Traffic Ingress",
          detail: "Receives and normalizes incoming HTTP/HTTPS application requests for security inspection.",
        },
        {
          step: "02",
          label: "ML Classification",
          detail: "Evaluates request patterns to identify anomalous or malicious web attack traffic.",
        },
        {
          step: "03",
          label: "Reputation & Context",
          detail: "Pairs request analysis with IP management and threat-intelligence context where configured.",
        },
        {
          step: "04",
          label: "Defensive Policy",
          detail: "Flags or blocks malicious activity to protect downstream web application services.",
        },
      ],
      implementationDetails: [
        "Built an AI-assisted WAF security analysis prototype (Guardian AI lineage) using Next.js, TypeScript, Firebase Genkit (gemini-2.5-flash), and Zod schemas.",
        "Implemented four LLM-driven flows: firewall log anomaly detection (SQLi and XSS patterns), traffic suspicion evaluation, threat severity classification with recommended mitigations, and attack-log summarization.",
        "Developed an interactive attack simulator (SQLi, XSS, DDoS, Brute Force, Malware, and Benign scenarios), threat event logs view, and IP blocklist/allowlist dashboard operating on simulated event feeds.",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Firebase Genkit (gemini-2.5-flash)",
        "Zod Schema Validation",
        "Machine Learning",
        "React",
      ],
      evaluationNote:
        "Project status confirmed as Completed. Quantitative benchmark metrics, live screenshots, and direct repository links can be published here once shared and verified.",
      links: {
        repoUrl: undefined,
      },
      audit: {
        state: "pending-confirmation",
        pendingFields: [
          "individual contribution breakdown",
          "final verified screenshots",
          "direct GitHub repository link",
          "verified evaluation metrics",
        ],
        authenticityNote: "Zero fabricated accuracy percentages or screenshots.",
      },
    },
    {
      id: "android-malware-classification",
      slug: "android-malware-analysis",
      number: "02",
      status: "completed",
      statusLabel: "Completed",
      category: "Android Security / Malware Analysis / Digital Forensics",
      title: "Android Malware Analysis and Classification System",
      subtitle: "Static APK Analysis and Malware Family Classification",
      shortIntro:
        "A security and digital forensics system focused on analyzing Android APK packages and classifying malware families using a curated 2018–2022 dataset.",
      problemStatement:
        "Android applications face widespread distribution of malicious APK variants spanning hundreds of distinct malware families, making manual triage slow and difficult to scale.",
      objective:
        "Analyze Android APK artifacts systematically, extract relevant static characteristics, and classify samples across malware families to support mobile security assessment and forensic investigation.",
      confirmedFacts: [
        "Completed Android APK analysis and malware classification project.",
        "Built around a multi-year APK dataset spanning 2018–2022.",
        "Assembled dataset comprises 444 APK files across 317 distinct malware families.",
      ],
      architectureSteps: [
        {
          step: "01",
          label: "APK Corpus",
          detail: "Curated collection of 444 Android APK samples spanning 2018–2022 across 317 malware families.",
        },
        {
          step: "02",
          label: "Static Inspection",
          detail: "Examines APK structure and security-relevant attributes without executing untrusted code.",
        },
        {
          step: "03",
          label: "Feature Extraction",
          detail: "Transforms raw package artifacts into structured representations suitable for analysis.",
        },
        {
          step: "04",
          label: "Classification & Findings",
          detail: "Categorizes analyzed APK samples into malware families to support forensic review.",
        },
      ],
      implementationDetails: [
        "Structured dataset preparation across 444 APK files representing 317 malware families (2018–2022).",
        "Focuses on static analysis, feature extraction, and malware classification workflows grounded in Android application security.",
        "Designed for safe inspection inside isolated virtualized environments.",
      ],
      techStack: [
        "Android APK Analysis",
        "Static Analysis",
        "Feature Extraction",
        "Malware Classification",
        "Python",
        "Machine Learning",
      ],
      datasetDetails: "444 APK files across 317 malware families (2018–2022).",
      evaluationNote:
        "Project status confirmed as Completed with a documented 444 APK / 317 malware family dataset (2018–2022). Classification accuracy and formal performance metrics are intentionally omitted until verified numbers are provided.",
      links: {
        repoUrl: undefined,
      },
      audit: {
        state: "pending-confirmation",
        pendingFields: [
          "exact analysis tools & ML algorithms",
          "individual contribution breakdown",
          "verified classification metrics",
          "visuals & direct repository link",
        ],
        authenticityNote: "Do not invent detection accuracy or F1 scores.",
      },
    },
    {
      id: "sca-ueba",
      slug: "sca-ueba",
      number: "03",
      status: "completed",
      statusLabel: "Completed",
      category: "Database Security / UEBA / AI Security Research",
      title: "SCA-UEBA",
      subtitle: "Real-Time Database User Behaviour Anomaly Detection",
      shortIntro:
        "A security-centric User and Entity Behaviour Analytics system built to monitor database user activity, profile access patterns, and surface insider-threat anomalies.",
      problemStatement:
        "Traditional perimeter controls often miss compromised credentials and malicious insiders operating with legitimate database permissions, allowing unusual query and access patterns to go unnoticed.",
      objective:
        "Monitor database user activity continuously, build behavioural profiles, and apply machine-learning-based anomaly detection to surface suspicious access patterns for security investigation.",
      confirmedFacts: [
        "Completed Security-Centric User and Entity Behaviour Analytics project centered on database insider-threat detection.",
        "Targets real-time database user activity monitoring, behavioural profiling, anomaly detection, and investigation of unusual access patterns.",
      ],
      architectureSteps: [
        {
          step: "01",
          label: "Activity Telemetry",
          detail: "Captures database user operations and access sequences for continuous monitoring.",
        },
        {
          step: "02",
          label: "Behavioural Profiling",
          detail: "Establishes baseline user and entity usage patterns across database interactions.",
        },
        {
          step: "03",
          label: "Anomaly Detection",
          detail: "Applies ML-based analysis to flag deviations indicative of insider threats or misuse.",
        },
        {
          step: "04",
          label: "Investigation Signal",
          detail: "Surfaces suspicious database access events for structured security review.",
        },
      ],
      implementationDetails: [
        "User and Entity Behavior Analytics (UEBA) and Database Activity Monitoring (DAM) framework focused on database user behavior profiling.",
        "Applies machine-learning-based anomaly detection concepts to flag suspicious database access patterns and support proactive security monitoring.",
        "Surfaces unusual access sequences for investigation-oriented visibility inside database environments.",
      ],
      techStack: [
        "UEBA",
        "Database Activity Monitoring (DAM)",
        "Database Security",
        "Behavioural Profiling",
        "Anomaly Detection",
        "Machine Learning",
        "Python",
      ],
      evaluationNote:
        "Project status confirmed as Completed. Specific dataset names, database engine, model algorithms, verified evaluation metrics, and repository link will be published here once confirmed.",
      links: {
        repoUrl: undefined,
      },
      audit: {
        state: "pending-confirmation",
        pendingFields: [
          "exact expansion of SCA-UEBA if different",
          "dataset names & database environment",
          "specific algorithms & evaluation metrics",
          "visuals & direct repository link",
        ],
        authenticityNote: "Do not invent evaluation metrics or unconfirmed datasets.",
      },
    },
    {
      id: "llm-soc-analyst",
      slug: "llm-based-soc-analyst",
      number: "04",
      status: "prototype",
      statusLabel: "Academic Prototype",
      category: "SOC Operations / SIEM / AI Security",
      title: "LLM-Based SOC Analyst",
      subtitle: "Academic / Prototype Architecture",
      shortIntro:
        "An LLM-assisted Security Operations Center (SOC) support prototype aligned with SIEM concepts to assist L1 analysts with security alert analysis, log analysis, and incident triage.",
      problemStatement:
        "Security Operations Center (SOC) L1 analysts process high volumes of raw alerts and logs that require rapid context gathering, correlation, and structured summarization before escalation.",
      objective:
        "Design an academic LLM-assisted SOC support prototype that streamlines alert analysis, log summarization, threat intelligence context enrichment, and incident triage workflows.",
      confirmedFacts: [
        "Designed an LLM-assisted Security Operations Center (SOC) support prototype aligned with SIEM concepts to assist L1 analysts.",
        "Scoped strictly as an academic prototype rather than autonomous incident response or production SIEM deployment.",
      ],
      architectureSteps: [
        {
          step: "01",
          label: "SIEM Alerts & Logs",
          detail: "Ingests structured security alert records and log entries aligned with SIEM concepts.",
        },
        {
          step: "02",
          label: "LLM Triage & Context",
          detail: "Assists with alert analysis, summarization, and threat intelligence context enrichment.",
        },
        {
          step: "03",
          label: "Incident Support",
          detail: "Organizes triage notes and structured incident response support workflows for L1 analysts.",
        },
        {
          step: "04",
          label: "Analyst Review",
          detail: "Keeps human analysts in control — scoped as an academic support prototype.",
        },
      ],
      implementationDetails: [
        "Designed an LLM-assisted SOC support prototype aligned with SIEM concepts for L1 alert analysis, log analysis, and incident triage.",
        "Structured alert summarization, threat intelligence context enrichment, and incident response support workflows.",
        "Explicitly scoped as an academic prototype rather than autonomous incident response or production SIEM deployment.",
      ],
      techStack: [
        "SOC & SIEM Concepts",
        "Incident Triage",
        "Log & Alert Analysis",
        "LLM-Assisted Workflows",
        "Threat Intelligence Concepts",
      ],
      evaluationNote:
        "Scoped strictly as an academic prototype architecture rather than a production SIEM deployment or autonomous response tool. No production benchmarks or SLA metrics are claimed.",
      links: {
        repoUrl: undefined,
      },
      audit: {
        state: "verified",
        authenticityNote: "Scoped explicitly as an academic prototype from approved resume.",
      },
    },
    {
      id: "master-vapt-tool",
      slug: "master-vapt-tool",
      number: "05",
      status: "completed",
      statusLabel: "Academic Utility",
      category: "VAPT / Web & Network Security",
      title: "Master VAPT Tool",
      subtitle: "Academic Security Testing Utility",
      shortIntro:
        "A centralized Vulnerability Assessment and Penetration Testing (VAPT) utility organizing reconnaissance, service enumeration, vulnerability identification, risk classification, and reporting.",
      problemStatement:
        "Academic web and network security assessments often span fragmented manual steps, making it difficult to keep findings consistently structured and documented.",
      objective:
        "Unify core VAPT assessment stages into a single structured utility supporting consistent findings organization, risk classification, and assessment reporting.",
      confirmedFacts: [
        "Designed a centralized VAPT utility organizing web application and network security assessment stages.",
        "Covers reconnaissance, service enumeration, vulnerability identification, findings organization, risk classification, and assessment reporting.",
      ],
      architectureSteps: [
        {
          step: "01",
          label: "Recon & Enumeration",
          detail: "Organizes initial discovery and service enumeration stages across web and network targets.",
        },
        {
          step: "02",
          label: "Vulnerability Identification",
          detail: "Structures identification checks aligned with web application and network assessment practices.",
        },
        {
          step: "03",
          label: "Risk Classification",
          detail: "Categorizes discovered security findings consistently for review and prioritization.",
        },
        {
          step: "04",
          label: "Assessment Reporting",
          detail: "Standardizes academic security documentation into organized assessment outputs.",
        },
      ],
      implementationDetails: [
        "Centralized VAPT workflow organizing web application and network security assessment stages including reconnaissance, service enumeration, and vulnerability identification.",
        "Built structured workflow stages for security findings organization, risk classification, and assessment reporting to standardize academic security documentation.",
      ],
      techStack: [
        "VAPT Workflows",
        "Reconnaissance & Enumeration",
        "Vulnerability Identification",
        "Risk Classification",
        "Security Assessment Reporting",
      ],
      evaluationNote:
        "Built as an academic security testing utility to organize and standardize VAPT assessment stages and documentation. Quantitative scanning benchmarks are not claimed.",
      links: {
        repoUrl: undefined,
      },
      audit: {
        state: "verified",
        authenticityNote: "Grounded directly in approved resume entry.",
      },
    },
    {
      id: "neuro-symbolic-forensics",
      slug: "neuro-symbolic-cognitive-cyber-graphs",
      number: "06",
      status: "research",
      statusLabel: "Ongoing Research",
      category: "Digital Forensics / Neuro-Symbolic AI / Research",
      title: "Neuro-Symbolic Cognitive Cyber Graphs for Digital Forensics",
      subtitle: "Academic Research — Ongoing / Methodology",
      shortIntro:
        "An ongoing digital forensics research methodology combining neuro-symbolic reasoning and cognitive cyber knowledge graphs for evidence correlation and explainable attack reconstruction.",
      problemStatement:
        "Complex digital investigations span heterogeneous artifacts where black-box correlation models lack the interpretability needed for defensible forensic reasoning.",
      objective:
        "Develop an evidence-based, explainable forensic methodology combining neuro-symbolic reasoning with cognitive cyber knowledge graphs to model entity relationships and reconstruct attack paths.",
      confirmedFacts: [
        "Developing a research-oriented digital forensics methodology combining neuro-symbolic reasoning and cognitive cyber knowledge graphs.",
        "Ongoing research methodology; experimental benchmarking has not yet been completed.",
      ],
      architectureSteps: [
        {
          step: "01",
          label: "Forensic Evidence",
          detail: "Collects and normalizes multi-source digital artifacts for correlation.",
        },
        {
          step: "02",
          label: "Cognitive Cyber Graph",
          detail: "Models forensic entities, artifacts, and relationships inside structured knowledge graphs.",
        },
        {
          step: "03",
          label: "Neuro-Symbolic Reasoning",
          detail: "Combines structured symbolic inference with pattern-oriented analytical reasoning.",
        },
        {
          step: "04",
          label: "Explainable Reconstruction",
          detail: "Supports evidence-based attack relationship reconstruction and investigative interpretability.",
        },
      ],
      implementationDetails: [
        "Combines neuro-symbolic reasoning and cognitive cyber knowledge graphs for forensic evidence correlation, entity-relationship modeling, and attack relationship reconstruction.",
        "Focuses on evidence-based and explainable forensic reasoning to strengthen investigative interpretability.",
      ],
      techStack: [
        "Digital Forensics",
        "Cyber Knowledge Graphs",
        "Neuro-Symbolic Reasoning",
        "Evidence Correlation",
        "Explainable AI",
      ],
      evaluationNote:
        "Ongoing research methodology — experimental benchmarking has not yet been completed. No experimental results or performance claims are published.",
      links: {
        repoUrl: undefined,
      },
      audit: {
        state: "verified",
        authenticityNote: "Explicitly labeled ongoing research with benchmarking not yet completed.",
      },
    },
  ],

  experience: [
    {
      id: "pratishri-it",
      category: "internship",
      role: "Cyber Security Analyst Intern (Paid Internship)",
      organization: "Pratishri IT Solutions Pvt. Ltd.",
      location: "Pune, India",
      startDate: "Jun 2026",
      endDate: "Dec 2026",
      durationLabel: "Jun 2026 – Dec 2026",
      verifiedScopeAreas: [
        "Threat analysis",
        "Vulnerability assessment",
        "Network security",
        "Risk management",
        "Security assessment activities",
      ],
      verifiedAccomplishments: [
        "Conducted threat analysis and structured cybersecurity analysis workflows to identify potential exposures and support defensive readiness.",
        "Assisted with vulnerability assessment activities by identifying, evaluating, and documenting security weaknesses to inform remediation prioritization.",
        "Supported network security reviews and security assessment workflows aimed at strengthening system defenses in alignment with security best practices.",
        "Contributed to risk management documentation and ongoing security evaluation routines to protect digital assets and infrastructure.",
      ],
      audit: { state: "verified" },
    },
    {
      id: "codsoft-python",
      category: "internship",
      role: "Python Developer Intern",
      organization: "CodSoft",
      verifiedScopeAreas: [
        "Python development",
        "Problem-solving",
        "Software development",
        "Calculator, text editor and contact organizer projects",
      ],
      audit: { state: "pending-confirmation", pendingFields: ["exact dates", "workMode"] },
    },
    {
      id: "codsoft-web",
      category: "internship",
      role: "Web Development Intern",
      organization: "CodSoft",
      verifiedScopeAreas: [
        "HTML, CSS and JavaScript",
        "React.js and Node.js",
        "Frontend and backend development",
        "Responsive web applications",
      ],
      audit: { state: "pending-confirmation", pendingFields: ["exact dates", "workMode"] },
    },
    {
      id: "secure-forge",
      category: "entrepreneurship",
      role: "Founder and CEO",
      organization: "Secure Forge Technologies",
      organizationUrl: "https://secureforgetechnologies.com",
      verifiedScopeAreas: [
        "Cybersecurity and VAPT",
        "Secure architecture consulting",
        "Website and application development",
        "Custom software development",
        "Security auditing",
        "Digital transformation and technology solutions",
      ],
      audit: {
        state: "pending-confirmation",
        pendingFields: ["founding date"],
        authenticityNote: "Do not invent revenue, clients, or employee count.",
      },
    },
    {
      id: "cyber-security-cell",
      category: "leadership",
      role: "Cyber Security Cell President",
      organization: "Keystone School of Engineering",
      location: "Pune",
      verifiedScopeAreas: [
        "Organizing cybersecurity workshops",
        "Organizing Capture The Flag (CTF) activities",
      ],
      audit: { state: "pending-confirmation", pendingFields: ["tenure dates", "verified highlights"] },
    },
  ],

  education: [
    {
      id: "mtech-vit-bhopal",
      level: "postgraduate",
      degreeOrCredential: "Master of Technology (M.Tech)",
      specialization:
        "Computer Science and Engineering – Cyber Security and Digital Forensics",
      institutionOrBoard: "VIT Bhopal University",
      scoreLabel: "CGPA",
      scoreValue: "9.09/10",
      scoreNote: "Current Academic CGPA",
      period: "2026–2028",
      scoreVerifiedLatest: true,
      audit: { state: "verified" },
    },
    {
      id: "be-keystone",
      level: "undergraduate",
      degreeOrCredential: "Bachelor of Engineering (B.E.)",
      specialization: "Computer Engineering",
      institutionOrBoard:
        "Keystone School of Engineering, Pune (Savitribai Phule Pune University)",
      period: "2022–2026",
      scoreLabel: "CGPA",
      scoreValue: "9.70/10",
      scoreVerifiedLatest: true,
      audit: { state: "verified" },
    },
  ],

  certifications: [
    {
      id: "linkedin-threat-landscape",
      title: "The Cyber Security Threat Landscape",
      issuer: "LinkedIn Learning",
      audit: { state: "pending-confirmation", pendingFields: ["completionYear", "credentialUrl"] },
    },
    {
      id: "nptel-ml",
      title: "Machine Learning",
      issuer: "NPTEL, IIT Madras",
      audit: { state: "pending-confirmation", pendingFields: ["completionYear", "credentialUrl"] },
    },
    {
      id: "apna-college-web",
      title: "Web Development",
      issuer: "Apna College",
      audit: { state: "pending-confirmation", pendingFields: ["completionYear", "credentialUrl"] },
    },
    {
      id: "accenture-se-sim",
      title: "Software Engineering Job Simulation",
      issuer: "Accenture",
      audit: { state: "pending-confirmation", pendingFields: ["completionYear", "credentialUrl"] },
    },
    {
      id: "tcs-esg-sim",
      title: "ESG Job Simulation",
      issuer: "TCS",
      audit: { state: "pending-confirmation", pendingFields: ["completionYear", "credentialUrl"] },
    },
  ],

  research: [
    {
      id: "public-cloud-container-blockchain",
      title:
        "Enhancing Public Cloud Using Containerization and Blockchain Technology.",
      status: "unconfirmed",
      audit: {
        state: "pending-confirmation",
        pendingFields: [
          "publication venue",
          "publication year",
          "DOI or paper link",
          "publication status",
          "individual contribution",
        ],
        authenticityNote: "Do not label as published unless confirmed.",
      },
    },
    {
      id: "ai-waf-cyberattacks",
      title: "AI WAF for Detecting and Preventing Cyberattacks",
      status: "unconfirmed",
      audit: {
        state: "pending-confirmation",
        pendingFields: [
          "publication venue",
          "publication year",
          "DOI or paper link",
          "publication status",
          "individual contribution",
        ],
        authenticityNote: "Do not label as published unless confirmed.",
      },
    },
  ],

  contactSection: {
    headlinePrefix: "Let's Build Something ",
    headlineEmphasis: "Secure",
    headlineSuffix: ".",
    supportingText:
      "Interested in cybersecurity, security research, technology and solving real-world security challenges? Let's connect.",
    footerCopyright: "Sakshi Wadgaokar © 2026",
  },
};
