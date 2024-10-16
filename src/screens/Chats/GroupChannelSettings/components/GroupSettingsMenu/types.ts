import { ReactNode } from 'react';

export type GroupSettingsMenuProps = {
  onChangeToggle: (value: boolean) => void;
  onPressMember: () => void;
  onPressLeaveGroup: () => void;
};

export type GroupSettingsMenuItem = {
  icon: ReactNode;
  label: string;
  subtitle?: string;
  key: string;
};
