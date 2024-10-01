import { ReactNode } from "react";

export type GroupSettingsMenuProps = {
    handlePress: () => void;
};

export type GroupSettingsMenuItem = {
    icon: ReactNode;
    label: string;
    subtitle?: string;
    key: string;
};