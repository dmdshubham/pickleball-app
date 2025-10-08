import { ReactNode } from 'react';
interface ItemProps {
    title: string;
    desc: string,
    icon: ReactNode,
}
export interface ListItemProps {
    item: ItemProps;
}
export interface SignUpModalListProps {
    handleClose: () => void;
    handleSignUp?: () => void;
    handleContinueOnLogin?: () => void;
    isFromLogin?: boolean;
}
