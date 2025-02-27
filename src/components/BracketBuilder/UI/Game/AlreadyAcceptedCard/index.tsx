import { BracketBuilderIcon } from '@assets/images';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import Text from '@components/Text';
import { Color, Dimension, Fonts, FontSizes } from '@constants/common';
import * as screens from '@constants/screens';
import globalStyles from '@styles/globalStyles';
import { navigate } from '@utils/navUtils';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ProfileImages } from '../../../../../data/DummyDataList';
import { styles } from './style';
import {
  getPickupGameFormat,
  getTimeInAmPmFormat,
  isTodayOrTomorrow,
} from '@utils/commonUtils';
import { t } from 'i18next';

const AlreadyAcceptedCard = ({ gameData }) => {
  const showGameInfo = () => {
    navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
      screen: screens.PICKUP_CREATED_GAMES,
      params: {
        gameId: gameData?.uuid,
        isGameAccepted: true,
        isOrganiser: !!gameData?.is_organizer,
        gameFormatId: gameData.game_format_id,
        gameDayId: gameData?.upcoming_game_days?.[0]?.uuid
          ? gameData?.upcoming_game_days?.[0]?.uuid
          : gameData?.past_game_days?.[0]?.uuid,
      },
    });
  };

  return (
    <TouchableOpacity onPress={showGameInfo} style={styles.container}>
      <View style={styles.topContainer}>
        <View style={globalStyles.points}>
          <Text
            content={isTodayOrTomorrow(
              gameData?.upcoming_game_days?.[0]?.start_time
                ? gameData?.upcoming_game_days?.[0]?.start_time
                : gameData?.past_game_days?.[0]?.start_time,
            )}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
          />
          <Text
            content={
              t('Labels.brackets.at') +
              ' ' +
              getTimeInAmPmFormat(gameData?.date_time_start)
            }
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
          content={gameData?.name}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium5}
          style={[styles.gameTitleStyle]}
        />
      </View>
      <View style={styles.subContainer}>
        <View style={styles.rowView}>
          <Text
            content={`Pickup Pickleball • ${getPickupGameFormat(gameData.game_format_id)}`}
            style={[styles.textStyle, globalStyles.secondaryText]}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default AlreadyAcceptedCard;
