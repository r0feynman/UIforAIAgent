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
  TreeView,
  type TreeNode,
} from "../affectui-source/components/tree-view-clean";

const files: TreeNode[] = [
  {
    id: "prompts",
    label: "prompts",
    icon: <FolderIcon />,
    openIcon: <FolderOpenIcon />,
    children: [
      { id: "prompts/system", label: "system.md", icon: <FileIcon /> },
      { id: "prompts/tools", label: "tools.md", icon: <FileIcon /> },
    ],
  },
  { id: "agent", label: "agent.yaml", icon: <CodeIcon />, meta: "2 KB" },
];

export function Workspace({ onOpen }: { onOpen: (id: string) => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <TreeView
      aria-label="Workspace"
      items={files}
      defaultExpanded={["prompts"]}
      selected={selected}
      onSelect={(id, node) => {
        setSelected(id);
        if (!node.children) onOpen(id);
      }}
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
  return <Workspace {...props} />;
}
