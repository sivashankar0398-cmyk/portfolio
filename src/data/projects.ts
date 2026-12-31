export const projects = [
  {
    slug: "clinical-data-review",
    name: "Multi-Agent Clinical Data Review System",
    short: "Clinical data review",
    company: "Quantiphi",
    domain: "Healthcare",
    status: "User acceptance testing",
    description:
      "Three agents turn a trial protocol into review checks, synthetic test scenarios and Python validation scripts. Clinical teams decide which checks move forward.",
    skills: ["LangGraph", "PageIndex", "PostgreSQL", "Celery", "Python", "SonarQube"],
    action: "Explore the architecture",
    problem:
      "A protocol describes what a study should collect. Its datasets describe what can actually be checked. Reviewers had to reconcile the two, write checks, design test cases and translate those checks into code. A plausible rule that names a missing field is unusable.",
    users: "Clinical data reviewers and subject matter experts (SMEs) across three client teams.",
    ownership:
      "I architected the three-agent workflow with the client teams. I analyzed prior SME checks, built four domain-specific knowledge bases and implemented retrieval, task distribution, approvals and an independent evaluation pipeline.",
    flow: [
      "Protocol + metadata",
      "Draft checks",
      "SME approvals",
      "Test scenarios",
      "Python validation",
    ],
    sections: [
      [
        "Grounding a rule in the right visit",
        "I grouped SME-authored checks into four categories. Each knowledge base combined examples, generation guidance and instructions for calling tools. The Information Catalog API and ALS Excel workbooks with 8–10 worksheets supplied the available datasets and fields.",
        "UAT exposed a retrieval problem. Similar wording could occur under several visits. I introduced PageIndex to follow the table of contents to the relevant section. This vectorless route keeps the section context, although it depends on a navigable document structure.",
      ],
      [
        "Keeping parallel work reviewable",
        "Initially, generating 70–80 checks in sequence took about 90 minutes. I used LangGraph Send to fan out by dataset and limited model calls to six at a time to manage provider rate limits. This timing describes the earlier generation stage alone.",
        "A critique node checked for inconsistencies and nonexistent metadata fields. One regeneration could use its feedback. After that, unresolved issues went to SMEs. LangGraph interrupts and PostgreSQL checkpoints preserved progress while the three teams reviewed independently, sometimes for days. Celery handled background processing.",
      ],
      [
        "Evaluating the rule and the code separately",
        "I compared generated checks and test plans with SME-authored ground truth in an independent LLM-as-a-Judge pipeline. That gave reviewers a way to examine disagreements before trusting the automation.",
        "After approval, the remaining agents produced synthetic scenarios and Python scripts. SonarQube analyzed code quality. Isolated sandbox execution produced subject-level issue tables. A clean code scan alone cannot establish whether a clinical rule is correct.",
      ],
    ],
    outcome:
      "Three client teams participated in UAT across two protocols. Automated execution took about 45 minutes per protocol, excluding human review. The earlier manual workflow took about 30 days including human work. The two clocks cover different activities, so they cannot establish an end-to-end time saving.",
    lesson:
      "A reviewer needs to recover the source section, dataset field and approval state of a check. I would design that evidence trail before tuning throughput.",
  },
  {
    slug: "protocol-review-plugin",
    name: "Clinical Protocol Review Plugin",
    short: "Protocol review plugin",
    company: "Quantiphi",
    domain: "Life sciences",
    status: "Internal demo · In development",
    description:
      "A reusable OpenAI Codex plugin links a proposed review check to the protocol page and study fields that support it.",
    skills: ["OpenAI Codex", "MCP", "Codex Skills", "Subagents", "JSON"],
    action: "Try the agentic AI playground",
    users:
      "Clinical reviewers evaluating a draft specification, and go-to-market (GTM) colleagues explaining the workflow to prospective customers.",
    problem:
      "In a previous engagement, reviewers wanted to know where a rule came from and whether the study actually collected the required data. Our GTM team needed a reusable way to demonstrate those questions without relying on the earlier client’s system.",
    ownership:
      "My technical lead and I co-designed the solution architecture. I built the entire agentic layer, including specialized subagents, Codex Skills and 12 tools exposed through the Model Context Protocol (MCP). I worked with GTM to translate the review process into a technical pre-sales demonstration.",
    flow: ["Protocol pages", "Codex Skills", "MCP tools", "Validated JSON", "Human review"],
    sections: [
      [
        "From page to specification",
        "A skill describes how to break down the review. Specialized subagents use MCP tools to retrieve relevant protocol evidence and map study metadata. A structured JSON specification keeps the proposed condition alongside its source page and field references.",
        "The 12 tools cover retrieval, mapping, automated check validation and storage. Tool boundaries let the agent ask the application for metadata instead of inferring a column from a clinical phrase.",
      ],
      [
        "What validation can establish",
        "A structured check can be tested against available metadata and traced to a page. Clinical interpretation still belongs to a reviewer. The playground below illustrates that distinction with a deliberately missing mapping.",
        "The trade-off is integration work. Each reusable operation needs a clear contract, but that contract also makes the workflow easier to explain to technical and business audiences.",
      ],
    ],
    outcome:
      "The team demonstrated the plugin internally to GTM to support prospective client presentations. Development continues.",
    lesson:
      "For a technical demonstration, start with a reviewer’s question. Showing why a check needs a human decision explains the tool boundaries better than listing all 12 tools.",
  },
  {
    slug: "insurance-sql",
    name: "Conversational Data Intelligence",
    short: "Insurance NL-to-SQL",
    company: "Tata Consultancy Services",
    domain: "Insurance",
    status: "Completed TCS engagement",
    description:
      "A natural-language interface translates insurance questions into SQL across policies, producers and fund allocations.",
    skills: ["Llama 3.1", "LangChain", "PostgreSQL", "SQL"],
    action: "Explore an SQL query",
    users:
      "Developers investigating changes, QA engineers verifying results, support teams tracing policy issues and business users looking up policy details.",
    problem:
      "A contract identifies a policy, but the producer and the fund allocations live in related records. Answering one support question could mean writing several queries and reconciling results by hand.",
    ownership:
      "I developed the conversational application and incorporated PostgreSQL table definitions and relationships into the prompts that LangChain passed to Llama 3.1.",
    flow: ["User question", "Schema context", "Llama 3.1", "PostgreSQL", "Policy records"],
    sections: [
      [
        "The unit of the answer matters",
        "A contract can have multiple fund allocations. Joining those rows to a producer can make a single policy appear several times. A request for a policy count and a request for its fund breakdown need different query shapes.",
        "I supplied the relational context along with the question so the model could generate schema-aware SQL. This costs prompt space and makes the quality of the schema description important.",
      ],
      [
        "How to inspect a result",
        "The examples use simplified tables. Check a fund breakdown by summing the weights within a contract. For a producer count, compare distinct contract IDs before and after a join. These are checks for the illustration, separate from historical project results.",
      ],
    ],
    outcome:
      "The application let technical and business users retrieve policy details in ordinary language and simplified investigations spanning contract, producer and fund data.",
    lesson:
      "Before choosing a join, define what one output row means. SQL can execute successfully and still answer a different business question.",
  },
  {
    slug: "insurance-retrieval",
    name: "RAG-Based Insurance Knowledge Assistant",
    short: "Insurance knowledge assistant",
    company: "Tata Consultancy Services",
    domain: "Insurance",
    status: "Completed TCS engagement",
    description:
      "A document-grounded assistant retrieves product terms, policy details and claims guidance even when the question uses different wording.",
    skills: ["Amazon Textract", "Pinecone", "FAISS", "Vector embeddings", "RAG"],
    action: "Search sample documents",
    users:
      "Insurance client teams answering questions about policy terms, product information and claims procedures.",
    problem:
      "A customer might ask how to start a claim while a handbook calls it notification of loss. Exact keyword search can miss the relevant passage and leave staff scanning long policy documents.",
    ownership:
      "I built the insurance chatbot, processed source documents with Amazon Textract and implemented semantic retrieval using Pinecone and FAISS.",
    flow: ["Documents", "Textract", "Vector index", "Passages", "Grounded answer"],
    sections: [
      [
        "Connecting a question to policy wording",
        "I processed insurance documents into searchable text and used vector embeddings to represent passages by meaning. Pinecone and FAISS supported indexing and semantic search. The retrieval-augmented generation workflow used relevant passages as context for the response.",
        "Semantic similarity helps with paraphrases. It can also retrieve a similar clause for another product. A useful answer depends on whether the retrieved evidence applies to the policy in question.",
      ],
      [
        "Inspecting the evidence",
        "In the fictional examples, compare the product, source page and qualifying language against the answer. A passage about notifying an insurer supports a reporting step. It cannot establish that a claim will be paid. This is an illustrative review method, not a measured project score.",
      ],
    ],
    outcome:
      "The assistant allowed client teams to retrieve product and claims information without knowing the document’s exact phrasing.",
    lesson:
      "Keep retrieval and answer quality separate when reviewing an error. If the relevant passage is missing, rewriting the answer prompt alone will not resolve the problem.",
  },
];
