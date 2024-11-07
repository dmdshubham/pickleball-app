export interface GamePermissionPopupProps {
  handleClose: () => void;
  canInviteOther: boolean;
  canMsgToAdmin: boolean;
  setCanInviteOther: () => void;
  setCanMsgToAdmin: () => void;
}

export interface JoinGameSuccessProps {
  undoJoin: () => void;
  onContinue: () => void;
}
