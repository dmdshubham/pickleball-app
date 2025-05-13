import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import styles from './styles';
import { EventTourneyCardProps } from './Types';
import Text from '@components/Text';
import { Length, ResizeMode } from '@constants/common';
import globalStyles from '@styles/globalStyles';

const EventTourneyCard: React.FC<EventTourneyCardProps> = ({
  logo,
  title,
  location,
  startDate,
  endDate,
  imageViewStyle = {},
  logoStyle = {},
  onPress = () => {},
  customStyle = {},
}) => {
  return (
    <TouchableOpacity
      style={[globalStyles.cardBorder, styles.card, customStyle]}
      onPress={onPress}>
      <View style={[styles.imageView, imageViewStyle]}>
        <Image
          source={{ uri: logo }}
          style={[styles.logo, logoStyle]}
          resizeMode={ResizeMode.contain}
        />
      </View>
      <View style={styles.containerView}>
        <Text
          content={title ?? ''}
          style={styles.name}
          numberOfLines={Length.length2}
        />
        <View style={styles.infoContainer}>
          {location ? (
            <View style={styles.infoItem}>
              <Text
                content={location ?? ''}
                style={styles.infoText}
                numberOfLines={Length.length1}
              />
            </View>
          ) : null}
          <View style={styles.infoItem}>
            <Text
              content={`${startDate} - ${endDate}`}
              style={styles.infoText}
              numberOfLines={Length.length1}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default EventTourneyCard;
