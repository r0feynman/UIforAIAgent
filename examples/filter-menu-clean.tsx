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
import { FilterMenu } from "../affectui-source/components/filter-menu-clean";

const groups = [
  {
    id: "stage",
    label: "Stage",
    options: [
      { id: "new", label: "New lead" },
      { id: "won", label: "Won" },
    ],
  },
  {
    id: "size",
    label: "Deal size",
    chipPrefix: "Deal: ",
    options: [
      { id: "s", label: "Under $5k" },
      { id: "l", label: "Over $50k" },
    ],
  },
];

export function DealFilters() {
  const [filters, setFilters] = useState({});
  return <FilterMenu groups={groups} value={filters} onChange={setFilters} />;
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
  return <DealFilters {...props} />;
}
