import { Fragment, useState } from 'react';
import { GROUP_CHANNEL, GROUP_CHANNEL_LIST } from '@constants/screens';
import {
  createGroupChannelListFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import type { GroupChannel } from '@sendbird/chat/groupChannel';
import { useIIFE } from '@sendbird/uikit-utils';
import { PushTriggerOption } from '@sendbird/chat';
import { goBack, navigate } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import { leaveFromGroup } from '@utils/commonUtils';
import GroupList from './components/GroupList';
import GroupOptionModal from './components/GroupOptionModal';
import { ChatEnum, Color, Fonts, FontSizes, Spacing } from '@constants/common';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { View } from 'react-native';
import { createStyles } from '../styles';
import Header from '@components/Header';
import { DirectChatIcon } from '@assets/images/directChatIcon';
import ToggleSwitch from '@components/ToggleSwitch';
import Text from '@components/Text';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const GroupChannelListFragment = createGroupChannelListFragment({
  Header: () => null,
});

const GroupChannelList = () => {
  const { sdk } = useSendbirdChat();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const [openModal, setOpenModal] = useState(false);
  const [muteStatus, setMuteStatus] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState<
    GroupChannel | undefined
  >();
  const [isMyGroup, setIsMyGroup] = useState(false);
  const userProps = useUserTrackingProps();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const onChangeToggle = async () => {
    if (selectedChannel?.myPushTriggerOption === ChatEnum.off) {
      await selectedChannel.setMyPushTriggerOption(PushTriggerOption.DEFAULT);
      setMuteStatus(true);
    } else {
      await selectedChannel?.setMyPushTriggerOption(PushTriggerOption.OFF);
      setMuteStatus(false);
    }
  };

  const leaveChannel = () => {
    leaveFromGroup(selectedChannel, sdk);
    setOpenModal(false);
    amplitudeTrackEvent(amplitudeEvents.LEAVE_CHANNEL, userProps, {
      screenName: GROUP_CHANNEL_LIST,
      selectedChannel: selectedChannel,
    });
  };

  const onChangeMyGroup = (isEnabled: boolean) => {
    setIsMyGroup(isEnabled);
  };

  return (
    <CommonSafeAreaView>
      <Header goBack={() => goBack()} title={'Buttons.BACK'} />
      <View style={globalStyles.backgroundColorJetBlack}>
        <Text
          content="Labels.chatFeed.groupChats"
          style={[
            globalStyles.headingStyle,
            globalStyles.marginTop16,
            { paddingLeft: Spacing.medium4 },
          ]}
        />
        <View style={styles.toggleContainer}>
          <Text
            content={'Labels.chatFeed.showMyGroups'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
          />
          <ToggleSwitch
            isToggled={isMyGroup}
            onChangeToggle={onChangeMyGroup}
          />
        </View>
      </View>
      <GroupChannelListFragment
        onPressCreateChannel={() => {
          // Navigate to GroupChannelCreate function.
        }}
        onPressChannel={channel => {
          // Navigate to GroupChannel function.
          navigate(GROUP_CHANNEL, { channelUrl: channel?.url });
          amplitudeTrackEvent(amplitudeEvents.CHANNEL_CLICK, userProps, {
            screenName: GROUP_CHANNEL_LIST,
            channelUrl: channel?.url,
          });
        }}
        renderGroupChannelPreview={({ channel }) => {
          const channelName = channel?.name || Labels.chatFeed.UnnamedGroup;
          const lastMessage =
            channel?.lastMessage?.messageType == ChatEnum.file ? Labels.chatFeed.photoChat : channel?.lastMessage?.message || Labels.chatFeed.NoMessages;
          const unreadMessageCount = useIIFE(() =>
            channel.isEphemeral ? 0 : channel?.unreadMessageCount,
          );
          const channelData = channel?.data ? JSON.parse(channel.data) : {};
          const organizerName = channelData?.organiser_name;
          if (channelData.organiser_id !== userData?.uuid && isMyGroup) {
            return null;
          }
          return (
            <Fragment>
              <GroupList
                channel={channel}
                channelName={channelName}
                lastMessage={lastMessage}
                unreadMessageCount={unreadMessageCount}
                organizerName={organizerName}
                pressOnChannel={() => {
                  navigate(GROUP_CHANNEL, { channelUrl: channel?.url });
                  amplitudeTrackEvent(
                    amplitudeEvents.CHANNEL_CLICK,
                    userProps,
                    {
                      screenName: GROUP_CHANNEL_LIST,
                      channelUrl: channel?.url,
                    },
                  );
                }}
                openOptionModal={() => {
                  setMuteStatus(
                    channel?.myPushTriggerOption === ChatEnum.off
                      ? false
                      : true,
                  ),
                    setSelectedChannel(channel),
                    setOpenModal(true);
                }}
              />
            </Fragment>
          );
        }}
        channelListQueryParams={{
          includeEmpty: true,
          includeFrozen: false,
          customTypesFilter: [ChatEnum.group],
        }}
      />
      <GroupOptionModal
        visible={openModal}
        onClose={() => setOpenModal(false)}
        onChangeToggle={onChangeToggle}
        leaveChannel={leaveChannel}
        selectedChannel={selectedChannel}
        muteStatus={muteStatus}
      />
    </CommonSafeAreaView>
  );
};

export default GroupChannelList;
