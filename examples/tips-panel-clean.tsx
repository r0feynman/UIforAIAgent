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
import { Kbd, TipsPanel } from "../affectui-source/components/tips-panel-clean";

const tips = [
  {
    id: "search",
    title: "Quick search",
    description: (
      <>
        Press <Kbd>⌘K</Kbd> to jump anywhere.
      </>
    ),
    action: "Try it",
  },
  {
    id: "pro",
    title: "Ready for Pro?",
    description: "Unlimited projects and priority support.",
    action: "See plans",
    primary: true,
  },
];

export function Tips() {
  const [open, setOpen] = useState(true);
  if (!open)
    return (
      <button className="sample-btn" onClick={() => setOpen(true)}>
        Show tips
      </button>
    );
  return <TipsPanel tips={tips} onClose={() => setOpen(false)} />;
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
  return <Tips {...props} />;
}
