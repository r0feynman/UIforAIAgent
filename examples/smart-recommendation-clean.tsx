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
import { SmartRecommendation } from "../affectui-source/components/smart-recommendation-clean";

const options = [
  {
    id: "incremental",
    label: "Incremental sync",
    reason: "Only 4% of rows changed.",
    signal: 3,
  },
  {
    id: "full",
    label: "Full refresh",
    reason: "Rebuilds every table.",
    signal: 1,
  },
];

export function Sync() {
  return (
    <SmartRecommendation
      options={options}
      onAccept={(o) => api.setMode(o.id)}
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
  return <Sync {...props} />;
}
