export interface GamePermissionPopupProps {
  handleClose: () => void;
  canInviteOther: boolean;
  canMsgToAdmin: boolean;
  setCanInviteOther: (item: boolean) => void;
  setCanMsgToAdmin: (item: boolean) => void;
}

export interface JoinGameSuccessProps {
  undoJoin: () => void;
  onContinue: () => void;
}
