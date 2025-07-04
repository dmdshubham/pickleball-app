import { Fragment, useEffect, useState } from 'react';
import {
  createGroupChannelListFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import { PushTriggerOption } from '@sendbird/chat';
import { useIIFE } from '@sendbird/uikit-utils';
import type { GroupChannel } from '@sendbird/chat/groupChannel';
import { goBack, navigate } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import { leaveFromGroup } from '@utils/commonUtils';
import { COURT_CHAT, GROUP_CHANNEL } from '@constants/screens';
import GroupOptionModal from '../GroupChannelList/components/GroupOptionModal';
import GroupList from '../GroupChannelList/components/GroupList';
import {
  ChatEnum,
  Color,
  Fonts,
  FontSizes,
  Length,
  Spacing,
} from '@constants/common';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { SafeAreaView, View } from 'react-native';
import { createStyles } from '../styles';
import Header from '@components/Header';
import { DirectChatIcon } from '@assets/images/directChatIcon';
import Text from '@components/Text';
import ToggleSwitch from '@components/ToggleSwitch';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const GroupChannelListFragment = createGroupChannelListFragment({
  Header: () => null,
});

const CourtChannelList = () => {
  const { sdk } = useSendbirdChat();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [muteStatus, setMuteStatus] = useState<boolean>(false);
  const [selectedChannel, setSelectedChannel] = useState<
    GroupChannel | undefined
  >();
  const [isMyGroup, setIsMyGroup] = useState<boolean>(false);
  const { favCourtData, getFavCourt } = useFavCourtLocation();
  const [favLocationId, setFavLocationIds] = useState<number[]>([]);

  const userProps = useUserTrackingProps();

  useEffect(() => {
    getFavCourt();
  }, []);

  useEffect(() => {
    const locationIds = favCourtData?.data?.locations?.map(
      court => court.location_id,
    );
    setFavLocationIds(locationIds);
  }, [favCourtData]);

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
  };

  const onChangeMyGroup = (isEnabled: boolean) => {
    setIsMyGroup(isEnabled);
  };

  return (
    <SafeAreaView style={styles.safeAreaContianer}>
      <Header
        goBack={() => goBack()}
        title={'Buttons.BACK'}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
      />
      <View style={globalStyles.backgroundColorJetBlack}>
        <Text
          content="Labels.chatFeed.clubsCourtsChats"
          style={[
            globalStyles.headingStyle,
            globalStyles.marginTop16,
            { paddingLeft: Spacing.medium4 },
          ]}
        />
        <View style={styles.toggleContainer}>
          <Text
            content={'Labels.chatFeed.showFavorites'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            color={Color.white}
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
            screenName: COURT_CHAT,
          });
        }}
        renderGroupChannelPreview={({ channel }) => {
          const channelData = channel?.data ? JSON.parse(channel?.data) : {};
          const channelLocationId = channelData?.location_id;
          if (isMyGroup && !favLocationId?.includes(channelLocationId)) {
            return null;
          }

          const channelName = channel?.name || Labels.chatFeed.UnnamedGroup;
          const lastMessage =
            channel?.lastMessage?.message || Labels.chatFeed.NoMessages;
          const unreadMessageCount = useIIFE(() =>
            channel.isEphemeral ? 0 : channel?.unreadMessageCount,
          );
          const organizerName = channelData?.organiser_name;
          return (
            <Fragment>
              <GroupList
                channel={channel}
                channelName={channelName}
                lastMessage={lastMessage}
                organizerName={organizerName}
                unreadMessageCount={unreadMessageCount}
                pressOnChannel={() =>
                  navigate(GROUP_CHANNEL, { channelUrl: channel?.url })
                }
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
          customTypesFilter: [ChatEnum.court],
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
    </SafeAreaView>
  );
};

export default CourtChannelList;
