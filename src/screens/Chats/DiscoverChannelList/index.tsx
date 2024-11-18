import { DISCOVER_CHAT, GROUP_CHANNEL } from '@constants/screens';
import {
  createGroupChannelListFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import { navigate } from '@utils/navUtils';
import GroupList from './components/GroupList';
import { Labels } from '@constants/labels';
import { Fragment } from 'react';
import { ChatEnum, Length } from '@constants/common';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const GroupChannelListFragment = createGroupChannelListFragment({
  Header: () => null,
});

const DiscoverChannelList = () => {
  const { sdk } = useSendbirdChat();
  const userProps = useUserTrackingProps();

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
            screenName: DISCOVER_CHAT,
            channelUrl:  channel?.url,
          });
        }}
        renderGroupChannelPreview={({ channel }) => {
          const channelName = channel?.name || Labels.chatFeed.UnnamedGroup;
          return (
            <Fragment>
              <GroupList
                channel={channel}
                channelName={channelName}
                pressOnChannel={() => {
                  navigate(GROUP_CHANNEL, { channelUrl: channel?.url });
                  amplitudeTrackEvent(amplitudeEvents.DISCOVER_CHANNEL_CLICK, userProps, {
                    screenName: DISCOVER_CHAT,
                    channelName: channelName,
                  });
                }
                }
              />
            </Fragment>
          );
        }}
        channelListQueryParams={{
          includeEmpty: true,
          includeFrozen: false,
        }}
      />
    </>
  );
};

export default DiscoverChannelList;
