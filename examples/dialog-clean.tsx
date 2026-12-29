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
import { Dialog } from "../affectui-source/components/dialog-clean";
import { Button } from "../affectui-source/components/button-clean";

export function EditAgent({
  agent,
  onSave,
}: {
  agent: { name: string };
  onSave: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(agent.name);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      trigger={<Button variant="secondary">Edit agent</Button>}
      title="Edit agent"
      description="Changes apply from its next run."
      footer={
        <>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onSave(name);
              setOpen(false);
            }}
          >
            Save
          </Button>
        </>
      }
    >
      <input
        aria-label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </Dialog>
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
  return <EditAgent {...props} />;
}
