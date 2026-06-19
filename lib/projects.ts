export interface Project {
  id: string
  name: string
  repo: string
  repoName: string
  badge: string
  badgeColor: 'blue' | 'purple' | 'green' | 'orange'
  desc: string
  stack: string[]
  quips: {
    glitch: string
    zippy: string
    nerdo: string
    chaos: string
  }
}

export const PROJECTS: Project[] = [
  {
    id: 'pitchside',
    name: 'Pitchside',
    repo: 'https://github.com/Dpravakuchipudi/pitchside',
    repoName: 'pitchside',
    badge: 'Production',
    badgeColor: 'blue',
    desc: 'TypeScript application. Most recently updated project — active development.',
    stack: ['TypeScript'],
    quips: {
      glitch: "TypeScript. Recently updated. Glitch approves of the type safety.",
      zippy: "Updated last week. She doesn't stop shipping.",
      nerdo: "TypeScript enforces correctness at compile time. Methodologically sound.",
      chaos: "Nobody knows what this does yet. Exciting."
    }
  },
  {
    id: 'Medical-Chatbot',
    name: 'Medical RAG Chatbot',
    repo: 'https://github.com/Dpravakuchipudi/Medical-Chatbot-Assistant-Using-Llama2-and-HuggingFace-Embeddings-and-Pinecone-Vector',
    repoName: 'Medical-Chatbot-Assistant-Using-Llama2-and-HuggingFace-Embeddings-and-Pinecone-Vector',
    badge: 'AI',
    badgeColor: 'purple',
    desc: 'Medical chatbot using LLaMA-2, HuggingFace embeddings, and Pinecone vector store. RAG pipeline for healthcare Q&A.',
    stack: ['LLaMA-2', 'HuggingFace', 'Pinecone', 'RAG', 'Python'],
    quips: {
      glitch: "LLaMA-2 + Pinecone vector store. Precursor to AskJane. The architecture evolution is clear.",
      zippy: "RAG pipeline for medical Q&A. Before it was trendy. Classic Durga.",
      nerdo: "Retrieval-Augmented Generation with domain-specific embeddings. Rigorous implementation.",
      chaos: "She was doing medical AI before ChatGPT was a household name. Just saying."
    }
  },
  {
    id: 'Brain-Tumor',
    name: 'Brain Tumor Detection',
    repo: 'https://github.com/Dpravakuchipudi/Brain-Tumor-Detection-using-Deep-learning-model-with-ResNET50-Framework',
    repoName: 'Brain-Tumor-Detection-using-Deep-learning-model-with-ResNET50-Framework',
    badge: 'Research',
    badgeColor: 'green',
    desc: 'ResNet-50 deep learning classifier for MRI brain tumor detection. Transfer learning on medical imaging datasets.',
    stack: ['ResNet-50', 'PyTorch', 'Transfer Learning', 'Medical Imaging'],
    quips: {
      glitch: "ResNet-50 with transfer learning. Clean implementation, real medical application.",
      zippy: "Medical imaging AI. Ships results, saves lives. That's the impact.",
      nerdo: "ResNet-50 architecture with transfer learning. Methodologically rigorous. NERDO approves.",
      chaos: "She trains neural nets on brain scans for fun. Normal Tuesday."
    }
  },
  {
    id: 'NYC-Uber',
    name: 'NYC Uber Data Engineering',
    repo: 'https://github.com/Dpravakuchipudi/NYC-Uber-Data-Engineering-Project',
    repoName: 'NYC-Uber-Data-Engineering-Project',
    badge: 'Data Engineering',
    badgeColor: 'orange',
    desc: 'End-to-end ETL pipeline with database design and Power BI dashboard insights from NYC Uber trip data.',
    stack: ['Python', 'ETL', 'Jupyter', 'Power BI', 'SQL'],
    quips: {
      glitch: "ETL + schema design + dashboard. Full stack data engineering.",
      zippy: "Data in, insights out. Clean pipeline. This is what data engineering looks like.",
      nerdo: "Database normalization, ETL design, and visualization. Classic data engineering methodology.",
      chaos: "Uber data. NYC. Chaos. She felt at home."
    }
  },
  {
    id: 'ElectionPulse',
    name: 'ElectionPulse 2024',
    repo: 'https://github.com/Dpravakuchipudi/Electionpulse_Unveiling-Voter-Sentiments-for-2024-US-Election-Forecasting',
    repoName: 'Electionpulse_Unveiling-Voter-Sentiments-for-2024-US-Election-Forecasting',
    badge: 'AI',
    badgeColor: 'purple',
    desc: 'Sentiment analysis using AWS, PySpark, and ML to predict 2024 US election outcomes from Reddit and Google data.',
    stack: ['AWS', 'PySpark', 'NLP', 'Sentiment Analysis', 'Python', 'Reddit API'],
    quips: {
      glitch: "AWS + PySpark + real-time Reddit mining. Serious data engineering meets NLP.",
      zippy: "Real-time data, real election, real predictions. Shipped before election day.",
      nerdo: "Advanced sentiment analysis with causal modeling. Methodologically fascinating.",
      chaos: "She predicted the election using Reddit data. Peak chaos energy."
    }
  },
  {
    id: 'Evaluating-Rule-based-XAI',
    name: 'Evaluating Rule-Based XAI',
    repo: 'https://github.com/Dpravakuchipudi/Evaluating-Rule-based-XAI',
    repoName: 'Evaluating-Rule-based-XAI',
    badge: 'Research',
    badgeColor: 'green',
    desc: 'Comparative framework evaluating SHAP, Anchor, and RuleFit explainability methods across model types.',
    stack: ['SHAP', 'Anchor', 'RuleFit', 'Python', 'Sklearn', 'XAI'],
    quips: {
      glitch: "SHAP vs Anchor vs RuleFit. She knows WHY the model does what it does.",
      zippy: "XAI research that makes black boxes transparent. Important work.",
      nerdo: "Systematic comparative evaluation of rule-based XAI methods. This is real research.",
      chaos: "She explains AI decisions. Ironically the most orderly thing she does."
    }
  },
  {
    id: 'Indiana-Landscape',
    name: "Indiana's Landscape of Care",
    repo: 'https://github.com/Dpravakuchipudi/Indiana-s-Landscape-of-Care',
    repoName: "Indiana-s-Landscape-of-Care",
    badge: 'Research',
    badgeColor: 'green',
    desc: 'Geospatial equity analysis of healthcare access across Indiana. Built at MARLA Lab, IU Indianapolis.',
    stack: ['GeoPandas', 'PostGIS', 'Python', 'Spatial AI', 'Tableau'],
    quips: {
      glitch: "Spatial SQL + geospatial AI. Healthcare equity mapped at scale.",
      zippy: "Mapped healthcare deserts across Indiana. Real impact, real geography.",
      nerdo: "Geospatial equity analysis with spatial semantic search. MARLA Lab quality.",
      chaos: "She mapped where Indiana is failing people. Then built AI to help fix it."
    }
  },
  {
    id: 'NASA-EVA',
    name: 'NASA EVA Network Analysis',
    repo: 'https://github.com/Dpravakuchipudi/NASA_Extravehicular_Activity_Kaggle',
    repoName: 'NASA_Extravehicular_Activity_Kaggle',
    badge: 'Research',
    badgeColor: 'green',
    desc: 'Network science analysis of NASA extravehicular activity data. Kaggle dataset exploration with graph analytics.',
    stack: ['Python', 'Network Science', 'Jupyter', 'Kaggle', 'Graph Analytics'],
    quips: {
      glitch: "Network science on NASA spacewalk data. She goes where the interesting problems are.",
      zippy: "NASA. Space. Data. She literally analyzes astronaut spacewalks.",
      nerdo: "Graph-theoretic analysis of EVA mission networks. This is the depth I respect.",
      chaos: "She analyzes astronaut spacewalks for fun. CHAOS fully supports this."
    }
  },
  {
    id: 'Text-To-SQL',
    name: 'Text-to-SQL LLM App',
    repo: 'https://github.com/Dpravakuchipudi/Text-To-SQL-LLM-App',
    repoName: 'Text-To-SQL-LLM-App',
    badge: 'AI',
    badgeColor: 'purple',
    desc: 'End-to-end Text-to-SQL application using Google Gemini Pro. Natural language to database queries.',
    stack: ['Google Gemini Pro', 'Python', 'SQL', 'LLM', 'NL-to-SQL'],
    quips: {
      glitch: "NL-to-SQL with Gemini Pro. Direct precursor to AskJane. The lineage is real.",
      zippy: "Natural language → SQL. This is what became AskJane in production.",
      nerdo: "LLM-based query translation. The academic foundation for production NL-to-SQL systems.",
      chaos: "She taught an LLM to write SQL so humans don't have to. Bold move."
    }
  },
  {
    id: 'Llama2-FineTuning',
    name: 'LLaMA-2 Fine-Tuning (QLoRA)',
    repo: 'https://github.com/Dpravakuchipudi/Llama2-FineTuning',
    repoName: 'Llama2-FineTuning',
    badge: 'AI',
    badgeColor: 'purple',
    desc: 'Fine-tuning LLaMA-2 with custom datasets using LoRA and QLoRA techniques for efficient LLM adaptation.',
    stack: ['LLaMA-2', 'QLoRA', 'LoRA', 'HuggingFace', 'PyTorch', 'PEFT'],
    quips: {
      glitch: "QLoRA fine-tuning. She doesn't just use LLMs — she trains them.",
      zippy: "Fine-tuned her own LLM. Not just an API caller. A builder.",
      nerdo: "Parameter-efficient fine-tuning with quantized LoRA. Technically precise.",
      chaos: "She fine-tuned a 7B parameter model on a laptop. Chaotic? Yes. Impressive? Also yes."
    }
  },
  {
    id: 'facebook-vaccine',
    name: 'Facebook Vaccine Campaign Study',
    repo: 'https://github.com/Dpravakuchipudi/facebook-vaccine-campaign',
    repoName: 'facebook-vaccine-campaign',
    badge: 'Research',
    badgeColor: 'green',
    desc: 'Simulated field experiment evaluating Facebook ad campaign effectiveness on vaccine uptake using causal inference.',
    stack: ['Python', 'Causal Inference', 'Network Analysis', 'Data Simulation', 'Statsmodels'],
    quips: {
      glitch: "Causal inference + network analysis. Rigorous experimental design in code.",
      zippy: "Reason vs emotion in public health ads. Real-world impact research.",
      nerdo: "Simulated RCT with causal inference. This is how you do public health research properly.",
      chaos: "She ran a fake Facebook experiment to save lives. As one does."
    }
  },
  {
    id: 'Olympic-History',
    name: '120 Years of Olympic History',
    repo: 'https://github.com/Dpravakuchipudi/120-years-of-Olympic-History-Exploring-Changes-in-Athlete-Profiles-Sporting-Medal-Patterns',
    repoName: '120-years-of-Olympic-History-Exploring-Changes-in-Athlete-Profiles-Sporting-Medal-Patterns',
    badge: 'Data Engineering',
    badgeColor: 'orange',
    desc: 'Analysis of 120 years of Olympic data exploring changes in athlete profiles and medal patterns over time.',
    stack: ['Python', 'Pandas', 'Matplotlib', 'EDA', 'Sports Analytics'],
    quips: {
      glitch: "120 years of structured data. Clean EDA with real historical insights.",
      zippy: "Olympic data from 1896 to now. The scope alone is impressive.",
      nerdo: "Longitudinal analysis of athlete morphology and performance patterns. Excellent EDA.",
      chaos: "She analyzed every Olympic game ever. Because why not."
    }
  },
  {
    id: '21st-Century-AR',
    name: 'AR/FOBOM — Undergraduate Thesis',
    repo: 'https://github.com/Dpravakuchipudi/21st-Century-Trends-of-AR-FOBOM',
    repoName: '21st-Century-Trends-of-AR-FOBOM',
    badge: 'Research',
    badgeColor: 'green',
    desc: 'AR undergraduate thesis — FOBOM (Form-Based Object Modeling) exploring 21st century AR design trends in Unity 3D.',
    stack: ['Unity 3D', 'Vuforia', 'AR', 'C#', '3D Modeling'],
    quips: {
      glitch: "Unity 3D + Vuforia AR from her B.Tech days. The AR thread runs deep in this portfolio.",
      zippy: "Her AR journey started here. Now she's building for Apple Vision Pro.",
      nerdo: "Foundational AR research that evolved into RememberMe. The intellectual lineage is clear.",
      chaos: "She was doing AR before she was doing AI. She was doing AI before it was cool. She's just ahead."
    }
  },
  {
    id: 'Urinary-Biomarkers',
    name: 'Pancreatic Cancer Biomarker Analysis',
    repo: 'https://github.com/Dpravakuchipudi/Urinary_Biomarkers_PancreaticCancer',
    repoName: 'Urinary_Biomarkers_PancreaticCancer',
    badge: 'Research',
    badgeColor: 'green',
    desc: 'Analysis of urinary biomarkers for early pancreatic cancer detection using machine learning.',
    stack: ['Python', 'Jupyter', 'ML', 'Biomarkers', 'Healthcare AI'],
    quips: {
      glitch: "Biomarker-based early cancer detection. Real clinical data, real ML application.",
      zippy: "Early cancer detection from urine samples + ML. High stakes, high impact.",
      nerdo: "Biomarker analysis for oncological early detection. Methodologically significant.",
      chaos: "She finds cancer in data. Literal life-saving chaos."
    }
  }
]
