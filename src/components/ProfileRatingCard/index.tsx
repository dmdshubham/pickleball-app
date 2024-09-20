import React from 'react';
import { Image, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { SavedGameProps } from './types';

// TODO: NEED TO replace image URL and ratings text with API data
const ProfileRatingCard = ({ ratings, profileImage, userName }: SavedGameProps) => {
  return (
    <View style={styles.container}>
      <View style={[styles.circle]}>
        <Image
          source={{
            uri: profileImage ? profileImage : 'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
          }}
          style={styles.image}
        />
          <View style={styles.ratingContainer}>
            <Text content={ratings} style={styles.ratingText} />
          </View>
      </View>
      {userName && 
        <Text content={userName} style={styles.userName} />
      }
    </View>
  );
};

export default ProfileRatingCard;
