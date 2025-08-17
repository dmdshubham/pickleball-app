import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  createGroupChannelSettingsFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import { COURT_GROUP_CHANNEL_MEMBER, GROUP_CHANNEL_MEMBERS } from '@constants/screens';
import GroupInfoComponent from './components/GroupInfoComponent';
import GroupSettingsMenu from './components/GroupSettingsMenu';
import Header from '@components/Header';
import { createStyles } from './styles';
import { useCallback } from 'react';
import { useForceUpdate } from '@sendbird/uikit-utils';
import { ChatEnum } from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { getChannelName, getChannelProfileUrl } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';

const GroupChannelSettings = () => {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { sdk, currentUser } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  const forceUpdate = useForceUpdate();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);

  useFocusEffect(
    useCallback(() => {
      const refreshChannelData = async () => {
        try {
          forceUpdate();
        } catch (error) { }
      };
      refreshChannelData();
    }, [channel]),
  );

  const privateChannelName = getChannelName(channel, currentUser?.userId);
  const privateChannelProfile = getChannelProfileUrl(
    channel,
    currentUser?.userId,
  );
  const channelData = channel?.data ? JSON.parse(channel.data) : {};
  const GroupChannelSettingsFragment2 = createGroupChannelSettingsFragment({
    Header: () => (
      <Header
        goBack={() => navigation.goBack()}
        title={'Buttons.BACK'}
        titleStyle={styles.title}
        rightTextStyle={styles.editText}
        containerStyle={globalStyles.backgroundColorChineseBlack}
      />
    ),
    Info: () => (
      <GroupInfoComponent
        channelName={
          channel?.customType === ChatEnum.PrivateChat
            ? privateChannelName
            : channel?.name
        }
        channelCover={
          channel?.customType === ChatEnum.PrivateChat
            ? privateChannelProfile
            : channel?.coverUrl
        }
        organizerName={channelData?.organiser_name}
      />
    ),
    Menu: () => (
      <GroupSettingsMenu
        onChangeMuteToggle={onChangeMuteToggle}
        onPressMember={() => {
          if (channel?.customType === ChatEnum.court) {
            navigation.push(COURT_GROUP_CHANNEL_MEMBER, {
              channelUrl: params.channelUrl,
            });
          } else {
            navigation.push(GROUP_CHANNEL_MEMBERS, {
              channelUrl: params.channelUrl,
            });
          }
        }}
        channel={channel}
      />
    ),
  });

  const onChangeMuteToggle = async () => {
    if (channel?.myPushTriggerOption === ChatEnum.off) {
      await channel.setMyPushTriggerOption(ChatEnum.default);
    } else {
      await channel.setMyPushTriggerOption(ChatEnum.off);
    }
  };

  if (!channel) {
    return null;
  }

  return (
    <CommonSafeAreaView>
      <GroupChannelSettingsFragment2
        channel={channel}
        onPressHeaderLeft={() => navigation.goBack()}
        onPressMenuLeaveChannel={() => { }}
        onPressMenuMembers={() => { }}
        onPressMenuModeration={() => { }}
        onPressMenuNotification={() => { }}
        onPressMenuSearchInChannel={() => { }}
      />
    </CommonSafeAreaView>
  );
};

export default GroupChannelSettings;
