import { Fragment, useState } from 'react';
import { GROUP_CHANNEL, GROUP_CHANNEL_LIST } from '@constants/screens';
import {
  createGroupChannelListFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import type { GroupChannel } from '@sendbird/chat/groupChannel';
import { useIIFE } from '@sendbird/uikit-utils';
import { PushTriggerOption } from '@sendbird/chat';

import { navigate } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import { leaveFromGroup } from '@utils/commonUtils';
import GroupList from './components/GroupList';
import GroupOptionModal from './components/GroupOptionModal';
import { ChatEnum, Length } from '@constants/common';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';

const GroupChannelListFragment = createGroupChannelListFragment({
  Header: () => null,
});

const GroupChannelList = () => {
  const { sdk } = useSendbirdChat();
  const [openModal, setOpenModal] = useState(false);
  const [muteStatus, setMuteStatus] = useState(false);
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
      screenName: GROUP_CHANNEL_LIST,
      selectedChannel:selectedChannel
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
            screenName: GROUP_CHANNEL_LIST,
            channelUrl:channel?.url
          });
        }}
        renderGroupChannelPreview={({ channel }) => {
          const channelName = channel?.name || Labels.chatFeed.UnnamedGroup;
          const lastMessage =
            channel?.lastMessage?.message || Labels.chatFeed.NoMessages;
          const unreadMessageCount = useIIFE(() =>
            channel.isEphemeral ? 0 : channel?.unreadMessageCount,
          );
          return (
            <Fragment>
              <GroupList
                channel={channel}
                channelName={channelName}
                lastMessage={lastMessage}
                unreadMessageCount={unreadMessageCount}
                pressOnChannel={() => {
                  navigate(GROUP_CHANNEL, { channelUrl: channel?.url });
                  amplitudeTrackEvent(amplitudeEvents.CHANNEL_CLICK, userProps, {
                    screenName: GROUP_CHANNEL_LIST,
                    channelUrl:channel?.url
                  });
                }}
                openOptionModal={() => {
                  setMuteStatus(
                    channel?.myPushTriggerOption === ChatEnum.off ? false : true,
                  ),
                  setSelectedChannel(channel),
                  setOpenModal(true);
                }}
              />
            </Fragment>
          );
        }}
        channelListQueryParams={{
          includeEmpty: true,
          includeFrozen: false,
          customTypesFilter:[ChatEnum.group]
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

export default GroupChannelList;
