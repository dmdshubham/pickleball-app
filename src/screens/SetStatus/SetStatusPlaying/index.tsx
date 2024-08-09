import { useState } from 'react';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import GameTimer from '../GameTimer';
import { FavouriteSelected, ProfileEdit, GreyLoc } from '@assets/images';

const SetStatusPlaying = () => {

  const [isCourtAvailable, setIsCourtAvailable] = useState(false);
  const [isLocationAvailable, setIsLocationAvailable] = useState(false);

  const LocationView = () => {
    return (
      <View style={styles.locContainer}>
        {isCourtAvailable ?
          <FavouriteSelected />
          :
          <GreyLoc />
        }
        <Text
          content={isCourtAvailable ?
            'Santa Barbara Municipal Tennis & Pickleball Courts'
            : isLocationAvailable
              ? Labels.setStatus.No_Court_Found
              : Labels.setStatus.No_Location_Data
          }
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium3}
          style={styles.courtTxt}
        />
        <TouchableOpacity style={styles.edit}>
          <ProfileEdit />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ScrollView>
      <GameTimer />
      <Text
        content={Labels.setStatus.Location}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        style={styles.locTxt}
      />
      <Text
        content={Labels.setStatus.Based_On_Location}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontSmall2}
      />
      <LocationView />
    </ScrollView>
  );
};

export default SetStatusPlaying;
