import { useState } from 'react';
import {
  createGroupChannelListFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import { PushTriggerOption } from '@sendbird/chat';
import { useIIFE } from '@sendbird/uikit-utils';
import type { GroupChannel } from '@sendbird/chat/groupChannel';
import { navigate } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import { getChannelName, getChannelProfileUrl, leaveFromGroup } from '@utils/commonUtils';
import { GROUP_CHANNEL, PRIVATE_CHAT } from '@constants/screens';
import GroupOptionModal from '../GroupChannelList/components/GroupOptionModal';
import GroupList from '../GroupChannelList/components/GroupList';
import { ChatEnum, Length } from '@constants/common';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const GroupChannelListFragment = createGroupChannelListFragment({
  Header: () => null,
});

const PrivateChannelList = () => {
  const { sdk, currentUser } = useSendbirdChat();
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [muteStatus, setMuteStatus] = useState<boolean>(false);
  const [selectedChannel, setSelectedChannel] = useState<
    GroupChannel | undefined
  >();
  const userProps = useUserTrackingProps();

  const onChangeToggle = async () => {
    if (selectedChannel?.myPushTriggerOption === ChatEnum.off) {
      await selectedChannel.setMyPushTriggerOption(PushTriggerOption.DEFAULT);
      setMuteStatus(true);
    } else {
      await selectedChannel?.setMyPushTriggerOption(PushTriggerOption.OFF);
      setMuteStatus(false);
    }
  };

  const leaveChannel = () => {
    leaveFromGroup(selectedChannel, sdk);
    setOpenModal(false);
    amplitudeTrackEvent(amplitudeEvents.LEAVE_CHANNEL, userProps, {
      screenName: PRIVATE_CHAT,
    });
  };
  
  return (
    <>
      <GroupChannelListFragment
        onPressCreateChannel={() => {
          // Navigate to GroupChannelCreate function.
        }}
        onPressChannel={channel => {
          // Navigate to GroupChannel function.
          navigate(GROUP_CHANNEL, { channelUrl: channel?.url });
          amplitudeTrackEvent(amplitudeEvents.CHANNEL_CLICK, userProps, {
            screenName: PRIVATE_CHAT,
          });
        }}
        renderGroupChannelPreview={({ channel }) => {
          const privateChannelName = getChannelName(channel, currentUser?.userId);
          const privateChannelCover = getChannelProfileUrl(channel, currentUser?.userId)          
          const lastMessage =
            channel?.lastMessage?.message || Labels.chatFeed.NoMessages;
          const unreadMessageCount = useIIFE(() =>
            channel.isEphemeral ? 0 : channel?.unreadMessageCount,
          );
          return (
            <>
                <GroupList
                  channel={channel}
                  channelName={privateChannelName}
                  channelCoverUrl={privateChannelCover}
                  lastMessage={lastMessage}
                  unreadMessageCount={unreadMessageCount}
                  pressOnChannel={() =>
                    navigate(GROUP_CHANNEL, { channelUrl: channel?.url })
                  }
                  openOptionModal={() => {
                    setMuteStatus(
                      channel?.myPushTriggerOption === ChatEnum.off ? false : true,
                    ),
                      setSelectedChannel(channel),
                      setOpenModal(true);
                  }}
                />
            </>
          );
        }}
        channelListQueryParams={{
          includeEmpty: true,
          includeFrozen: false,
          customTypesFilter:[ChatEnum.PrivateChat]
        }}
      />
      <GroupOptionModal
        visible={openModal}
        onClose={() => setOpenModal(false)}
        onChangeToggle={onChangeToggle}
        leaveChannel={leaveChannel}
        selectedChannel={selectedChannel}
        muteStatus={muteStatus}
      />
    </>
  );
};

export default PrivateChannelList;
