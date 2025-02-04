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
  isUndoEnable?:boolean
}

export interface GoingMemberListTypeProps {
  first_name: string;
  handle: null;
  is_admin: boolean;
  joined_at: string;
  last_name: string;
  member_id: string;
  profile_picture: string;
}
