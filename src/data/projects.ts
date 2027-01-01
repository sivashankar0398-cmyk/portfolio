export const projects = [
  {
    slug: "clinical-data-review",
    name: "Multi-Agent Clinical Data Review System",
    short: "Clinical data review",
    company: "Quantiphi",
    domain: "Healthcare",
    status: "User acceptance testing",
    description:
      "AI agents help clinical teams turn trial requirements into review checks and tests. Experts decide which rules to approve.",
    skills: ["LangGraph", "Python", "LLM evaluation"],
    action: "Explore a review decision",
    problem:
      "Clinical reviewers need to know whether a rule applies to a particular visit and whether the study collects the data needed to test it.",
    ownership:
      "I designed a multi-agent workflow, integrated study metadata and built an evaluation process with clinical specialists. I also improved retrieval and parallel processing.",
    flow: ["Study requirements", "Proposed checks", "Expert review", "Validation"],
    decision:
      "Similar visits can have different requirements. I used document structure to narrow the search and made the supporting passage available for review.",
    outcome:
      "During user acceptance testing, client teams evaluated the generated checks and test scenarios against expert examples.",
  },
  {
    slug: "protocol-review-plugin",
    name: "Clinical Protocol Review Plugin",
    short: "Protocol review plugin",
    company: "Quantiphi",
    domain: "Life sciences",
    status: "Internal demo · In development",
    description:
      "A reusable plugin helps reviewers trace proposed checks back to the study protocol.",
    skills: ["OpenAI Codex", "MCP", "Tool calling"],
    action: "Try a fictional protocol",
    problem:
      "A reviewer needs to see why a proposed check belongs in a study. A convincing explanation alone can hide an unsupported assumption.",
    ownership:
      "I co-designed the plugin with my technical lead and built its agentic layer. I worked with our go-to-market team to demonstrate the idea to a business audience.",
    flow: ["Protocol text", "Relevant evidence", "Draft check", "Review"],
    decision:
      "I kept the source passage next to each proposal so a reviewer could challenge the interpretation without searching the document again.",
    outcome: "The team demonstrated the plugin internally. Development is ongoing.",
  },
  {
    slug: "insurance-sql",
    name: "Conversational Data Intelligence",
    short: "Insurance NL-to-SQL",
    company: "Tata Consultancy Services",
    domain: "Insurance",
    status: "Completed TCS engagement",
    description:
      "A conversational interface lets insurance teams ask questions about policies in plain language.",
    skills: ["Llama 3.1", "LangChain", "PostgreSQL"],
    action: "Explore a sample query",
    problem:
      "Support and QA teams often needed several database lookups to answer one question about a policy.",
    ownership:
      "I built a natural-language query application and supplied the model with the relationships between records so it could generate relevant SQL.",
    flow: ["Question", "Schema context", "SQL", "Answer"],
    decision:
      "A policy can have several investments. Counting every matching row would overstate the number of policies. I used schema context to help the model distinguish the two.",
    outcome:
      "Developers, QA, support staff and business users could look up policy information without writing SQL.",
  },
  {
    slug: "insurance-retrieval",
    name: "RAG-Based Insurance Knowledge Assistant",
    short: "Insurance knowledge assistant",
    company: "Tata Consultancy Services",
    domain: "Insurance",
    status: "Completed TCS engagement",
    description:
      "An assistant finds policy terms and claims guidance even when a question uses different wording.",
    skills: ["Amazon Textract", "Pinecone", "FAISS"],
    action: "Search sample documents",
    problem:
      "A customer might ask how to start a claim while an insurer calls it giving notice of loss. A keyword search can miss that connection.",
    ownership:
      "I built a chatbot that used document extraction and semantic retrieval to ground answers in insurance documents.",
    flow: ["Question", "Relevant passages", "Answer with evidence"],
    decision:
      "A passage can match the question and still describe the wrong product. I treated the source document and the wording of the answer as separate things to check.",
    outcome:
      "Client teams could find product details and claims guidance without knowing the exact wording of a policy.",
  },
];
