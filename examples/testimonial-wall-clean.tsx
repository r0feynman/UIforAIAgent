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
import { TestimonialWall } from "../affectui-source/blocks/testimonial-wall-clean";

const items = [
  {
    quote: "We replaced three half-finished internal kits with it in a sprint.",
    name: "Lena Hartmann",
    role: "Design Lead",
    company: "Fieldnote",
    avatar: portrait(0),
    rating: 5,
  },
  {
    quote:
      "The motion is the part nobody notices – which is exactly the point.",
    name: "Jonas Weber",
    role: "Staff Engineer",
    company: "Ledgerline",
    verified: true,
  },
  // … at least two quotes per column, ideally four or more
];

export function Testimonials() {
  return (
    <section className="py-24">
      <p className="text-center text-sm text-neutral-500">Testimonials</p>
      <h2 className="mb-10 text-center text-3xl font-semibold tracking-tight">
        Loved by product teams
      </h2>
      <TestimonialWall items={[...items, ...quotes]} speed={26} />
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
  return <Testimonials {...props} />;
}
