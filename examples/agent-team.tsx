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
import { AgentTeam } from "../affectui-source/illustrations/agent-team";

export function FeatureCard() {
  return (
    <article style={{ maxWidth: 560 }}>
      <AgentTeam
        prompt="Build a team to work my inbound pipeline"
        members={[
          {
            role: "Lead Researcher",
            avatar: portrait(0),
            tools: ["linkedin", "hubspot"],
          },
          {
            role: "Inbound Qualifier",
            avatar: portrait(1),
            tools: ["hubspot", "slack"],
          },
          {
            role: "Outbound SDR",
            avatar: portrait(2),
            tools: ["gmail", "salesforce"],
          },
        ]}
      />
    </article>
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
  return <FeatureCard {...props} />;
}
