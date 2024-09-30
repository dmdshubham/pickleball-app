import { GROUP_CHANNEL } from '@constants/screens';
import { createGroupChannelListFragment } from '@sendbird/uikit-react-native';
import { navigate } from '@utils/navUtils';

const GroupChannelListFragment = createGroupChannelListFragment({
  Header: () => null,
});

//TODO: Need to customise this screen

const GroupChannelList = () => {
  return (
    <GroupChannelListFragment
      onPressCreateChannel={() => {
        // Navigate to GroupChannelCreate function.
      }}
      onPressChannel={channel => {
        // Navigate to GroupChannel function.
        navigate(GROUP_CHANNEL, { channelUrl: channel.url });
      }}
      channelListQueryParams={{
        includeEmpty: true,
        includeFrozen: false,
      }}
    />
  );
};

export default GroupChannelList;
