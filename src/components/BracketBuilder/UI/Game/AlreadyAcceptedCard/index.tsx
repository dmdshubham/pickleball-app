import { BracketBuilderIcon } from '@assets/images';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import Text from '@components/Text';
import { Color, Dimension, Fonts, FontSizes } from '@constants/common';
import * as screens from '@constants/screens';
import globalStyles from '@styles/globalStyles';
import { navigate } from '@utils/navUtils';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { gameId, ProfileImages } from '../../../../../data/DummyDataList';
import { styles } from './style';
import { BracketFormatEnum } from '@enums/ENUM';

const AlreadyAcceptedCard = () => {
  const showGameInfo = () => {
    navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
      screen: screens.PICKUP_CREATED_GAMES,
      params: {
        gameId: gameId,
        isGameAccepted: true,
        isOrganiser: true,
        format: BracketFormatEnum.SCRAMBLE,
        // format: BracketFormatEnum.KING_OF_THE_COURT, // TODO : format will dynamic once add API
      },
    });
  };

  return (
    <TouchableOpacity onPress={showGameInfo} style={styles.container}>
      <View style={styles.topContainer}>
        <View style={globalStyles.points}>
          <Text
            content={'Labels.gameScreen.tomorrow'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
          />
          <Text
            content={'Labels.gameScreen.gameTime'}
            style={styles.textStyle}
            fontFamily={Fonts.workSansLight}
            fontSize={FontSizes.fontMedium3}
          />
        </View>
        <OverlappingProfileCircles
          images={ProfileImages}
          imageDimension={Dimension.xSmall1}
        />
      </View>
      <View style={[styles.rowView, styles.marginTop]}>
        <View
          style={[{ backgroundColor: Color.arcticLime }, styles.iconContainer]}>
          <BracketBuilderIcon
            height={Dimension.xxSmall1}
            width={Dimension.xxSmall1}
            color={Color.black}
          />
        </View>
        <Text
          content={'Tournament A'} // todo this will came from api, so time been not taking it from local
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium5}
          style={[styles.gameTitleStyle]}
        />
      </View>
      <View style={styles.subContainer}>
        <View style={styles.rowView}>
          <Text
            content={'Pickup Pickleball Round Robin'} // todo this will came from api, so time been not taking it from local
            style={[styles.textStyle, globalStyles.secondaryText]}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default AlreadyAcceptedCard;
