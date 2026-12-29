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
import {
  Copy01Icon,
  Delete02Icon,
  Folder01Icon,
  MoreHorizontalIcon,
  RepeatIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { DropdownMenu } from "../affectui-source/components/dropdown-menu-clean";

export function RunActions({ run }: { run: { id: string; name: string } }) {
  return (
    <DropdownMenu
      align="end"
      items={[
        {
          label: "Rerun",
          icon: RepeatIcon,
          shortcut: "⌘R",
          onSelect: () => rerun(run.id),
        },
        {
          label: "Duplicate",
          icon: Copy01Icon,
          onSelect: () => duplicate(run.id),
        },
        {
          label: "Move to",
          icon: Folder01Icon,
          divider: true,
          submenu: folders.map((f) => ({
            label: f.name,
            icon: f.icon,
            checked: f.id === run.folder,
            onSelect: () => move(run.id, f.id),
          })),
        },
        {
          label: "Delete run",
          icon: Delete02Icon,
          danger: true,
          divider: true,
          onSelect: () => remove(run.id),
        },
      ]}
      trigger={({ triggerProps }) => (
        <button
          className="sample-btn"
          type="button"
          aria-label={`Actions for ${run.name}`}
          {...triggerProps}
        >
          Actions <HugeiconsIcon icon={MoreHorizontalIcon} size={16} />
        </button>
      )}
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
  return <RunActions {...props} />;
}
