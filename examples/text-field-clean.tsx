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
import { TextField } from "../affectui-source/components/text-field-clean";

export function WorkspaceForm() {
  const [slug, setSlug] = useState("");
  const valid = /^[a-z0-9-]*$/.test(slug);

  return (
    <form className="grid gap-4">
      <TextField
        label="Workspace name"
        name="name"
        maxLength={32}
        counter
        clearable
        required
      />
      <TextField
        label="Workspace URL"
        prefix="acme.app/"
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        hint="Lowercase letters, numbers and dashes."
        error={
          valid ? undefined : "Only lowercase letters, numbers and dashes."
        }
      />
      <TextField
        label="Password"
        type="password"
        name="password"
        autoComplete="new-password"
      />
      <TextField label="API key" value={apiKey} readOnly copyable />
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
  return <WorkspaceForm {...props} />;
}
