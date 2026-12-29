import {
  portrait,
  cover,
  logo,
  props,
  toast,
  save,
  api,
  folders,
  FolderIcon,
  FolderOpenIcon,
  CodeIcon,
  FileIcon,
  RunList as RunListDemo,
  RunLog,
  RunOutput,
  EffortPicker,
  MessageText as SampleText,
  quotes,
} from "../data";
import { ChangeSummary } from "../affectui-source/components/change-summary-clean";

const changes = [
  { label: "Active users", change: "Up 6.1% to 18.2K", tone: "good" },
  {
    label: "Churn",
    change: "Down to 2.1% from 2.6%",
    tone: "good",
    direction: "down",
  },
  {
    label: "Support tickets",
    change: "Up 14% to 312",
    tone: "bad",
    direction: "up",
  },
];

export function Recap() {
  return <ChangeSummary period="This week" changes={changes} />;
}

const apiKey = "demo_12345678",
  unread = 3;
const copyLink = save,
  create = save,
  duplicate = save,
  remove = save,
  move = save,
  rerun = save,
  openProfile = save,
  signOut = save,
  openSettings = save,
  markRead = save,
  regenerate = save,
  saveFeedback = save,
  retryToolCall = save;
export default function Example() {
  return <Recap {...props} />;
}
