import React from 'react';
import { Image, View } from 'react-native';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import styles from './styles';

interface GroupInfoComponentProps {
  channelName: string | undefined;
  channelCover: string | undefined;
}

const GroupInfoComponent = ({
  channelCover,
  channelName,
}: GroupInfoComponentProps) => {
  return (
    <View style={styles.infoContainer}>
      <Image
        source={channelCover ? { uri: channelCover } : CHAT_USER_DEFAULT_PIC}
        style={styles.groupImage}
      />
      <Text content={channelName ?? ''} style={styles.groupName} />
    </View>
  );
};
export default GroupInfoComponent;
