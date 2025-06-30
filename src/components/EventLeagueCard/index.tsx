import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import { EventLeagueCardProps } from './Types';
import Text from '@components/Text';
import { Length } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';

const EventLeagueCard: React.FC<EventLeagueCardProps> = ({
  logo,
  title,
  address1,
  address2,
  startDate,
  endDate,
  imageViewStyle = {},
  logoStyle = {},
  onPress = () => {},
  customStyle = {},
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const EventTourneyStyles = createStylesEvent(theme);

  return (
    <TouchableOpacity
      style={[
        globalStyles.cardBorder,
        styles.card,
        EventTourneyStyles.listItemStyle,
        customStyle,
      ]}
      onPress={onPress}>
      <View
        style={[
          styles.imageView,
          EventTourneyStyles.imageViewStyle,
          imageViewStyle,
        ]}>
        <Image
          source={{ uri: logo }}
          style={[styles.logo, EventTourneyStyles.itemBannerStyle, logoStyle]}
        />
      </View>
      <View style={styles.containerView}>
        <Text
          content={`${startDate} - ${endDate}`}
          style={styles.infoText}
          numberOfLines={Length.length1}
        />
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Text
              content={title ?? ''}
              style={styles.name}
              numberOfLines={Length.length2}
            />
          </View>
          <View style={styles.infoItem}>
            <Text
              content={address1 ?? ''}
              style={styles.infoText}
              numberOfLines={Length.length1}
            />
          </View>
          <View style={styles.infoItem}>
            <Text
              content={address2 ?? ''}
              style={styles.infoText}
              numberOfLines={Length.length1}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default EventLeagueCard;
