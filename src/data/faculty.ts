export type PublicationCategory = "Journal" | "Conference" | "Patent";

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  category: PublicationCategory;
  doi?: string;
  patentNumber?: string;
  citation: string;
  highlight?: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  semester: string;
  level: "UG" | "PG";
  credits: number;
  description: string;
  modules: {
    unit: string;
    topic: string;
    hours: string;
  }[];
  referenceBooks: string[];
  labComponent?: string;
  notesPreview: string;
}

export interface StudentProject {
  id: string;
  title: string;
  level: "UG Capstone" | "PG Thesis" | "Sponsored Lab";
  year: number;
  students: string[];
  domain: string;
  summary: string;
  methodology: string;
  outcome: string;
  award?: string;
  metrics?: string;
}

export interface LineageItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  thesis: string;
}

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
  accent: "teal" | "indigo" | "amber";
}

export interface AnnualResearchOutput {
  year: number;
  journals: number;
  conferences: number;
  patents: number;
  totalPapers: number;
  citations: number;
}

export interface FeaturedBreakthrough {
  badge: string;
  title: string;
  patentNumber: string;
  grantValue: string;
  fundingAgency: string;
  status: string;
  period: string;
  summary: string;
  impactMetrics: { label: string; value: string }[];
  collaborators: string[];
  technicalHighlights: string[];
}

export const FACULTY_PROFILE = {
  name: "Dr. Meera Deshmukh",
  credentials: "Ph.D.",
  fullName: "Dr. Meera Deshmukh, Ph.D.",
  role: "HOD, Dept. of AI & Data Science",
  institution: "Vishwakarma Institute of Engineering & Research",
  email: "meera.deshmukh@vier.edu.in",
  phone: "+91 (020) 2420-3404",
  cabin: "Engineering Wing, 3rd Floor, Room 304",
  labName: "Applied AI & Vision Lab (AAVL)",
  labLocation: "Innovation Block, 2nd Floor, Lab 212",
  consultationHours: [
    { day: "Monday & Wednesday", time: "14:00 – 16:00 IST", note: "UG/PG Project Guidance" },
    { day: "Thursday", time: "11:00 – 12:30 IST", note: "Research Scholars & Faculty" },
    { day: "Friday", time: "15:00 – 16:30 IST", note: "Open Student Office Hours" },
  ],
  specializations: ["Machine Learning", "Computer Vision", "Edge AI"],
  secondaryAreas: ["Explainable AI", "Embedded Deep Learning", "Medical Imaging"],
  messageFromHod: [
    "Welcome to the Department of Artificial Intelligence & Data Science. Over the past decade, our discipline has moved from theoretical pattern recognition to mission-critical systems that shape healthcare, urban mobility, precision agriculture, and industrial automation.",
    "Our faculty and students focus on rigorous fundamentals paired with deployable engineering. Whether building low-power vision models for edge microcontrollers or validating interpretable diagnostics with clinical partners, we measure success by real-world reliability and scholarly integrity.",
    "I invite prospective students, fellow researchers, and industry collaborators to explore our laboratories, publications, and capstone initiatives—and to reach out when our work intersects with yours.",
  ],
  socialLinks: {
    scholar: "https://scholar.google.com",
    orcid: "https://orcid.org",
    linkedin: "https://linkedin.com",
  },
};

export const DEPARTMENT_METRICS: MetricItem[] = [
  {
    id: "teaching",
    value: 18,
    suffix: "+",
    label: "Years Teaching",
    detail: "UG, PG & Ph.D. supervision",
    accent: "teal",
  },
  {
    id: "publications",
    value: 52,
    suffix: "",
    label: "Publications",
    detail: "SCI, Scopus & IEEE indexed",
    accent: "indigo",
  },
  {
    id: "patents",
    value: 6,
    suffix: "",
    label: "Patents Granted",
    detail: "Indian & PCT filings",
    accent: "amber",
  },
  {
    id: "projects",
    value: 45,
    suffix: "+",
    label: "UG/PG Projects Guided",
    detail: "Industry & grant-backed",
    accent: "teal",
  },
];

