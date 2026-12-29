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
import {
  AssistantMark,
  CommentThread,
} from "../affectui-source/components/comment-thread-clean";

const atlas = { name: "Atlas", avatar: <AssistantMark />, assistant: true };

export function Thread({ messages, me }) {
  return (
    <CommentThread
      messages={messages}
      currentUser={me}
      assistant={atlas}
      onReply={async (text) =>
        text.includes("@Atlas") ? await api.ask(text) : undefined
      }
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
  return <Thread {...props} />;
}
