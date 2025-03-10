import React, { useState } from 'react';
import { View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { t } from 'i18next';

import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
} from '@constants/common';
import {
  CalendarImg,
  Location_marker,
  UsersIcon,
  VerticalDotsIcon,
} from '@assets/images';
import { GameCardItemProps } from '../../types';
import { gameCardStyles } from '../../styles';
import {
  GameCardOptionsData,
  GameCardOrganizerOptionsData,
} from '../../../../data/DummyDataList';
import AbsoluteOptions from '../AbsoluteOptions';

const GameCard = ({
  gameTitle,
  roundName,
  age = '',
  players = CountInt.count0,
  gameLevel = '',
  date = '',
  location,
  onPressOptions,
  onPressGame,
  isOrganizer,
}: GameCardItemProps) => {
  const [showOptions, setShowOptions] = useState<boolean>(false);

  return (
    <TouchableOpacity
      activeOpacity={Opacity.opacity5}
      onPress={() => onPressGame()}
      style={[gameCardStyles.gameCard]}>
      <View style={gameCardStyles.gameTitleRowContainer}>
        <Text
          fontSize={rf(FontSizes.fontMedium5)}
          fontFamily={Fonts.workSansMedium}
          content={gameTitle}
          color={Color.white}
          style={gameCardStyles.titleTextStyle}
          numberOfLines={CountInt.count2}
        />
        <TouchableOpacity
          style={gameCardStyles.verticalDotsWrapper}
          onPress={() => setShowOptions(!showOptions)}
          activeOpacity={Opacity.opacity7}>
          <VerticalDotsIcon />
        </TouchableOpacity>
        {showOptions ? (
          <AbsoluteOptions
            onClickMenuItem={item => {
              setShowOptions(false);
              onPressOptions(item);
            }}
            data={
              isOrganizer ? GameCardOrganizerOptionsData : GameCardOptionsData
            }
            isVisible={showOptions}
          />
        ) : null}
      </View>
      <Text
        fontSize={rf(FontSizes.fontMedium3)}
        fontFamily={Fonts.workSansRegular}
        content={roundName}
        color={Color.white}
      />
      <View style={gameCardStyles.dateTextRowWrapper}>
        <CalendarImg
          width={IconSize.large2}
          height={IconSize.large2}
          color={Color.arcticLime}
          style={gameCardStyles.calendarIconStyle}
        />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          color={Color.white}
          content={date}
        />
      </View>
      {location && (
        <View style={gameCardStyles.locationRowWrapper}>
          <Location_marker
            height={IconSize.large4}
            width={IconSize.large4}
            style={gameCardStyles.locationIconStyle}
          />
          <Text
            fontSize={rf(FontSizes.fontMedium3)}
            fontFamily={Fonts.workSansRegular}
            color={Color.white}
            content={location}
            style={gameCardStyles.locationTextWidth}
          />
        </View>
      )}
      <View style={gameCardStyles.ageAndLevelTextWrapper}>
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={'Labels.brackets.age'}
          additionalText={age}
          color={Color.white}
        />
        <View style={gameCardStyles.centerDot} />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={'Labels.brackets.MD'}
          additionalText={gameLevel}
          color={Color.white}
        />
      </View>
      <View style={gameCardStyles.playersRowContainer}>
        <UsersIcon />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={String(players)}
          additionalText={t('Labels.brackets.players')}
          color={Color.white}
          style={gameCardStyles.gameCardPlayersText}
        />
      </View>
    </TouchableOpacity>
  );
};

export default GameCard;
