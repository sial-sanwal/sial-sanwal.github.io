export const profile = {
  name: 'Sanwal Khan',
  role: 'Senior Artificial Intelligence Engineer',
  location: 'Faisalabad, Pakistan',
  availability: 'Available for Senior AI roles & builds',
  nationality: 'Pakistani',
  phone: '+92 304 7127020',
  phoneHref: 'tel:+923047127020',
  email: 'sialsanwal885@gmail.com',
  github: 'https://github.com/sial-sanwal',
  githubLabel: 'github.com/sial-sanwal',
  linkedin: 'https://linkedin.com/in/sanwal-khan',
  linkedinLabel: 'linkedin.com/in/sanwal-khan',
  photo: './assets/sanwal-khan.jpg',
  headlineLead: 'Demos are the easy part. I engineer AI that',
  headlineAccent: 'ships',
  headlineEnd: '.',
  subhead:
    'Senior AI Engineer architecting ultra-low latency LiveKit and Twilio voice platforms, multi-agent RAG workflows, and production computer vision on AWS and GCP.',
  aboutHeadlineLead: 'Started in vision research. Now shipping',
  aboutHeadlineAccent: 'voice and agentic AI',
  aboutParagraphs: [
    'My work started with deep learning and computer vision at Government College University Faisalabad (BSCS) and live surveillance research at FAST-National University CFD, building custom YOLOv8 pipelines for real-time tracking and anomaly detection.',
    'From there I stepped into leadership as AI Department Head and Tech Lead at SOC Solutions LLC, mentoring cross-functional teams and deploying LLM, RAG, and vision systems across AWS and GCP, followed by contributing to Awaaz-e-Sehat — a maternal healthcare AI platform at LUMS.',
    'Today as a Senior AI Engineer at Botmer International, I focus on full-lifecycle Voice AI (LiveKit, Twilio SIP, OpenAI Realtime), hybrid OpenAI + Ollama agent pipelines, and Qdrant retrieval systems engineered for low latency and predictable unit economics.'
  ]
};

export const proofStrip = [
  {
    figure: '70–80% lower voice cost',
    detail: 'Custom LiveKit + Twilio SIP + streaming STT/TTS replacing Vapi in production.'
  },
  {
    figure: 'AI Dept Head & Tech Lead',
    detail: 'Led cross-functional AI teams at SOC Solutions LLC; current Senior AI Engineer at Botmer.'
  },
  {
    figure: '14 production & research systems',
    detail: 'Spanning omnichannel Voice AI, maternal healthcare (LUMS), RAG, and multi-camera vision.'
  }
];

export const businessOutcomes = [
  {
    icon: 'phone',
    title: 'Cut voice AI infrastructure cost',
    description:
      'Replace expensive managed voice wrappers with self-hosted LiveKit, Twilio SIP Trunking, and custom streaming STT/TTS pipelines.',
    metric: '70–80% reduction vs Vapi'
  },
  {
    icon: 'layers',
    title: 'Automate CRM and calendar ops',
    description:
      'Connect autonomous agents directly to Zoho CRM, Google Calendar (OAuth2), PostgreSQL listeners, and n8n webhooks for 24/7 execution.',
    metric: 'Inbound & outbound 24/7'
  },
  {
    icon: 'search',
    title: 'Ground LLMs in company data',
    description:
      'Ingest PDFs, docs, and live SERP competitor data into Qdrant and FAISS vector stores with hybrid OpenAI + local Ollama inference.',
    metric: 'Hybrid cloud + local LLMs'
  },
  {
    icon: 'eye',
    title: 'Deploy real-time vision analytics',
    description:
      'Ship CPU-optimized InsightFace, ByteTrack, YOLOv8, and OpenCV pipelines for multi-camera face recognition, crowd analytics, and anomaly alerts.',
    metric: 'Live stream inference'
  }
];

