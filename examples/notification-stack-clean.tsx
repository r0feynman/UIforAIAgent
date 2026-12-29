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
import { NotificationStack } from "../affectui-source/components/notification-stack-clean";

const notices = [
  {
    id: "maintenance",
    badge: "Notice",
    title: "Scheduled maintenance",
    text: "We'll be offline on Sunday from 02:00 to 03:00 UTC.",
    action: { label: "View status", href: "/status", external: true },
    pattern: "grid",
  },
  {
    id: "b",
    badge: "Update",
    title: "New templates",
    text: "Try the new workflow templates in your workspace.",
    pattern: "orbit",
  },
  {
    id: "c",
    badge: "Tips",
    title: "Quick search",
    text: "Find files and projects with a single shortcut.",
    pattern: "rays",
  },
];

export function Notices() {
  return (
    <NotificationStack notices={notices} onDismiss={(n) => markRead(n.id)} />
  );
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
  return <Notices {...props} />;
}
