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
        "I worked with three client teams to design a clinical review workflow that keeps domain experts in control of approvals. I built the retrieval, orchestration and evaluation components.",
        "I also co-designed a reusable Codex plugin with my technical lead and built its agentic layer for internal pre-sales demonstrations.",
      ],
    },
    {
      company: "Tata Consultancy Services",
      title: "Systems Engineer (AI)",
      dateRange: "May 2022 – June 2025",
      location: "Chennai",
      bullets: [
        "I supported an insurance platform spanning 16+ products. I worked on policy data changes and checked the documents generated after each change, from development through UAT and production support.",
        "I built conversational tools for investigating policy records and finding guidance in insurance documents.",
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
      "Why use PageIndex for long protocols?",
      "During UAT, a passage could match the right clinical concept and still describe the wrong visit. I used PageIndex to navigate the protocol’s table of contents before selecting text. This trades dependence on embedding similarity for dependence on a usable document structure.",
      0,
    ],
    [
      "Where did parallelism need a limit?",
      "A sequential pass took about 90 minutes to generate 70–80 checks. LangGraph Send let me divide that work by dataset. I capped simultaneous model calls at six to respect provider limits, even when more datasets were ready.",
      0,
    ],
    [
      "Why allow only one regeneration?",
      "A critique can catch a reference to a field missing from the study. It cannot decide what the study team meant by an ambiguous requirement. I allowed one correction with the critique attached, then sent unresolved cases to an expert.",
      0,
    ],
    [
      "What happens when a review takes days?",
      "The graph interrupts at an approval point and PostgreSQL stores its state. The three teams can review independently. Celery runs background work when it is ready to resume, without keeping a worker waiting for a person.",
      0,
    ],
    [
      "How does MCP connect an agent to a study?",
      "Codex Skills describe the task. Specialized subagents call tools through the Model Context Protocol to fetch protocol pages, map fields, validate a structured check and store it. Separating tool calls from instructions made the evidence path easier to demonstrate.",
      1,
    ],
    [
      "How did I evaluate generated checks?",
      "I built a separate LLM-as-a-Judge workflow to compare checks and test plans with examples written by subject matter experts. The comparison surfaces discrepancies for review. A judge can share a generator’s blind spots, so expert approval remains a separate decision.",
      0,
    ],
    [
      "What did I bring to technical pre-sales?",
      "Reviewers in the earlier engagement needed to see both the source page and the corresponding dataset field. I carried those requirements into a reusable plugin and worked with the go-to-market team on an internal demonstration using a protocol-to-check workflow.",
      1,
    ],
  ] as const,
};
