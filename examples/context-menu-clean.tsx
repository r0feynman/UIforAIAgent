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
  FileAddIcon,
  Link01Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons";
import { ContextMenu } from "../affectui-source/components/context-menu-clean";

export function Files({ files }: { files: { id: string; name: string }[] }) {
  return (
    <ContextMenu
      aria-label="File actions"
      items={(target) => {
        const id = target.closest<HTMLElement>("[data-file]")?.dataset.file;
        const file = files.find((f) => f.id === id);
        if (!file)
          return [
            {
              label: "New file",
              icon: FileAddIcon,
              shortcut: "⌘N",
              onSelect: () => create(),
            },
          ];
        return [
          { label: "Open", icon: ViewIcon, onSelect: () => toast(file.name) },
          {
            label: "Copy link",
            icon: Link01Icon,
            onSelect: () => copyLink(file.id),
          },
          {
            label: "Duplicate",
            icon: Copy01Icon,
            onSelect: () => duplicate(file.id),
          },
          {
            label: "Delete file",
            icon: Delete02Icon,
            danger: true,
            divider: true,
            onSelect: () => remove(file.id),
          },
        ];
      }}
    >
      <ul aria-label="Right click">
        {files.map((f) => (
          <li key={f.id}>
            <button type="button" data-file={f.id}>
              {f.name}
            </button>
          </li>
        ))}
      </ul>
    </ContextMenu>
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
  return <Files {...props} />;
}
