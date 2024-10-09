import type { GroupChannel } from '@sendbird/chat/groupChannel';

export type GroupListProps = {
    channel: GroupChannel;
    channelName: string;
    pressOnChannel: () => void;
}
