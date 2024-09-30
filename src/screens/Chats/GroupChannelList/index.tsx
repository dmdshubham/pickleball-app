import { GROUP_CHANNEL } from '@constants/screens';
import { useNavigation } from '@react-navigation/native';
import { createGroupChannelListFragment } from '@sendbird/uikit-react-native';

const GroupChannelListFragment = createGroupChannelListFragment({
  Header: () => null,
});

//TODO: Need to customise this screen

const GroupChannelList = () => {
  const navigation = useNavigation<any>();
  return (
    <GroupChannelListFragment
      onPressCreateChannel={() => {
        // Navigate to GroupChannelCreate function.
      }}
      onPressChannel={channel => {
        // Navigate to GroupChannel function.
        navigation.navigate(GROUP_CHANNEL, { channelUrl: channel.url });
      }}
      channelListQueryParams={{
        includeEmpty: true,
        includeFrozen: false,
      }}
    />
  );
};

export default GroupChannelList;
