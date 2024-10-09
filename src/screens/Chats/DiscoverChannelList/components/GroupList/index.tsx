import React from 'react';
import { Image, View, TouchableOpacity } from 'react-native';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import styles from './styles';
import globalStyles from '@styles/globalStyles';
import { GroupListProps } from './type';
import { Labels } from '@constants/labels';
import HotFavourite from '@assets/images/hotFavourite';

const GroupList = ({ channel, channelName, pressOnChannel }: GroupListProps) => {

    return (
        <>
            <View style={styles.channelContainer}>
                <View>
                    <Image
                        source={channel?.coverUrl ? { uri: channel?.coverUrl } : CHAT_USER_DEFAULT_PIC}
                        style={styles.channelAvatar}
                    />
                    <View style={styles.hotGroupIcon}>
                        <HotFavourite />
                    </View>
                </View>
                <View style={styles.channelInfo}>
                    <View style={styles.spaceBetweenView}>
                        <View style={globalStyles.points}>
                            <Text
                                content={channelName}
                                style={styles.channelName} />
                        </View>
                    </View>
                    <View style={styles.spaceBetweenView}>
                        <Text
                            content={channel?.memberCount + " " + Labels.chatFeed.members}
                            style={styles.membersCount}
                        />
                    </View>
                </View>
                <TouchableOpacity
                    onPress={() => pressOnChannel()}
                    style={styles.viewBox}>
                    <Text
                        content={Labels.homeFeed.View}
                        style={styles.viewText}
                    />
                </TouchableOpacity>
            </View>
            <View style={styles.borderStyle} />
        </>
    );
};
export default GroupList;