export const ANNUAL_RESEARCH_OUTPUT: AnnualResearchOutput[] = [
  { year: 2020, journals: 3, conferences: 2, patents: 0, totalPapers: 5, citations: 148 },
  { year: 2021, journals: 3, conferences: 3, patents: 1, totalPapers: 7, citations: 214 },
  { year: 2022, journals: 4, conferences: 2, patents: 1, totalPapers: 7, citations: 286 },
  { year: 2023, journals: 5, conferences: 3, patents: 1, totalPapers: 9, citations: 392 },
  { year: 2024, journals: 5, conferences: 4, patents: 1, totalPapers: 10, citations: 485 },
  { year: 2025, journals: 6, conferences: 3, patents: 1, totalPapers: 10, citations: 610 },
  { year: 2026, journals: 4, conferences: 2, patents: 1, totalPapers: 7, citations: 724 },
];

export const FEATURED_BREAKTHROUGH: FeaturedBreakthrough = {
  badge: "Featured Breakthrough",
  title:
    "Multi-Spectral Crop Stress Estimation via Federated Sub-5W Edge Nodes",
  patentNumber: "IN 489214",
  grantValue: "₹ 1.48 Cr",
  fundingAgency: "SERB–DST Core Research Grant",
  status: "Granted & Field-Piloted",
  period: "2024 – 2027",
  summary:
    "A solar-autonomous, privacy-preserving edge vision platform combining lightweight federated learning with multi-spectral imaging to detect early crop water and fungal stress days before symptoms become visible to the naked eye.",
  impactMetrics: [
    { label: "Field Accuracy", value: "94.8%" },
    { label: "Power Budget", value: "2.1 W" },
    { label: "Pilot Farms", value: "38+" },
    { label: "Water Saved", value: "22%" },
  ],
  collaborators: [
    "Applied AI & Vision Lab (VIER)",
    "Mahatma Phule Krishi Vidyapeeth",
    "C-DAC Embedded Systems Group",
  ],
  technicalHighlights: [
    "INT8 quantization-aware MobileViT backbone compiled for ARM Cortex-M55 + Ethos-U55 NPUs.",
    "Asynchronous federated weight aggregation over low-bandwidth LoRaWAN links — zero raw farm imagery uploaded.",
    "Calibrated uncertainty scoring flags ambiguous multi-blight leaves for agronomist review.",
  ],
};

export const VISION_MISSION = {
  vision:
    "To be a nationally recognized hub for foundational and applied research in Artificial Intelligence and Data Science, cultivating engineers who build trustworthy, energy-efficient, and socially responsible intelligent systems.",
  mission: [
    "Deliver an industry-aligned, mathematically grounded curriculum spanning machine learning, computer vision, and scalable data engineering.",
    "Foster interdisciplinary research through hands-on laboratories that translate peer-reviewed discoveries into deployable edge and cloud prototypes.",
    "Nurture ethical engineering leadership, open-source stewardship, and sustained mentorship across undergraduate, postgraduate, and doctoral cohorts.",
  ],
};

