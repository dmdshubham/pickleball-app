export interface GamePermissionPopupProps {
  handleClose: () => void;
  canInviteOther: boolean;
  canMsgToAdmin: boolean;
  setCanInviteOther: () => void;
  setCanMsgToAdmin: () => void;
}
