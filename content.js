// Edit the text inside quotes. Keep the order because the Q&A uses these entries.
const projects=[
['Healthcare LLM Fine-Tuning Platform','PyTorch · NeMo · PEFT','Compare a base model and its fine-tuned version side by side using the same prompt.','Can a language model answer hospital policy and appointment questions more consistently after training on healthcare examples?','I worked on supervised fine-tuning with LoRA and QLoRA, then implemented reinforcement learning workflows with NVIDIA NeMo using PPO and GRPO. FastAPI endpoints connect both models to a React interface so a reviewer can compare their responses.','A reviewer can check whether the tuned model follows instructions more closely and spot cases where the base model still does better.'],
['AI Observability Agent','LangGraph · OpenTelemetry','Trace an AI request across workflow steps and monitor latency, traffic and errors.','When an assistant responds slowly, which step took the most time?','I orchestrated the workflow with LangGraph and instrumented it with OpenTelemetry. Jaeger displays individual traces. Prometheus collects metrics for Grafana dashboards.','Example trace for a leave policy question — the Draft Generator takes five seconds while each other agent takes under one. This points the team to the generation step first.'],
['Statement of Work Generator','Vertex AI · Gemini · ADK','Turn meeting notes and proposals into a structured first draft for client review.','Project scope and deliverables can be scattered across multiple documents. Drafting a Statement of Work by hand means collecting those details again.','At Onix, I built Google ADK workflows to extract requirements, scope and deliverables from source documents and generate standardized sections using Google Cloud AI tools.','The team receives a consistent draft to check against the original proposal before sharing it with a client.'],
['GxP Compliance Assistant','Ollama · SQLite','Search approved documents and prepare draft deviation investigations in a local quality workflow demo.',
'How can an investigator find relevant procedures while keeping quality decisions with the reviewer?',
'The prototype tracks document versions and separates investigator, QA executive and QA manager permissions.',
'An investigator can prepare a draft for review using synthetic records. This demo has not been validated for regulated use.'],
['Policy Saathi','Streamlit · Sarvam','A voice assistant that helps families check health insurance documents in Hindi or English.',
'I wanted my parents to be able to ask a policy question and check the exact wording themselves.',
'Users can speak or type a question about a PDF, listen to the reply and open the supporting passage.',
'For a question about when to notify the insurer, the family can read the original clause and page number before acting.'],
['Rasoi Saathi','Voice AI · Streamlit · SQLite','Turn available ingredients into three meal ideas with spoken instructions in six languages.',
'How can someone follow a recipe without constantly reading a screen?',
'The app accepts speech or text, lets users correct the ingredients and reads cooking instructions one step at a time.',
'With banana, milk and oats, a cook can choose a dish and repeat any step. Languages include English, Hindi, Marathi, Telugu, Tamil and Kannada.'],
['Health Prediction App','Health technology · Web app','A health prediction project with separate frontend and backend code.',
'How can the user interface and backend of a prediction app evolve independently?',
'I organized the project into separate frontend and backend directories. The repository also includes a local database file.',
'The source illustrates the application structure. This project is for exploration and has no claim of clinical validation.'],
['Hybrid RAG for PDFs','BM25 · FAISS · Ollama','Compare keyword, semantic and hybrid retrieval on the same PDF.',
'What happens when a question uses different words from the source document?',
'I built three retrieval paths. The hybrid version combines BM25 and FAISS results with reciprocal rank fusion before sending selected passages to Ollama.',
'Running the same question against each method helps reveal when exact terms matter and when similarity search finds useful context.']
];

const jobs=
[
['Jul 2026 – Oct 2026','AI/ML Engineer · Onix, Pune',projects[2][4]
],
['Jul 2025 – Jul 2026','AI/ML Engineer · Sutherland Global, Hyderabad','I built RLHF pipelines using PPO and GRPO that improved evaluation scores by 15% over baseline. I also reduced training compute by 25% using NeMo and PEFT.'],
['Jul 2024 – Jul 2025','AI Intern · Sutherland Global, Hyderabad','I built agent workflows with CrewAI and Agno and reduced data preprocessing time by 20% with Python and NLP pipelines.']
];

const skills=
[
['Engineering','Python, SQL, FastAPI, React','PyTorch, Hugging Face Transformers, LangGraph, Google ADK, Vertex AI, Gemini Enterprise, FAISS, Qdrant, MLflow, Docker, Kubernetes and Grafana.'],
['Certification','Google Cloud Professional Machine Learning Engineer','July 2026'],
['Education','B.Tech in Artificial Intelligence and Data Science','Maharashtra Institute of Technology, Chh. Sambhajinagar · 9.17/10 CGPA · Department silver medalist'],
['Hackathon','Top 20 finalist','ATMECS Global GenAI Hackathon National Grand Finale · 4,900+ participants']
];

const certs=[
['Google · Jul 2026 – Jul 2028','Google Cloud Professional Machine Learning Engineer',''],
['Google Cloud Skills Boost · Aug 2026 – Feb 2027','Certified Partner Specialist','Gemini Enterprise Deployment'],
['Google Cloud Skills Boost · Aug 2026 – Feb 2027','Certified Partner Specialist','Gemini Enterprise Agent Development']
];

const education=
[
['9.17 CGPA','B.Tech in Artificial Intelligence and Data Science','Maharashtra Institute of Technology Aurangabad'],
['84.00%','Diploma in Information Technology','Government Polytechnic Nanded'],
['85.40%','SSC','Yamunabai Madhyamik Vidhyalay Naigaon']
];

const awards=
[
['Top 20','ATMECS Global GenAI Hackathon','National Grand Finale · 4,900+ participants'],
['Top 10','Code Clash at VIT Vellore','National coding competition'],
['Semifinalist','GenAI Hackathon','Intercollege competition organized by Findability Sciences'],
['Silver medal','Department award','B.Tech in Artificial Intelligence and Data Science']
];

// Repository names follow the order of the project cards.
const repos=[null,"ai-observability-agent",null,"gxp-compliance-assistant","Family-Paperwork-Helper","Rasoi-Saathi","health-prediction-app","RAG"];
