import React, { useCallback, useEffect, useState } from 'react';
import { View, TouchableOpacity, Image, ScrollView } from 'react-native';
import {
  useSendbirdChat,
  createGroupChannelMembersFragment,
} from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import { goBack, navigate } from '@utils/navUtils';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import MoreIcon from '@assets/images/moreIcon';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import styles from './styles';
import { SendbirdUser } from '@sendbird/uikit-utils';
import Text from '@components/Text';
import { ChatEnum, Color, Timeout, ToastEnumType } from '@constants/common';
import { useBottomSheet } from '@sendbird/uikit-react-native-foundation';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import {
  ADD_MEMBER_CHAT_GROUP,
  GROUP_CHANNEL_MEMBERS,
} from '@constants/screens';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { useTranslation } from 'react-i18next';
import { ShowGlobalToast } from '@utils/toastProvider';
import { ConfirmationAlert } from '@components/ConfirmationAlert';
import SearchBar from '@components/NewSearchBar';
import PlusYellowRoundIcon from '@assets/images/plusYellowRoundIcon';
import _ from 'lodash';
import { useFocusEffect } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const GroupChannelMembers = ({ route: { params } }: any) => {
  const { sdk } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  const { openSheet } = useBottomSheet();
  const userProps = useUserTrackingProps();
  const { t } = useTranslation();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const [selectedUser, setSelectedUser] = useState<SendbirdUser | null>(null);
  const [showConfirmation, setShowConfirmation] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const [filteredUsers, setFilteredUsers] = useState<SendbirdUser[]>([]);
  const [isOrganizer, setIsOrganizer] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      refreshChannelData();
    }, [channel]),
  );

  const refreshChannelData = async () => {
    try {
      await channel?.refresh();
      const filtered = channel?.members.filter((user: SendbirdUser) =>
        user.nickname.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredUsers(filtered);
    } catch (error) {
      console.error('Failed to refresh channel data:', error);
    }
  };

  useEffect(() => {
    const channelData = channel?.data ? JSON.parse(channel.data) : {};
    if (channelData.organiser_id === userData?.uuid) {
      setIsOrganizer(true);
    }
  }, [channel?.members]);

  useEffect(() => {
    const filtered = channel?.members.filter((user: SendbirdUser) =>
      user.nickname.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilteredUsers(filtered);
  }, [searchText, channel?.members]);

  const navigateToBack = () => goBack();
  const navigateToGroupChannelInvite = () => {};

  const debouncedSearch = useCallback(
    _.debounce(text => {
      setSearchText(text);
    }, 600),
    [],
  );

  const GroupChannelMembersFragment = createGroupChannelMembersFragment({
    Header: () => (
      <>
        <Header
          goBack={navigateToBack}
          title={'Buttons.BACK'}
          titleStyle={styles.title}
          disabledHeaderRight={false}
          otherElement={
            <View style={{}}>
              {isOrganizer ? <PlusYellowRoundIcon /> : null}
            </View>
          }
          onPressOtherElement={() =>
            navigate(ADD_MEMBER_CHAT_GROUP, {
              channelUrl: params.channelUrl,
              oldMembers: channel?.members,
            })
          }
        />
        <Text
          content={
            t('Labels.chatFeed.members') + ' (' + channel?.members?.length + ')'
          }
          style={styles.membersText}
        />
        <View style={styles.searchContainer}>
          <SearchBar
            searchText={searchText}
            handleSearch={debouncedSearch}
            placeHolder={'Labels.homeFeed.SearchFriends'}
            autoFocus={true}
            isNumberAccept={true}
            style={styles.searchBox}
            titleStyle={styles.searchTitle}
            isLeftIcon
          />
        </View>
      </>
    ),
    List: () => (
      <ScrollView showsVerticalScrollIndicator={false}>
        {(filteredUsers?.length > 0 ? filteredUsers : channel?.members)?.map(
          user => (
            <React.Fragment key={user.userId}>
              {renderAllUser(user)}
            </React.Fragment>
          ),
        )}
      </ScrollView>
    ),
  });

  const handleUserAction = (
    user: SendbirdUser,
    action: ChatEnum.ban | ChatEnum.mute,
  ) => {
    if (action === ChatEnum.ban) {
      setSelectedUser(user);
      setShowConfirmation(true);
      return;
    }
    muteUser(user);
  };

  const confirmBanUser = async () => {
    if (!selectedUser) {
      return;
    }

    try {
      await channel?.banUser(selectedUser, -1, ChatEnum.ban); // -1 is for permanent ban
    } catch (error) {
      ShowGlobalToast(
        t('Alert.banUserError'),
        ToastEnumType.error,
        Timeout.timeout3Sec,
        ToastEnumType.modal,
      );
    } finally {
      setShowConfirmation(false);
      setSelectedUser(null);
    }
  };

  const muteUser = async (user: SendbirdUser) => {
    try {
      await channel?.muteUser(user, -1, ChatEnum.mute);
    } catch (error) {
      ShowGlobalToast(
        t('Alert.muteUserError'),
        ToastEnumType.error,
        Timeout.timeout3Sec,
        ToastEnumType.modal,
      );
    }
  };

  const onMorePress = (user: SendbirdUser) => {
    openSheet({
      sheetItems: [
        {
          title: Labels.chatFeed.Ban,
          titleColor: Color.red,
          onPress: () => handleUserAction(user, ChatEnum.ban),
        },
        {
          title: Labels.chatFeed.Mute,
          onPress: () => handleUserAction(user, ChatEnum.mute),
        },
      ],
    });

    amplitudeTrackEvent(amplitudeEvents.MORE_CLICK, userProps, {
      screenName: GROUP_CHANNEL_MEMBERS,
    });
  };

  const renderAllUser = (user: SendbirdUser) => {
    const profilePic =
      user?.plainProfileUrl === ''
        ? CHAT_USER_DEFAULT_PIC
        : { uri: user?.plainProfileUrl };

    return (
      <>
        <View style={styles.userItemContainer}>
          <Image source={profilePic} style={styles.avatar} />
          <View style={styles.userInfoContainer}>
            <Text
              content={
                user?.nickname === '' || user?.nickname === ' '
                  ? t('Labels.chatFeed.NoNameWithBrackets')
                  : user?.nickname
              }
              style={styles.username}
            />
          </View>
          {user?.role === ChatEnum.operator && (
            <Text content={t('Labels.chatFeed.Admin')} style={styles.role} />
          )}
          {isOrganizer ? (
            <TouchableOpacity
              onPress={() => onMorePress(user)}
              style={styles.moreOptionsButton}>
              <MoreIcon />
            </TouchableOpacity>
          ) : null}
        </View>
        <View style={styles.borderStyle} />
      </>
    );
  };

  return (
    <CommonSafeAreaView>
      <GroupChannelMembersFragment
        channel={channel}
        onPressHeaderLeft={navigateToBack}
        onPressHeaderRight={navigateToGroupChannelInvite}
      />

      {showConfirmation && (
        <View style={styles.confirmationOverlay}>
          <ConfirmationAlert
            heading={'Alert.banUserHeading'}
            message={'Alert.banUserDesc'}
            cancelText={'Buttons.CANCEL'}
            continueText={'Buttons.BAN'}
            onHandleCancel={() => setShowConfirmation(false)}
            onHandleContinue={confirmBanUser}
          />
        </View>
      )}
    </CommonSafeAreaView>
  );
};

export default GroupChannelMembers;