export const capabilityLayers = [
  {
    step: '01',
    title: 'Voice AI & Real-Time Telephony',
    summary: 'Ultra-low latency SIP trunking, WebRTC audio rooms, custom STT/TTS, and answering machine detection.',
    skills: [
      'LiveKit',
      'Twilio (SIP Trunking / Voice)',
      'OpenAI Realtime API',
      'Custom STT / TTS Pipelines',
      'Vapi Cost Optimization',
      'WebSockets',
      'Answering Machine Detection (AMD)'
    ]
  },
  {
    step: '02',
    title: 'Agentic Systems & Enterprise Integrations',
    summary: 'Multi-agent graphs with secure OAuth2 tool calling across CRM, calendar, CMS, and event webhooks.',
    skills: [
      'LangGraph',
      'Autonomous Agents',
      'Function Calling',
      'LangChain',
      'LlamaIndex',
      'Zoho CRM API',
      'Google Calendar API (OAuth2)',
      'WordPress REST API',
      'Serper API',
      'DataForSEO',
      'n8n',
      'Webhooks'
    ]
  },
  {
    step: '03',
    title: 'LLMs, Generative AI & Vector RAG',
    summary: 'Hybrid cloud and local inference paired with dense vector retrieval, PDF ingestion, and model fine-tuning.',
    skills: [
      'OpenAI GPT-4o',
      'Ollama (Llama 3.2)',
      'LLaMA',
      'Groq',
      'Qdrant',
      'FAISS',
      'Pinecone',
      'Chroma',
      'RAG Pipelines',
      'Fine-Tuning',
      'Stable Diffusion',
      'GANs',
      'NLP'
    ]
  },
  {
    step: '04',
    title: 'Computer Vision & Applied Analytics',
    summary: 'Custom dataset curation, real-time object detection, tracking, segmentation, and analytics dashboards.',
    skills: [
      'InsightFace (buffalo_l)',
      'ONNX Runtime',
      'ByteTrack',
      'YOLOv8',
      'Vision Transformers (ViT)',
      'PyTorch',
      'TensorFlow',
      'Keras',
      'OpenCV',
      'LabelStudio',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Plotly',
      'D3.js',
      'Tableau'
    ]
  },
  {
    step: '05',
    title: 'Backend, Cloud & AI-Native Delivery',
    summary: 'Containerized APIs, relational/vector databases, and production deployments across major cloud providers.',
    skills: [
      'Python',
      'FastAPI',
      'Flask',
      'Django',
      'PostgreSQL',
      'MongoDB',
      'Docker',
      'Kubernetes',
      'AWS (EC2, S3)',
      'GCP (VMs, Buckets)',
      'Azure (VMs, Blob)',
      'Contabo',
      'Cursor',
      'Claude Code'
    ]
  }
];

export const architectureBlueprints = [
  {
    id: 'voice-sip',
    tabLabel: 'Voice AI',
    title: 'Agentox Alexor · Real-time SIP Stack',
    subtitle: 'LiveKit + Twilio SIP + Custom STT/TTS',
    metricLabel: 'Cost vs Vapi',
    metricValue: '-75% avg',
    waveformSeed: 1,
    layers: [
      { code: 'L4', name: 'CRM & Calendar Actions', tech: 'Zoho CRM · Google Calendar OAuth2 · Billing' },
      { code: 'L3', name: 'Agentic RAG & Memory', tech: 'Qdrant Vector DB · PDF Ingestion · OpenAI / Ollama' },
      { code: 'L2', name: 'Streaming Voice Loop', tech: 'OpenAI Realtime · Custom STT/TTS · AMD' },
      { code: 'L1', name: 'SIP & Event Ingress', tech: 'Twilio SIP Trunking · LiveKit WebRTC · PostgreSQL' }
    ],
    breakdown: [
      { label: 'SIP + WebRTC', share: 18 },
      { label: 'Custom STT', share: 24 },
      { label: 'LLM + Qdrant', share: 38 },
      { label: 'TTS + CRM', share: 20 }
    ]
  },
  {
    id: 'agentic-rag',
    tabLabel: 'Agentic RAG',
    title: 'Hybrid Multi-Agent SEO & RAG Engine',
    subtitle: 'LangGraph + GPT-4o + Local Ollama (Llama 3.2)',
    metricLabel: 'Routing',
    metricValue: 'Hybrid LLM',
    waveformSeed: 2,
    layers: [
      { code: 'L4', name: 'Autonomous Publishing', tech: 'WordPress REST · Rank Math · DALL·E 3' },
      { code: 'L3', name: 'Hybrid Model Synthesis', tech: 'GPT-4o Frontier + Ollama Llama 3.2 Local' },
      { code: 'L2', name: 'SERP & Vector Grounding', tech: 'Serper API · DataForSEO · Qdrant / FAISS' },
      { code: 'L1', name: 'Queue & Trigger Layer', tech: 'Google Sheets API · n8n Webhooks · Flask' }
    ],
    breakdown: [
      { label: 'SERP + RAG', share: 22 },
      { label: 'GPT-4o plan', share: 34 },
      { label: 'Local Llama', share: 28 },
      { label: 'WP publish', share: 16 }
    ]
  },
  {
    id: 'vision-stream',
    tabLabel: 'Vision Stream',
    title: 'Real-Time Video Analytics Pipeline',
    subtitle: 'YOLOv8 + OpenCV + TensorFlow + Flask',
    metricLabel: 'Inference',
    metricValue: 'Live CCTV',
    waveformSeed: 3,
    layers: [
      { code: 'L4', name: 'Surveillance Dashboard', tech: 'Flask · Plotly Crowd Reports · Alerts' },
      { code: 'L3', name: 'Tracking & Zone State', tech: 'Peak Windows · Dwell Time · MongoDB' },
      { code: 'L2', name: 'Detection & Anomaly', tech: 'YOLOv8 · Fall & Smoke Detection · PyTorch' },
      { code: 'L1', name: 'Live Stream Ingestion', tech: 'OpenCV Frame Pipeline · GPU Inference' }
    ],
    breakdown: [
      { label: 'Frame decode', share: 15 },
      { label: 'YOLOv8 GPU', share: 48 },
      { label: 'Zone tracker', share: 22 },
      { label: 'Mongo + UI', share: 15 }
    ]
  }
];

