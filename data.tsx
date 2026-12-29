import { portrait } from "./portrait";
export { portrait };
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Folder01Icon,
  FolderOpenIcon as FolderO,
  Settings01Icon,
  Logout01Icon,
  File01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons";
const icon = (i: any) => () => <HugeiconsIcon icon={i} size={16} />;
export const SettingsIcon = icon(Settings01Icon),
  LogoutIcon = icon(Logout01Icon),
  FolderIcon = icon(Folder01Icon),
  FolderOpenIcon = icon(FolderO),
  FileIcon = icon(File01Icon),
  CodeIcon = icon(SourceCodeIcon);
export const folders = [
  { id: "1", name: "Work", icon: Folder01Icon },
  { id: "2", name: "Personal", icon: Folder01Icon },
];
export const AssistantMark = () => (
  <span style={{ color: "#4473ff", fontSize: 21 }}>✦</span>
);
export const RunList = () => <div className="panel">Runs</div>,
  RunLog = () => <div className="panel">Activity</div>,
  RunOutput = () => <div className="panel">Output</div>;
export const EffortPicker = () => (
  <select aria-label="Reasoning">
    <option>Low</option>
    <option>Medium</option>
    <option>High</option>
  </select>
);
export const MessageText = ({ children }) => <p>{children}</p>;
const svg = (s: string) =>
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
      s +
      "</svg>",
  );
export const logo = svg(
  '<rect width="200" height="200" rx="45" fill="#2760ff"/><path d="M100 20 Q100 100 20 100Q100 100 100 180Q100 100 180 100 Q100 100 100 20" fill="white"/>',
);
export function cover(i: number) {
  const theme = [
    ["#03497e", "#eab0a6", "#f6e3c3"],
    ["#200d40", "#db4465", "#fd9252"],
    ["#bf5625", "#f6bf57", "#fff4d3"],
  ][i];
  return svg(
    '<defs><linearGradient id="g" x2=".2" y2="1"><stop stop-color="' +
      theme[0] +
      '"/><stop offset="1" stop-color="' +
      theme[1] +
      '"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="' +
      [125, 100, 80][i] +
      '" cy="90" r="' +
      [29, 58, 42][i] +
      '" fill="' +
      theme[2] +
      '"/>' +
      Array.from(
        { length: 14 },
        (_, j) =>
          '<path fill="' +
          theme[0] +
          '" opacity=".36" d="M0 ' +
          (108 + j * 6) +
          "q50 " +
          Math.sin(i + j * 0.2) * 48 +
          ' 100 0t100 0V200H0Z"/>',
      ).join("") +
      '<text x="12" y="23" fill="white" font-size="11" font-family="Arial" letter-spacing="2">' +
      ["LOW TIDE", "NIGHT DRIVE", "PAPER MOON"][i] +
      "</text>",
  );
}
export function toast(s: string) {
  window.dispatchEvent(new CustomEvent("sample", { detail: s }));
}
export function save() {
  toast("데모에서만 적용됩니다");
}
export const api = {
  send: () => toast("전송 예시입니다. 메일은 발송되지 않습니다."),
  setMode: save,
  react: () => {},
  ask: async () => {
    await new Promise((r) => setTimeout(r, 750));
    return {
      id: String(Date.now()),
      author: { name: "Atlas", assistant: true },
      text: "This is a demo reply from Atlas.",
      createdAt: Date.now(),
    };
  },
};
const me = { name: "Lena Hart", avatar: portrait(0) };
export const props = {
  members: ["Maya", "Jonas", "Lea", "Noah"].map((name, i) => ({
    name,
    id: String(i),
    picture: i === 3 ? undefined : portrait(i),
    online: i < 2,
  })),
  agent: { id: 1, name: "Atlas", role: "Research agent", status: "Online" },
  run: { id: "1", name: "Weekly digest", title: "Weekly digest", folder: "1" },
  onSave: save,
  onRate: () => {},
  onConnect: save,
  onInvite: save,
  onNew: save,
  onSearch: save,
  onOpen: save,
  files: [
    { id: "1", name: "Weekly report.pdf" },
    { id: "2", name: "Research notes.md" },
  ],
  schedules: [],
  messages: [
    {
      id: "1",
      author: me,
      text: "@Atlas Summarize the launch notes.",
      createdAt: Date.now() - 120000,
    },
    {
      id: "2",
      author: { name: "Atlas", assistant: true },
      status: "Read 3 documents",
      details: ["Launch plan", "Brand notes", "Review"],
      text: "The landing page is ready for review.",
      createdAt: Date.now() - 55000,
    },
  ],
  me,
  message: {
    id: "1",
    versions: [
      "Your draft is ready.",
      "I saved the launch summary as a draft.",
    ],
  },
  total: 242,
  post: { id: "1", likes: 32, liked: false, comments: 5 },
  items: Array.from({ length: 15 }, (_, i) => ({
    title: "Research note " + (i + 1),
    site: ["Design", "Engineering", "Product"][i % 3],
  })),
  calls: [
    {
      id: "1",
      name: "find_reports",
      summary: "Found 3 files",
      status: "success",
      args: { query: "Sales" },
      result: { files: 3 },
      durationMs: 1240,
    },
    {
      id: "2",
      name: "read_file",
      summary: "Read sales.csv",
      status: "success",
      args: { file: "sales.csv" },
      result: { rows: 49 },
      durationMs: 450,
    },
  ],
};
export const quotes = [
  [
    "The onboarding checklist made it easy to see what was left to do.",
    "Sofia Park",
    "Founder",
  ],
  [
    "I can scroll through the cards and pause on the ones I want to read.",
    "Noah Lin",
    "Engineer",
  ],
  [
    "We shipped a much clearer approval flow this week.",
    "Maya Lee",
    "Designer",
  ],
  [
    "Switching themes was the easiest part of the build.",
    "Finn Hall",
    "Product Lead",
  ],
  [
    "Every little detail fits, right down to the progress bar.",
    "Iris Kim",
    "Developer",
  ],
  [
    "My team can see the results of each step in a single view.",
    "Theo Ma",
    "Product Manager",
  ],
  ["The menus feel just as good on a phone.", "June Young", "Design Lead"],
].map(([quote, name, role], i) => ({
  quote,
  name,
  role,
  rating: 5,
  avatar: portrait((i + 1) % 3),
}));
