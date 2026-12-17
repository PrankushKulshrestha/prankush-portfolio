export type SkillCategory = {
  id: string;
  label: string;
  eyebrow: string;
  description: string;
  skills: { name: string; detail: string; context: string }[];
};

export type Project = {
  id: string;
  number: string;
  title: string;
  period: string;
  type: string;
  summary: string;
  description: string;
  accent: 'lime' | 'blue' | 'orange' | 'violet';
  featured?: boolean;
  status: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  highlights: string[];
  architecture: { label: string; value: string }[];
};

export const profile = {
  name: 'Prankush Kulshrestha',
  role: 'Computer Science and Engineering (Artificial Intelligence)',
  location: 'Delhi, India',
  degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence)',
  institution: 'Netaji Subhas University of Technology (NSUT)',
  graduation: 'Expected May 2028',
  cgpa: '7.88 / 10',
  classXII: '96.8%',
  schoolXII: 'Delhi Public School, Vasant Kunj',
  email: 'kulshresthaprankush@gmail.com',
  github: 'https://github.com/PrankushKulshrestha',
  linkedin: 'https://www.linkedin.com/in/prankush-kulshrestha/',
  intro: 'Computer Science (AI) undergraduate with experience developing full-stack applications, secure backend integrations, asynchronous data pipelines, and multimodal AI systems.',
  summary: 'Experienced in translating unstructured data into structured workflows, integrating APIs, debugging AI pipelines, and evaluating model performance. Strong foundation in Python, data structures and algorithms, and software engineering, with hands-on Google Cloud Skills Boost experience across 19 skill badges.',
  cloudBadges: '19',
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    eyebrow: '01 / Programming',
    description: 'Programming languages and core problem-solving foundations listed in the résumé.',
    skills: [
      { name: 'Python', detail: 'A general-purpose language used for scripting, data workflows and machine-learning development.', context: 'Programming language' },
      { name: 'C++', detail: 'A compiled language used for algorithmic problem solving and systems-oriented programming.', context: 'Programming language' },
      { name: 'TypeScript', detail: 'JavaScript with static typing for more explicit application contracts and maintainable code.', context: 'Programming language' },
      { name: 'JavaScript', detail: 'The language of the web platform, also used for server-side application development with Node.js.', context: 'Programming language' },
      { name: 'SQL', detail: 'A declarative language for querying and working with relational data.', context: 'Programming language' },
      { name: 'Data Structures and Algorithms', detail: 'Core foundations for representing information, analysing complexity and designing efficient solutions.', context: 'Computer science foundation' },
    ],
  },
  {
    id: 'engineering',
    label: 'Software Engineering',
    eyebrow: '02 / Software engineering',
    description: 'The architectural and application-level practices named in the résumé.',
    skills: [
      { name: 'REST APIs', detail: 'Resource-oriented interfaces that allow application components and services to exchange data over HTTP.', context: 'API design and integration' },
      { name: 'Backend Architecture', detail: 'Structuring server-side components, application logic, integrations and data access.', context: 'System design' },
      { name: 'Object-Oriented Programming', detail: 'Organising software around objects, state, interfaces and reusable behaviour.', context: 'Programming paradigm' },
      { name: 'API Integration', detail: 'Connecting application workflows to internal and external service interfaces.', context: 'Application engineering' },
      { name: 'Asynchronous Processing', detail: 'Handling work that proceeds independently of the immediate request, including queued or event-driven workflows.', context: 'Backend systems' },
      { name: 'JWT', detail: 'JSON Web Tokens provide a compact format for representing signed claims in authentication flows.', context: 'Authentication' },
      { name: 'RBAC', detail: 'Role-based access control assigns permissions according to a user’s role.', context: 'Authorization' },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    eyebrow: '03 / AI and machine learning',
    description: 'Model development, multimodal methods and evaluation concepts included in the résumé.',
    skills: [
      { name: 'PyTorch', detail: 'A tensor and deep-learning framework for building, training and evaluating neural networks.', context: 'Machine-learning framework' },
      { name: 'Deep Learning', detail: 'Learning representations through multi-layer neural network architectures.', context: 'Machine-learning discipline' },
      { name: 'Multimodal Learning', detail: 'Learning from multiple data modalities, such as speech, video and EEG signals.', context: 'Research area' },
      { name: 'Representation Learning', detail: 'Learning useful feature representations from raw or lightly processed data.', context: 'Machine-learning method' },
      { name: 'Neural Networks', detail: 'Parameterized computational models composed of interconnected layers and trainable operations.', context: 'Model family' },
      { name: 'Model Evaluation', detail: 'Assessing model behaviour using defined metrics, datasets and evaluation protocols.', context: 'Experimental methodology' },
    ],
  },
  {
    id: 'backend-data',
    label: 'Backend & Data',
    eyebrow: '04 / Backend and data',
    description: 'Server frameworks, databases, real-time communication and email integration technologies listed in the résumé.',
    skills: [
      { name: 'Node.js', detail: 'A JavaScript runtime used to build server-side applications and asynchronous services.', context: 'Backend runtime' },
      { name: 'Express.js', detail: 'A Node.js web framework for routing, middleware and HTTP service development.', context: 'Backend framework' },
      { name: 'FastAPI', detail: 'A Python framework for building typed HTTP APIs.', context: 'Backend framework' },
      { name: 'Socket.IO', detail: 'An event-based communication library for real-time, bidirectional updates.', context: 'Real-time communication' },
      { name: 'MongoDB', detail: 'A document-oriented database for storing and querying flexible, JSON-like records.', context: 'Database' },
      { name: 'MySQL', detail: 'A relational database management system for structured data and SQL queries.', context: 'Database' },
      { name: 'IMAP', detail: 'A protocol for accessing and synchronising messages stored in an email mailbox.', context: 'Email integration' },
      { name: 'SMTP', detail: 'A protocol used to transmit outgoing email between mail clients and servers.', context: 'Email integration' },
      { name: 'Mailparser', detail: 'A library for parsing raw email messages into structured message data.', context: 'Email processing' },
      { name: 'Nodemailer', detail: 'A Node.js module for sending email from application code.', context: 'Email delivery' },
    ],
  },
  {
    id: 'cloud-tools',
    label: 'Cloud & Developer Tools',
    eyebrow: '05 / Cloud and developer tools',
    description: 'Google Cloud infrastructure and developer tooling explicitly named in the résumé.',
    skills: [
      { name: 'Google Cloud Platform', detail: 'Google Cloud services for compute, application deployment, data processing and storage.', context: 'Cloud platform' },
      { name: 'Compute Engine', detail: 'Google Cloud virtual machine infrastructure for configurable compute workloads.', context: 'Google Cloud service' },
      { name: 'Cloud Run', detail: 'A managed platform for running containerised applications and services.', context: 'Google Cloud service' },
      { name: 'App Engine', detail: 'A managed application platform for deploying web services without managing the underlying infrastructure directly.', context: 'Google Cloud service' },
      { name: 'BigQuery', detail: 'A cloud data warehouse for analytical queries over large datasets.', context: 'Google Cloud service' },
      { name: 'Cloud Storage', detail: 'Object storage for files and unstructured data in Google Cloud.', context: 'Google Cloud service' },
      { name: 'Kubernetes', detail: 'A system for orchestrating containerised workloads and services.', context: 'Container orchestration' },
      { name: 'Vercel', detail: 'A platform for deploying and hosting web applications.', context: 'Deployment platform' },
      { name: 'Render', detail: 'A cloud platform for deploying web services and application components.', context: 'Deployment platform' },
      { name: 'Linux', detail: 'An operating-system environment and command-line toolset used in software development.', context: 'Development environment' },
      { name: 'Git', detail: 'A distributed version-control system for tracking and coordinating source-code changes.', context: 'Version control' },
      { name: 'Bruno', detail: 'An API client for organising requests and inspecting service responses.', context: 'API development tool' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    eyebrow: '06 / Frontend',
    description: 'Frontend frameworks and tooling listed in the résumé.',
    skills: [
      { name: 'React', detail: 'A component-based library for building interactive user interfaces.', context: 'Frontend library' },
      { name: 'Next.js', detail: 'A React framework for building web applications with integrated routing and rendering capabilities.', context: 'Frontend framework' },
      { name: 'Tailwind CSS', detail: 'A utility-first CSS framework for composing interface styles.', context: 'Styling framework' },
      { name: 'Vite', detail: 'A frontend build tool and development server.', context: 'Build tooling' },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'crm-helpdesk', number: '01', title: 'CRM Helpdesk Platform', period: 'Jun 2026 – Jul 2026', type: 'FULL-STACK ENGINEERING · BACKEND ARCHITECTURE · DATA INTEGRATION',
    summary: 'A full-stack helpdesk platform with ticket workflows, email ingestion and real-time operational updates.',
    description: 'Architected a full-stack CRM/helpdesk platform comprising more than 200 source files, over 50 REST API endpoints and 10 MongoDB collections. The system supports ticket and customer workflows, authentication and role-based access, asynchronous email ingestion, outbound email workflows and real-time updates.',
    accent: 'lime', featured: true, status: 'Selected technical project',
    metrics: [{ value: '200+', label: 'source files' }, { value: '50+', label: 'REST API endpoints' }, { value: '10', label: 'MongoDB collections' }],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT', 'RBAC', 'IMAP', 'SMTP', 'Mailparser', 'Nodemailer', 'Socket.IO', 'Vercel', 'Render'],
    highlights: [
      'Architected a platform with 200+ source files, 50+ REST API endpoints and 10 MongoDB collections.',
      'Implemented ticket and customer workflows with JWT authentication and role-based access control.',
      'Built asynchronous email-to-ticket ingestion using IMAP and Mailparser, including UID/fingerprint deduplication.',
      'Implemented SMTP outbound workflows and real-time updates through Socket.IO.',
      'Deployed the application using Vercel, Render and MongoDB.',
    ],
    architecture: [
      { label: 'Application', value: 'Full-stack CRM / helpdesk platform' },
      { label: 'API layer', value: '50+ REST API endpoints' },
      { label: 'Authentication', value: 'JWT · role-based access control' },
      { label: 'Email pipeline', value: 'IMAP ingestion · Mailparser · SMTP outbound · Nodemailer' },
      { label: 'Live updates', value: 'Socket.IO' },
      { label: 'Data & deployment', value: 'MongoDB · Vercel · Render' },
    ],
  },
  {
    id: 'document-intelligence', number: '02', title: 'PEWC v2', period: 'Aug 2026 – Oct 2026', type: 'DOCUMENT RESTORATION · AI PIPELINE DEVELOPMENT · EVALUATION',
    summary: 'A document-recognition pipeline combining fragment-aware word prediction with confidence-aware OCR correction.',
    description: 'Reproduced and debugged the DocRevive OCR and diffusion-based restoration pipeline in a two-GPU Kaggle environment. After identifying limitations in confidence-blind inpainting and masked-language-model prediction, developed complementary word-prediction and OCR-correction components.',
    accent: 'violet', status: 'Selected technical project',
    metrics: [{ value: '50.8%', label: 'mean exact match' }, { value: '86.5%', label: 'synthetic OCR-noise accuracy' }, { value: '93.8%', label: 'Through Dust page-level word accuracy' }],
    stack: ['DocRevive pipeline', 'OCR', 'Diffusion-based restoration', 'RoBERTa scoring', 'Pseudo-log-likelihood reranking', 'Visible-character constraints', 'Vocabulary filtering', 'Confidence-aware correction', 'Two-GPU Kaggle environment'],
    highlights: [
      'Reproduced and debugged the DocRevive OCR and diffusion-based restoration pipeline in a two-GPU Kaggle environment.',
      'Identified limitations in confidence-blind inpainting and masked-language-model prediction.',
      'Developed fragment-aware word prediction using visible-character constraints, vocabulary filtering, RoBERTa scoring and pseudo-log-likelihood reranking.',
      'Improved mean exact match from 33.9% to 50.8% across ten visibility conditions.',
      'Developed confidence-aware OCR correction, reaching 86.5% accuracy on a synthetic OCR-noise benchmark.',
      'Improved page-level word accuracy on the Through Dust evaluation from 78.5% to 93.8%.',
    ],
    architecture: [
      { label: 'Baseline', value: 'DocRevive OCR + diffusion-based restoration' },
      { label: 'Identified limitations', value: 'Confidence-blind inpainting · masked-language-model prediction' },
      { label: 'Word prediction', value: 'Visible-character constraints · vocabulary filtering · RoBERTa · pseudo-log-likelihood reranking' },
      { label: 'OCR correction', value: 'Confidence-aware correction pipeline' },
      { label: 'Evaluation', value: 'Ten visibility conditions · synthetic OCR-noise benchmark · Through Dust' },
    ],
  },
  {
    id: 'emotion-ai', number: '03', title: 'Multimodal Emotion Recognition', period: 'Jan 2026 – Oct 2026', type: 'AUDIO-VISUAL AND EEG FUSION · MULTIMODAL AI',
    summary: 'Audio-visual emotion recognition extended into a tri-modal EEG, audio and video framework.',
    description: 'Developed gated audio-visual fusion combining frozen WavLM speech representations and ConvNeXt V2 facial features. Co-developed a tri-modal EEG, audio and video framework integrating speech, prosody, visual encoders and multi-stream EEG experts.',
    accent: 'blue', featured: true, status: 'Selected research project',
    metrics: [{ value: '92.59%', label: 'RAVDESS audio-visual accuracy' }, { value: '96.98%', label: 'tri-modal accuracy' }, { value: '0.9695', label: 'mean participant macro-F1' }],
    stack: ['WavLM', 'ConvNeXt V2', 'Gated audio-visual fusion', 'Rank-8 LoRA', 'Prosody', 'CLIP', 'DINOv2', 'Multi-stream EEG experts', 'Known-subject evaluation'],
    highlights: [
      'Developed gated audio-visual fusion using frozen WavLM speech representations and ConvNeXt V2 facial features, achieving 92.59% accuracy on the RAVDESS audiovisual benchmark.',
      'Co-developed a tri-modal EEG, audio and video framework integrating WavLM with rank-8 LoRA and prosody.',
      'Integrated CLIP / DINOv2 visual encoders with multi-stream EEG experts.',
      'Achieved 96.98% accuracy and 0.9695 mean participant macro-F1 across 42 participants.',
      'Evaluated using 20-second trial context and chronological known-subject evaluation.',
    ],
    architecture: [
      { label: 'Audio / speech', value: 'WavLM representations · rank-8 LoRA · prosody' },
      { label: 'Facial video', value: 'ConvNeXt V2 · CLIP / DINOv2 visual encoders' },
      { label: 'EEG', value: 'Multi-stream EEG experts' },
      { label: 'Fusion', value: 'Gated audio-visual fusion · tri-modal EEG / audio / video framework' },
      { label: 'Evaluation', value: '42 participants · 20-second trial context · chronological known-subject evaluation' },
    ],
  },
  {
    id: 'fennec-optimization', number: '04', title: 'Adaptive Multi-Strategy Fennec Fox Optimization', period: 'Jan 2026 – May 2026', type: 'METAHEURISTIC OPTIMIZATION · BENCHMARK ANALYSIS',
    summary: 'Adaptive strategy selection for a population-based optimization algorithm, evaluated on CEC benchmarks.',
    description: 'Implemented adaptive strategy selection for a population-based Fennec Fox Optimization algorithm and evaluated it against established optimizers on CEC benchmarks using convergence, solution quality and stability metrics.',
    accent: 'orange', status: 'Selected research project',
    metrics: [{ value: 'CEC', label: 'benchmark evaluation' }, { value: 'Adaptive', label: 'strategy selection' }, { value: '3', label: 'evaluation dimensions' }],
    stack: ['Python', 'Fennec Fox Optimization', 'Population-based optimization', 'Adaptive strategy selection', 'CEC benchmarks', 'Convergence analysis', 'Solution quality', 'Stability metrics'],
    highlights: [
      'Implemented adaptive strategy selection for a population-based optimization algorithm.',
      'Evaluated the approach against established optimizers on CEC benchmarks.',
      'Analysed convergence, solution quality and stability as evaluation dimensions.',
    ],
    architecture: [
      { label: 'Algorithm family', value: 'Population-based Fennec Fox Optimization' },
      { label: 'Method', value: 'Adaptive strategy selection' },
      { label: 'Benchmarking', value: 'CEC benchmark problems against established optimizers' },
      { label: 'Evaluation', value: 'Convergence · solution quality · stability' },
    ],
  },
];

export const achievements = [
  { title: 'Google Cloud Skills Boost', detail: '19 skill badges · hands-on experience with Google Cloud infrastructure, data and application deployment services.' },
  { title: 'Smart India Hackathon 2025', detail: 'Advanced to Stage 2.' },
  { title: 'Innovation for Earth 2.0', detail: 'Winner · STEP Global Summit 2025.' },
  { title: 'ENVISION’25', detail: '3rd Position · Enactus Inter-Chapter Competition · IIT Roorkee E-Summit 2025.' },
];

export const leadership = [
  { title: 'Student Mentor', detail: 'Computer Science (Artificial Intelligence), NSUT.' },
  { title: 'Member', detail: 'Enactus NSUT.' },
];
