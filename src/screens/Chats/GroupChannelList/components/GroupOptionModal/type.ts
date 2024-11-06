import { GroupChannel } from "@sendbird/chat/groupChannel";

export type GroupOptionModalProps = {
    visible: boolean;
    onClose: () => void;
    onChangeToggle: () => Promise<void>;
    leaveChannel: () => void;
    selectedChannel: GroupChannel | undefined;
    muteStatus: boolean;
};