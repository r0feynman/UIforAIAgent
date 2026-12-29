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
import { HoverCard } from "../affectui-source/components/hover-card-clean";

export function AgentName({
  agent,
}: {
  agent: { id: string; name: string; role: string; status: string };
}) {
  return (
    <HoverCard
      width={288}
      content={
        <div>
          <strong>{agent.name}</strong>

          <a href={`/agents/${agent.id}`}>Open agent</a>
        </div>
      }
    >
      <a href={`/agents/${agent.id}`}>{agent.name}</a>
    </HoverCard>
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
  return <AgentName {...props} />;
}
