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
  ProfileMenu,
  SettingsIcon,
  LogoutIcon,
} from "../affectui-source/components/profile-menu-clean";

export function Account() {
  return (
    <ProfileMenu
      name="Lena Hartmann"
      email="lena.hartmann@fastmail.com"
      items={[
        {
          id: "settings",
          label: "Settings",
          icon: <SettingsIcon />,
          onSelect: openSettings,
        },
        {
          id: "logout",
          label: "Logout",
          icon: <LogoutIcon />,
          onSelect: signOut,
        },
      ]}
      setup={{
        done: 3,
        total: 5,
        next: "Add a profile photo",
        onContinue: openProfile,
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
  return <Account {...props} />;
}
