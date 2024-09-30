import { useRoute } from '@react-navigation/native';
import {
  useSendbirdChat,
  createGroupChannelFragment,
} from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import { GROUP_CHANNEL_LIST, GROUP_CHANNEL_SETTINGS } from '@constants/screens';
import { goBack, navigate } from '@utils/navUtils';

const GroupChannelFragment = createGroupChannelFragment();

//TODO: Need to customise this screen

const GroupChannel = () => {
  const { params } = useRoute<any>();
  const { sdk } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  if (!channel) return null;

  return (
    <GroupChannelFragment
      channel={channel}
      onChannelDeleted={() => {
        // Navigate to GroupChannelList function.
        navigate(GROUP_CHANNEL_LIST);
      }}
      onPressHeaderLeft={() => {
        goBack();
      }}
      onPressHeaderRight={() => {
        // Navigate to GroupChannelSettings function.
        navigate(GROUP_CHANNEL_SETTINGS, {
          channelUrl: params.channelUrl,
        });
      }}
    />
  );
};

export default GroupChannel;
