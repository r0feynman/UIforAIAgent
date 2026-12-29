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
  Select,
  type SelectOption,
} from "../affectui-source/components/select-clean";

const models: SelectOption[] = [
  {
    value: "auto",
    label: "Auto",
    description: "Picks the model for each message",
  },
  {
    value: "opus",
    label: "Claude Opus 5.5",
    description: "Best for hard, long questions",
  },
  {
    value: "custom",
    label: "Your own model",
    description: "Add an endpoint first",
    disabled: true,
  },
];

export function ModelSetting() {
  const [model, setModel] = useState<string | null>("auto");
  return (
    <Select
      label="Default model"
      options={models}
      value={model}
      onChange={setModel}
      name="model"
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
  return <ModelSetting {...props} />;
}
