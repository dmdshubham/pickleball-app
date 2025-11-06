import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { useIsFocused, useRoute } from '@react-navigation/native';
import {
  useSendbirdChat,
  createGroupChannelFragment,
  GroupChannelInput,
} from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import {
  GROUP_CHANNEL_SETTINGS,
  FILE_VIEWER_SCREEN,
  GROUP_CHANNEL,
  USER_PROFILE_OTHER,
} from '@constants/screens';
import { goBack, navigate, push } from '@utils/navUtils';
import Header from '@components/Header';
import {
  ButtonRole,
  ChatEnum,
  Color,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import { createStyles } from './styles';
import { CHAT_USER_DEFAULT_PIC, InfoCircleFilled } from '@assets/images';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import {
  getChannelName,
  getChannelProfileUrl,
  getPrivetChatUserId,
  rh,
} from '@utils/commonUtils';
import Button from '@components/Button';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { useSendbirdChatInfo } from '@redux/hooks/useSendbirdChatInfo';
import { discoverGroupJoinRequest } from '@redux/reducers/sendbirdChatSlice';
import { BehaviourType, Status } from '@enums/ENUM';
import { isiOS } from '@constants/platform';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const GroupChannel = () => {
  const { params } = useRoute<any>();
  const dispatch = useDispatch<AppDispatch>();
  const { sdk, currentUser } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  const isFocused = useIsFocused();
  const { top } = useSafeAreaInsets();
  const userProps = useUserTrackingProps();
  const { fetchDiscoverGroupList } = useSendbirdChatInfo();
  const [loading, setLoading] = useState<boolean>(false);
  const { theme } = useTheme();
  const chatChannelStyles = createStyles(theme, top);
  const globalStyles = commonStyles(theme);

  useEffect(() => {
    channel?.refresh();
  }, [isFocused]);

  if (!channel) {
    return <View style={chatChannelStyles.container} />;
  }

  const GroupChannelFragment = createGroupChannelFragment({
    Header: () => null,
    Input: ({
      SuggestedMentionList,
      onPressSendFileMessage,
      onPressSendUserMessage,
      onPressUpdateFileMessage,
      onPressUpdateUserMessage,
      inputDisabled,
      shouldRenderInput,
    }) => (
      <>
        {channel?.myMemberState === String(ChatEnum.joined) ? (
          <GroupChannelInput
            SuggestedMentionList={SuggestedMentionList}
            onPressSendFileMessage={onPressSendFileMessage}
            onPressSendUserMessage={onPressSendUserMessage}
            onPressUpdateFileMessage={onPressUpdateFileMessage}
            onPressUpdateUserMessage={onPressUpdateUserMessage}
            inputDisabled={inputDisabled}
            shouldRenderInput={shouldRenderInput}
            keyboardAvoidOffset={
              isiOS ? rh(Spacing.xxxLarge4) : Spacing.xxSmall
            }
          />
        ) : (
          <Button
            loading={loading}
            title={'Buttons.JOIN_GROUP'}
            width={Percentages.percent90}
            onPress={_handleJoinGroup}
            role={ButtonRole.primary}
            color={Color.black}
            style={chatChannelStyles.joinButton}
            showLoadingIndicator
          />
        )}
      </>
    ),
  });

  const _handleJoinGroup = () => {
    setLoading(true);
    dispatch(discoverGroupJoinRequest(params?.groupId))
      .then(res => {
        if (res?.meta?.requestStatus === Status.FULLFILLED) {
          channel.refresh();
          setLoading(false);
          fetchDiscoverGroupList();
        }
      })
      .finally(() => setLoading(false));
  };

  const RightInfoIcon = <InfoCircleFilled color={theme.colors.primary} />;

  const _handPressInfo = () => {
    if (channel?.customType === ChatEnum.PrivateChat) {
      const friendUserId = getPrivetChatUserId(channel, currentUser?.userId);
      push(USER_PROFILE_OTHER, {
        userId: friendUserId,
      });
    } else {
      navigate(GROUP_CHANNEL_SETTINGS, {
        channelUrl: params.channelUrl,
        groupId: params?.groupId,
      });
    }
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
  const channelData = channel?.data ? JSON.parse(channel.data) : {};
  const organizerName = channelData?.organiser_name;
  return (
    <View style={chatChannelStyles.container}>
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
        semiTitle={organizerName}
        activeOpacity={Opacity.opacity6}
        onPressRightText={_handPressInfo}
        containerStyle={globalStyles.backgroundColorChineseBlack}
      />
      <KeyboardAvoidingView
        style={chatChannelStyles.flex1}
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}
        keyboardVerticalOffset={isiOS ? Spacing.xxxxLarge2 : Spacing.xxxLarge4}
      >
        <GroupChannelFragment
          channel={channel}
          onChannelDeleted={() => { }}
          onPressHeaderLeft={goBack}
          onPressHeaderRight={replaceToChannelSettingScreen}
          enableTypingIndicator
          onPressMediaMessage={(fileMessage, deleteMessage) =>
            navigate(FILE_VIEWER_SCREEN, {
              serializedFileMessage: fileMessage.serialize(),
              deleteMessage,
            })
          }
          flatListProps={{
            showsVerticalScrollIndicator: false,
          }}
        />
      </KeyboardAvoidingView>
    </View>
  );
};

export default GroupChannel;
