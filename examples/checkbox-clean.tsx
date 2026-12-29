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
import { Checkbox } from "../affectui-source/components/checkbox-clean";

export function Topics() {
  const all = ["mentions", "approvals", "summary"];
  const [picked, setPicked] = useState<string[]>([]);

  return (
    <fieldset>
      <legend>Email me about</legend>
      <Checkbox
        label="Everything"
        checked={picked.length === all.length}
        indeterminate={picked.length > 0 && picked.length < all.length}
        onChange={() => setPicked(picked.length === all.length ? [] : all)}
      />
      {all.map((id) => (
        <Checkbox
          key={id}
          label={id}
          checked={picked.includes(id)}
          onChange={(e) =>
            setPicked((p) =>
              e.target.checked ? [...p, id] : p.filter((x) => x !== id),
            )
          }
        />
      ))}
    </fieldset>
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
  return <Topics {...props} />;
}
