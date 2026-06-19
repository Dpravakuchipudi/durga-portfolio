export interface Character {
  id: string
  name: string
  role: string
  tagline: string
  color: string
  colorLight: string
  greeting: {
    about: string
    projects: string
    experience: string
    contact: string
  }
  highlights: string[]
  skills: string[]
}

export const CHARACTERS: Character[] = [
  {
    id: 'glitch',
    name: 'GLITCH',
    role: 'The Tech Gremlin',
    tagline: '"Show me the architecture. Skip the fluff."',
    color: '#2563EB',
    colorLight: '#DBEAFE',
    greeting: {
      about: "Finally, a real engineer. AskJane runs in production at a FQHC under HIPAA. Let me show you the stack.",
      projects: "These aren't notebooks. These are deployed systems. Pay attention to the architecture.",
      experience: "Five roles. Each one building toward full-stack AI in regulated environments. Not an accident.",
      contact: "If you need someone who can architect an MCP pipeline AND explain it to a CMO — that's her."
    },
    highlights: ['pitchside', 'Medical-Chatbot', 'Brain-Tumor', 'NYC-Uber', 'Text-To-SQL', 'Llama2-FineTuning', 'ElectionPulse'],
    skills: ['Python', 'LangChain', 'MCP', 'Epic Clarity SQL', 'Microsoft Fabric', 'Power BI', 'LangGraph', 'PostgreSQL', 'Azure', 'Copilot Studio', 'QLoRA', 'LLaMA-2', 'ResNet-50', 'SHAP']
  },
  {
    id: 'zippy',
    name: 'ZIPPY',
    role: 'The Startup Gremlin',
    tagline: '"What shipped? What\'s the impact? GO FAST."',
    color: '#EA580C',
    colorLight: '#FED7AA',
    greeting: {
      about: "AskJane. Production. HIPAA. Done. Also she finished a 5K. Let's GO.",
      projects: "Hackathons, production deploys, data pipelines. She ships. That's the whole vibe.",
      experience: "Five roles across fintech, education, research, and healthcare AI. Always shipping.",
      contact: "Startup that needs someone who builds AND talks to users AND understands regulated data? Call her."
    },
    highlights: ['pitchside', 'NYC-Uber', 'ElectionPulse', 'facebook-vaccine', 'Text-To-SQL', 'Olympic-History'],
    skills: ['Fast shipping', 'Hackathons', 'LLMs in prod', 'Stakeholder comms', 'Power BI', 'Vercel', 'Google ADK', 'MongoDB', 'Aurora PostgreSQL', 'PySpark', 'AWS']
  },
  {
    id: 'nerdo',
    name: 'NERDO',
    role: 'The Research Gremlin',
    tagline: '"Methodology. Citations. Depth. Obviously."',
    color: '#16A34A',
    colorLight: '#DCFCE7',
    greeting: {
      about: "MS Applied Data Science, GPA 3.9. MARLA Lab. NASA EVA analysis. XAI frameworks. Shall we proceed?",
      projects: "Observe: published-quality research implemented in code. Each project has a methodology.",
      experience: "Research Data Scientist at MARLA Lab. Geospatial AI. Knowledge graphs. Rigorous.",
      contact: "She is applying to PhD programs in AR/HCI and health AI. Lab directors — this is your sign."
    },
    highlights: ['Brain-Tumor', 'Evaluating-Rule-based-XAI', 'Indiana-Landscape', 'NASA-EVA', 'Urinary-Biomarkers', 'olympic-history', '21st-Century-AR', 'facebook-vaccine'],
    skills: ['Research methods', 'XAI / SHAP', 'Anchor', 'RuleFit', 'Geospatial AI', 'Knowledge graphs', 'ResNet-50', 'AR / Unity 3D', 'LLaMA-2 QLoRA', 'NLP', 'Spatial semantics', 'Causal inference']
  },
  {
    id: 'chaos',
    name: 'CHAOS',
    role: 'The Wildcard Gremlin',
    tagline: '"I do what I want. You\'ll survive probably."',
    color: '#9333EA',
    colorLight: '#F3E8FF',
    greeting: {
      about: "She recovered a GoTo Connect analytics pipeline FROM CACHED POWER BI EXPORTS. She contains multitudes.",
      projects: "ALL of it. The satellites. The SQL. The ghee. The Olympics data. Everything.",
      experience: "Fintech → Education → Geospatial Research → Healthcare AI. Chaotic? No. Strategic chaos.",
      contact: "She builds space environmental tools for fun AND makes ghee AND shipped healthcare AI. You either get it or you don't."
    },
    highlights: ['pitchside', '21st-Century-AR', 'NYC-Uber', 'Brain-Tumor', 'ElectionPulse', 'Olympic-History', 'NASA-EVA'],
    skills: ['Everything', 'Satellites', 'SQL at 2am', 'Power BI', 'Swimming', 'Running 5Ks', 'Being chaotic good', 'Also Python', 'And ghee']
  }
]
