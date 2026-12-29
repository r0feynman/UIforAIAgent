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
import { Breadcrumb } from "../affectui-source/components/breadcrumb-clean";

export function RunHeader({
  agent,
  run,
}: {
  agent: { id: string; name: string };
  run: { title: string };
}) {
  return (
    <Breadcrumb
      items={[
        { label: "Agents", href: "/agents" },
        { label: agent.name, href: `/agents/${agent.id}` },
        { label: "Runs", href: `/agents/${agent.id}/runs` },
        { label: run.title },
      ]}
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
  return <RunHeader {...props} />;
}
