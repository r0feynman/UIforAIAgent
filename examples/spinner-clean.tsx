import { useState } from "react";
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
import { Spinner } from "../affectui-source/components/spinner-clean";

export function ConnectButton({
  busy,
  onConnect,
}: {
  busy: boolean;
  onConnect: () => void;
}) {
  return (
    <button
      className="sample-btn"
      type="button"
      aria-disabled={busy || undefined}
      onClick={() => !busy && onConnect()}
    >
      {busy ? <Spinner /> : <>+</>}
      {busy ? "Connecting" : "Connect GitHub"}
    </button>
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
  const [busy, set] = useState(true);
  return (
    <div onClick={() => set(!busy)}>
      <ConnectButton busy={busy} onConnect={() => set(true)} />
    </div>
  );
}
