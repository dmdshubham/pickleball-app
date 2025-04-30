import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import styles from './styles';
import { EventLeagueCardProps } from './Types';
import Text from '@components/Text';
import { Length } from '@constants/common';
import globalStyles from '@styles/globalStyles';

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
  return (
    <TouchableOpacity style={[globalStyles.cardBorder, styles.card, customStyle]} onPress={onPress}>
      <View style={[styles.imageView, imageViewStyle]}>
        <Image source={{ uri: logo }} style={[styles.logo, logoStyle]} />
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
