import { useNavigation, useRoute } from '@react-navigation/native';
import {
  useSendbirdChat,
  createGroupChannelFragment,
} from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import { GROUP_CHANNEL_LIST, GROUP_CHANNEL_SETTINGS } from '@constants/screens';

const GroupChannelFragment = createGroupChannelFragment({
  Header: () => null
});

//TODO: Need to customise this screen

const GroupChannel = () => {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();

  const { sdk } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  if (!channel) return null;

  return (
    <GroupChannelFragment
      channel={channel}
      onChannelDeleted={() => {
        // Navigate to GroupChannelList function.
        navigation.navigate(GROUP_CHANNEL_LIST);
      }}
      onPressHeaderLeft={() => {
        navigation.goBack();
      }}
      onPressHeaderRight={() => {
        // Navigate to GroupChannelSettings function.
        navigation.navigate(GROUP_CHANNEL_SETTINGS, {
          channelUrl: params.channelUrl,
        });
      }}
    />
  );
};

export default GroupChannel;
