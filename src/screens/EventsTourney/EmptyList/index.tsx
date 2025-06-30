import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';

interface NoEventsCardProps {
  title?: string;
  message?: string;
  buttonText?: string;
  onPress?: () => void;
}

const NoEventsCard: React.FC<NoEventsCardProps> = ({
  title = Labels.eventsList.noTourneyNearMe,
  message = Labels.eventsList.findEventMsg,
  buttonText = Labels.eventsList.searchTourney,
  onPress = () => {},
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.container}>
      <Text content={title} style={styles.title} />
      <View style={styles.infoContent}>
        <Text content={message} style={styles.message} />
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text content={buttonText} style={styles.buttonText} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NoEventsCard;
