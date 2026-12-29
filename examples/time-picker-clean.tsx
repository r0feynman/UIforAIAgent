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
import { TimePicker } from "../affectui-source/components/time-picker-clean";

export function RunAt() {
  const [time, setTime] = useState<string | null>("09:30");
  return (
    <TimePicker
      label="Run at"
      value={time}
      onChange={setTime}
      step={15}
      hint="Every weekday, in your time zone."
      name="runAt"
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
  return <RunAt {...props} />;
}