export const caseStudies = [
  {
    projectId: 'agentox-alexor',
    eyebrow: 'Voice AI · Omnichannel Platform',
    period: 'Dec 2025 – Feb 2026',
    title: 'Agentox Alexor — 24/7 SIP voice, RAG, and CRM automation',
    challenge:
      'Enterprises needed one unified voice backend capable of handling Web calls, test calls, and automated outbound/inbound dialing while syncing leads and meetings in real time.',
    built:
      'Architected a LiveKit + Twilio SIP Trunking backend triggered by PostgreSQL listeners, paired with OAuth2 Zoho CRM & Google Calendar agents, Qdrant PDF RAG, hybrid OpenAI/Ollama pipelines, and micro-billing webhooks.',
    outcome:
      'Delivered a production 24/7 virtual assistant with timezone-aware scheduling, automated lead field mapping, answering machine detection (AMD), and live call duration telemetry.',
    diagramTitle: 'Agentox Alexor · Live Call & Tool Flow',
    diagramBadge: 'LiveKit + Twilio SIP',
    diagramNodes: [
      { step: '01', label: 'PostgreSQL Listener', sub: 'Triggers inbound & outbound dialing campaigns' },
      { step: '02', label: 'Twilio SIP + LiveKit', sub: 'Low-latency WebRTC audio + AMD status tracking' },
      { step: '03', label: 'Qdrant + Cloudinary RAG', sub: 'Extracts PDF context into live voice streams' },
      { step: '04', label: 'OAuth2 Tool Execution', sub: 'Zoho CRM logging + Google Calendar booking' },
      { step: '05', label: 'Micro-Billing & Webhooks', sub: 'Real-time call duration metering over REST/WS' }
    ],
    stack: ['Python', 'LiveKit', 'Twilio SIP', 'OpenAI', 'Ollama', 'Qdrant', 'PostgreSQL', 'Zoho CRM', 'Google Calendar']
  },
  {
    projectId: 'livekit-voice-agent',
    eyebrow: 'Voice AI · Cost Engineering',
    period: 'Nov 2025 – Dec 2025',
    title: 'Real-time voice agent cutting production cost 70–80% vs Vapi',
    challenge:
      'High-volume hospital appointment and real estate inquiry lines faced prohibitive per-minute platform costs and rigid turn-taking limits on managed voice wrappers.',
    built:
      'Engineered a custom streaming STT/TTS pipeline integrated directly with LiveKit, OpenAI Realtime API, and Twilio outbound calling over WebSockets.',
    outcome:
      'Achieved 70–80% cost reduction compared to Vapi while delivering human-like turn latency and high conversational accuracy in production.',
    diagramTitle: 'Voice Cost & Turn-Latency Architecture',
    diagramBadge: '70–80% lower cost',
    diagramNodes: [
      { step: '01', label: 'Twilio Outbound SIP', sub: 'Hospital appointments & real estate calls' },
      { step: '02', label: 'LiveKit Media Server', sub: 'Sub-second bidirectional WebRTC audio room' },
      { step: '03', label: 'Custom STT / TTS Loop', sub: 'Eliminates managed wrapper per-minute markup' },
      { step: '04', label: 'OpenAI Realtime Core', sub: 'Natural interruption handling & tool calls' }
    ],
    stack: ['Python', 'LiveKit', 'Twilio', 'OpenAI Realtime API', 'Custom STT/TTS', 'WebSockets', 'Cloud Deploy']
  },
  {
    projectId: 'automated-ai-blog',
    eyebrow: 'Agentic AI · Hybrid Inference',
    period: 'Dec 2025 – Jan 2026',
    title: 'Autonomous SEO publishing engine using GPT-4o and local Ollama',
    challenge:
      'Editorial teams spent hours researching Google competitors, drafting structured HTML articles, configuring Rank Math SEO fields, and uploading visuals manually.',
    built:
      'Built a hybrid pipeline combining OpenAI GPT-4o with local Ollama (Llama 3.2), a Serper API competitor research module, Google Sheets topic queueing, and WordPress REST publishing.',
    outcome:
      'Cut content generation costs via local model offloading while automating end-to-end publishing including Rank Math focus keywords, categories, and AI featured images.',
    diagramTitle: 'Hybrid Content Pipeline · Queue to WordPress',
    diagramBadge: 'GPT-4o + Llama 3.2',
    diagramNodes: [
      { step: '01', label: 'Google Sheets Queue', sub: 'Dynamic editorial topic ingestion (gspread)' },
      { step: '02', label: 'Serper Competitor Intel', sub: 'Analyzes top-ranking Google search pages' },
      { step: '03', label: 'Hybrid LLM Drafting', sub: 'GPT-4o reasoning + local Ollama Llama 3.2' },
      { step: '04', label: 'WordPress REST Publish', sub: 'Auto-sets Rank Math keywords, tags & artwork' }
    ],
    stack: ['Python', 'OpenAI API', 'Ollama (Llama 3.2)', 'Serper API', 'Google Sheets API', 'WordPress REST', 'Regex']
  },
  {
    projectId: 'face-recognition-system',
    eyebrow: 'Computer Vision · Access & Surveillance',
    period: 'Dec 2025 – Jan 2026',
    title: 'Multi-camera face recognition engineered for CPU-only cloud and on-prem deployments',
    challenge:
      'Enterprise access monitoring teams needed real-time identification across multiple RTSP/CCTV feeds without costly GPUs—plus an air-gapped local option to replace cloud databases and image CDNs.',
    built:
      'Built a Track-then-Recognize pipeline with InsightFace (buffalo_l 512-D embeddings on ONNX Runtime CPU), ByteTrack, adaptive quality re-checks, parallel multi-stream processing, a Flask REST API (13+ analytics/export endpoints), and a React + TypeScript dashboard—with dual Cloud and Local On-Premise branches.',
    outcome:
      'Delivered linear CPU scaling across multi-camera streams, recurring unknown-person tracking via a dedicated Qdrant Unknowns collection, and zero-cloud on-premise operation using local PostgreSQL, Docker Qdrant, and local storage.',
    diagramTitle: 'Track-then-Recognize · Multi-Camera Pipeline',
    diagramBadge: 'CPU-Only · Cloud + On-Prem',
    diagramNodes: [
      { step: '01', label: 'Multi-Stream Ingestion', sub: 'Parallel RTSP, webcam & video workers + N-frame skip' },
      { step: '02', label: 'InsightFace + ByteTrack', sub: 'buffalo_l CPU inference, MOT tracking & best-frame selection' },
      { step: '03', label: 'Qdrant Vector Search', sub: '512-D cosine match across Employees & Unknowns collections' },
      { step: '04', label: 'PostgreSQL + Snapshots', sub: 'Side-by-side collages via Cloudinary or local filesystem' },
      { step: '05', label: 'Flask API + React UI', sub: 'Live analytics, unknown_id filtering, timelines & CSV export' }
    ],
    stack: ['Python', 'InsightFace', 'ONNX Runtime', 'ByteTrack', 'OpenCV', 'Qdrant', 'PostgreSQL', 'Flask', 'React', 'TypeScript', 'Docker']
  }
];

