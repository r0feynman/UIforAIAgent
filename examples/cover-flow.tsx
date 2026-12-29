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
import { CoverFlow } from "../affectui-source/illustrations/cover-flow";

export function Albums() {
  return (
    <CoverFlow
      aria-label="New releases"
      items={[
        { id: 1, title: "Low Tide", subtitle: "Mara Lind", image: cover(0) },
        { id: 2, title: "Night Drive", subtitle: "Okto", image: cover(1) },
        {
          id: 3,
          title: "Paper Moon",
          subtitle: "Ilse & June",
          image: cover(2),
        },
      ]}
      onSelect={(item) => toast(item.title)}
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
  return <Albums {...props} />;
}
