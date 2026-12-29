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
import { DecisionInbox } from "../affectui-source/components/decision-inbox-clean";

const decisions = [
  {
    id: "renewal",
    title: "Renew Figma for the design team?",
    detail: "12 seats · $1,800 per year · renews in 5 days",
    primary: "Renew",
    secondary: "Change seats",
  },
  {
    id: "team",
    title: "Invite 2 new reviewers?",
    detail: "Product team",
    primary: "Invite",
    secondary: "Skip",
    collapsed: true,
  },
];

export function Inbox() {
  return (
    <DecisionInbox
      decisions={decisions}
      onDecide={(d, answer) => save(d.id, answer)}
    />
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
  return <Inbox {...props} />;
}
