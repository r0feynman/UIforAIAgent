// Navigation varies by workspace. A selected row may still link to a different example.
type Section = [string, string[]];
type Sidebar = {
  items: string[];
  selected: string;
  headings: Record<string, string>;
  routes: Record<string, number>;
  counts: Record<string, string>;
  guide: boolean;
};
function menu(
  selected: string,
  main: string[],
  sections: Section[] = [],
  routes: Record<string, number> = {},
  guide = false,
): Sidebar {
  const headings = {},
    counts = {};
  const items = [...main, ...sections.flatMap(([, items]) => items)].map(
    (text) => {
      const [, name, count] = text.match(/^(.*?)(?: (\d+))?$/)!;
      if (count) counts[name] = count;
      return name;
    },
  );
  for (const [title, links] of sections)
    headings[links[0].replace(/ \d+$/, "")] = title;
  return { items, selected, headings, counts, routes, guide };
}
const preferences = [
  "Schedules",
  "Activity",
  "Usage",
  "Permissions",
  "Settings",
];
const threadRoutes = {
  Thread: 220,
  Inbox: 244,
  Coordination: 203,
  Agents: 225,
  Tasks: 219,
  Memory: 210,
  Skills: 217,
  Schedules: 216,
  Activity: 198,
  Usage: 222,
  Permissions: 212,
  Settings: 262,
};
function thread(
  selected: string,
  options: {
    inbox?: number;
    skills?: boolean;
    extra?: string;
    simple?: boolean;
    board?: boolean;
  } = {},
) {
  const { inbox = 5, skills, extra, simple, board } = options;
  return menu(
    selected,
    [
      "Thread",
      inbox ? "Inbox " + inbox : "Inbox",
      ...(extra ? [extra] : []),
      "Tasks",
      "Memory",
      ...(skills ? ["Skills"] : []),
    ],
    [["Workspace", simple ? ["Settings"] : preferences]],
    { ...threadRoutes, ...(board ? { Inbox: 208 } : {}) },
  );
}
const agent = (current: string, last: string[], guide = false) =>
  menu(
    current,
    ["Overview", "Agents", ...last],
    [],
    { Agents: 225, Runs: 215 },
    guide,
  );
const groups = ["Product design", "Hiring", "Sales workflow"];
const scheduler = (active: string) =>
  menu(
    active,
    ["Dashboard", "Inbox 4", "Notifications", active, "Customers"],
    [["Spaces", groups]],
    { Notifications: 259, Agents: 225, Hiring: 243 },
  );
const insights = (active: string) =>
  menu(
    active,
    [
      "Overview",
      "Answer Engine Insights",
      "My Website",
      "Conversations",
      "Actions",
    ],
    [],
    {},
    true,
  );
const projects = ["Q3 Campaign", "Brand assets", "Hiring", "Research"];
const files = (
  active: string,
  links = ["New chat", "Folders", "Integrations"],
) =>
  menu(
    active,
    links,
    [["Projects", projects]],
    {
      "New chat": 236,
      Chat: 202,
      Analytics: 231,
      Folders: 242,
      Integrations: 245,
      ...Object.fromEntries(projects.map((title) => [title, 243])),
    },
    true,
  );
const operations = (active: string, last: string) =>
  menu(
    active,
    ["Orchestrations", "Runs 3", "Agents", "Traces", last],
    [["Workspace", ["Knowledge", "Settings"]]],
    { Runs: 215, Agents: 225, Settings: 262 },
  );