export const ACADEMIC_LINEAGE: LineageItem[] = [
  {
    degree: "Ph.D.",
    field: "Computer Science & Engineering (Computer Vision)",
    institution: "Indian Institute of Technology Bombay",
    location: "Mumbai, India",
    year: "2014",
    thesis: "Spatio-Temporal Feature Representations for Occluded Scene Understanding in Unconstrained Environments",
  },
  {
    degree: "M.Tech",
    field: "Signal Processing & Machine Learning",
    institution: "College of Engineering Pune (COEP)",
    location: "Pune, India",
    year: "2008",
    thesis: "Adaptive Kernel Methods for Low-SNR Biomedical Signal Classification",
  },
  {
    degree: "B.Tech",
    field: "Computer Engineering (First Class with Distinction)",
    institution: "Savitribai Phule Pune University",
    location: "Pune, India",
    year: "2006",
    thesis: "Distributed Indexing Architecture for Heterogeneous Campus Document Repositories",
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "pub-01",
    title: "Quantization-Aware Vision Transformers for Real-Time Defect Detection on Sub-5W Edge Accelerators",
    authors: "M. Deshmukh, R. Kulkarni, S. Joshi",
    venue: "IEEE Transactions on Industrial Informatics",
    year: 2026,
    category: "Journal",
    doi: "10.1109/TII.2026.3418920",
    citation:
      "Deshmukh, M., Kulkarni, R., & Joshi, S. (2026). Quantization-Aware Vision Transformers for Real-Time Defect Detection on Sub-5W Edge Accelerators. IEEE Transactions on Industrial Informatics. https://doi.org/10.1109/TII.2026.3418920",
    highlight: "Q1 Journal · IF 11.7",
  },
  {
    id: "pub-02",
    title: "Method and System for Multi-Spectral Crop Stress Estimation Using Lightweight Federated Edge Nodes",
    authors: "M. Deshmukh, A. Patil, P. Gokhale",
    venue: "Indian Patent Office · Granted",
    year: 2025,
    category: "Patent",
    patentNumber: "IN 489214",
    citation:
      "Deshmukh, M., Patil, A., & Gokhale, P. (2025). Method and System for Multi-Spectral Crop Stress Estimation Using Lightweight Federated Edge Nodes (Patent No. IN 489214). Indian Patent Office.",
    highlight: "Granted Patent",
  },
  {
    id: "pub-03",
    title: "Uncertainty-Calibrated Dual-Stream Networks for Diabetic Retinopathy Grading Under Domain Shift",
    authors: "N. Nair, M. Deshmukh, V. Rao",
    venue: "Medical Image Analysis (Elsevier)",
    year: 2025,
    category: "Journal",
    doi: "10.1016/j.media.2025.103248",
    citation:
      "Nair, N., Deshmukh, M., & Rao, V. (2025). Uncertainty-Calibrated Dual-Stream Networks for Diabetic Retinopathy Grading Under Domain Shift. Medical Image Analysis. https://doi.org/10.1016/j.media.2025.103248",
    highlight: "Q1 Journal · IF 10.9",
  },
  {
    id: "pub-04",
    title: "PruneFlow: Structured Channel Pruning via Sensitivity-Guided Gradient Flow for Embedded CNNs",
    authors: "M. Deshmukh, K. Sharma",
    venue: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",
    year: 2025,
    category: "Conference",
    doi: "10.1109/WACV.2025.00412",
    citation:
      "Deshmukh, M., & Sharma, K. (2025). PruneFlow: Structured Channel Pruning via Sensitivity-Guided Gradient Flow for Embedded CNNs. In Proceedings of IEEE/CVF WACV (pp. 412–421). https://doi.org/10.1109/WACV.2025.00412",
    highlight: "Core A Conference",
  },
  {
    id: "pub-05",
    title: "Adaptive Traffic Signal Control with Graph Attention Networks and Privacy-Preserving Edge Telemetry",
    authors: "T. Bansal, M. Deshmukh, S. Iyer",
    venue: "ACM Transactions on Intelligent Systems and Technology",
    year: 2024,
    category: "Journal",
    doi: "10.1145/3664821",
    citation:
      "Bansal, T., Deshmukh, M., & Iyer, S. (2024). Adaptive Traffic Signal Control with Graph Attention Networks and Privacy-Preserving Edge Telemetry. ACM Transactions on Intelligent Systems and Technology. https://doi.org/10.1145/3664821",
    highlight: "Q1 Journal",
  },
  {
    id: "pub-06",
    title: "Low-Power Acoustic Anomaly Detection Apparatus for Rotating Industrial Machinery",
    authors: "M. Deshmukh, D. Kale",
    venue: "Indian Patent Office · Granted",
    year: 2024,
    category: "Patent",
    patentNumber: "IN 456108",
    citation:
      "Deshmukh, M., & Kale, D. (2024). Low-Power Acoustic Anomaly Detection Apparatus for Rotating Industrial Machinery (Patent No. IN 456108). Indian Patent Office.",
    highlight: "Granted Patent",
  },
  {
    id: "pub-07",
    title: "Cross-Modal Retrieval of Technical Engineering Drawings Using Contrastive Layout-Aware Embeddings",
    authors: "P. Deshpande, M. Deshmukh",
    venue: "IEEE International Conference on Document Analysis and Recognition (ICDAR)",
    year: 2024,
    category: "Conference",
    doi: "10.1007/978-3-031-70533-5_14",
    citation:
      "Deshpande, P., & Deshmukh, M. (2024). Cross-Modal Retrieval of Technical Engineering Drawings Using Contrastive Layout-Aware Embeddings. In ICDAR 2024 (pp. 214–229). https://doi.org/10.1007/978-3-031-70533-5_14",
    highlight: "Best Paper Nominee",
  },
  {
    id: "pub-08",
    title: "Explainable Spatio-Temporal Graph Modeling for Short-Term Urban Air Quality Forecasting",
    authors: "M. Deshmukh, H. Verma, R. Sen",
    venue: "Applied Soft Computing (Elsevier)",
    year: 2023,
    category: "Journal",
    doi: "10.1016/j.asoc.2023.110762",
    citation:
      "Deshmukh, M., Verma, H., & Sen, R. (2023). Explainable Spatio-Temporal Graph Modeling for Short-Term Urban Air Quality Forecasting. Applied Soft Computing, 147, 110762. https://doi.org/10.1016/j.asoc.2023.110762",
  },
  {
    id: "pub-09",
    title: "Self-Supervised Monocular Depth Estimation for Indoor Assistive Navigation on Mobile GPUs",
    authors: "S. Menon, M. Deshmukh, A. Tiwari",
    venue: "IEEE International Conference on Robotics and Automation (ICRA) Workshop",
    year: 2023,
    category: "Conference",
    doi: "10.1109/ICRA.2023.10161098",
    citation:
      "Menon, S., Deshmukh, M., & Tiwari, A. (2023). Self-Supervised Monocular Depth Estimation for Indoor Assistive Navigation on Mobile GPUs. In IEEE ICRA Workshop on Efficient Vision. https://doi.org/10.1109/ICRA.2023.10161098",
  },
  {
    id: "pub-10",
    title: "Energy-Harvesting Wearable Sensor Pipeline for Early Gait Instability Detection in Elderly Care",
    authors: "M. Deshmukh, N. Jadhav, G. Kulkarni",
    venue: "Indian Patent Office · Granted",
    year: 2022,
    category: "Patent",
    patentNumber: "IN 412895",
    citation:
      "Deshmukh, M., Jadhav, N., & Kulkarni, G. (2022). Energy-Harvesting Wearable Sensor Pipeline for Early Gait Instability Detection in Elderly Care (Patent No. IN 412895). Indian Patent Office.",
    highlight: "Licensed to Industry",
  },
];

