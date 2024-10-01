import { ReactNode } from "react";

export type GroupSettingsMenuProps = {
    onChangeToggle: (value: boolean) => void;
    onPressMember: () => void;
};

export type GroupSettingsMenuItem = {
    icon: ReactNode;
    label: string;
    subtitle?: string;
    key: string;
};