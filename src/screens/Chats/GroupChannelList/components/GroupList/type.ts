import type { GroupChannel } from '@sendbird/chat/groupChannel';

export type GroupListProps = {
  channel: GroupChannel;
  unreadMessageCount: number;
  channelName: string;
  lastMessage: string;
  pressOnChannel: () => void;
  openOptionModal: () => void;
  channelCoverUrl?: string;
  isPrivet?: boolean;
  organizerName?: string;
  address?: string;
};
