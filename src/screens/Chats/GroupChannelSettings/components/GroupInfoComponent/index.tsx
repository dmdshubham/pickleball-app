import React from 'react';
import { Image, View } from 'react-native';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

interface GroupInfoComponentProps {
  channelName: string | undefined;
  channelCover: string | undefined;
  organizerName: string | undefined;
}

const GroupInfoComponent = ({
  channelCover,
  channelName,
  organizerName,
}: GroupInfoComponentProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.infoContainer}>
      <Image
        source={channelCover ? { uri: channelCover } : CHAT_USER_DEFAULT_PIC}
        style={styles.groupImage}
      />
      <Text content={channelName ?? ''} style={styles.groupName} />
      <Text content={organizerName ?? ''} style={styles.organizerName} />
    </View>
  );
};
export default GroupInfoComponent;
