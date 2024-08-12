import React from 'react';
import { Image, View } from 'react-native';
import { styles } from './styles';
import { Trophy } from '@assets/images';
import Text from '@components/Text';
import { IconSize } from '@constants/common';
import { SavedGameProps } from '../types';

// TODO: NEED TO replace image URL and ratings text with API data

const CircleProfile = ({ resultType, circleStyle, showRating }: SavedGameProps) => {
  return (
    <View style={styles.container}>
      <View style={[styles.circle, circleStyle]}>
        <Image
          source={{
            uri: 'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
          }}
          style={styles.image}
        />
        {resultType === 'winner' ? (
          <View style={styles.icon}>
            <Trophy width={IconSize.large1} height={IconSize.large1} />
          </View>
        ) : (
          <></>
        )}
        {showRating ? 
          <View style={styles.ratingContainer}>
            <Text content="3.5" style={styles.ratingText} />
          </View>
          :
          null}
      </View>
    </View>
  );
};

export default CircleProfile;