export const COURSES: Course[] = [
  {
    id: "ds-201",
    code: "AIDS-201",
    title: "Data Structures & Algorithms",
    semester: "Semester III",
    level: "UG",
    credits: 4,
    description:
      "Foundational analysis of linear and non-linear data structures, asymptotic complexity, and graph algorithms for scalable AI pipelines.",
    modules: [
      { unit: "Unit 1", topic: "Asymptotic Analysis, Recurrences & Amortized Costs", hours: "07 hrs" },
      { unit: "Unit 2", topic: "Balanced Trees (AVL, Red-Black), B-Trees & Heaps", hours: "09 hrs" },
      { unit: "Unit 3", topic: "Hashing, Tries & Probabilistic Bloom Filters", hours: "08 hrs" },
      { unit: "Unit 4", topic: "Graph Algorithms, Shortest Paths & Network Flow", hours: "10 hrs" },
      { unit: "Unit 5", topic: "Dynamic Programming & NP-Completeness Overview", hours: "08 hrs" },
    ],
    referenceBooks: [
      "Cormen, Leiserson, Rivest, Stein — Introduction to Algorithms (CLRS, 4th ed.)",
      "Kleinberg & Tardos — Algorithm Design",
    ],
    labComponent: "12 structured C++/Python lab assignments focusing on profiling and memory optimization.",
    notesPreview:
      "Lecture notes include interactive complexity cheatsheets, annotated graph traversal proofs, and curated competitive engineering problem sets used across the department.",
  },
  {
    id: "ml-302",
    code: "AIDS-302",
    title: "Machine Learning",
    semester: "Semester V",
    level: "UG",
    credits: 4,
    description:
      "Statistical learning theory, supervised and unsupervised modeling, regularization, ensemble methods, and rigorous evaluation protocols.",
    modules: [
      { unit: "Unit 1", topic: "Probability Foundations, MLE, MAP & Bias-Variance Tradeoff", hours: "08 hrs" },
      { unit: "Unit 2", topic: "Linear Models, GLMs, Regularization & Kernel Methods", hours: "09 hrs" },
      { unit: "Unit 3", topic: "Decision Trees, Random Forests & Gradient Boosting", hours: "08 hrs" },
      { unit: "Unit 4", topic: "Clustering, Dimensionality Reduction (PCA, UMAP) & GMMs", hours: "08 hrs" },
      { unit: "Unit 5", topic: "Cross-Validation, Calibration, Fairness & Drift Monitoring", hours: "09 hrs" },
    ],
    referenceBooks: [
      "Bishop — Pattern Recognition and Machine Learning",
      "Murphy — Probabilistic Machine Learning: An Introduction",
    ],
    labComponent: "Mini-project building an end-to-end scikit-learn & MLflow evaluation pipeline on tabular industrial data.",
    notesPreview:
      "Includes Jupyter notebooks deriving ridge regression, SVM dual optimization, and ROC calibration curves from scratch using NumPy.",
  },
  {
    id: "dl-401",
    code: "AIDS-401",
    title: "Deep Learning & Computer Vision",
    semester: "Semester VII",
    level: "UG",
    credits: 4,
    description:
      "Modern neural architectures spanning CNNs, Vision Transformers, object detection, self-supervised learning, and deployment optimization.",
    modules: [
      { unit: "Unit 1", topic: "Backpropagation, Normalization, Optimizers & Loss Landscapes", hours: "08 hrs" },
      { unit: "Unit 2", topic: "Modern ConvNets, Residual Pathways & EfficientNet Families", hours: "09 hrs" },
      { unit: "Unit 3", topic: "Object Detection, Semantic Segmentation & Keypoint Models", hours: "09 hrs" },
      { unit: "Unit 4", topic: "Attention Mechanisms, Vision Transformers (ViT) & CLIP", hours: "09 hrs" },
      { unit: "Unit 5", topic: "Model Compression, Knowledge Distillation & Quantization", hours: "07 hrs" },
    ],
    referenceBooks: [
      "Goodfellow, Bengio & Courville — Deep Learning",
      "Prince — Understanding Deep Learning",
    ],
    labComponent: "PyTorch GPU lab covering training diagnostics, mixed precision (AMP), and ONNX Runtime deployment.",
    notesPreview:
      "Slide decks include ablation walkthroughs comparing ResNet, ConvNeXt, and DeiT on domain-specific engineering datasets.",
  },
  {
    id: "edge-504",
    code: "AIDS-504",
    title: "Edge AI & Embedded Intelligence",
    semester: "Semester II (PG)",
    level: "PG",
    credits: 3,
    description:
      "Co-designing deep neural networks and hardware constraints for microcontrollers, Jetson devices, and battery-operated sensor nodes.",
    modules: [
      { unit: "Unit 1", topic: "Roofline Model, Compute vs. Memory Bound Inference", hours: "06 hrs" },
      { unit: "Unit 2", topic: "Post-Training Quantization (INT8/INT4) & QAT", hours: "08 hrs" },
      { unit: "Unit 3", topic: "Structured Pruning, Neural Architecture Search (NAS)", hours: "08 hrs" },
      { unit: "Unit 4", topic: "Runtime Stacks: TensorRT, TFLite Micro & TVM", hours: "08 hrs" },
    ],
    referenceBooks: [
      "Warden & Situnayake — TinyML",
      "Sze et al. — Efficient Processing of Deep Neural Networks",
    ],
    labComponent: "Benchmarking latency, peak SRAM, and joules-per-inference on Cortex-M and NVIDIA Orin Nano kits.",
    notesPreview:
      "Contains real oscilloscope power-trace logs and profiling scripts for comparing FP32 vs. INT8 quantized vision models.",
  },
  {
    id: "rm-501",
    code: "AIDS-501",
    title: "Research Methodology & Ethics",
    semester: "Semester I (PG)",
    level: "PG",
    credits: 3,
    description:
      "Rigorous scientific formulation, literature synthesis, reproducible experimentation, peer-review writing, and responsible AI governance.",
    modules: [
      { unit: "Unit 1", topic: "Problem Formulation, Hypothesis Design & Gap Analysis", hours: "06 hrs" },
      { unit: "Unit 2", topic: "Systematic Literature Reviews & Bibliometric Mapping", hours: "06 hrs" },
      { unit: "Unit 3", topic: "Statistical Significance, Ablations & Reproducibility", hours: "08 hrs" },
      { unit: "Unit 4", topic: "Technical Writing, LaTeX, Patents & Publication Ethics", hours: "08 hrs" },
    ],
    referenceBooks: [
      "Zobel — Writing for Computer Science (3rd ed.)",
      "Creswell — Research Design: Qualitative, Quantitative, and Mixed Methods",
    ],
    labComponent: "Structured critique of 3 Q1 journal papers and authoring a conference-ready IEEE two-column manuscript.",
    notesPreview:
      "Provides departmental LaTeX templates, pre-submission reproducibility checklists, and reviewer-rebuttal writing guides.",
  },
  {
    id: "xai-412",
    code: "AIDS-412",
    title: "Explainable & Trustworthy AI",
    semester: "Semester VIII",
    level: "UG",
    credits: 3,
    description:
      "Post-hoc attribution methods, intrinsically interpretable models, robustness to adversarial shifts, and regulatory compliance for AI.",
    modules: [
      { unit: "Unit 1", topic: "Interpretability Taxonomy & Intrinsic Glass-Box Models", hours: "06 hrs" },
      { unit: "Unit 2", topic: "SHAP, LIME, Integrated Gradients & Saliency Maps", hours: "08 hrs" },
      { unit: "Unit 3", topic: "Uncertainty Estimation, Conformal Prediction & OOD Detection", hours: "08 hrs" },
      { unit: "Unit 4", topic: "Adversarial Robustness, Algorithmic Bias & Auditing", hours: "06 hrs" },
    ],
    referenceBooks: [
      "Molnar — Interpretable Machine Learning",
      "Barocas, Hardt & Narayanan — Fairness and Machine Learning",
    ],
    labComponent: "Auditing a clinical vision classifier using Grad-CAM++, calibration curves, and subgroup error analysis.",
    notesPreview:
      "Includes worked case studies examining silent failure modes in medical and autonomous perception benchmarks.",
  },
];

