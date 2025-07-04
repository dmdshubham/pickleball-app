import { useEffect, useState } from 'react';
import {
  createGroupChannelListFragment,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import { PushTriggerOption } from '@sendbird/chat';
import { useIIFE } from '@sendbird/uikit-utils';
import type { GroupChannel } from '@sendbird/chat/groupChannel';
import { goBack, navigate } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import {
  getChannelMetadata,
  getChannelName,
  getChannelProfileUrl,
  leaveFromGroup,
} from '@utils/commonUtils';
import { GROUP_CHANNEL, PRIVATE_CHAT } from '@constants/screens';
import GroupOptionModal from '../GroupChannelList/components/GroupOptionModal';
import GroupList from '../GroupChannelList/components/GroupList';
import { ChatEnum, Color, Fonts, FontSizes, Spacing } from '@constants/common';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { SafeAreaView, View } from 'react-native';
import { createStyles } from '../styles';
import Header from '@components/Header';
import Text from '@components/Text';
import ToggleSwitch from '@components/ToggleSwitch';
import SearchBar from '@components/NewSearchBar';
import useGetMyFriendsName from '@redux/hooks/useGetMyFriendsName';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const GroupChannelListFragment = createGroupChannelListFragment({
  Header: () => null,
});

const PrivateChannelList = () => {
  const { sdk, currentUser } = useSendbirdChat();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [muteStatus, setMuteStatus] = useState<boolean>(false);
  const [selectedChannel, setSelectedChannel] = useState<
    GroupChannel | undefined
  >();
  const [isMyFriend, setIsMyFriend] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const userProps = useUserTrackingProps();
  const { friendsData, getMyFriendsName } = useGetMyFriendsName();

  useEffect(() => {
    getMyFriendsName();
  }, []);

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
      screenName: PRIVATE_CHAT,
    });
  };

  const showOnlyFriend = (isEnabled: boolean) => {
    setIsMyFriend(isEnabled);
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
          content="Labels.chatFeed.directChats"
          style={[
            globalStyles.headingStyle,
            globalStyles.marginTop16,
            { paddingLeft: Spacing.medium4 },
          ]}
        />

        <View style={styles.searchContainer}>
          <SearchBar
            searchText={searchText}
            handleSearch={val => setSearchText(val)}
            placeHolder={'Labels.contacts.searchByFriends'}
            autoFocus={true}
            isNumberAccept={true}
            style={styles.searchBox}
            titleStyle={styles.searchTitle}
            isLeftIcon
          />
        </View>
      </View>
      <View style={[styles.toggleContainer, styles.paddingTop]}>
        <Text
          content={'Labels.chatFeed.showOnlyFriends'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          color={Color.white}
        />
        <ToggleSwitch isToggled={isMyFriend} onChangeToggle={showOnlyFriend} />
      </View>
      <GroupChannelListFragment
        key={searchText}
        onPressCreateChannel={() => {
          // Navigate to GroupChannelCreate function.
        }}
        onPressChannel={channel => {
          // Navigate to GroupChannel function.
          navigate(GROUP_CHANNEL, { channelUrl: channel?.url });
          amplitudeTrackEvent(amplitudeEvents.CHANNEL_CLICK, userProps, {
            screenName: PRIVATE_CHAT,
          });
        }}
        renderGroupChannelPreview={({ channel }) => {
          const channelMembers = channel?.members || [];
          const isFriendChannel = channelMembers.some(member =>
            friendsData?.some(friend => friend.uuid === member.userId),
          );
          if (!isFriendChannel && isMyFriend) {
            return null;
          }
          const privateChannelName = getChannelName(
            channel,
            currentUser?.userId,
          );
          const privateChannelMetaData = getChannelMetadata(
            channel,
            currentUser?.userId,
          );
          const privateChannelCover = getChannelProfileUrl(
            channel,
            currentUser?.userId,
          );
          const lastMessage =
            channel?.lastMessage?.message || Labels.chatFeed.NoMessages;
          const unreadMessageCount = useIIFE(() =>
            channel.isEphemeral ? 0 : channel?.unreadMessageCount,
          );
          return (
            <>
              <GroupList
                channel={channel}
                isPrivet={channel?._name == ChatEnum.PrivateChat}
                channelName={privateChannelName}
                address={
                  privateChannelMetaData?.country &&
                  privateChannelMetaData?.city +
                    ' ' +
                    privateChannelMetaData?.state +
                    ', ' +
                    privateChannelMetaData?.country
                }
                channelCoverUrl={privateChannelCover}
                lastMessage={lastMessage}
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
            </>
          );
        }}
        channelListQueryParams={{
          includeEmpty: true,
          includeFrozen: false,
          customTypesFilter: [ChatEnum.PrivateChat],
          nicknameContainsFilter: searchText,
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

export default PrivateChannelList;
