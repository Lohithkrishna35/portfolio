// All site content lives here. Edit this file to update the portfolio.
// Company projects are described at summary level only (no client or confidential details).

export const profile = {
  name: 'Satpuri Lohith Krishna',
  short: 'Lohith Krishna',
  role: 'AI Engineer',
  tagline: 'Agentic AI · Voice Agents · Computer Vision',
  location: 'Hyderabad, India',
  email: 'satpuri.lohithkrishna@gmail.com',
  phone: '+91 9676690394',
  linkedin: 'https://www.linkedin.com/in/lohith-krishna-satpuri-035b60288',
  github: 'https://github.com/Lohithkrishna35',
  resume: 'resume.pdf',
  photo: 'profile.jpg', // put your photo in /public/profile.jpg; initials show until then
  // Contact form: paste your free Web3Forms access key here (web3forms.com) so messages land in your inbox.
  // Leave it empty and the form falls back to opening the visitor's email app.
  formKey: '77c6888d-7d9f-49d6-b6db-d0b973675165',
  about: [
    'I build AI that does real work: agents that call tools, voice assistants that take orders, and vision models that catch defects on a factory line.',
    'I am an AI Engineer Intern at Innodatatics, Hyderabad, working across Generative AI, agentic workflows and computer vision. Before that I worked as a Data Analyst Intern and a Web Developer Intern.',
    'I hold a B.Tech in Computer Science & Engineering (AI & ML) from VIT Chennai, and I care about AI that is checked, safe and useful, not just impressive in a demo.',
  ],
  stack: ['Python', 'Gemini Live API', 'LLM Agents', 'Tool Calling', 'FastAPI', 'PyTorch', 'OpenCV', 'SQL', 'React', 'Playwright'],
}

export const stats = [
  { value: '93%', label: 'defect-detection accuracy on an industrial vision system' },
  { value: '14', label: 'agent tools in a real-time voice ordering assistant' },
  { value: '4×', label: 'scheduled AI agent runs every day, at zero cost' },
]

export const experience = [
  {
    role: 'AI Engineer Intern',
    org: 'Innodatatics',
    place: 'Hyderabad',
    dates: 'Aug 2026 – Present',
    points: [
      'Building a voice-driven agentic assistant on the Gemini Live API that completes multi-step business tasks through tool calls.',
      'Building an AI layer that classifies fibre-optic pipeline vibration events to cut nuisance alarms, prototyped on a public field dataset.',
      'Built an OpenCV anomaly-detection system for industrial rubber-sheet inspection, reaching 93% defect-detection accuracy.',
      'Automated routine website checks with a Python + Playwright workflow, now growing into a multi-client scheduler with a Streamlit UI.',
    ],
  },
  {
    role: 'Data Analyst Intern',
    org: 'Tech Advance Solutions',
    place: 'Hyderabad',
    dates: 'Jul 2026 – Aug 2026',
    points: ['Cleaned and validated business data with SQL and Excel, and built Power BI KPI reports for cross-functional teams.'],
  },
  {
    role: 'Web Developer Intern',
    org: 'NexMind Solutions',
    place: 'Nellore',
    dates: 'Sep 2023 – Dec 2023',
    points: ['Built client web pages with HTML, CSS and JavaScript, and resolved 30+ issues in a 4-member agile team.'],
  },
]

