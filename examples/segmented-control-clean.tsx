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
import { SegmentedControl } from "../affectui-source/components/segmented-control-clean";

export function DashboardTabs() {
  const [section, setSection] = useState("overview");
  return (
    <SegmentedControl
      aria-label="Dashboard section"
      kind="tabs"
      value={section}
      onChange={setSection}
      options={[
        { value: "overview", label: "Overview", controls: "panel-overview" },
        { value: "analytics", label: "Analytics", controls: "panel-analytics" },
        { value: "reports", label: "Reports", controls: "panel-reports" },
        {
          value: "notifications",
          label: "Notifications",
          count: unread,
          controls: "panel-notifications",
        },
      ]}
    />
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
  return <DashboardTabs {...props} />;
}
