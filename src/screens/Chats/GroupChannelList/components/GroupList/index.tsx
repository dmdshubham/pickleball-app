import React from 'react';
import { Image, Pressable, View } from 'react-native';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import styles from './styles';
import ChatMuteIcon from '@assets/images/chatMuteIcon';
import { useLocalization } from '@sendbird/uikit-react-native';
import globalStyles from '@styles/globalStyles';
import { ChatEnum, Spacing } from '@constants/common';
import { GroupListProps } from './type';

const GroupList = ({ channel, unreadMessageCount, channelName, lastMessage, pressOnChannel, openOptionModal }: GroupListProps) => {
    const { STRINGS } = useLocalization();
    return (
        <>
            <Pressable
                delayLongPress={350}
                onLongPress={() => openOptionModal()}
                style={styles.channelContainer}
                onPress={() => pressOnChannel()}
            >
                <Image
                    source={channel?.coverUrl ? { uri: channel?.coverUrl } : CHAT_USER_DEFAULT_PIC}
                    style={styles.channelAvatar}
                />
                <View style={styles.channelInfo}>
                    <View style={styles.spaceBetweenView}>
                        <View style={globalStyles.points}>
                            <Text
                                content={channelName}
                                style={styles.channelName} />
                            {channel?.myPushTriggerOption == ChatEnum.off ?
                                <View style={{ marginLeft: Spacing.medium1 }}>
                                    <ChatMuteIcon />
                                </View>
                                :
                                null
                            }
                        </View>
                        <Text
                            content={STRINGS.GROUP_CHANNEL_LIST.CHANNEL_PREVIEW_TITLE_CAPTION(channel)}
                            style={styles.timetext} />
                    </View>
                    <View style={styles.spaceBetweenView}>
                        <Text
                            content={lastMessage}
                            style={styles.channelLastMessage}
                        />
                        {unreadMessageCount > 0 ? (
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