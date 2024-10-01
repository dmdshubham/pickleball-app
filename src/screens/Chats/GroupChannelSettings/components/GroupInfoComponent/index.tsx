import React from 'react';
import { Image, View } from 'react-native';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { NEWS_DUMMY_IMG } from '@assets/images';
import styles from './styles';

const GroupInfoComponent = ({ channel }: any) => {
    return (
        <View style={styles.infoContainer}>
            <Image
                source={NEWS_DUMMY_IMG}
                style={styles.groupImage}
            />
            <Text
                content={Labels.chatFeed.gameLable}
                style={styles.groupName}
            />
            <Text
                content={channel.memberCount.toString()}
                style={styles.groupDetails}
            />
            <Text
                content={Labels.chatFeed.groupDescription}
                style={styles.groupDescription}
            />
        </View>
    );
};
export default GroupInfoComponent;
