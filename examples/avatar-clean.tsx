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
  Avatar,
  AvatarGroup,
} from "../affectui-source/components/avatar-clean";

type Member = { id: string; name: string; picture?: string; online?: boolean };

export function Reviewers({ members }: { members: Member[] }) {
  return (
    <AvatarGroup size={46} max={5} aria-label={`${members.length} reviewers`}>
      {members.map((m) => (
        <Avatar
          key={m.id}
          seed={m.id}
          name={m.name}
          src={m.picture}
          status={m.online ? "online" : undefined}
        />
      ))}
      <Avatar kind="agent" seed="triage" name="Triage agent" />
    </AvatarGroup>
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
  return <Reviewers {...props} />;
}
