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
import { Search01Icon } from "@hugeicons/core-free-icons";
import { Tooltip } from "../affectui-source/components/tooltip-clean";
import { IconButton } from "../affectui-source/components/icon-button-clean";

export function SearchTool({ onSearch }: { onSearch: () => void }) {
  return (
    // One child element: the Tooltip clones it and adds its handlers, ref and aria-describedby
    <Tooltip content="Search runs" shortcut="⌘K" side="bottom">
      {/* title="" leaves out the Icon Button's own browser tooltip */}
      <IconButton
        variant="secondary"
        icon={Search01Icon}
        label="Search runs"
        title=""
        onClick={onSearch}
      />
    </Tooltip>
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
  return <SearchTool {...props} />;
}