const team = { inbox: 2, skills: true, extra: "Agents" };
export const screenRails: Record<number, Sidebar> = {
  198: thread("Activity"),
  199: agent("Model usage", ["Model usage", "Runs", "Tools"], true),
  203: thread("Coordination", {
    inbox: 0,
    extra: "Coordination",
    skills: true,
  }),
  204: agent("Executions", ["Executions", "Workflows", "Tools"]),
  205: agent("Guardrails", ["Executions", "Guardrails", "Tools"]),
  206: agent("Runs", ["Runs", "Workflows", "Tools"], true),
  207: scheduler("Agents"),
  208: thread("Inbox", { inbox: 2, skills: true, board: true }),
  209: agent("Runs", ["Runs", "Workload", "Guardrails"]),
  210: thread("Memory", { simple: true }),
  211: operations("Orchestrations", "Datasets"),
  212: thread("Permissions"),
  213: agent("Releases", ["Executions", "Guardrails", "Releases"]),
  214: thread("Agents", team),
  215: menu(
    "Runs",
    ["Home", "Chat", "Runs 3", "Analytics", "Deliverables"],
    [["Agents", ["Board prep", "Revenue ops", "Inbox triage", "Workflows"]]],
    { Chat: 202, Analytics: 231 },
    true,
  ),
  216: thread("Schedules"),
  217: thread("Skills", { skills: true }),
  218: agent("Executions", ["Executions", "Workflows", "Tools"]),
  219: thread("Tasks", { simple: true }),
  220: thread("Thread", { simple: true }),
  221: operations("Agents", "Tools"),
  222: thread("Usage"),
  223: agent("Workload", ["Executions", "Workload", "Guardrails"]),
  224: agent("Roadmap", ["Roadmap", "Executions", "Workflows"]),
  225: thread("Agents", team),
  231: menu(
    "Revenue",
    ["Home", "Revenue", "Invoices 12", "Payouts", "Customers"],
    [
      [
        "Channels",
        ["Online store", "Marketplace", "Wholesale", "Subscriptions"],
      ],
    ],
    {},
    true,
  ),
  238: insights("Answer Engine Insights"),
  239: menu(
    "Companies",
    ["Home", "Companies 284", "Contacts", "Deals", "Reports"],
    [["Pipelines", ["New business", "Renewals", "Partnerships"]]],
    {},
    true,
  ),
  240: menu(
    "Decisions",
    ["Home", "Decisions 5", "Tasks", "Memory"],
    [["Workspace", ["Settings"]]],
    { Tasks: 219, Memory: 210, Settings: 262 },
  ),
  241: menu(
    "Evals",
    ["Home", "Chat", "Evals 3", "Datasets", "Analytics"],
    [
      [
        "Prompts",
        ["Support reply", "Ticket triage", "Refund check", "Onboarding"],
      ],
    ],
    { Chat: 202, Analytics: 231 },
    true,
  ),
  242: files("Folders"),
  244: thread("Inbox", { simple: true }),
  245: files("Integrations"),
  246: menu(
    "Board",
    ["Inbox 3", "Activity 2", "My issues", "Board", "Projects"],
    [
      [
        "Problems",
        [
          "Password reset emails failing",
          "Payments failing for some users",
          "Dashboard loads slowly",
        ],
      ],
    ],
    { Activity: 198 },
    true,
  ),
  247: menu(
    "Inbox",
    ["Mail agent"],
    [
      ["Mail", ["Inbox 4", "Starred", "Drafts 4", "Sent", "Archive"]],
      ["Labels", ["Customers", "Billing", "Product"]],
    ],
    { Billing: 264 },
  ),
  252: files("Home", ["Home", "Chat", "Analytics", "Integrations"]),
  253: insights("Conversations"),
  254: menu(
    "Pull requests",
    ["Overview", "Code", "Pull requests 10", "Issues", "Actions"],
    [
      ["Repositories", ["web", "api", "mobile"]],
      ["You", ["Review requests", "Releases", "Settings"]],
    ],
    { Settings: 262 },
  ),
  255: scheduler("Schedule"),
  265: menu(
    "Workflows",
    [
      "Workflows",
      "Runs 3",
      "Templates",
      "Integrations",
      "Variables",
      "Data tables",
    ],
    [["Workspace", ["Knowledge", "Settings"]]],
    { Runs: 215, Integrations: 245, Settings: 262 },
  ),
};