export const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: "proj-01",
    title: "AgriSight Edge: Offline Leaf Disease Triage Device for Smallholder Farms",
    level: "UG Capstone",
    year: 2026,
    students: ["Rohan Kulkarni", "Tanvi Deshpande", "Omkar More"],
    domain: "Edge AI · Computer Vision",
    summary:
      "Designed a solar-assisted handheld camera unit running a distilled INT8 MobileViT model completely offline to identify 14 fungal and bacterial crop blights under harsh field lighting.",
    methodology:
      "Trained on 38,000 augmented field images captured across Maharashtra, pruned via channel sensitivity ranking, and deployed on a Cortex-M55 + Ethos-U55 module using TFLite Micro.",
    outcome: "National Finalist at Smart India Hackathon (Hardware Edition) and piloted across 2 regional agri-extension centers.",
    award: "Smart India Hackathon Finalist",
    metrics: "94.2% F1 · 112 ms latency · 1.8 W peak",
  },
  {
    id: "proj-02",
    title: "RetinaGuard: Uncertainty-Aware Diabetic Retinopathy Screening Kiosk",
    level: "PG Thesis",
    year: 2025,
    students: ["Neha Nair"],
    domain: "Medical Imaging · Explainable AI",
    summary:
      "Built a dual-stream retinal fundus grading framework that pairs DR severity prediction with calibrated epistemic uncertainty so ambiguous scans are escalated to ophthalmologists.",
    methodology:
      "Combined Swin-Tiny backbone with Monte Carlo dropout and conformal prediction sets, validated across APTOS and EyePACS cross-hospital splits.",
    outcome: "Published in Medical Image Analysis (Elsevier) and awarded the institute's Best M.Tech Thesis Medal.",
    award: "Best M.Tech Thesis Award",
    metrics: "0.89 QWK · 34% fewer false referrals",
  },
  {
    id: "proj-03",
    title: "KavachFlow: Privacy-Preserving Adaptive Junction Signal Controller",
    level: "UG Capstone",
    year: 2025,
    students: ["Tushar Bansal", "Aditi Joshi", "Siddharth Mehta"],
    domain: "Graph Neural Networks · Smart Mobility",
    summary:
      "Replaced fixed-timer urban intersection schedules with a multi-agent Graph Attention Network that uses anonymized vehicle-count vectors processed strictly at the roadside pole.",
    methodology:
      "Simulated in SUMO over a 9-junction Pune arterial corridor; zero raw video frames leave the edge gateway, ensuring citizen privacy.",
    outcome: "Won IEEE Best Student Paper Award at the Regional Intelligent Transportation Systems Symposium.",
    award: "IEEE Best Paper Award",
    metrics: "27% lower wait time · 19% fuel reduction",
  },
  {
    id: "proj-04",
    title: "AcousticPulse: Bearing Fault Early-Warning Node for CNC Lines",
    level: "Sponsored Lab",
    year: 2024,
    students: ["Devika Kale", "Pratik Pawar"],
    domain: "Industrial IoT · Signal Processing",
    summary:
      "Developed a clamp-on piezoelectric and microphone sensor node that flags incipient bearing spalling 40+ hours before catastrophic spindle failure using spectrogram autoencoders.",
    methodology:
      "Self-supervised training on healthy operating baselines with TinyML quantization and LoRaWAN anomaly alerts to plant maintenance dashboards.",
    outcome: "Resulted in granted Indian Patent IN 456108 and active deployment on 6 test machines in a partner foundry.",
    award: "Granted Patent · IN 456108",
    metrics: "96.1% recall · 42 hr early lead time",
  },
  {
    id: "proj-05",
    title: "CADSeek: Semantic Search Over Legacy 2D Engineering Blueprints",
    level: "PG Thesis",
    year: 2024,
    students: ["Pranav Deshpande"],
    domain: "Multimodal AI · Information Retrieval",
    summary:
      "Enabled manufacturing teams to retrieve matching archival engineering drawings using natural-language tolerance descriptions or rough hand-drawn component sketches.",
    methodology:
      "Contrastive dual-encoder combining OCR symbol graphs with layout-aware Vision Transformer embeddings indexed in HNSW vector search.",
    outcome: "Accepted at ICDAR 2024 (Best Paper Nominee) and adopted by the campus CAD design center.",
    award: "ICDAR Best Paper Nominee",
    metrics: "0.84 mAP@10 · 6.2× faster lookup",
  },
];
