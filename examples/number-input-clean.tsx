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
import { NumberInput } from "../affectui-source/components/number-input-clean";

export function RunLimits() {
  const [tokens, setTokens] = useState<number | null>(32000);

  return (
    <form className="grid gap-4">
      <NumberInput
        label="Max tokens per run"
        unit="tokens"
        value={tokens}
        onValueChange={setTokens}
        min={1000}
        max={200000}
        step={1000}
        hint="The answer stops here."
      />
      <NumberInput
        label="Budget per run"
        name="budget"
        prefix="$"
        defaultValue={25}
        min={0}
        max={100}
        step={5}
        formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
      />
    </form>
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
  return <RunLimits {...props} />;
}
