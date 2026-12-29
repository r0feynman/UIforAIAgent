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
import { LayerStack } from "../affectui-source/illustrations/layer-stack";

export function PlatformSection() {
  return (
    <section style={{ maxWidth: 640 }}>
      <LayerStack
        items={[
          { title: "Triggered by events", hint: "Webhooks", icon: "bolt" },
          { title: "Grounded in your data", hint: "Context", icon: "database" },
          { title: "Connected to your apps", hint: "APIs", icon: "plug" },
          { title: "Works with any model", hint: "Routing", icon: "spark" },
          { title: "Traced at every step", hint: "Logs", icon: "pulse" },
        ]}
      />
    </section>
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
  return <PlatformSection {...props} />;
}
