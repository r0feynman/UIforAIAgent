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
import { Badge } from "../affectui-source/components/badge-clean";

type Run = {
  id: string;
  title: string;
  status: "running" | "waiting" | "done" | "failed" | "queued";
};

const STATUS = {
  running: (
    <Badge tone="info" live>
      Running
    </Badge>
  ),
  waiting: (
    <Badge tone="warning" dot>
      Needs you
    </Badge>
  ),
  done: <Badge tone="success">Done</Badge>,
  failed: <Badge tone="danger">Failed</Badge>,
  queued: <Badge>Queued</Badge>,
};

export function RunRow() {
  return (
    <div className="badges">
      {Object.values(STATUS).map((v, i) => (
        <span key={i}>{v}</span>
      ))}
    </div>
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
  return <RunRow {...props} />;
}
