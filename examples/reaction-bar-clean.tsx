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
import { ReactionBar } from "../affectui-source/components/reaction-bar-clean";

export function PostActions({ post }) {
  return (
    <ReactionBar
      reactions={{
        like: { count: post.likes, active: post.liked },
        comment: { count: post.comments },
      }}
      onReact={(key, state) => api.react(post.id, key, state.active)}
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
  return <PostActions {...props} />;
}
