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
import { DatePicker } from "../affectui-source/components/date-picker-clean";

const weekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;

export function FirstRun() {
  const [day, setDay] = useState<Date | null>(null);
  return (
    <DatePicker
      label="First run"
      value={day}
      onChange={setDay}
      min={new Date()}
      isDateDisabled={weekend}
      hint="Research Agent only runs on weekdays."
      name="firstRun"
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
  return <FirstRun {...props} />;
}
