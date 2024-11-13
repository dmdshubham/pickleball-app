import { ReactNode } from "react";

export type GroupSettingsMenuItem = {
    icon: ReactNode;
    label: string;
    subtitle?: string;
    key: string;
};