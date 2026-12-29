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
import { Rating } from "../affectui-source/components/rating-clean";

export function RateRun({
  onRate,
}: {
  onRate: (stars: number | null) => void;
}) {
  const [stars, setStars] = useState<number | null>(null);

  return (
    <Rating
      aria-label="Rate this run"
      value={stars}
      onValueChange={(v) => {
        setStars(v);
        onRate(v);
      }}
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
  return <RateRun {...props} />;
}
