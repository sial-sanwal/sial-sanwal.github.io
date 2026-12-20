export const profile = {
  name: 'Sanwal Khan',
  role: 'Senior Artificial Intelligence Engineer',
  location: 'Faisalabad, Pakistan',
  availability: 'Remote & Global',
  nationality: 'Pakistani',
  phone: '+92 304 7127020',
  phoneHref: 'tel:+923047127020',
  email: 'sialsanwal885@gmail.com',
  github: 'https://github.com/sial-sanwal',
  githubLabel: 'github.com/sial-sanwal',
  linkedin: 'https://linkedin.com/in/sanwal-khan',
  linkedinLabel: 'linkedin.com/in/sanwal-khan',
  photo: './assets/sanwal-khan.jpg',
  headline: 'Voice AI, agentic workflows, and production ML systems',
  subhead:
    'Senior AI Engineer architecting low-latency LiveKit and Twilio voice platforms, multi-agent RAG pipelines, and computer vision deployments on AWS and GCP.',
  summary:
    'Specializing in end-to-end multimodal systems from model research and prompt architecture to Dockerized cloud deployments. Led AI engineering teams as Department Head and Tech Lead while shipping real-time voice agents, enterprise CRM automations, and healthcare AI.'
};

export const keyStats = [
  {
    label: 'Voice pipeline cost reduction',
    value: '70–80%',
    detail: 'Custom STT/TTS vs Vapi',
    positive: true
  },
  {
    label: 'Production & research builds',
    value: '13',
    detail: 'Voice, RAG, vision, n8n',
    positive: false
  },
  {
    label: 'Engineering tenure',
    value: '4+ yrs',
    detail: '2022–2026 across 5 roles',
    positive: false
  },
  {
    label: 'Leadership scope',
    value: 'Dept Head',
    detail: 'AI Tech Lead, SOC Solutions',
    positive: false
  }
];

