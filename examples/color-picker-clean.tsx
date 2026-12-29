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
import { ColorPicker } from "../affectui-source/components/color-picker-clean";

const PRESETS = [
  { value: "#0190fe", label: "Blue" },
  { value: "#13b3a0", label: "Teal" },
  { value: "#e8b000", label: "Amber" },
  { value: "#a651f0", label: "Purple" },
];

export function AgentColor({ onSave }: { onSave: (hex: string) => void }) {
  const [color, setColor] = useState("#0190fe");

  return (
    <ColorPicker
      label="Agent color"
      value={color}
      onValueChange={setColor}
      onOpenChange={(open) => !open && onSave(color)}
      presets={PRESETS}
      align="end"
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
  return <AgentColor {...props} />;
}
