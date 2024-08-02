import { GROUP_CHANNEL } from '@constants/screens';
import { useNavigation } from '@react-navigation/native';
import {
  createGroupChannelCreateFragment,
} from '@sendbird/uikit-react-native';

const GroupChannelCreateFragment = createGroupChannelCreateFragment();

//TODO: Need to customise this screen

const GroupChannelCreate = () => {
  const navigation = useNavigation<any>();

  return (
    <GroupChannelCreateFragment
      onCreateChannel={async (channel) => {
        // Navigate to GroupChannel function.
        navigation.replace(GROUP_CHANNEL, { channelUrl: channel.url });
      }}
      onPressHeaderLeft={() => {
        navigation.goBack();
      }}
    />
  );
};

export default GroupChannelCreate

