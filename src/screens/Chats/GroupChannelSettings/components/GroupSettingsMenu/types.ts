import { ReactNode } from 'react';
import type { GroupChannel } from '@sendbird/chat/groupChannel';

export type GroupSettingsMenuProps = {
  onPressMember?: () => void;
  onChangeMuteToggle?: () => void;
  channel?: GroupChannel;
};

export type GroupSettingsMenuItem = {
  icon: ReactNode;
  label: string;
  subtitle?: string;
  key: string;
};
