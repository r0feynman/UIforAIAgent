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
import { EmailDraft } from "../affectui-source/components/email-draft-clean";

export function RenewalReview() {
  return (
    <EmailDraft
      reference="SUB-1182"
      account="Northwind Logistics"
      amount="$8,900"
      status="Renews in 5 days"
      agent="Renewal agent"

      attachment="Renewal-quote.pdf"
      link={{ label: "Review quote", href: "/quotes/1182" }}
      onSend={(email) => api.send(email)}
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
  return <RenewalReview {...props} />;
}
