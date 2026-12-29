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
  Loading,
  Skeleton,
} from "../affectui-source/components/skeleton-clean";

export function RunList({ runs }: { runs?: Run[] }) {
  // Loading gets the list's own class, so its rows sit in the same layout
  if (!runs)
    return (
      <Loading label="Loading runs" className="run-list">
        {[212, 164, 176].map((w, i) => (
          <div key={i} className="run-row">
            <Skeleton width={16} height={16} radius={4} />
            {/* line: as tall as the 20px text line, the 10px bar centered in it */}
            <span className="run-row__title">
              <Skeleton line width={w} height={10} />
            </span>
          </div>
        ))}
      </Loading>
    );

  return (
    <div className="run-list">
      {runs.map((r) => (
        <div key={r.id} className="run-row">
          <AgentMark id={r.agent} />
          <span className="run-row__title">{r.title}</span>
        </div>
      ))}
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
  return <RunList {...props} />;
}
