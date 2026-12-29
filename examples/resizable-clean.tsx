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
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../affectui-source/components/resizable-clean";

export function Workspace() {
  return (
    <div style={{ height: 225 }}>
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={30} minSize={20} maxSize={50} collapsible>
          <RunListDemo />
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize the runs list" />
        <ResizablePanel defaultSize={70} minSize={40}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={65}>
              <RunOutput />
            </ResizablePanel>
            <ResizableHandle aria-label="Resize the log" />
            <ResizablePanel defaultSize={35} minSize={15} collapsible>
              <RunLog />
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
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
  return <Workspace {...props} />;
}
