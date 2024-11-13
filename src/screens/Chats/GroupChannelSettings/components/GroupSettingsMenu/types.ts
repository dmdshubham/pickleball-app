import { ReactNode } from 'react';
import type { GroupChannel } from '@sendbird/chat/groupChannel';

export type GroupSettingsMenuProps = {
  onChangeToggle: (value: boolean) => void;
  onPressMember: () => void;
  onPressLeaveGroup: () => void;
  onPressGame: () => void;
  onPressCourts: () => void;
  channel?:GroupChannel
};

export type GroupSettingsMenuItem = {
  icon: ReactNode;
  label: string;
  subtitle?: string;
  key: string;
};
