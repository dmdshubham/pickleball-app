import React from 'react';
import { Image, Pressable, View } from 'react-native';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import ChatMuteIcon from '@assets/images/chatMuteIcon';
import { useLocalization } from '@sendbird/uikit-react-native';
import globalStyles from '@styles/globalStyles';
import {
  ChatEnum,
  CountInt,
  DateFormat,
  Length,
  Spacing,
} from '@constants/common';
import { GroupListProps } from './type';
import { t } from 'i18next';
import moment from 'moment';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';

const GroupList = ({
  channel,
  unreadMessageCount,
  channelName,
  lastMessage,
  pressOnChannel,
  openOptionModal,
  channelCoverUrl,
  isPrivet,
  organizerName,
  address,
}: GroupListProps) => {
  const { STRINGS } = useLocalization();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  let imageUrl =
    channel?.customType === ChatEnum.PrivateChat
      ? channelCoverUrl
      : channel?.coverUrl;

  const channelUrl = imageUrl?.includes('https')
    ? { uri: imageUrl }
    : CHAT_USER_DEFAULT_PIC;

  return (
    <>
      <Pressable
        delayLongPress={350}
        // Temporary comment long press option
        // onLongPress={() => openOptionModal()}
        style={styles.channelContainer}
        onPress={() => pressOnChannel()}>
        <Image source={channelUrl} style={styles.channelAvatar} />
        <View style={styles.channelInfo}>
          <View style={styles.spaceBetweenView}>
            <View style={globalStyles.points}>
              <Text content={channelName} style={styles.channelName} />
              {channel?.myPushTriggerOption === ChatEnum.off ? (
                <View style={{ marginLeft: Spacing.medium1 }}>
                  <ChatMuteIcon />
                </View>
              ) : null}
            </View>
            {/* Temporary commented */}
            {/* <Text
              content={STRINGS.GROUP_CHANNEL_LIST.CHANNEL_PREVIEW_TITLE_CAPTION(
                channel,
              )}
              style={styles.timeText}
            /> */}
            <Text
              content={
                channel?.lastMessage?.createdAt
                  ? moment(channel.lastMessage.createdAt).format(
                      DateFormat.MMM_DD_YYYY,
                    )
                  : ''
              }
              style={styles.timeText}
            />
          </View>
          {!isPrivet && organizerName && (
            <Text content={organizerName} style={styles.organizerText} />
          )}
          {!isPrivet && (
            <Text
              content={
                channel?.members?.length -
                CountInt.count1 +
                ' ' +
                t('Labels.gameScreen.players')
              }
              style={styles.membersText}
            />
          )}
          {isPrivet && address && (
            <Text content={address} style={styles.membersText} />
          )}
          <View style={styles.spaceBetweenView}>
            <Text content={lastMessage} style={styles.channelLastMessage} />
            {unreadMessageCount > Length.length0 ? (
              <View style={styles.unreadBadge}>
                <Text
                  content={unreadMessageCount.toString()}
                  style={styles.unreadText}
                />
              </View>
            ) : null}
          </View>
        </View>
      </Pressable>
      <View style={styles.borderStyle} />
    </>
  );
};
export default GroupList;
