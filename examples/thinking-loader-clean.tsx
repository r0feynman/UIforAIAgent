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
import { ThinkingLoader } from "../affectui-source/components/thinking-loader-clean";

export function AssistantPending({ streaming }: { streaming: boolean }) {
  return (
    <ThinkingLoader
      phases={[
        "Thinking",
        "Searching the web",
        "Reading sources",
        "Writing response",
      ]}
      interval={2200}
      done={streaming}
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
  return <AssistantPending {...props} />;
}
