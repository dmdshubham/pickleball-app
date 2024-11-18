import { useCallback, useState } from 'react';
import { Image, SafeAreaView, View, TouchableOpacity } from 'react-native';
import {
  createGroupChannelCreateFragment,
  GroupChannelType,
  useSendbirdChat,
} from '@sendbird/uikit-react-native';
import {
  SendbirdGroupChannel,
  SendbirdGroupChannelCreateParams,
  SendbirdUser,
} from '@sendbird/uikit-utils';
import { useTranslation } from 'react-i18next';
import Header from '@components/Header';
import {
  ChatEnum,
  Color,
  Fonts,
  FontSizes,
  Opacity,
  Spacing,
} from '@constants/common';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC, CheckCircle } from '@assets/images';
import { GROUP_CHANNEL, GROUP_CHANNEL_CREATE } from '@constants/screens';
import { goBack, replace } from '@utils/navUtils';
import { alertBox } from '@utils/commonUtils';
import { ChatUserListProps } from '../types';
import { channelCreateStyles } from './styles';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const GroupChannelCreateFragment =
  createGroupChannelCreateFragment<SendbirdUser>({
    Header: () => null,
  });

const ChatUserList = ({ user, onToggle, selectedUser }: ChatUserListProps) => {
  const profilePic = !user?.plainProfileUrl.includes('https')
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
              user?.nickname === '' || user?.nickname === ' '
                ? 'Labels.chatFeed.NoNameWithBrackets'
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
  const { sdk, currentUser } = useSendbirdChat();
  const { t } = useTranslation();
  const [selectedUsersIds, setSelectedUsersIds] = useState<string[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<SendbirdUser[]>([]);
  const userProps = useUserTrackingProps();

  const navigateToBack = useCallback(() => {
    goBack();
  }, [goBack]);

  const replaceToGroupChannelScreen = (channel: SendbirdGroupChannel) => {
    replace(GROUP_CHANNEL, { channelUrl: channel.url });
  };
  const channelTypeFromGroupChannelListScreen =
    params.channelType as GroupChannelType;

  const handleUserSelect = useCallback((user: SendbirdUser) => {
    setSelectedUsersIds(prevSelectedUsers =>
      prevSelectedUsers.includes(user?.userId)
        ? prevSelectedUsers.filter(id => id !== user?.userId)
        : [...prevSelectedUsers, user?.userId],
    );
    setSelectedUsers(prevSelectedUsers =>
      prevSelectedUsers.some(
        selectedUser => selectedUser?.userId === user?.userId,
      )
        ? prevSelectedUsers.filter(
            selectedUser => selectedUser?.userId !== user?.userId,
          )
        : [...prevSelectedUsers, user],
    );
  }, []);

  const createGroupChannel = useCallback(async () => {
    try {
      if (selectedUsers?.length === 1 && currentUser?.userId) {
        const params: SendbirdGroupChannelCreateParams = {
          invitedUserIds: [currentUser?.userId, ...selectedUsersIds],
          name: selectedUsers[0]?.nickname,
          coverUrl: selectedUsers[0]?.plainProfileUrl,
          isDistinct: true,
          isDiscoverable: false,
          isPublic: false,
          isStrict: true,
          operatorUserIds:[...selectedUsersIds],
          customType: ChatEnum.PrivateChat,
        };
        const channel = await sdk.groupChannel.createChannel(params);
        replaceToGroupChannelScreen(channel);
        amplitudeTrackEvent(amplitudeEvents.PRIVATE_GROUP, userProps, {
          screenName: GROUP_CHANNEL_CREATE,
          channel:channel
        });
      } else {
        const channel = await sdk.groupChannel.createChannel({
          invitedUserIds: selectedUsersIds,
          isDistinct: false,
          customType: ChatEnum.group,
        });
        replaceToGroupChannelScreen(channel);
        amplitudeTrackEvent(amplitudeEvents.CREATE_CHAT_GROUP, userProps, {
          screenName: GROUP_CHANNEL_CREATE,
          channel:channel
        });
      }
    } catch (error) {
      alertBox({
        title: t('Labels.chatFeed.ErrorCreatingGroup'),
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
        title={'Labels.chatFeed.SelectMembers'}
        titleStyle={channelCreateStyles.headerTitle}
        rightTextStyle={channelCreateStyles.headerRightText}
        rightText={
          `${t('Labels.chatFeed.Create')}` + ' ' + `(${selectedUsersLength})`
        }
        activeOpacity={Opacity.opacity7}
        disabledHeaderRight={selectedUsersLength == Spacing.xxSmall}
        onPressRightText={createGroupChannel}
      />
      <GroupChannelCreateFragment
        renderUser={(user: any) => {
          const isChecked = selectedUsersIds.includes(user.userId);
          return (
            <ChatUserList
              selectedUser={isChecked}
              onToggle={() => handleUserSelect(user)}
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
