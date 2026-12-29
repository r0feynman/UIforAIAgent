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
import { Calendar03Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "../affectui-source/components/button-clean";
import { EmptyState } from "../affectui-source/components/empty-state-clean";

export function Schedules({
  schedules,
  onNew,
}: {
  schedules: { id: string }[];
  onNew: () => void;
}) {
  if (!schedules.length) {
    return (
      <EmptyState
        icon={Calendar03Icon}
        title="No schedules yet"
        text="Runs you ask an agent to repeat show up here, with their next time."
        action={
          <Button
            variant="secondary"
            size="sm"
            icon={<HugeiconsIcon icon={PlusSignIcon} size={16} />}
            onClick={onNew}
          >
            New schedule
          </Button>
        }
      />
    );
  }
  return null; // …the list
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
  return <Schedules {...props} />;
}
