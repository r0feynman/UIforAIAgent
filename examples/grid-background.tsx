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
import { GridBackground } from "../affectui-source/motion/grid-background";

export function Hero() {
  return (
    <GridBackground size={48} direction="diagonal">
      <section
        style={{ display: "grid", placeItems: "center", minHeight: 300 }}
      >
        <h1>Build on a steady grid</h1>
      </section>
    </GridBackground>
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
  return <Hero {...props} />;
}
