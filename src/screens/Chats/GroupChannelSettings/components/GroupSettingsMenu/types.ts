import { ReactNode } from 'react';
import type { GroupChannel } from '@sendbird/chat/groupChannel';

export type GroupSettingsMenuProps = {
  onChangeToggle: (value: boolean) => void;
  onPressMember: () => void;
  onPressLeaveGroup: () => void;
  onPressGame: () => void;
  onPressCourts: () => void;
  channel?:GroupChannel
  isAccessible?:boolean
  isNotificationToggled: boolean
};

export type GroupSettingsMenuItem = {
  icon: ReactNode;
  label: string;
  subtitle?: string;
  key: string;
};
