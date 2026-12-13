export const projects = [
  {
    slug: 'medone', name: 'MedOne – Medical Web Application', label: 'Full stack · Healthcare',
    lede: 'A responsive clinic management application for appointments, billing, digital tokens, and electronic prescriptions.',
    problem: 'Clinic staff and patients need access to several related tasks throughout a visit. MedOne brings these tasks into one web application.',
    approach: 'Developed a full-stack clinic management application with a responsive interface in React and CSS. The academic project included database design for clinic workflows.',
    stack: ['React JS', 'JavaScript', 'HTML', 'CSS', 'Database design'],
    features: ['Appointment scheduling', 'Automated billing', 'Digital token generation', 'Electronic prescriptions'],
    outcome: 'The resume reports a 35% improvement in clinic workflow efficiency and patient accessibility.',
    visual: { style: 'clinic', summary: 'A clinic dashboard with panels for appointments, tokens, billing, and prescriptions.', steps: ['Appointments', 'Digital tokens', 'Billing', 'Prescriptions'] }
  },
  {
    slug: 'document-autocomplete', name: 'Autocomplete Feature for Document Management System', label: 'Search · Data structures',
    lede: 'Dictionary-based autocomplete that returns real-time suggestions as a user types.',
    problem: 'Typing complete terms repeatedly adds effort when searching or entering text in a document management system.',
    approach: 'Co-developed a dictionary-based autocomplete algorithm in a three-person team. The algorithm uses partial input to look up and return candidate terms in real time.',
    stack: ['Python', 'Java', 'Data structures'],
    features: ['Partial-input lookup', 'Dictionary-based matching', 'Real-time suggestions'],
    outcome: 'The resume reports a 40% reduction in user typing effort.',
    visual: { style: 'search', summary: 'A sample partial input and dictionary suggestions.', steps: ['Partial input', 'Dictionary lookup', 'Suggestions'] }
  },
  {
    slug: 'university-rag-chatbot', name: 'AI-Powered University RAG Chatbot', label: 'Applied AI · Information retrieval',
    lede: 'A retrieval-augmented chatbot that uses university documents to answer questions in context.',
    problem: 'University information can be spread across multiple documents. The chatbot makes it possible to ask a question and retrieve related material.',
    approach: 'Preprocessed and indexed university documents, built semantic search with FAISS, and passed retrieved context to language models to generate responses.',
    stack: ['Python', 'FAISS', 'Llama-3.2-1B', 'Falcon-RW-1B', 'REST APIs'],
    features: ['Document preprocessing and indexing', 'Semantic retrieval', 'Context-aware response generation'],
    outcome: 'The project produced context-aware answers from retrieved university material.',
    visual: { style: 'rag', summary: 'University documents are preprocessed, indexed in FAISS, and retrieved as context for a language model.', steps: ['University documents', 'Preprocess & index', 'FAISS retrieval', 'Contextual answer'] }
  },
  {
    slug: 'fetal-growth-prediction', name: 'Prediction of Fetal Growth Abnormalities', label: 'Machine learning · Healthcare',
    lede: 'An academic comparison of predictive models using clinical data and statistical risk-factor analysis.',
    problem: 'The study explored how clinical data can help identify risk factors associated with abnormal fetal growth.',
    approach: 'Built logistic regression and other machine learning models using clinical datasets. Compared the models and applied statistical analysis to identify relevant risk factors.',
    stack: ['Python', 'Machine learning', 'Logistic regression', 'Statistical analysis'],
    features: ['Clinical dataset analysis', 'Predictive model comparison', 'Statistical risk-factor analysis'],
    outcome: 'The project identified factors associated with abnormal fetal growth as part of an academic analysis.',
    source: 'https://github.com/varsha430/Machine-Learning',
    visual: { style: 'model', summary: 'Clinical data informs model comparison and statistical risk-factor analysis. The diagram contains no measured data.', steps: ['Clinical datasets', 'Model comparison', 'Risk-factor analysis'] }
  }
];

export const profile = {
  name: 'Varsha R A',
  summary: 'MCA Cybersecurity graduate with hands-on experience in software supply chain security, vulnerability assessment, and open-source compliance. My academic work spans full stack development, information retrieval, and machine learning.',
  roles: ['Full Stack Developer', 'Cybersecurity Analyst', 'Security Operations Analyst'],
  links: [
    ['LinkedIn', 'https://www.linkedin.com/in/varsha-r-a-14a7a72a1/'],
    ['GitHub', 'https://github.com/varsha430']
  ],
  stats: [['9.00', 'Final-semester MCA SGPA'], ['1', 'Professional internship'], ['4', 'Academic projects'], ['2026', 'Graduated']],
  internship: {
    role: 'Cybersecurity Analyst Intern',
    employer: 'Alstom Transport India Ltd.',
    dates: 'February 2026 – May 2026',
    summary: 'Assessed software supply chain risk through vulnerability analysis, open-source compliance, and container security.',
    activities: [
      ['Vulnerability & threat assessment', 'Reviewed software systems for security risks, compliance gaps, and potential attack vectors.'],
      ['SBOM & software composition analysis', 'Generated Software Bills of Materials and performed Software Composition Analysis using Black Duck and Syft.'],
      ['Docker security', 'Reviewed Docker configurations and container vulnerabilities and implemented compliance measures.'],
      ['Open-source compliance', 'Evaluated open-source licensing risks and dependency vulnerabilities across the software supply chain.']
    ]
  },
  skills: [
    ['Programming & web', 'Python, Java, C, C++, SQL, JavaScript, React JS, HTML, CSS, REST APIs, responsive web design'],
    ['Security tools', 'Black Duck, Syft, Docker, Kali Linux, Wireshark, Burp Suite, Nmap, Metasploit'],
    ['Data & development tools', 'MySQL, MongoDB, Git, GitHub, VS Code, Linux, Apache'],
    ['Security & operations', 'SBOM, SCA, open-source compliance, vulnerability and threat assessment, penetration testing, application and network security, log analysis, application monitoring, testing, incident and problem management, and technical documentation'],
    ['Applied analysis', 'Machine learning, data analysis, system security, software reliability, production support']
  ],
  credentials: [
    ['Certified Cyber Analyst Intern', 'Alstom Transport India Ltd. · Software security and open-source compliance'],
    ['Certified Medical Assistance Web Application Project', 'HTML, CSS, and JavaScript development'],
    ['Certified Professional Internship', 'Foundational computing, office productivity tools, and React JS development'],
    ['Grade Right Competitive Hackathon', 'Participant · Collaborative development and problem-solving']
  ],
  languages: [['Kannada', 'Native'], ['English', 'Fluent'], ['Tulu', 'Native'], ['Hindi', 'Intermediate']]
};
