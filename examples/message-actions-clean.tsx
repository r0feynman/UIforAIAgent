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
import { useState } from "react";
import {
  MessageActions,
  MessageText,
} from "../affectui-source/components/message-actions-clean";

export function AssistantMessage({ message }) {
  const [version, setVersion] = useState(message.versions.length - 1);
  const text = message.versions[version];

  return (
    // data-ui-message lets the bar light up while the whole message is hovered
    <div data-ui-message>
      <MessageText version={version}>{text}</MessageText>
      <MessageActions
        text={text}
        versions={message.versions}
        version={version}
        onVersionChange={setVersion}
        onRegenerate={() => regenerate(message.id)}
        onFeedback={(kind, reason) =>
          saveFeedback(message.id, version, kind, reason)
        }
      />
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
  return <AssistantMessage {...props} />;
}
