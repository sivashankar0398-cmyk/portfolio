import { projects } from "./data/projects";
export const base = import.meta.env.BASE_URL;
export const siteConfig = {
  name: "Sivashankar S",
  title: "Applied AI Engineer",
  location: "Bengaluru, India",
  description:
    "Sivashankar S, Applied AI Engineer in Bengaluru. Explore four engineering case studies on clinical review agents, protocol evidence, insurance data and retrieval.",
  social: {
    email: "sivashankar0398@gmail.com",
    linkedin: "https://www.linkedin.com/in/sivashankar-s-107685353/",
  },
  resume: base + "Sivashankar-S-Resume.pdf",
  aboutMe:
    "I build AI systems for healthcare and insurance, from agents that review clinical data to tools that answer questions about insurance policies.",
  projects,
  experience: [
    {
      company: "Quantiphi",
      title: "Machine Learning Engineer",
      dateRange: "July 2025 – Present",
      location: "NVIDIA Practice · Bengaluru",
      bullets: [
        "I design AI workflows for clinical review and work with specialists to evaluate the results.",
        "I co-designed a clinical review plugin and built its agentic layer for internal demonstrations.",
      ],
    },
    {
      company: "Tata Consultancy Services",
      title: "Systems Engineer (AI)",
      dateRange: "May 2022 – June 2025",
      location: "Chennai",
      bullets: [
        "I supported policy changes, document generation and production investigations for an insurance platform.",
        "I built tools to query policy records and retrieve guidance from insurance documents.",
      ],
    },
  ],
  education: [
    {
      school: "Panimalar Institute of Technology, Chennai",
      degree: "B.E. Electrical and Electronics Engineering",
      dateRange: "2015 – 2019",
      achievements: [
        "Claude Certified Developer – Foundations (Anthropic)",
        "AWS Certified Machine Learning – Specialty",
        "Agentic AI Certified Foundations Associate (Oracle)",
      ],
    },
  ],
  skills: [
    ["Programming languages", "Python, SQL"],
    [
      "AI models and architectures",
      "Large language models (LLMs), GPT-5.4, GPT-5.1, Llama 3.1, Mistral",
    ],
    [
      "Cloud platforms",
      "Microsoft Azure (Azure Blob Storage, Cosmos DB), AWS (Amazon Textract, EC2, Lambda, RDS)",
    ],
    ["Infrastructure, storage and orchestration", "Docker, Celery, PostgreSQL, Linux"],
    [
      "AI frameworks and SDKs",
      "LangChain, LangGraph, Hugging Face Transformers, OpenAI Codex, MCP Python SDK, Pydantic",
    ],
    [
      "GenAI and agentic AI",
      "Multi-agent systems, Model Context Protocol (MCP), Agent Skills, subagents, retrieval-augmented generation (RAG), tool calling, prompt engineering, human-in-the-loop workflows, text-to-SQL",
    ],
    [
      "Information retrieval and search",
      "Pinecone, FAISS, PageIndex, semantic search, vector embeddings, vectorless retrieval",
    ],
    [
      "LLM evaluation and quality",
      "LLM-as-a-Judge, agent self-correction, ground truth evaluation, synthetic test data generation",
    ],
    [
      "Core competencies",
      "AI solution architecture, enterprise AI integration, agent orchestration, workflow automation, client requirements analysis, GTM collaboration, technical pre-sales support",
    ],
    [
      "Business domains",
      "Healthcare and life sciences, clinical data management, insurance and policy administration",
    ],
  ],
  decisions: [
    [
      "Reliable orchestration",
      "Parallel work can speed up a review but overwhelm a shared service. I limit how much runs at once.",
      0,
    ],
    [
      "Context-aware retrieval",
      "Two policies may use the same wording. I check whether a passage belongs to the right product before relying on it.",
      3,
    ],
    [
      "Human oversight",
      "When a study requirement is ambiguous, I leave the decision with a clinical reviewer.",
      0,
    ],
    [
      "LLM evaluation",
      "I compare generated checks with expert examples. A disagreement gives reviewers a specific rule to inspect.",
      0,
    ],
    [
      "Enterprise integration",
      "I use the Model Context Protocol (MCP) to connect an agent to application tools. Reviewers can then check its proposals against source material.",
      1,
    ],
  ] as const,
};
