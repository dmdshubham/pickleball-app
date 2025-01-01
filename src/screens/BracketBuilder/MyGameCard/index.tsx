import React, { useState } from 'react';
import { View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { t } from 'i18next';

import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import { Color, CountInt, Fonts, FontSizes, Opacity } from '@constants/common';
import { UsersIcon, VerticalDotsIcon } from '@assets/images';
import { GameCardItemProps } from '../types';
import { bracketBuilderStyles } from '../styles';
import { GameCardOptionsData } from '../../../data/DummyDataList';
import AbsoluteOptions from '../AbsoluteOptions';

const GameCard = ({
  gameTitle,
  roundName,
  age = '',
  players = CountInt.count0,
  gameLevel = '',
}: GameCardItemProps) => {
  const [showOptions, setShowOptions] = useState<boolean>(false);

  return (
    <View style={bracketBuilderStyles.gameCard}>
      <View style={bracketBuilderStyles.gameTitleRowContainer}>
        <Text
          fontSize={rf(FontSizes.fontMedium5)}
          fontFamily={Fonts.workSansMedium}
          content={gameTitle}
          color={Color.white}
        />
        <TouchableOpacity
          onPress={() => setShowOptions(!showOptions)}
          activeOpacity={Opacity.opacity7}>
          <VerticalDotsIcon />
        </TouchableOpacity>
        {showOptions ? (
          <AbsoluteOptions data={GameCardOptionsData} isVisible={showOptions} />
        ) : null}
      </View>
      <Text
        fontSize={rf(FontSizes.fontMedium3)}
        fontFamily={Fonts.workSansRegular}
        content={roundName}
        color={Color.white}
      />
      <View style={bracketBuilderStyles.ageAndLevelTextWrapper}>
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={'Labels.brackets.age'}
          additionalText={age}
          color={Color.white}
        />
        <View style={bracketBuilderStyles.centerDot} />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={'Labels.brackets.MD'}
          additionalText={gameLevel}
          color={Color.white}
        />
      </View>
      <View style={bracketBuilderStyles.playersRowContainer}>
        <UsersIcon />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={String(players)}
          additionalText={t('Labels.brackets.players')}
          color={Color.white}
          style={bracketBuilderStyles.gameCardPlayersText}
        />
      </View>
    </View>
  );
};

export default GameCard;
