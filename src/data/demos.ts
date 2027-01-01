// Independent, fictional examples for the public portfolio.
export const stages = [
  {
    name: "Evidence",
    title: "What does the study require?",
    example:
      "The fictional Aurora study asks for a questionnaire at the closing visit. It is optional at earlier visits.",
    question: "Should every missing questionnaire trigger a flag?",
    a: "Every visit",
    b: "Closing visit only",
    correct: 1,
    why: "Only the closing visit requires it. A broader rule would flag valid records.",
  },
  {
    name: "Review",
    title: "Which record needs attention?",
    example:
      "Avery completed a closing visit without a questionnaire. Sam skipped an optional questionnaire at an earlier visit.",
    question: "Which record should the reviewer check?",
    a: "Avery’s",
    b: "Sam’s",
    correct: 0,
    why: "Avery’s record is missing a required response. Sam’s questionnaire was optional.",
  },
  {
    name: "Validation",
    title: "What if the visit type is missing?",
    example: "A third record has no questionnaire and no visit label.",
    question: "Is there enough evidence to apply the rule?",
    a: "Flag a violation",
    b: "Ask for clarification",
    correct: 1,
    why: "The visit type determines whether the questionnaire is required. A reviewer needs to resolve that uncertainty.",
  },
];
export const passages = [
  {
    name: "Visit notes",
    page: 3,
    quote: "Record a reason when a scheduled visit is cancelled.",
    meaning: "For cancelled visits, flag a missing reason.",
    review: "Check whether the record was cancelled or rescheduled.",
  },
  {
    name: "Study kit",
    page: 6,
    quote: "Record the kit number only when a kit is issued.",
    meaning: "Flag an issued kit without a number.",
    review: "A blank number is acceptable when no kit was issued.",
  },
  {
    name: "Follow-up",
    page: 9,
    quote: "Contact participants soon after the final visit.",
    meaning: "Ask the study team to define the deadline.",
    review: "The word “soon” cannot support a specific time limit.",
  },
];
export const queries = [
  {
    name: "Find an advisor",
    question: "Who advises on policy DEMO-01?",
    sql: "SELECT a.name\nFROM demo_policies p\nJOIN demo_advisors a ON a.id = p.advisor_id\nWHERE p.number = 'DEMO-01'",
    relation: "demo_policies.advisor_id → demo_advisors.id",
    headers: ["Name"],
    rows: [["Advisor A"]],
    result: "Advisor A is the advisor for DEMO-01.",
  },
  {
    name: "Allocation",
    question: "How is DEMO-01 invested?",
    sql: "SELECT fund, weight_pct\nFROM demo_allocations\nWHERE policy_number = 'DEMO-01'\nORDER BY weight_pct DESC",
    relation: "demo_allocations.policy_number → demo_policies.number",
    headers: ["Fund", "Weight (%)"],
    rows: [
      ["Harbor Equity", "60"],
      ["Bay Income", "40"],
    ],
    result: "The two investments account for the entire policy.",
  },
  {
    name: "Policy count",
    question: "How many policies does each advisor handle?",
    sql: "SELECT a.name, COUNT(p.number) AS policies\nFROM demo_advisors a\nLEFT JOIN demo_policies p ON p.advisor_id = a.id\nGROUP BY a.id, a.name\nORDER BY policies DESC",
    relation: "demo_advisors.id → demo_policies.advisor_id",
    headers: ["Name", "Policies"],
    rows: [
      ["Advisor A", "2"],
      ["Advisor B", "1"],
    ],
    result: "Counting policies directly avoids double-counting investments.",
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
