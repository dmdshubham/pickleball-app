import { useCallback, useState } from 'react';
import { Image, SafeAreaView, View, TouchableOpacity } from 'react-native';
import {
  createGroupChannelCreateFragment,
  GroupChannelType,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import { SendbirdGroupChannel, SendbirdUser } from '@sendbird/uikit-utils';
import Header from '@components/Header';
import { Color, Fonts, FontSizes, Opacity, Spacing } from '@constants/common';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { CHAT_USER_DEFAULT_PIC, CheckCircle } from '@assets/images';
import { GROUP_CHANNEL } from '@constants/screens';
import { goBack, replace } from '@utils/navUtils';
import { alertBox } from '@utils/commonUtils';
import { ChatUserListProps } from '../types';
import { channelCreateStyles } from './styles';
import { Links } from '@constants/links';

const GroupChannelCreateFragment =
  createGroupChannelCreateFragment<SendbirdUser>({
    Header: () => null,
  });

const ChatUserList = ({ user, onToggle, selectedUser }: ChatUserListProps) => {  
  const profilePic =
    !user?.plainProfileUrl.includes('https')
      ? CHAT_USER_DEFAULT_PIC
      : { uri: user?.plainProfileUrl };
  return (
    <TouchableOpacity activeOpacity={Opacity.opacity7} onPress={onToggle}>
      <View style={channelCreateStyles.chatUserBar}>
        <Image
          source={profilePic}
          style={channelCreateStyles.userProfileImage}
        />
        <View style={channelCreateStyles.nameRowContainer}>
          <Text
            content={
              user?.nickname === ''
                ? Labels.chatFeed.NoNameWithBrackets
                : user?.nickname
            }
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            color={Color.white}
          />
          {selectedUser ? (
            <CheckCircle />
          ) : (
            <View style={channelCreateStyles.emptyCircle} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const GroupChannelCreate = ({ route: { params } }: any) => {
  const { sdk } = useSendbirdChat();
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const navigateToBack = useCallback(() => {
    goBack();
  }, [goBack]);

  const replaceToGroupChannelScreen = (channel: SendbirdGroupChannel) => {
    replace(GROUP_CHANNEL, { channelUrl: channel.url });
  };
  const channelTypeFromGroupChannelListScreen =
    params.channelType as GroupChannelType;

  const handleUserSelect = useCallback((userId: string) => {
    setSelectedUsers(prevSelectedUsers =>
      prevSelectedUsers.includes(userId)
        ? prevSelectedUsers.filter(id => id !== userId)
        : [...prevSelectedUsers, userId],
    );
  }, []);

  const createGroupChannel = useCallback(async () => {
    try {
      const channel = await sdk.groupChannel.createChannel({
        invitedUserIds: selectedUsers,
        isDistinct: false,
      });
      replaceToGroupChannelScreen(channel);
    } catch (error) {
      alertBox({
        title: Labels.chatFeed.ErrorCreatingGroup,
        message: error?.toString() ?? '',
      });
    }
  }, [selectedUsers, replaceToGroupChannelScreen]);

  const selectedUsersLength =
    selectedUsers?.length >= Spacing.xSmall1 ? selectedUsers?.length : '';

  return (
    <SafeAreaView style={channelCreateStyles.safeAreaContiner}>
      <Header
        goBack={goBack}
        title={Labels.chatFeed.SelectMembers}
        titleStyle={channelCreateStyles.headerTitle}
        rightTextStyle={channelCreateStyles.headerRightText}
        rightText={Labels.chatFeed.Create + ' ' + `(${selectedUsersLength})`}
        activeOpacity={Opacity.opacity7}
        disabledHeaderRight={selectedUsersLength == Spacing.xxSmall}
        onPressRightText={createGroupChannel}
      />
      <GroupChannelCreateFragment
        renderUser={(user: any) => {
          const isChecked = selectedUsers.includes(user.userId);
          return (
            <ChatUserList
              selectedUser={isChecked}
              onToggle={() => handleUserSelect(user?.userId)}
              user={user}
            />
          );
        }}
        onCreateChannel={replaceToGroupChannelScreen}
        onPressHeaderLeft={navigateToBack}
        channelType={channelTypeFromGroupChannelListScreen}
      />
    </SafeAreaView>
  );
};

export default GroupChannelCreate;
