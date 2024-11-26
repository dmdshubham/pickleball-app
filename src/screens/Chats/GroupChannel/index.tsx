import { View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import {
  useSendbirdChat,
  createGroupChannelFragment,
} from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import {
  GROUP_CHANNEL_LIST,
  GROUP_CHANNEL_SETTINGS,
  FILE_VIEWER_SCREEN,
  GROUP_CHANNEL,
} from '@constants/screens';
import { goBack, navigate } from '@utils/navUtils';
import Header from '@components/Header';
import { ChatEnum, Opacity } from '@constants/common';
import { chatChannelStyles } from './styles';
import { CHAT_USER_DEFAULT_PIC, InfoCircleFilled } from '@assets/images';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { getChannelName, getChannelProfileUrl } from '@utils/commonUtils';

const GroupChannelFragment = createGroupChannelFragment({
  Header: () => null,
});

const GroupChannel = () => {
  const { params } = useRoute<any>();
  const { sdk, currentUser } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  const { top } = useSafeAreaInsets();
  const userProps = useUserTrackingProps();

  if (!channel) return null;

  const RightInfoIcon = <InfoCircleFilled />;

  const _handPressInfo = () => {
    navigate(GROUP_CHANNEL_SETTINGS, {
      channelUrl: params.channelUrl,
    });
    amplitudeTrackEvent(amplitudeEvents.INFO_CLICK, userProps, {
      screenName: GROUP_CHANNEL,
    });
  };

  const replaceToChannelSettingScreen = () => {
    _handPressInfo();
    amplitudeTrackEvent(amplitudeEvents.CHANNEL_SETTINGS, userProps, {
      screenName: GROUP_CHANNEL,
    });
  };

  const channelName = getChannelName(channel, currentUser?.userId);
  const channelCoverUrl = getChannelProfileUrl(channel, currentUser?.userId);

  let imageUrl =
    channel?.customType === ChatEnum.PrivateChat
      ? channelCoverUrl
      : channel?.coverUrl;

  const channelCover = imageUrl ? { uri: imageUrl } : CHAT_USER_DEFAULT_PIC;

  return (
    <View style={chatChannelStyles(top).container}>
      <Header
        goBack={goBack}
        isLeftImage
        imgUri={channelCover}
        title={
          channel?.customType === ChatEnum.PrivateChat
            ? channelName
            : channel.name
        }
        rightElement={RightInfoIcon}
        activeOpacity={Opacity.opacity6}
        onPressRightText={_handPressInfo}
      />
      <GroupChannelFragment
        channel={channel}
        onChannelDeleted={() => navigate(GROUP_CHANNEL_LIST)}
        onPressHeaderLeft={goBack}
        onPressHeaderRight={replaceToChannelSettingScreen}
        enableTypingIndicator
        onPressMediaMessage={(fileMessage, deleteMessage) =>
          navigate(FILE_VIEWER_SCREEN, {
            serializedFileMessage: fileMessage.serialize(),
            deleteMessage,
          })
        }
      />
    </View>
  );
};

export default GroupChannel;
