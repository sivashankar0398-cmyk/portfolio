// Fictional fixtures. No source data, live model calls or client schemas.
export const stages = [
  {
    name: "Check generation",
    type: "Agent 01",
    input:
      "Protocol sections, ALS worksheets, Information Catalog fields and four specialist knowledge bases.",
    work: "Locate the right protocol section with PageIndex. Split work by dataset with LangGraph Send, keeping at most six model calls in flight. Draft a check and critique its field references.",
    output: "A proposed rule with source evidence and dataset fields.",
    gate: "Allow one regeneration with critique feedback. Escalate unresolved fields to an SME. Pause for independent team approvals before using the check.",
  },
  {
    name: "Test scenarios",
    type: "Agent 02",
    input: "An approved check, its metadata and protocol context.",
    work: "Turn the condition into synthetic examples that exercise the rule. For a required visit date, one example contains a date and another deliberately leaves it blank.",
    output: "A test plan and synthetic records with expected behavior.",
    gate: "The approved rule defines the expected behavior. A judge can compare the plan with SME-authored reference material. That comparison is independent of the approval step.",
  },
  {
    name: "Python validation",
    type: "Agent 03",
    input: "The approved specification and synthetic test scenarios.",
    work: "Generate Python validation logic. Analyze the generated script with SonarQube before executing it in an isolated sandbox.",
    output: "An issue table that identifies affected subjects and checks.",
    gate: "Inspect expected and observed results separately from the static analysis. A script can be well formed and implement the wrong rule.",
  },
];
export const passages = [
  {
    name: "Visit date",
    page: 7,
    quote: "For a completed screening visit, record the visit date.",
    meaning: "Only completed screening visits require a date.",
    mapping: ["Visit type → VISIT.kind", "Completion → VISIT.status", "Visit date → VISIT.date"],
    condition: "kind = SCREENING AND status = COMPLETE",
    field: "VISIT.date",
  },
  {
    name: "Sample ID",
    page: 12,
    quote: "When a blood sample is collected, record its sample identifier.",
    meaning: "A missing ID matters only when collection took place.",
    mapping: ["Collection → LAB.collected", "Sample ID → LAB.sample_id"],
    condition: "collected = YES",
    field: "LAB.sample_id",
  },
  {
    name: "Follow-up",
    page: 19,
    quote: "If a follow-up visit is missed, record the reason for the missed visit.",
    meaning:
      "The reason is required for missed follow-up visits. The study dictionary has no matching field.",
    mapping: [
      "Visit type → VISIT.kind",
      "Completion → VISIT.status",
      "Missed visit reason → unmapped",
    ],
    condition: "kind = FOLLOW_UP AND status = MISSED",
    field: null,
  },
];
export const queries = [
  {
    name: "Policy owner’s agent",
    question: "Who handles policy P-104?",
    sql: "SELECT c.policy_no, p.name AS producer\nFROM contract c\nJOIN producer p ON p.id = c.producer_id\nWHERE c.policy_no = 'P-104';",
    relation: "contract.producer_id → producer.id",
    headers: ["Policy", "Producer"],
    rows: [["P-104", "Mira Shah"]],
    result:
      "Mira Shah is the producer assigned to P-104. The contract supplies the producer ID and the producer table supplies the name.",
  },
  {
    name: "Fund split",
    question: "How is policy P-104 allocated across funds?",
    sql: "SELECT f.fund, f.weight_pct\nFROM contract c\nJOIN fundinit f ON f.contract_id = c.id\nWHERE c.policy_no = 'P-104'\nORDER BY f.weight_pct DESC;",
    relation: "contract.id → fundinit.contract_id",
    headers: ["Fund", "Weight (%)"],
    rows: [
      ["Harbor Equity", "60"],
      ["Bay Income", "40"],
    ],
    result:
      "P-104 splits its full allocation between Harbor Equity (60%) and Bay Income (40%). The two rows describe a single contract.",
  },
  {
    name: "Policy count",
    question: "How many policies does each producer handle?",
    sql: "SELECT p.name, COUNT(DISTINCT c.id) AS policies\nFROM producer p\nLEFT JOIN contract c ON c.producer_id = p.id\nGROUP BY p.id, p.name\nORDER BY policies DESC;",
    relation: "producer.id → contract.producer_id",
    headers: ["Producer", "Policies"],
    rows: [
      ["Mira Shah", "2"],
      ["Dev Rao", "1"],
    ],
    result:
      "Mira handles two policies and Dev handles one. Counting distinct contracts keeps a policy with multiple funds from being counted more than once.",
  },
];
export const documents = [
  {
    name: "Start a claim",
    question: "How do I start a claim under Harbor Plus?",
    evidence: [
      ["Claims guide · p. 4", "To give notice of loss, open a new case in the member portal."],
      [
        "Harbor Plus schedule · p. 9",
        "Include the contract number and incident date with the first notification.",
      ],
    ],
    answer:
      "Open a new case in the member portal [1] and include the contract number and incident date [2]. This starts the review. Neither passage confirms coverage.",
  },
  {
    name: "Change address",
    question: "Can I update my mailing address online?",
    evidence: [
      [
        "Member handbook · p. 6",
        "A change of correspondence address can be submitted in the profile section of the member portal.",
      ],
      [
        "Service guide · p. 2",
        "The previous address remains on file until the member confirms the update by email.",
      ],
    ],
    answer:
      "Yes. Submit the change in the profile section [1], then confirm by email before the new address takes effect [2].",
  },
  {
    name: "Compare products",
    question: "Which Harbor plan includes roadside assistance?",
    evidence: [
      [
        "Harbor Plus schedule · p. 3",
        "Emergency roadside assistance is included in the Plus package.",
      ],
      [
        "Harbor Basic schedule · p. 5",
        "Roadside assistance requires a separate rider on Basic contracts.",
      ],
    ],
    answer: "Plus includes roadside assistance [1]. Basic requires a separate rider [2].",
  },
];
