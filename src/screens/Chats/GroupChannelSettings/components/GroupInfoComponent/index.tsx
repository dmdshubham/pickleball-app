import React from 'react';
import { Image, View } from 'react-native';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import styles from './styles';

const GroupInfoComponent = ({ channel }: any) => {
    return (
        <View style={styles.infoContainer}>
            <Image
                source={channel?.coverUrl ? { uri: channel?.coverUrl } : CHAT_USER_DEFAULT_PIC}
                style={styles.groupImage}
            />
            <Text
                content={channel?.name}
                style={styles.groupName}
            />
            <Text
                content={channel.memberCount.toString()}
                style={styles.groupDetails}
            />
        </View>
    );
};
export default GroupInfoComponent;
