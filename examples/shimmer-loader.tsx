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
  Skeleton,
  ShimmerText,
} from "../affectui-source/motion/shimmer-loader";

export function PostSkeleton() {
  return (
    <div aria-busy="true" className="flex items-center gap-3">
      <Skeleton circle width={36} />
      <div className="grid gap-2">
        <Skeleton width={120} height={10} />
        <Skeleton width={80} height={8} />
      </div>
    </div>
  );
}

export function Thinking() {
  return <ShimmerText>Generating summary…</ShimmerText>;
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
  return (
    <div className="grid gap-4">
      <PostSkeleton />
      <Thinking />
    </div>
  );
}
