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
import { FormField } from "../affectui-source/components/form-field-clean";

export function AgentForm() {
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("40");
  const over = Number(budget) > 100;

  return (
    <form className="grid gap-4">
      <FormField label="Agent name" required counter={`${name.length}/40`}>
        <input
          value={name}
          maxLength={40}
          onChange={(e) => setName(e.target.value)}
        />
      </FormField>

      <FormField
        label="Budget per run"
        hint="In US dollars – the run stops once it's spent."
        error={over ? "Your plan allows up to $100 per run." : undefined}
      >
        <input
          inputMode="decimal"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
      </FormField>

      {/* Controls that need the ids somewhere else get them as a function */}
      <FormField label="Reasoning" hint="How long the agent may think.">
        {(field) => <EffortPicker {...field} aria-labelledby={field.labelId} />}
      </FormField>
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
  return <AgentForm {...props} />;
}
