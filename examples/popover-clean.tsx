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
import { useState } from "react";
import { Popover } from "../affectui-source/components/popover-clean";

export function InviteButton({
  onInvite,
}: {
  onInvite: (email: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");

  return (
    // The Popover attaches to its parent – wrap the trigger and the Popover in one element
    <span style={{ display: "inline-flex" }}>
      <button
        className="sample-btn"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        Invite members
      </button>
      <Popover
        open={open}
        onClose={() => setOpen(false)}
        align="end"
        width={300}
        title="Invite to the workspace"
        description="They get an email with a link to join."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onInvite(email);
            setOpen(false);
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            aria-label="Email address"
          />
          <button className="sample-btn" type="submit">
            Send invite
          </button>
        </form>
      </Popover>
    </span>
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
  return <InviteButton {...props} />;
}
