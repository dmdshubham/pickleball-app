import { GROUP_CHANNEL, GROUP_CHANNEL_CREATE } from '@constants/screens';
import { useNavigation } from '@react-navigation/native';
import {
  createGroupChannelListFragment,
} from '@sendbird/uikit-react-native';

const GroupChannelListFragment = createGroupChannelListFragment();

//TODO: Need to customise this screen

const GroupChannelList = () => {
  const navigation = useNavigation<any>();
  return (
    <GroupChannelListFragment
      onPressCreateChannel={(channelType) => {
        // Navigate to GroupChannelCreate function.
        navigation.navigate(GROUP_CHANNEL_CREATE, { channelType });
      }}
      onPressChannel={(channel) => {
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

export default GroupChannelList