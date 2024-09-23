import React from 'react';
import { Image, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { SavedGameProps } from './types';
import { DummyUserImage } from '../../data/DummyDataList';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { RadioAlreadySeleted, RadioSelected, RadioUnseleted } from '@assets/images';

// TODO: NEED TO replace image URL and ratings text with API data
const ProfileRatingCard = ({ 
  userDetails,
  showSelector=false, 
  isAlreadySelected=false, 
  isSelected=false, 
  onSelect 
}: SavedGameProps) => {
  const { ratings, profileImage, userName, userId } = userDetails;
  const getSelectionIcon = () => {
    return(
      <TouchableOpacity 
        disabled={isAlreadySelected}
        onPress={onSelect}
      >
        {
          isAlreadySelected ? <RadioAlreadySeleted /> : isSelected ? <RadioSelected /> : <RadioUnseleted />   
        }
      </TouchableOpacity>
    )
  }
  return (
    <View style={styles.container}>
      <View style={styles.container}>
        <View style={[styles.circle]}>
          <Image
            source={{
              uri: profileImage ? profileImage : DummyUserImage,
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
      {showSelector && getSelectionIcon() }
    </View>
  );
};

export default ProfileRatingCard;