export const architectureBlueprints = [
  {
    id: 'voice-sip',
    tabLabel: 'Voice AI',
    title: 'Agentox Alexor — Real-time SIP & Voice Pipeline',
    subtitle: 'LiveKit + Twilio SIP Trunking + Custom STT/TTS',
    metricLabel: 'Cost vs Vapi',
    metricValue: '-75% avg',
    statusText: 'Inbound & outbound campaigns',
    waveformSeed: 1,
    stages: [
      {
        step: '01',
        name: 'Telephony & Ingress',
        tech: 'Twilio SIP · LiveKit WebRTC · AMD',
        detail: 'Dynamic Web calls, test calls, and automated dialing triggered by PostgreSQL LISTEN/NOTIFY'
      },
      {
        step: '02',
        name: 'Streaming Audio Loop',
        tech: 'OpenAI Realtime · Custom STT/TTS · WebSockets',
        detail: 'Low-latency full-duplex speech pipeline replacing managed voice wrappers at 70–80% lower cost'
      },
      {
        step: '03',
        name: 'Grounded Context & Memory',
        tech: 'Qdrant Vector DB · Cloudinary · PDF Ingestion',
        detail: 'Company PDFs parsed into Qdrant embeddings and injected live into active call agent streams'
      },
      {
        step: '04',
        name: 'Autonomous Actions & Billing',
        tech: 'OAuth2 · Zoho CRM · Google Calendar · Flask',
        detail: 'Timezone-aware booking, automated lead mapping, call status telemetry, and micro-billing webhooks'
      }
    ],
    breakdown: [
      { label: 'SIP + WebRTC media', share: 18, note: 'LiveKit edge' },
      { label: 'Custom STT + VAD', share: 24, note: 'Streaming audio' },
      { label: 'LLM + Qdrant RAG', share: 38, note: 'OpenAI / Ollama' },
      { label: 'TTS + Tool webhooks', share: 20, note: 'Zoho / Calendar' }
    ]
  },
  {
    id: 'agentic-rag',
    tabLabel: 'Agentic RAG',
    title: 'Hybrid Multi-Agent Content & Knowledge Engine',
    subtitle: 'LangGraph + OpenAI GPT-4o + Local Ollama (Llama 3.2)',
    metricLabel: 'Inference strategy',
    metricValue: 'Hybrid LLM',
    statusText: 'Autonomous research to publish',
    waveformSeed: 2,
    stages: [
      {
        step: '01',
        name: 'Topic Queue & Triggers',
        tech: 'Google Sheets API · n8n Webhooks',
        detail: 'Dynamic queue ingestion for editorial schedules, inventory sync, and automated email routing'
      },
      {
        step: '02',
        name: 'Competitor & Vector Retrieval',
        tech: 'Serper API · DataForSEO · Qdrant / FAISS',
        detail: 'Live SERP competitor analysis paired with dense vector similarity search over private knowledge'
      },
      {
        step: '03',
        name: 'Hybrid Orchestration',
        tech: 'LangGraph · GPT-4o · Ollama Llama 3.2 · Groq',
        detail: 'Routes reasoning steps to frontier APIs and structured bulk passes to local Ollama models'
      },
      {
        step: '04',
        name: 'Direct CMS Publishing',
        tech: 'WordPress REST API · Rank Math · DALL·E 3',
        detail: 'Generates clean long-form HTML, focus keywords, categories, and featured artwork directly to production'
      }
    ],
    breakdown: [
      { label: 'SERP & vector retrieval', share: 22, note: 'Serper + Qdrant' },
      { label: 'Frontier synthesis', share: 34, note: 'GPT-4o / Groq' },
      { label: 'Local refinement', share: 28, note: 'Ollama Llama 3.2' },
      { label: 'CMS & SEO metadata', share: 16, note: 'WP REST API' }
    ]
  },
  {
    id: 'vision-stream',
    tabLabel: 'Vision Stream',
    title: 'Real-Time Video Analytics & Edge Inference',
    subtitle: 'YOLOv8 + OpenCV + TensorFlow + Flask Dashboard',
    metricLabel: 'Detection scope',
    metricValue: 'Multi-class',
    statusText: 'Live CCTV stream analytics',
    waveformSeed: 3,
    stages: [
      {
        step: '01',
        name: 'Live Stream Capture',
        tech: 'OpenCV · RTSP / Camera Feeds',
        detail: 'Frame ingestion and preprocessing for real-time surveillance and crowd monitoring'
      },
      {
        step: '02',
        name: 'Object & Anomaly Inference',
        tech: 'YOLOv8 · PyTorch · TensorFlow · ViT',
        detail: 'Custom-trained detectors for person tracking, counting, fall detection, and smoke alerts'
      },
      {
        step: '03',
        name: 'Tracking & Aggregation',
        tech: 'Python · NumPy · Pandas · MongoDB',
        detail: 'Computes peak crowd windows, dwell durations, and multi-object trajectories per camera zone'
      },
      {
        step: '04',
        name: 'Operator Dashboard',
        tech: 'Flask · Plotly · Docker · Cloud VM',
        detail: 'Real-time alert feed and automated crowd reporting built during FAST University research'
      }
    ],
    breakdown: [
      { label: 'Frame decode & resize', share: 15, note: 'OpenCV pipeline' },
      { label: 'YOLOv8 inference', share: 48, note: 'GPU / TensorFlow' },
      { label: 'Tracker & fall/smoke', share: 22, note: 'Zone state' },
      { label: 'MongoDB & Plotly UI', share: 15, note: 'Live dashboard' }
    ]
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
      'Manage end-to-end delivery across deep learning, computer vision, PostgreSQL event listeners, and n8n automations.'
    ],
    stack: [
      'Python',
      'LiveKit',
      'Twilio SIP',
      'OpenAI Realtime',
      'Ollama',
      'LangGraph',
      'Qdrant',
      'Docker',
      'GCP',
      'PostgreSQL',
      'n8n'
    ]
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
      'Collaborated with multidisciplinary research engineers to ship reliable RAG and NLP healthcare pipelines on GCP.'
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
    stack: [
      'Python',
      'PyTorch',
      'TensorFlow',
      'Hugging Face',
      'LangChain',
      'LlamaIndex',
      'Ollama',
      'Groq',
      'YOLO',
      'AWS',
      'GCP',
      'Docker'
    ]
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
    featured: true,
    spanWide: true,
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
    stack: [
      'Python',
      'LiveKit',
      'Twilio SIP',
      'OpenAI',
      'Ollama',
      'Qdrant',
      'PostgreSQL',
      'Zoho CRM API',
      'Google Calendar API',
      'WebSockets',
      'Flask'
    ]
  },
  {
    id: 'livekit-voice-agent',
    name: 'Scalable Real-Time Voice Agent',
    subtitle: 'Production LiveKit & Custom STT/TTS Pipeline',
    period: 'Nov 2025 – Dec 2025',
    category: 'Voice AI',
    featured: true,
    spanWide: false,
    metric: '70–80% cost reduction vs Vapi',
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
    featured: true,
    spanWide: false,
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
    id: 'ai-speech-therapist',
    name: 'AI Speech Therapist',
    subtitle: 'Clinical Speech & Language Therapy Platform',
    period: 'Sep 2023 – Jan 2025',
    category: 'Voice AI',
    featured: true,
    spanWide: false,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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

export const skillDomains = [
  {
    domain: 'Voice AI & Real-Time',
    primary: true,
    items: [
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
    domain: 'Agentic AI & LLMs',
    primary: true,
    items: [
      'Autonomous Agents',
      'LangGraph (Multi-Agent)',
      'Function Calling',
      'OpenAI GPT',
      'LLaMA',
      'Ollama',
      'LangChain',
      'LlamaIndex',
      'Groq',
      'Tavily'
    ]
  },
  {
    domain: 'Generative AI & RAG',
    primary: true,
    items: [
      'RAG Pipelines',
      'Qdrant',
      'FAISS',
      'Model Fine-Tuning',
      'Stable Diffusion',
      'GANs',
      'Text-to-Image',
      'NLP',
      'Embeddings'
    ]
  },
  {
    domain: 'Languages & Frameworks',
    primary: false,
    items: [
      'Python',
      'FastAPI',
      'Flask',
      'Django',
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Hugging Face',
      'OpenCV',
      'Streamlit',
      'Gradio',
      'n8n',
      'CoreML',
      'HTML5 / CSS3'
    ]
  },
  {
    domain: 'Cloud & Deployment',
    primary: false,
    items: [
      'AWS (EC2, S3)',
      'GCP (VMs, Buckets)',
      'Azure (VMs, Blob)',
      'Docker',
      'Kubernetes',
      'Contabo',
      'Cloud-Native Deployments'
    ]
  },
  {
    domain: 'Databases & Vector Stores',
    primary: false,
    items: [
      'PostgreSQL',
      'Qdrant',
      'FAISS',
      'Pinecone',
      'Chroma',
      'MongoDB',
      'SQL / SQLite',
      'Firebase'
    ]
  },
  {
    domain: 'Enterprise Integrations',
    primary: false,
    items: [
      'Zoho CRM API',
      'Google Calendar API (OAuth2)',
      'WordPress REST API',
      'Serper API',
      'DataForSEO',
      'Cloudinary',
      'Webhooks',
      'REST APIs'
    ]
  },
  {
    domain: 'Computer Vision',
    primary: false,
    items: [
      'YOLOv8',
      'Vision Transformers (ViT)',
      'Object Detection',
      'Object Segmentation',
      'Image Classification',
      'OpenCV',
      'LabelStudio'
    ]
  },
  {
    domain: 'Data Science & Analytics',
    primary: false,
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'Statsmodels', 'Plotly', 'Matplotlib', 'Seaborn', 'D3.js', 'Tableau']
  },
  {
    domain: 'AI-Assisted Architecture',
    primary: false,
    items: ['Cursor', 'Claude Code', 'Antigravity', 'GitHub Copilot', 'Prompt Engineering for Software Architecture']
  }
];

export const education = {
  institution: 'Government College University Faisalabad (GCUF)',
  degree: 'Bachelor of Computer Science (BSCS)',
  period: '2019 – 2023',
  location: 'Faisalabad, Pakistan'
};

