// AI Engineering Roadmap: 18 sequential steps, each with its topics.
// Order matters: each step builds on the ones before it.

export type RoadmapSection = {
    id: string;
    title: string;
    topics: string[];
};

export const AI_ROADMAP: RoadmapSection[] = [
    {
        id: '01',
        title: 'Mathematics & Foundations',
        topics: ['Linear Algebra', 'Calculus', 'Probability & Statistics', 'Optimization', 'Discrete Mathematics'],
    },
    {
        id: '02',
        title: 'Programming Fundamentals',
        topics: ['Python', 'SQL', 'Data Structures & Algorithms', 'Object-Oriented Programming', 'Git & GitHub', 'Linux & Command Line'],
    },
    {
        id: '03',
        title: 'Python for AI',
        topics: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Jupyter Notebook', 'Python APIs'],
    },
    {
        id: '04',
        title: 'Data Engineering',
        topics: ['Data Collection', 'Data Cleaning', 'Data Preprocessing', 'ETL & ELT Pipelines', 'Data Warehousing', 'Feature Engineering'],
    },
    {
        id: '05',
        title: 'Machine Learning',
        topics: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Regression & Classification', 'Clustering', 'Model Evaluation', 'Hyperparameter Tuning'],
    },
    {
        id: '06',
        title: 'Deep Learning',
        topics: ['Neural Networks', 'CNNs', 'RNNs & LSTMs', 'Transformers', 'PyTorch', 'TensorFlow', 'GPU Computing'],
    },
    {
        id: '07',
        title: 'Natural Language Processing',
        topics: ['Tokenization', 'Word Embeddings', 'Attention Mechanisms', 'Transformer Architecture', 'Text Classification', 'Named Entity Recognition', 'Semantic Search'],
    },
    {
        id: '08',
        title: 'Large Language Models',
        topics: ['LLM Fundamentals', 'GPT Architecture', 'Open-Source LLMs', 'Prompt Engineering', 'Context Windows', 'Tokenization', 'Fine-Tuning', 'Model Quantization'],
    },
    {
        id: '09',
        title: 'Generative AI',
        topics: ['Text Generation', 'Image Generation', 'Audio Generation', 'Video Generation', 'Diffusion Models', 'Multimodal AI', 'Vision-Language Models'],
    },
    {
        id: '10',
        title: 'RAG Systems',
        topics: ['Document Processing', 'Embeddings', 'Vector Databases', 'Chunking Strategies', 'Retrieval Strategies', 'Reranking', 'Hybrid Search', 'RAG Evaluation'],
    },
    {
        id: '11',
        title: 'AI Agents',
        topics: ['Agent Architecture', 'Tool Calling', 'Function Calling', 'Agent Memory', 'Planning & Reasoning', 'Multi-Agent Systems', 'MCP', 'Agent Orchestration'],
    },
    {
        id: '12',
        title: 'AI Frameworks & Libraries',
        topics: ['LangChain', 'LangGraph', 'LlamaIndex', 'Hugging Face', 'Transformers', 'vLLM', 'Ollama'],
    },
    {
        id: '13',
        title: 'Vector Databases & Storage',
        topics: ['Pinecone', 'Weaviate', 'Milvus', 'Chroma', 'Qdrant', 'PostgreSQL + pgvector'],
    },
    {
        id: '14',
        title: 'AI Backend & API Development',
        topics: ['FastAPI', 'Flask', 'REST APIs', 'WebSockets', 'Authentication', 'Background Jobs', 'Streaming Responses'],
    },
    {
        id: '15',
        title: 'MLOps & LLMOps',
        topics: ['Experiment Tracking', 'Model Versioning', 'MLflow', 'DVC', 'Model Monitoring', 'CI/CD Pipelines', 'Model Evaluation', 'Observability'],
    },
    {
        id: '16',
        title: 'AI Infrastructure & Deployment',
        topics: ['Docker', 'Kubernetes', 'Cloud Computing', 'GPU Infrastructure', 'Model Serving', 'Distributed Training', 'Ray', 'AWS / Azure / GCP'],
    },
    {
        id: '17',
        title: 'AI Security & Governance',
        topics: ['Prompt Injection Defense', 'Data Privacy', 'Model Security', 'AI Red Teaming', 'Guardrails', 'Responsible AI', 'AI Governance'],
    },
    {
        id: '18',
        title: 'Real-World AI Projects',
        topics: ['AI Chatbot', 'RAG Knowledge Assistant', 'AI Coding Assistant', 'Recommendation Engine', 'AI Research Agent'],
    },
];
