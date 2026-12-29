import { useState } from "react";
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
import { NumberTicker } from "../affectui-source/motion/number-ticker";

export function RevenueKpi({ revenue }: { revenue: number }) {
  return (
    <p className="text-4xl font-semibold">
      <NumberTicker
        value={revenue}
        format={{
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }}
      />
    </p>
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
  const [n, set] = useState(48240);
  return (
    <button className="ticker" onClick={() => set((v) => v + 1275)}>
      <RevenueKpi revenue={n} />
    </button>
  );
}
