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
import { LogoMarquee } from "../affectui-source/blocks/logo-marquee-clean";
import {
  VercelMark,
  LinearMark,
  StripeMark,
  FigmaMark,
  NotionMark,
  GitHubMark,
} from "../marks";

const logos = [
  { name: "Vercel", svg: <VercelMark />, scale: 0.86 },
  { name: "Linear", svg: <LinearMark />, color: "#5E6AD2" },
  { name: "Stripe", svg: <StripeMark />, color: "#635BFF" },
  { name: "Figma", svg: <FigmaMark />, color: "#F24E1E" },
  { name: "Notion", svg: <NotionMark /> },
  { name: "GitHub", svg: <GitHubMark /> },
];

export function TrustedBy() {
  return (
    <section className="py-16">
      <p className="mb-6 text-center text-sm text-neutral-500">
        Trusted by teams at
      </p>
      <LogoMarquee logos={logos} rows={2} speed={36} labels="beside" />
    </section>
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
  return <TrustedBy {...props} />;
}
