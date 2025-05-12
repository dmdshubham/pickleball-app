import React, { useCallback, useEffect, useState } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import {
  useSendbirdChat,
  createGroupChannelInviteFragment,
} from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import { goBack } from '@utils/navUtils';
import Header from '@components/Header';
import SearchBar from '@components/NewSearchBar';
import styles from './styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { SendbirdUser } from '@sendbird/uikit-utils';
import { Color, Fonts, FontSizes, Timeout } from '@constants/common';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { channelCreateStyles } from '../GroupChannelCreate/styles';
import { ChatUserListProps } from '../types';
import Text from '@components/Text';
import _ from 'lodash';
import useAddMemberToChatGroup from '@redux/hooks/useAddMemberToChatGroup';

const AddMemberToGroup = ({ route: { params } }: any) => {
  const { sdk } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  const [searchText, setSearchText] = useState<string>('');
  const [invitedUserIds, setInvitedUserIds] = useState<string[]>([]);
  const { addUserToGroup, loading } = useAddMemberToChatGroup();

  const navigateToBack = () => goBack();

  const debouncedSearch = useCallback(
    _.debounce(text => {
      setSearchText(text);
    }, Timeout.timeout600),
    [],
  );

  const GroupChannelInviteFragment = createGroupChannelInviteFragment({
    Header: () => (
      <>
        <Header
          goBack={navigateToBack}
          title={'Buttons.BACK'}
          titleStyle={styles.title}
          disabledHeaderRight={false}
        />
        <Text
          content={'Labels.chatFeed.addMembers'}
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontMedium3}
          color={Color.white}
          style={styles.addMemberStyle}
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
  });

  useEffect(() => {
    if (params.oldMembers?.length) {
      const oldIds = params.oldMembers.map(
        (member: SendbirdUser) => member.userId,
      );
      setInvitedUserIds(oldIds);
    }
  }, [params.oldMembers]);

  const handleInviteMembers = async (userId: string) => {
    const channelData = JSON.parse(channel?.data || '{}');
    addUserToGroup(channelData?.group_id, userId);
    try {
      if (!Array.isArray(userId)) {
        userId = [userId];
      }
      await channel.inviteWithUserIds(userId);
      setInvitedUserIds(prev => [...prev, ...userId]);
    } catch (error) {}
  };

  const ChatUserList = ({ user }: ChatUserListProps) => {
    const profilePic = !user?.plainProfileUrl.includes('https')
      ? CHAT_USER_DEFAULT_PIC
      : { uri: user?.plainProfileUrl };

    return (
      <View style={channelCreateStyles.chatUserBar}>
        <Image source={profilePic} style={styles.userProfileImage} />
        <View style={channelCreateStyles.nameRowContainer}>
          <Text
            content={
              user?.nickname === '' || user?.nickname === ' '
                ? 'Labels.chatFeed.NoNameWithBrackets'
                : user?.nickname
            }
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            color={Color.white}
          />
          <TouchableOpacity
            onPress={() => {
              if (!invitedUserIds.includes(user?.userId)) {
                handleInviteMembers(user?.userId);
              }
            }}
            style={[
              styles.addButton,
              {
                backgroundColor: invitedUserIds.includes(user?.userId)
                  ? Color.black
                  : Color.arcticLime,
              },
            ]}>
            <Text
              content={
                invitedUserIds.includes(user?.userId)
                  ? 'Buttons.ADDED'
                  : 'Buttons.ADD'
              }
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              color={
                invitedUserIds.includes(user?.userId)
                  ? Color.white
                  : Color.black
              }
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const userQueryCreator = () => {
    const query = sdk.createApplicationUserListQuery();
    query.nicknameStartsWithFilter = searchText;
    return query;
  };

  return (
    <CommonSafeAreaView>
      {channel && (
        <GroupChannelInviteFragment
          channel={channel}
          onPressHeaderLeft={navigateToBack}
          renderUser={(user: any) => {
            return <ChatUserList user={user} />;
          }}
          queryCreator={userQueryCreator}
        />
      )}
    </CommonSafeAreaView>
  );
};

export default AddMemberToGroup;
