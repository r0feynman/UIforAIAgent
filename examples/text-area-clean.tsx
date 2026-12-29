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
import { TextArea } from "../affectui-source/components/text-area-clean";

export function CompanyContext({ onSave }: { onSave: (text: string) => void }) {
  const [text, setText] = useState("");

  return (
    <TextArea
      label="Company context"
      hint="Added to every chat in this workspace."
      value={text}
      onChange={(e) => setText(e.target.value)}
      maxLength={2000}
      counter
      minRows={3}
      maxRows={8}
      expandable
      onSubmitShortcut={onSave}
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
  return <CompanyContext {...props} />;
}