export const experience = [
  {
    company: 'Botmer International',
    role: 'Senior Artificial Intelligence Engineer',
    period: 'Sep 2025 – Nov 2026',
    location: 'Remote, Pakistan',
    type: 'Full-time',
    summary:
      'Leading initiatives in Agentic AI, Large Language Models, and RAG pipelines while owning the full engineering lifecycle from research to cloud deployment.',
    highlights: [
      'Architect production voice and multi-agent systems combining LiveKit, Twilio SIP, OpenAI Realtime, and LangGraph.',
      'Design Qdrant-backed retrieval pipelines and hybrid Ollama/OpenAI workflows deployed on Docker and GCP.',
      'Manage end-to-end delivery across deep learning, computer vision, PostgreSQL listeners, and n8n automations.'
    ],
    stack: ['Python', 'LiveKit', 'Twilio SIP', 'OpenAI Realtime', 'Ollama', 'LangGraph', 'Qdrant', 'Docker', 'GCP', 'PostgreSQL', 'n8n']
  },
  {
    company: 'Lahore University of Management Sciences (LUMS)',
    role: 'Artificial Intelligence Engineer',
    period: 'Jul 2025 – Sep 2025',
    location: 'Lahore, Pakistan',
    type: 'Short-term contract',
    summary:
      'Contributed to Awaaz-e-Sehat, an AI healthcare platform expanding access to maternal healthcare services for women.',
    highlights: [
      'Owned data preprocessing, model training, evaluation, and cloud deployment workflows.',
      'Collaborated with multidisciplinary engineers to ship reliable RAG and NLP healthcare pipelines on GCP.'
    ],
    stack: ['Python', 'RAG', 'LLM', 'TensorFlow', 'Docker', 'GCP', 'PostgreSQL', 'NLP', 'OpenAI']
  },
  {
    company: 'SOC Solutions LLC',
    role: 'AI Department Head / Tech Lead',
    period: 'Sep 2023 – Jul 2025',
    location: 'Remote, Pakistan',
    type: 'Leadership',
    summary:
      'Directed technical strategy and hands-on architecture for the AI department across LLMs, Generative AI, Computer Vision, and Agentic systems.',
    highlights: [
      'Led cross-functional AI engineering teams, mentored developers, and enforced strict code quality and latency standards.',
      'Architected and deployed production models across AWS and GCP using PyTorch, TensorFlow, Hugging Face, and Docker.',
      'Delivered multimodal platforms spanning LangChain, LlamaIndex, Stable Diffusion, LLaMA/Ollama, Groq, and YOLO.'
    ],
    stack: ['Python', 'PyTorch', 'TensorFlow', 'Hugging Face', 'LangChain', 'LlamaIndex', 'Ollama', 'Groq', 'YOLO', 'AWS', 'GCP', 'Docker']
  },
  {
    company: 'FAST-National University CFD',
    role: 'AI Engineer & Research Assistant',
    period: 'Jul 2023 – Sep 2023',
    location: 'Chiniot, Pakistan',
    type: 'Research',
    summary:
      'Built computer vision pipelines at FAST Chiniot Campus for live camera person detection, multi-object tracking, and automated crowd analytics.',
    highlights: [
      'Engineered real-time tracking and counting algorithms over live camera streams with fall and smoke anomaly detection.',
      'Translated deep learning research into a Flask surveillance dashboard backed by YOLOv8 and OpenCV.'
    ],
    stack: ['Python', 'OpenCV', 'TensorFlow', 'YOLOv8', 'CNNs', 'RNNs', 'Pandas', 'NumPy']
  },
  {
    company: 'Nurobotx',
    role: 'Artificial Intelligence Intern',
    period: 'Sep 2022 – Jun 2023',
    location: 'Faisalabad, Pakistan',
    type: 'Internship',
    summary:
      'Developed a generative AI and predictive analytics model for fashion trend forecasting using social media, current events, and fashion week signals.',
    highlights: [
      'Combined social media APIs with image recognition libraries to surface upcoming style trends for fashion designers.'
    ],
    stack: ['Python', 'Social Media APIs', 'Image Recognition', 'Predictive Analytics']
  }
];

