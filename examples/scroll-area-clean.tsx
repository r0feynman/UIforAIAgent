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
import { ScrollArea } from "../affectui-source/components/scroll-area-clean";

export function Sources({
  items,
}: {
  items: { title: string; site: string }[];
}) {
  return (
    <ScrollArea maxHeight={240} fade aria-label="Sources">
      <ul>
        {items.map((s) => (
          <li key={s.title}>
            {s.title} · {s.site}
          </li>
        ))}
      </ul>
    </ScrollArea>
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
  return <Sources {...props} />;
}
