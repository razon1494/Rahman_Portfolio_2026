/* ============================================================================
 * PORTFOLIO CONFIG — edit this file to customize your site.
 *
 * Everything user-facing lives here: text, links, projects, skills, etc.
 * The rest of the site (CSS, render.js, interactions.js) reads from this.
 *
 * Tip: to change colors/fonts/spacing, edit assets/css/theme.css instead.
 * ==========================================================================*/

window.PORTFOLIO_CONFIG = {

  /* ---------- META ---------- */
  meta: {
    pageTitle: "Mohammad Arifur Rahman — ML Engineer & Researcher",
    brandShort: "M",                              // letter shown inside the nav logo square
    brandFull:  "Mohammad Arifur Rahman",         // full name shown in the nav
  },

  /* ---------- HERO ---------- */
  hero: {
    eyebrow:    "Available for ML Engineer & Research roles · 2026",
    nameLine1:  "Mohammad Arifur",                // first line of giant heading
    nameLine2:  "Rahman.",                        // second line — keep the period for the design
    role:       "Machine Learning Engineer",      // role text (left of the accent)
    roleAccent: "&",                              // accent character/word in teal
    roleAfter:  "Researcher",                     // role text (right of the accent)
    tagline:    "I build deep learning systems that work in production — and research the ones that don't exist yet. Focused on NLP, computer vision, time-series, and graph learning, with an emphasis on evaluation and trustworthy ML.",

    // Hero meta line — three short facts under the buttons
    meta: [
      { strong: "M.S. Computer Science",  rest: "· Anderson University" },
      { strong: "4.00",                   rest: "/ 4.00 GPA" },
      { rest:   "Research ",              strong: "FSU",                 trailing: "· ", strong2: "U. of Idaho" },
    ],

    // Buttons under the tagline
    primaryCta:   { label: "View Projects",     href: "#projects" },
    secondaryCta: { label: "Download Resume",   href: "https://drive.google.com/file/d/11M9uL5sfy8l-UAW1CEgSBXGriYVZleh4/view?usp=drive_link" },
  },

  /* ---------- SOCIAL LINKS (top-right of hero & contact buttons) ---------- */
  socials: {
    github:   "https://github.com/razon1494",
    linkedin: "https://www.linkedin.com/in/arifur-rahman-ml",
    email:    "rahman.arif.cse@gmail.com",
  },

  /* ---------- ABOUT ---------- */
  about: {
    eyebrowNum: "01",
    heading:    "A practitioner, researcher, and builder.",

    // Avatar — set photo to a file path to use a photo, or leave null to show initials.
    avatar: {
      photo:    "assets/images/rahman.jpeg",      // null to fall back to initials
      initials: "MR",
      location: "Anderson, SC · USA",
      note:     "Open to relocate",
    },

    // Paragraphs — use **double asterisks** to emphasize text in white.
    paragraphs: [
      "I am a **Machine Learning Engineer and Researcher** focused on building, training, and evaluating deep learning systems on real-world data. My work spans **NLP, computer vision, time-series, and graph learning**, with a strong emphasis on production-readiness, evaluation, and trustworthy ML.",
      "Currently completing my **M.S. in Computer Science at Anderson University** (GPA: 4.00/4.00) while collaborating on research with **Florida State University** and the **University of Idaho**. Prior to graduate study I shipped ML pipelines and backend services across three Bangladesh-based companies — including a recommendations stack at one of the country's largest e-commerce platforms.",
    ],

    stats: [
      { value: "6",    unit: "+",      label: "YEARS BUILDING ML" },
      { value: "2",                    label: "ACTIVE RESEARCH COLLABS" },
      { value: "4.00", unit: " / 4",   label: "GRADUATE GPA" },
    ],
  },

  /* ---------- SKILLS ----------
   * icon options: "graph" | "data" | "grid" | "tools" — see render.js to add more.
   */
  skills: {
    eyebrowNum: "02",
    heading:    "Tools I reach for.",
    intro:      "From research notebooks to production CUDA kernels — a working stack across deep learning, data engineering, and MLOps.",

    cards: [
      {
        icon: "graph",
        title: "Deep Learning",
        countLabel: "04 frameworks",
        items: ["PyTorch", "TensorFlow", "Keras", "HuggingFace"],
      },
      {
        icon: "data",
        title: "ML & Data",
        countLabel: "05 libs",
        items: ["scikit-learn", "XGBoost", "pandas", "Spark", "Optuna"],
      },
      {
        icon: "grid",
        title: "Architectures",
        countLabel: "05 families",
        items: ["CNNs", "Transformers", "GNNs", "TCN", "LSTM"],
      },
      {
        icon: "tools",
        title: "Tools",
        countLabel: "07 platforms",
        items: ["Python", "Docker", "CUDA", "SQL", "Git", "R", "Java"],
      },
    ],
  },

  /* ---------- PROJECTS ---------- */
  projects: {
    eyebrowNum: "03",
    heading:    "Six builds, six domains.",
    intro:      "End-to-end deep learning systems — from biomedical signals to edge inference. Each ships with reproducible training, ablation, and deployment.",

    items: [
      {
        num: "P-01",
        tag: "Biomedical · Time-series",
        domain: "Signal",
        title: "CardioNet — ECG Arrhythmia Detection",
        body:  "Multi-Scale TCN + Transformer for 5-class arrhythmia classification on the MIT-BIH dataset. Strong recall on minority classes via class-balanced focal loss.",
        pills: ["PyTorch", "TCN", "Transformer", "Biomedical"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
      {
        num: "P-02",
        tag: "Computer Vision · Healthcare",
        domain: "Vision",
        title: "Chest X-Ray Pneumonia Detection",
        body:  "ResNet50 fine-tuned with CutMix augmentation, deployed as a Flask REST API with Grad-CAM overlays for radiologist sanity-checks.",
        pills: ["ResNet50", "Transfer Learning", "Flask", "CV"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
      {
        num: "P-03",
        tag: "NLP · Trustworthy ML",
        domain: "NLP",
        title: "LLM-Generated Text Detection",
        body:  "BERT/RoBERTa fine-tuned with adversarial training to stay robust against GPT-4 and LLaMA paraphrase attacks, evaluated on out-of-distribution generators.",
        pills: ["BERT", "RoBERTa", "NLP", "Adversarial"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
      {
        num: "P-04",
        tag: "Tabular · Healthcare",
        domain: "Health",
        title: "Heart Disease Risk Prediction",
        body:  "Calibrated DNN with SMOTE for class imbalance, benchmarked head-to-head against XGBoost & Random Forest on UCI Cleveland — calibration via Platt scaling.",
        pills: ["DNN", "SMOTE", "XGBoost", "Healthcare"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
      {
        num: "P-05",
        tag: "Privacy · NLP",
        domain: "Privacy",
        title: "Membership Inference Attacks on NLP",
        body:  "Shadow-model attacks evaluated against BERT & GPT-2, with DP-SGD as defense and a privacy-utility curve across ε values.",
        pills: ["Privacy", "Trustworthy ML", "BERT", "GPT-2"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
      {
        num: "P-06",
        tag: "Edge · Computer Vision",
        domain: "Edge",
        title: "Edge Facial Recognition — Raspberry Pi",
        body:  "FaceNet + TFLite real-time pipeline with MTCNN alignment. End-to-end inference under 150ms on a Pi 4 — quantized + cached embeddings.",
        pills: ["FaceNet", "TFLite", "Edge AI", "OpenCV"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
    ],
  },

  /* ---------- RESEARCH ---------- */
  research: {
    eyebrowNum: "04",
    heading:    "Active research collaborations.",
    intro:      "Two ongoing investigations — graph neural network ownership verification, and SQL learning diagnostics with a manuscript in prep.",

    items: [
      {
        num: "R-01",
        track: "Graph Learning",
        status: "In Progress",
        title: "GNN Ownership Verification",
        advisor: "Dr. Yushun Dong",
        institution: "Florida State University",
        when: "Aug 2025 – Present",
        body: "Designing structure-aware fingerprints for black-box GNN ownership verification, robust to model-extraction attacks. Studying transferability of fingerprints across architectures and graph distributions.",
        pills: ["GNN", "Trustworthy ML", "Graph Learning"],
        cta: null,                                  // optional { label, href }
      },
      {
        num: "R-02",
        track: "NLP · EdTech",
        status: "Manuscript · IEEE TLT",
        title: "SQL Query Feedback & Misconception Diagnostics",
        advisor: "Dr. Hasan Jamil",
        institution: "University of Idaho",
        when: "Apr 2025 – Present",
        body: "A 10-type misconception taxonomy combining AST diffing with live execution to give targeted feedback on student SQL queries. First-author manuscript in preparation for IEEE Transactions on Learning Technologies.",
        pills: ["NLP", "SQL", "EdTech", "IEEE TLT"],
        cta: { label: "Live Demo", href: "https://sql-query-feedback-system.onrender.com/" },
      },
    ],
  },

  /* ---------- EXPERIENCE ---------- */
  experience: {
    eyebrowNum: "05",
    heading:    "Three years of shipping software & ML.",

    items: [
      {
        when: "AUG 2023 — JUL 2024",
        title: "Software Engineer",
        company: "rokomari.com",
        body: "Built ML pipelines for product recommendations and customer profiling at one of Bangladesh's largest e-commerce platforms. Owned offline evaluation, feature stores, and A/B telemetry hooks.",
        pills: ["Recommendations", "Customer Profiling", "Python"],
      },
      {
        when: "NOV 2021 — JUL 2023",
        title: "Sr. Software Engineer",
        company: "Intellifriend",
        body: "Predictive modeling on behavioral telemetry inside an AI productivity platform. Shipped models for engagement scoring, churn risk, and habit prediction to thousands of users.",
        pills: ["Predictive Modeling", "Behavioral Analytics", "AI Productivity"],
      },
      {
        when: "NOV 2020 — NOV 2021",
        title: "Software Engineer",
        company: "Life & Color",
        body: "Scalable Python & Java services powering customer-facing web platforms. Worked across the full stack from API design to deployment.",
        pills: ["Python", "Java", "Backend"],
      },
    ],
  },

  /* ---------- EDUCATION ---------- */
  education: {
    eyebrowNum: "06",
    heading:    "Two degrees, two continents.",

    items: [
      {
        degree: "M.S. Computer Science",
        gpa:    "GPA 4.00 / 4.00",
        school: "Anderson University",
        place:  "South Carolina, USA",
        when:   "Expected Dec 2026",
      },
      {
        degree: "B.Sc. Computer Science & Engineering",
        gpa:    "Major GPA 3.62",
        school: "North South University",
        place:  "Dhaka, Bangladesh",
        when:   "Graduated Oct 2020",
      },
    ],
  },

  /* ---------- CONTACT ---------- */
  contact: {
    headingBefore: "Let's ",
    headingAccent: "build",
    headingAfter:  " something together.",
    body: "Open to **ML Engineer**, **Applied Scientist**, **Research Engineer**, and **Data Scientist** roles — and PhD opportunities starting 2027.",
    availability: "Currently available · Replies within 24 hours",
  },

  /* ---------- FOOTER ---------- */
  footer: {
    left:  "© 2026 Mohammad Arifur Rahman",
    right: "Built with care · Inter · 0F172A → 00B4A6",
  },
};