export const projects = [
  {
    id: 'agentox-alexor',
    name: 'Agentox Alexor',
    subtitle: 'Omnichannel AI Voice & Multimodal Platform',
    period: 'Dec 2025 – Feb 2026',
    category: 'Voice AI',
    metric: '24/7 SIP + CRM Automation',
    summary:
      'Ultra-low latency voice AI backend powered by LiveKit and Twilio SIP Trunking supporting Web calls, test calls, and real-time PostgreSQL-triggered outbound/inbound dialing campaigns.',
    architecture: [
      'LiveKit + Twilio SIP Trunking backend supporting dynamic Web calls, test calls, and PostgreSQL listener-driven automated dialing campaigns.',
      'Autonomous OAuth2 agent workflows integrated with Google Calendar (timezone-aware scheduling) and Zoho CRM (lead capture, field mapping, interaction logging).',
      'Hybrid OpenAI and Ollama generative pipeline supporting dynamic AI image generation and real-time competitor blog scraping.',
      'Qdrant vector database + Cloudinary RAG knowledge base that extracts text from uploaded PDFs and injects company context into active agent streams.',
      'Micro-billing engine, real-time call telemetry (answering machine detection, call statuses, durations), and webhook processing over REST APIs and WebSockets.'
    ],
    stack: ['Python', 'LiveKit', 'Twilio SIP', 'OpenAI', 'Ollama', 'Qdrant', 'PostgreSQL', 'Zoho CRM API', 'Google Calendar API', 'WebSockets', 'Flask']
  },
  {
    id: 'livekit-voice-agent',
    name: 'Scalable Real-Time Voice Agent',
    subtitle: 'Production LiveKit & Custom STT/TTS Pipeline',
    period: 'Nov 2025 – Dec 2025',
    category: 'Voice AI',
    metric: '70–80% cost cut vs Vapi',
    summary:
      'Production voice AI agent built on LiveKit, OpenAI Realtime API, and Twilio for hospital appointment scheduling and real estate inquiries.',
    architecture: [
      'Engineered a custom streaming STT/TTS pipeline integrated with LiveKit and OpenAI Realtime API, cutting operating costs by 70–80% compared to Vapi.',
      'Integrated Twilio outbound calling for high-volume hospital appointment workflows and real estate lead qualification.',
      'Optimized turn-taking latency and conversational accuracy for production cloud deployment.'
    ],
    stack: ['Python', 'LiveKit', 'Twilio', 'OpenAI Realtime API', 'Custom STT/TTS', 'WebSockets', 'Cloud Deployment']
  },
  {
    id: 'automated-ai-blog',
    name: 'Automated AI Blog Generation System',
    subtitle: 'Hybrid GPT-4o & Local Ollama SEO Pipeline',
    period: 'Dec 2025 – Jan 2026',
    category: 'Agentic & RAG',
    metric: 'End-to-end WP publishing',
    summary:
      'Autonomous SEO blog pipeline combining OpenAI GPT-4o with local Ollama (Llama 3.2) models, competitor SERP research, and automated WordPress publishing.',
    architecture: [
      'Combined GPT-4o with local Ollama Llama 3.2 inference to lower generation cost while preserving structured long-form HTML quality.',
      'Built a Serper API competitor research module to analyze top-ranking Google articles before synthesis.',
      'Automated topic queueing via Google Sheets API (gspread) and direct publishing via WordPress REST API including Rank Math focus keywords, categories, and AI featured images.'
    ],
    stack: ['Python', 'OpenAI API', 'Ollama (Llama 3.2)', 'Google Sheets API', 'WordPress REST API', 'Serper API', 'Regex', 'JSON']
  },
  {
    id: 'face-recognition-system',
    name: 'Real-Time Face Recognition & Access System',
    subtitle: 'CPU-Optimized Track-then-Recognize Surveillance & Dashboard',
    period: 'Dec 2025 – Jan 2026',
    category: 'Computer Vision',
    metric: 'CPU-only · Cloud + On-Prem',
    summary:
      'Production multi-camera facial recognition and access monitoring platform built on InsightFace (buffalo_l), ByteTrack, Qdrant, PostgreSQL, Flask, and a React/TypeScript dashboard—with both cloud and 100% local on-premise deployment pipelines.',
    architecture: [
      'Track-then-Recognize pipeline combining InsightFace (buffalo_l 512-D embeddings via ONNX Runtime CPU), ByteTrack multi-object tracking, best-frame quality scoring, and adaptive time/quality/size re-check retries.',
      'Dual deployment architecture: cloud pipeline (Qdrant Cloud, PostgreSQL, Cloudinary CDN) and fully on-premise local pipeline (Docker Qdrant, local PostgreSQL, local filesystem storage, and migration utilities).',
      'Recurring unknown-person tracking using a separate Qdrant Unknowns collection (auto-incrementing unknown_1, unknown_2 IDs) with PostgreSQL schema migrations and dashboard search filters.',
      'Parallel multi-stream ingestion via Python multiprocessing supporting RTSP/HTTP CCTV streams, webcams, and video files with configurable frame skipping and side-by-side match collages.',
      'Flask REST API (13+ access log analytics, date/hourly grouping, employee timelines, CSV exports, department/employee CRUD) paired with a React 19, TypeScript, Tailwind CSS, and Recharts admin dashboard.'
    ],
    stack: ['Python', 'InsightFace (buffalo_l)', 'ONNX Runtime', 'ByteTrack', 'OpenCV', 'Qdrant', 'PostgreSQL', 'Flask', 'React', 'TypeScript', 'Docker']
  },
  {
    id: 'ai-speech-therapist',
    name: 'AI Speech Therapist',
    subtitle: 'Clinical Speech & Language Therapy Platform',
    period: 'Sep 2023 – Jan 2025',
    category: 'Voice AI',
    metric: 'Kubernetes · Azure & Contabo',
    summary:
      'Deployed speech therapy platform covering stammering, articulation, voice, receptive, and expressive language disorders with personalized exercises and an interactive avatar.',
    architecture: [
      'Combined speech processing, NLP, computer vision, and GPT-based frameworks to personalize therapy drills per disorder.',
      'Built an interactive avatar interface alongside FastAPI and Streamlit services.',
      'Containerized and deployed the full multi-model stack with Docker and Kubernetes on Azure and Contabo servers.'
    ],
    stack: ['Python', 'FastAPI', 'PyTorch', 'TensorFlow', 'Speech Processing', 'NLP', 'Computer Vision', 'Docker', 'Kubernetes', 'Azure']
  },
  {
    id: 'seo-content-platform',
    name: 'SEO Content Automation Platform',
    subtitle: 'Flask REST APIs for Digital Marketing Workflows',
    period: 'Jul 2025',
    category: 'Agentic & RAG',
    metric: 'DataForSEO + DALL·E 3',
    summary:
      'Flask-based AI platform generating and optimizing SEO blogs, service pages, and review responses with real-time keyword research and generated visuals.',
    architecture: [
      'Built modular REST APIs in Flask orchestrated with LangChain and OpenAI GPT-4o.',
      'Integrated DataForSEO API for real-time keyword difficulty and search volume research.',
      'Automated visual generation for articles and service pages through DALL·E 3.'
    ],
    stack: ['Python', 'Flask', 'OpenAI GPT-4o', 'DALL·E 3', 'LangChain', 'DataForSEO API', 'REST APIs']
  },
  {
    id: 'reva-mindfulness-voice',
    name: 'Reva — Mindfulness Voice AI',
    subtitle: 'Empathetic Conversational Wellness Companion',
    period: 'Jan 2025 – May 2025',
    category: 'Voice AI',
    metric: 'Dynamic TTS scripts',
    summary:
      'Voice companion supporting emotional wellness through guided mood check-ins, breathwork, and dynamic TTS-compatible meditation sessions.',
    architecture: [
      'Led system design and prompt engineering to generate context-aware, TTS-ready meditation scripts tailored to user mood.',
      'Applied reflective listening and empathetic NLP guardrails using OpenAI, LangChain, and Transformers for safe mental health UX.'
    ],
    stack: ['Python', 'OpenAI', 'LangChain', 'Prompt Engineering', 'TTS', 'NLP', 'Transformers']
  },
  {
    id: 'n8n-ai-automation',
    name: 'AI Automation Suite (n8n)',
    subtitle: 'Inventory, Email & RAG Data Analyst Workflows',
    period: 'Mar 2025',
    category: 'Automation',
    metric: 'Multi-workflow webhooks',
    summary:
      'Event-driven n8n automation architecture powering real-time inventory tracking, automated email responses, and RAG-backed data analyst agents.',
    architecture: [
      'Implemented webhook-triggered n8n workflows for inventory store alerts and AI-drafted email responses.',
      'Connected OpenAI models with RAG retrieval nodes to let operators query operational datasets directly.'
    ],
    stack: ['n8n', 'OpenAI', 'RAG', 'Webhooks', 'REST APIs']
  },
  {
    id: 'ai-agent-builder',
    name: 'AI-Agent-Builder (LangChain & Groq)',
    subtitle: 'Customizable Multi-Model Agent Studio',
    period: 'Feb 2025',
    category: 'Agentic & RAG',
    metric: 'Groq + Tavily search',
    summary:
      'Interactive Streamlit workspace enabling users to configure custom system prompts, swap between Groq and OpenAI models, and run live Tavily web search.',
    architecture: [
      'Structured agent graphs with LangChain and LangGraph supporting tool calling and live Tavily search.',
      'Delivered an accessible Streamlit interface for rapid testing of custom agent personas and behaviors.'
    ],
    stack: ['LangChain', 'LangGraph', 'Groq', 'OpenAI', 'Tavily API', 'Streamlit']
  },
  {
    id: 'intelliquery-ai',
    name: 'IntelliQueryAI',
    subtitle: 'FAISS Vector Retrieval & Grounded Q&A',
    period: 'Feb 2025',
    category: 'Agentic & RAG',
    metric: 'FAISS similarity search',
    summary:
      'Retrieval-Augmented Generation engine indexing dense document embeddings in FAISS for low-latency semantic search and factual answers.',
    architecture: [
      'Generated and stored document embeddings in FAISS for fast nearest-neighbor retrieval over large document sets.',
      'Paired retrieved context chunks with Hugging Face Transformer models to ground responses in source material.'
    ],
    stack: ['Python', 'RAG', 'FAISS', 'Embeddings', 'Transformers', 'Hugging Face']
  },
  {
    id: 'ai-video-analytics',
    name: 'AI Video Analytics Dashboard',
    subtitle: 'FAST University Real-Time Surveillance System',
    period: 'Jul 2023 – Sep 2023',
    category: 'Computer Vision',
    metric: 'Live crowd + anomaly detection',
    summary:
      'Flask analytics dashboard performing real-time person detection, tracking, counting, fall detection, and smoke detection on live camera streams.',
    architecture: [
      'Trained custom YOLOv8 detectors for person tracking, fall events, and smoke alerts over live video feeds.',
      'Automated crowd analytics reports (peak crowd times, zone dwell duration) persisted in MongoDB and charted via Plotly.'
    ],
    stack: ['Python', 'OpenCV', 'YOLOv8', 'TensorFlow', 'Flask', 'MongoDB', 'Plotly', 'Matplotlib']
  },
  {
    id: 'potato-leaf-disease',
    name: 'Potato Leaf Disease Classification (FYP)',
    subtitle: 'Real-Time Agricultural Vision Classifier',
    period: 'Mar 2023 – Aug 2023',
    category: 'Computer Vision',
    metric: '4-class real-time inference',
    summary:
      'Final Year Project classifying potato leaves into healthy, early blight, late blight, and invalid cases across web and mobile apps.',
    architecture: [
      'Curated and trained a custom Keras/TensorFlow CNN model on agricultural leaf imagery.',
      'Exposed real-time inference endpoints via Flask for both web and mobile field diagnosis.'
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Flask', 'Matplotlib']
  },
  {
    id: 'fruit-veg-recipe-ai',
    name: 'Food Detection & Recipe Recommendation',
    subtitle: '120-Class YOLOv8 Culinary Intelligence',
    period: 'Apr 2023 – Jun 2023',
    category: 'Computer Vision',
    metric: '120 food classes',
    summary:
      'Object detection system recognizing 120 fruit, vegetable, and food classes and predicting recipe combinations for restaurant intelligence.',
    architecture: [
      'Trained a multi-class YOLOv8 detection pipeline covering 120 distinct food ingredients.',
      'Paired detected ingredients with a recipe recommendation layer to assist kitchen planning.'
    ],
    stack: ['Python', 'YOLOv8', 'TensorFlow', 'Computer Vision', 'Google Colab GPU']
  },
  {
    id: 'yolov8-face-recognition',
    name: 'YOLOv8 Facial Recognition Pipeline',
    subtitle: 'Custom-Annotated Character Identification',
    period: 'May 2023',
    category: 'Computer Vision',
    metric: 'LabelStudio custom dataset',
    summary:
      'Fine-tuned YOLOv8 face detection and character recognition model trained on a custom-labeled dataset during internship.',
    architecture: [
      'Curated and annotated custom character imagery using LabelStudio.',
      'Fine-tuned YOLOv8 and OpenCV inference pipelines for accurate character identification in video frames.'
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'TensorFlow', 'LabelStudio']
  }
];

export const processSteps = [
  {
    step: '01',
    title: 'Scope & latency budget',
    detail: 'Define call/query targets, unit economics, and integration boundaries before writing model code.'
  },
  {
    step: '02',
    title: 'Data & retrieval design',
    detail: 'Structure PDF/document chunking, Qdrant/FAISS indexing, and clean OAuth2 tool contracts.'
  },
  {
    step: '03',
    title: 'Prototype & evals',
    detail: 'Benchmark frontier APIs against local Ollama/Groq options for accuracy and turn latency.'
  },
  {
    step: '04',
    title: 'Containerized deploy',
    detail: 'Ship Docker and Kubernetes services on AWS, GCP, or Azure with webhook resilience.'
  },
  {
    step: '05',
    title: 'Telemetry & cost tuning',
    detail: 'Monitor call durations, AMD outcomes, and inference spend to keep production margins tight.'
  }
];

export const faqs = [
  {
    q: 'What roles or engagements are you open to right now?',
    a: 'I work with engineering teams in full-time Senior AI Engineer roles as well as focused architecture and build engagements for Voice AI platforms, multi-agent RAG systems, and computer vision pipelines.'
  },
  {
    q: 'How did you achieve 70–80% cost reduction on Voice AI compared to Vapi?',
    a: 'Instead of paying per-minute wrapper margins on managed voice platforms, I architected a direct LiveKit + Twilio SIP Trunking stack paired with a custom streaming STT/TTS pipeline and OpenAI Realtime API—giving full control over audio latency and infrastructure spend.'
  },
  {
    q: 'Can you integrate AI agents with existing enterprise tools and CRMs?',
    a: 'Yes. I have built production OAuth2 workflows integrating Zoho CRM (lead capture, field mapping, interaction logging), Google Calendar (timezone-aware scheduling), WordPress REST API, Google Sheets, PostgreSQL listeners, and n8n webhooks.'
  },
  {
    q: 'Do you support local/open-source models alongside OpenAI APIs?',
    a: 'Yes. Several of my production systems use hybrid routing—pairing OpenAI GPT-4o or Realtime API for complex reasoning with local Ollama (Llama 3.2) or Groq inference to lower costs and keep sensitive workloads under control.'
  },
  {
    q: 'How are systems packaged and handed off to internal teams?',
    a: 'Services are built cleanly in Python (FastAPI or Flask), containerized with Docker or Kubernetes, and deployed to AWS, GCP, Azure, or private servers (Contabo) with clear API contracts and monitoring.'
  }
];

export const education = {
  institution: 'Government College University Faisalabad (GCUF)',
  degree: 'Bachelor of Computer Science (BSCS)',
  period: '2019 – 2023',
  location: 'Faisalabad, Pakistan'
};
