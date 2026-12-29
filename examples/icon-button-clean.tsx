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
  FilterHorizontalIcon,
  PinIcon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons";
import { IconButton } from "../affectui-source/components/icon-button-clean";

export function RunsToolbar({ onNew }: { onNew: () => void }) {
  const [pinned, setPinned] = useState(false);

  return (
    <div style={{ display: "flex", gap: 6 }}>
      <IconButton
        variant="secondary"
        icon={FilterHorizontalIcon}
        label="Filter"
        onClick={save}
      />
      <IconButton
        variant="secondary"
        icon={PinIcon}
        label="Pinned runs only"
        pressed={pinned}
        onClick={() => setPinned((p) => !p)}
      />
      <IconButton
        variant="primary"
        icon={PlusSignIcon}
        label="New run"
        onClick={onNew}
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
  return <RunsToolbar {...props} />;
}
