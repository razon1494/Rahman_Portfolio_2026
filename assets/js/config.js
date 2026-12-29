/* ============================================================================
 * PORTFOLIO CONFIG — edit this file to change what the site says.
 *
 * All user-facing text, links, projects, publications and news live here.
 * CSS, render.js and interactions.js read from this file; you should rarely
 * need to touch those unless you want to change layout or behavior.
 *
 * Tip: to change colors / fonts / radii, edit assets/css/theme.css instead.
 * ==========================================================================*/

window.PORTFOLIO_CONFIG = {

  /* ---------- META ---------- */
  meta: {
    pageTitle: "Mohammad Arifur Rahman — ML Researcher & Engineer",
    brandShort: "M",                                // letter in the nav logo square
    brandFull:  "Mohammad Arifur Rahman",           // full name in the nav
  },

  /* ---------- HERO ---------- */
  hero: {
    eyebrow:    "Published ML Researcher · ICWL 2026 · Anderson University",
    nameLine1:  "Mohammad Arifur",
    nameLine2:  "Rahman.",
    role:       "ML Researcher",
    roleAccent: "&",
    roleAfter:  "Engineer",
    tagline:    "I work on trustworthy machine learning — adversarial robustness, auditable systems, and evaluation that survives real data. First-author at ICWL 2026 (Springer LNCS) with two preprints under review, and four years shipping ML in production.",

    // Hero credibility strip under the buttons
    meta: [
      { strong: "1",    rest: "Peer-reviewed paper · ICWL 2026" },
      { strong: "2",    rest: "Preprints under review" },
      { strong: "4.00", rest: "/ 4.00 Graduate GPA" },
    ],

    // Buttons under the tagline
    primaryCta:   { label: "See Publications", href: "#publications" },
    secondaryCta: { label: "Resume",  href: "assets/docs/Arifur-Rahman-Resume.pdf" },

    // Portrait in the hero (right column on desktop, above text on mobile).
    // Set photo to null to hide and fall back to a text-only hero.
    photo:    "assets/images/rahman.jpeg",
    photoAlt: "Mohammad Arifur Rahman",
  },

  /* ---------- SOCIAL LINKS (hero + contact) ----------
   * Academic links render only when URL is set. Paste your real profile URLs
   * below to surface Google Scholar / ORCID / Semantic Scholar icons in the
   * hero and contact sections. */
  socials: {
    github:          "https://github.com/razon1494",
    linkedin:        "https://www.linkedin.com/in/arif-ur-ml",
    email:           "rahman.arif.cse@gmail.com",
    scholar:         "",   // e.g. "https://scholar.google.com/citations?user=YOUR_ID"
    orcid:           "",   // e.g. "https://orcid.org/0000-0000-0000-0000"
    semanticScholar: "",   // e.g. "https://www.semanticscholar.org/author/YOUR_ID"
  },

  /* ---------- NEWS RIBBON (thin horizontal strip under the hero) ---------- */
  news: {
    label: "Latest",
    items: [
      { date: "DEC 2026", text: "EviSQL paper **accepted at ICWL 2026** (Springer LNCS).", href: "#publications" },
      { date: "NOV 2026", text: "**STRESS-Test** AI-detector benchmark manuscript submitted.", href: "#publications" },
      { date: "NOV 2026", text: "**Human-vs-LLM** adversarial robustness study submitted.", href: "#publications" },
    ],
  },

  /* ---------- ABOUT ---------- */
  about: {
    eyebrowNum: "01",
    heading:    "Rigor first. Then shipping.",

    avatar: {
      photo:    "assets/images/rahman.jpeg",         // null → falls back to initials
      initials: "MR",
      location: "Anderson, SC · USA",
      note:     "Open to relocate",
    },

    // Paragraphs — use **double asterisks** for white-bold emphasis.
    paragraphs: [
      "I'm an **ML researcher and engineer** working on **trustworthy machine learning** — adversarial robustness, auditability, and evaluation that survives first contact with real data. My work spans **LLMs, NLP, Graph Neural Networks, and Privacy**, with a focus on finding where aggregate metrics lie and building systems that don't.",
      "I'm finishing my **M.S. in Computer Science at Anderson University** (CGPA 4.00/4.00, Dec 2026) with a **first-author paper accepted at ICWL 2026 (Springer LNCS)** and two manuscripts under review. I collaborate on research with **Dr. Hasan M. Jamil (University of Idaho)**. Previously, four years shipping ML and backend services at **rokomari.com** — one of Bangladesh's largest e-commerce platforms.",
    ],

    // Stat boxes intentionally omitted — hero's own meta strip already carries
    // these numbers. Re-populate when the counts become exceptional on their own.
    stats: [],
  },

  /* ---------- PUBLICATIONS (centerpiece) ----------
   * status options: "accepted" | "under_review"
   */
  publications: {
    eyebrowNum: "02",
    heading:    "Published & under review.",
    intro:      "One peer-reviewed publication and two preprints — all first-author work on evaluation, robustness, and auditability in ML systems.",

    items: [
      {
        status: "accepted",
        statusLabel: "Accepted",
        venue:  "ICWL 2026 · Springer LNCS",
        year:   "2026",
        title:  "Auditable SQL Feedback Through Evidence-Gated Misconception Diagnosis",
        authors: "**Mohammad Arifur Rahman**, Hasan M. Jamil",
        venueLong: "25th International Conference on Web-Based Learning (ICWL 2026), Lecture Notes in Computer Science, Springer, 2026.",
        body:   "EviSQL — a 10-rule misconception taxonomy grounded in empirical studies of SQL learning. Two-tier diagnosis: AST analysis proposes a diagnosis, an execution-based evidence gate releases it only when the query confirms it. Feedback is rule-traceable, not LLM-generated.",
        highlights: [
          "0 / 357 correct-but-different solutions falsely flagged (vs. 11.8% for structure-only)",
          "99.6% of 547 corrupted queries diagnosed",
          "Attribution precision raised from 93.5% → 99.8%",
        ],
        pills:  ["NLP", "EdTech", "Evaluation", "AST"],
        links: [
          { label: "Code",      href: "https://github.com/razon1494", kind: "code" },
          { label: "Live Demo", href: "https://sql-query-feedback-system.onrender.com/", kind: "demo" },
        ],
        bibtex: `@inproceedings{rahman2026evisql,
  author    = {Rahman, Mohammad Arifur and Jamil, Hasan M.},
  title     = {Auditable {SQL} Feedback Through Evidence-Gated Misconception Diagnosis},
  booktitle = {Proceedings of the 25th International Conference on Web-Based Learning (ICWL 2026)},
  series    = {Lecture Notes in Computer Science},
  publisher = {Springer},
  year      = {2026}
}`,
      },
      {
        status: "under_review",
        statusLabel: "Under Review",
        venue:  "Preprint · 2026",
        year:   "2026",
        title:  "Analysis of Human vs. LLM-Generated Text — An Adversarial Robustness Study",
        authors: "**Mohammad Arifur Rahman**, et al.",
        venueLong: "Manuscript submitted for publication (preprint).",
        body:   "Showed that aggregate F1 hides detector failure on hard examples. Traced the failure mechanism with SHAP attribution and SBERT embeddings — the collapse is surface-level, not semantic. Confirmed across 3 paraphrasers (Llama-3.1-8B, Mistral-7B, NLLB-200) and 4 hardness measures with 20-seed paired bootstrap CIs.",
        highlights: [
          "TF-IDF detector F1 fell 0.923 → 0.336 under paraphrase",
          "RoBERTa dropped only 0.080 — a 7× gap aggregate reporting misses",
          "Semantic separability erodes 21% while F1 drops 64%",
        ],
        pills:  ["NLP", "Adversarial", "Robustness", "SHAP"],
        links: [
          { label: "Code", href: "https://github.com/razon1494", kind: "code" },
        ],
      },
      {
        status: "under_review",
        statusLabel: "Under Review",
        venue:  "Preprint · 2026",
        year:   "2026",
        title:  "STRESS-Test — A Reliability Benchmark for AI-Generated-Text Detectors",
        authors: "**Mohammad Arifur Rahman**, et al.",
        venueLong: "Manuscript submitted for publication (preprint).",
        body:   "Open-source benchmark of 7 AI-text-detector families under 15 real-world transformations on 5,294 texts from 10 countries. Surfaces two failures AUROC-based benchmarks miss: clean-vs-robust rank reversal, and a fairness gap that penalizes non-native English writers.",
        highlights: [
          "97.7% clean TPR → 46.7% worst case at fixed 1% FPR",
          "False-accusation rate 5–8× higher on grammar-corrected non-native text",
          "Bias tracks text predictability, not nativeness",
        ],
        pills:  ["NLP", "Benchmark", "Fairness", "Trustworthy ML"],
        links: [
          { label: "Code", href: "https://github.com/razon1494", kind: "code" },
        ],
      },
    ],
  },

  /* ---------- RESEARCH INTERESTS ---------- */
  interests: {
    eyebrowNum: "03",
    heading: "Research interests.",
    intro:   "Where I spend my research time — what I read, build, and publish about.",
    items: [
      { title: "LLMs & NLP",                     body: "Fine-tuning, prompting, adversarial robustness, machine-generated text detection." },
      { title: "Trustworthy AI & Robust ML",     body: "Evaluation that survives distribution shift, calibration, and auditability." },
      { title: "Privacy, Security & Safety",     body: "Membership inference, DP-SGD, model fingerprinting, ownership verification." },
      { title: "RAG & Graph-RAG",                body: "Retrieval-augmented generation grounded in structured knowledge." },
      { title: "GNNs & Knowledge Graphs",        body: "Graph neural networks, graph mining, knowledge-graph reasoning." },
    ],
  },

  /* ---------- PROJECTS ---------- */
  projects: {
    eyebrowNum: "04",
    heading:    "Selected projects.",
    intro:      "Reproducible PyTorch systems with ablations, confidence intervals, and interpretability — the same code the papers run on.",

    items: [
      {
        num: "P-01",
        tag: "Vision-Language · Domain Generalization",
        domain: "CLIP",
        title: "Prompt Learning under Domain Shift — CLIP + CoOp",
        body:  "CoOp soft-prompt learning on CLIP ViT-B/16 (custom text encoder verified to exact parity with CLIP's). Leave-one-domain-out evaluation on PACS and OfficeHome with 3 seeds and bootstrap 95% CIs.",
        highlights: [
          "Per-domain slices reveal failure modes that aggregate accuracy hides",
          "OfficeHome: 84.0% vs. 82.8% zero-shot (3-seed bootstrap 95% CIs)",
          "On PACS sketch (87.8% vs. 89.4%), identified source-style overfit — a reproducible negative result",
        ],
        pills: ["CLIP", "CoOp", "Domain Gen", "PyTorch"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
      {
        num: "P-02",
        tag: "Privacy · NLP",
        domain: "Privacy",
        title: "Membership Inference Attacks on BERT & GPT-2",
        body:  "Black-box and shadow-model membership-inference attacks against fine-tuned BERT and GPT-2 classifiers. Quantified privacy leakage across model size, training-data overlap, and decoding temperature; benchmarked DP-SGD as a defense.",
        highlights: [
          "Attacks on BERT & GPT-2 with shadow-model training",
          "DP-SGD defense evaluated across ε values",
          "Privacy-utility curve for deployment decisions",
        ],
        pills: ["BERT", "GPT-2", "DP-SGD", "Privacy"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
      {
        num: "P-03",
        tag: "Graph Learning · Trustworthy ML",
        domain: "GNN",
        title: "GNN Ownership Verification — Structure-Aware Fingerprints",
        body:  "Structure-Aware Fingerprints (SAF) — motif- and role-based fingerprints for black-box ownership verification of GNNs, built to stay robust to model-extraction attacks. Reproducible PyTorch experiments with controlled ablations.",
        highlights: [
          "Motif + role-level structural signatures",
          "Robust to extraction-attack re-training",
          "Transferability studied across architectures",
        ],
        pills: ["GNN", "Fingerprinting", "Trustworthy ML", "PyTorch"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
      {
        num: "P-04",
        tag: "Biomedical · Time-Series",
        domain: "Signal",
        title: "CardioNet — ECG Arrhythmia Detection",
        body:  "Multi-Scale Dilated TCN + Pre-LayerNorm Transformer with SE attention for 5-class ECG arrhythmia detection on MIT-BIH (110K+ annotated beats). Focal loss, mixed-precision training, Grad-CAM interpretability — config-driven PyTorch codebase (~1,900 lines).",
        highlights: [
          "MIT-BIH, 110K+ annotated beats, 5 classes",
          "Multi-Scale TCN + Transformer + SE attention",
          "Focal loss, AMP, Grad-CAM interpretability",
        ],
        pills: ["PyTorch", "TCN", "Transformer", "AMP"],
        link:  "https://github.com/razon1494",
        linkLabel: "Code",
      },
    ],
  },

  /* ---------- SKILLS (grouped per resume) ---------- */
  skills: {
    eyebrowNum: "05",
    heading:    "Technical stack.",
    intro:      "Working stack across deep learning, NLP, and statistical ML — from research notebooks to production inference.",

    cards: [
      {
        icon: "nlp",
        title: "NLP & LLMs",
        countLabel: "07 areas",
        items: ["LLM Fine-Tuning", "Prompting", "Text Classification", "MGT Detection", "Adversarial Robustness", "Contextual Embeddings", "Membership Inference"],
      },
      {
        icon: "graph",
        title: "Deep Learning",
        countLabel: "10 families",
        items: ["Transformers (BERT, RoBERTa, GPT-2)", "CNNs (ResNet, EfficientNet)", "LSTMs", "GNNs (GCN, GraphSAGE, GAT)", "Dilated TCN", "Attention", "Transfer Learning", "AMP", "Grad-CAM", "Fine-Tuning"],
      },
      {
        icon: "data",
        title: "ML & Data",
        countLabel: "10 methods",
        items: ["XGBoost", "Random Forest", "Logistic Regression", "SMOTE", "K-Fold CV", "ROC-AUC", "Calibration", "Bootstrap CIs", "SHAP", "Optuna"],
      },
      {
        icon: "tools",
        title: "Libraries & Tools",
        countLabel: "14 tools",
        items: ["PyTorch", "TensorFlow", "HuggingFace", "Scikit-learn", "CUDA/AMP", "Pandas", "NumPy", "SciPy", "Matplotlib", "SQL", "Flask", "Git", "Docker", "Jupyter"],
      },
    ],
  },

  /* ---------- EXPERIENCE ---------- */
  experience: {
    eyebrowNum: "06",
    heading:    "Industry experience.",

    items: [
      {
        when:    "AUG 2020 — JUL 2024",
        title:   "Software Engineer",
        company: "rokomari.com",
        place:   "Dhaka, Bangladesh",
        context: "4 years at one of Bangladesh's largest e-commerce platforms.",
        bullets: [
          "Built data-driven **ML pipelines for customer behavior analysis** on large-scale transactional data, powering downstream personalization and marketing systems.",
          "Developed and evaluated **predictive models for customer profiling** and recommendation quality, with explicit focus on feature engineering, calibration, and holdout evaluation.",
          "Shipped and maintained **backend services** supporting the storefront and order flow — balanced research-grade model work with production reliability.",
          "Partnered with product and analytics teams to translate business questions into measurable modeling problems and reproducible experiments.",
        ],
        pills:   ["ML Pipelines", "Recommendations", "Customer Profiling", "Python", "Backend"],
      },
    ],
  },

  /* ---------- EDUCATION ---------- */
  education: {
    eyebrowNum: "07",
    heading:    "Education.",

    items: [
      {
        degree: "M.S. Computer Science",
        gpa:    "CGPA 4.00 / 4.00",
        school: "Anderson University",
        place:  "South Carolina, USA",
        when:   "Expected Dec 2026",
      },
      {
        degree: "B.Sc. Computer Science & Engineering",
        gpa:    "",
        school: "North South University",
        place:  "Dhaka, Bangladesh",
        when:   "Graduated Oct 2020",
      },
    ],
  },

  /* ---------- CONTACT (neutral — no "looking for X") ---------- */
  contact: {
    eyebrowNum: "08",
    headingBefore: "Let's ",
    headingAccent: "talk",
    headingAfter:  ".",
    body: "Always happy to discuss research, collaboration, or interesting problems in trustworthy ML. The fastest way to reach me is email — I reply within a day.",
    availability: "Open to conversations · Replies within 24 hours",
  },

  /* ---------- FOOTER ---------- */
  footer: {
    left:  "© 2026 Mohammad Arifur Rahman",
    right: "Built with care · Anderson, SC",
  },
};