export const projects = [
  {
    title: 'Vaani — Voice Agentic Assistant',
    kind: 'Company project · Innodatatics',
    year: '2026',
    summary:
      'A real-time voice agent for MSME distributors. Shop owners, warehouse staff and drivers place orders by speaking in Hindi, Telugu, English or a mix, and the agent checks stock and credit, reads the order back and waits for a "yes" before saving anything.',
    highlights: [
      'Gemini Live API only: one model listens, reasons, calls tools and speaks',
      '14 tools: catalog search, stock, credit, orders, payments, escalation',
      'Grounded on the public BigBasket catalog (26,647 products)',
      'Five safeguards against made-up products and prices',
      'Plugs into an existing web app with one script tag',
    ],
    tech: ['Gemini Live API', 'Python', 'FastAPI', 'Tool Calling', 'JavaScript'],
    feature: true,
  },
  {
    title: 'Gold Price Drop Alert Agent',
    kind: 'Personal project',
    year: '2026',
    summary:
      'An autonomous, tool-calling AI agent that watches India\'s official IBJA gold rate and alerts my family when the price really drops, so they can time their purchases.',
    highlights: [
      'Gemini + Groq LLMs with tool calling',
      '4 scheduled runs a day on GitHub Actions',
      'Bilingual Telegram alerts in English and Telugu',
      'Admin-only error alerts: family only sees verified numbers',
    ],
    tech: ['Python', 'Gemini', 'Groq', 'GitHub Actions', 'Telegram Bot API'],
    link: 'https://github.com/Lohithkrishna35/gold-alert-agent',
    feature: true,
  },
  {
    title: 'Industrial Defect Detection',
    kind: 'Company project · Innodatatics',
    year: '2026',
    summary:
      'Computer vision for rubber-sheet inspection on a moving line, using anomaly detection to flag surface defects and extension detection to flag stretched sheets.',
    highlights: ['93% defect-detection accuracy', 'Anomaly detection with OpenCV', 'Extension detection on sheet edges'],
    tech: ['Python', 'OpenCV', 'Anomaly Detection'],
  },
  {
    title: 'Pipeline Alarm Classification',
    kind: 'Company project · Innodatatics',
    year: '2026',
    summary:
      'An AI layer that classifies fibre-optic vibration (DAS) events along a buried pipeline, so operators see real threats first and nuisance alarms less.',
    highlights: ['Event classifier on a public field DAS dataset', 'Flask app with role-based access and audit logs'],
    tech: ['Python', 'Machine Learning', 'Flask'],
  },
  {
    title: 'Road Damage Detection',
    kind: 'Academic project · VIT Chennai',
    year: '2024 – 25',
    summary:
      'A web app where users upload road photos and a Faster R-CNN model marks cracks and potholes, with a severity rating for each.',
    highlights: ['Faster R-CNN (ResNet-50) on RDD2022', 'Compared with R-CNN and YOLO baselines', 'Flask back end + React front end'],
    tech: ['PyTorch', 'Faster R-CNN', 'Flask', 'React'],
  },
  {
    title: 'Website Snapshot Automation',
    kind: 'Company project · Innodatatics',
    year: '2026',
    summary:
      'A Python + Playwright tool that opens websites on a schedule and captures snapshots automatically, replacing manual checks.',
    highlights: ['Scheduled browser automation', 'Streamlit UI and email reports in progress'],
    tech: ['Python', 'Playwright', 'Streamlit'],
  },
  {
    title: 'Supply Chain & Sales Dashboards',
    kind: 'Personal projects',
    year: '2025',
    summary: 'Two analytics dashboards that turn raw supply-chain and shipment data into clear KPIs, with automated refresh.',
    highlights: ['SQL, Power BI, DAX, Power Query', 'Automated reporting with Power Automate'],
    tech: ['SQL', 'Power BI', 'Power Automate'],
  },
]

export const skills = [
  { group: 'Generative AI & Agents', items: ['LLM Applications', 'Agentic AI', 'Voice Agents', 'Tool / Function Calling', 'Prompt Engineering', 'RAG', 'Guardrails', 'Human-in-the-Loop'] },
  { group: 'Models & APIs', items: ['Gemini Live API', 'Gemini API', 'Groq API', 'FastAPI', 'Flask', 'REST APIs', 'WebSockets'] },
  { group: 'ML & Computer Vision', items: ['Machine Learning', 'Deep Learning', 'PyTorch', 'Faster R-CNN', 'OpenCV', 'Anomaly Detection'] },
  { group: 'Data & Tools', items: ['Python', 'Pandas', 'SQL', 'Power BI', 'React', 'Streamlit', 'Playwright', 'Git & GitHub', 'GitHub Actions'] },
]

export const education = {
  school: 'Vellore Institute of Technology, Chennai',
  degree: 'B.Tech, Computer Science & Engineering (AI & ML)',
  dates: '2021 – 2025',
  grade: 'CGPA 7.35',
}

export const certifications = [
  'Data Analytics Job Simulation — Deloitte (Forage)',
  'AI Tools Workshop — be10x',
  'NSS Core Member — VIT Chennai',
]
