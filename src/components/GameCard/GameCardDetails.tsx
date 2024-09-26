import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Pink_heart, ProfileEdit } from '@assets/images';
import {
  Fonts,
  FontSizes,
} from '@constants/common';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { GameCardProps } from './types';
import globalStyles from '@styles/globalStyles';

const GameCardDetails = ({ item, editGame, canEdit }: GameCardProps) => {

  return (
    <>
      <View style={styles.editContainer}>
        <Text
          content={item.date}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium5}
        />
        {canEdit && <TouchableOpacity 
          style={globalStyles.editPencil}
          onPress={editGame}
        >
          <ProfileEdit />
        </TouchableOpacity>
        }
      </View>
      <Text
        content={item.time}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontMedium3}
        style={styles.dateText}
      />
      <View style={styles.pinkHeartView}>
        <Pink_heart />
        <Text
          content={item.address}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.addressText}
        />
      </View>
      <Text
        content={Labels.homeFeed.Private + item.players}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontSmall2}
        style={styles.addressText}
      />
    </>
  );
};

export default GameCardDetails;
