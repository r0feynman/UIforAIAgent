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
import {
  OtpInput,
  type OtpStatus,
} from "../affectui-source/components/otp-input-clean";

export function VerifyEmail() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<OtpStatus>("idle");
  const [triesLeft, setTriesLeft] = useState(3);

  async function verify(value: string) {
    setStatus("verifying");
    await new Promise((r) => setTimeout(r, 550));
    const res = { ok: value === "123456" };
    if (res.ok) {
      setStatus("success");
      toast("인증 예시가 완료됐습니다");
    } else {
      setTriesLeft((n) => n - 1);
      setStatus("error");
    }
  }

  return (
    <OtpInput
      value={code}
      onChange={(next) => {
        setCode(next);
        if (status === "error" && next) setStatus("idle");
      }}
      onComplete={verify}
      status={status}
      errorMessage={`That code didn't work. ${triesLeft} tries left.`}
      separator

      onResend={() => toast("예시 코드 123456")}
      resendIn={30}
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
  return <VerifyEmail {...props} />;
}
