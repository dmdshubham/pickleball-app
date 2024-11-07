import { GROUP_CHANNEL } from '@constants/screens';
import {
  createGroupChannelListFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import { navigate } from '@utils/navUtils';
import GroupList from './components/GroupList';
import { Labels } from '@constants/labels';
import { Fragment } from 'react';
import { ChatEnum, Length } from '@constants/common';

const GroupChannelListFragment = createGroupChannelListFragment({
  Header: () => null,
});

const DiscoverChannelList = () => {
  const { sdk } = useSendbirdChat();
  return (
    <>
      <GroupChannelListFragment
        onPressCreateChannel={() => {
          // Navigate to GroupChannelCreate function.
        }}
        onPressChannel={channel => {
          // Navigate to GroupChannel function.
          navigate(GROUP_CHANNEL, { channelUrl: channel?.url });
        }}
        renderGroupChannelPreview={({ channel }) => {
          const channelName = channel?.name || Labels.chatFeed.UnnamedGroup;
          return (
            <Fragment>
              {channel?.memberCount >= Length.length2 &&
              channel.customType !== ChatEnum.PrivateChat ? (
                <GroupList
                  channel={channel}
                  channelName={channelName}
                  pressOnChannel={() =>
                    navigate(GROUP_CHANNEL, { channelUrl: channel?.url })
                  }
                />
              ) : null}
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
