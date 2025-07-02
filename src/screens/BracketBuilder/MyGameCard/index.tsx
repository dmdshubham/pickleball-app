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
import { CalendarImg, UsersIcon, VerticalDotsIcon } from '@assets/images';
import AbsoluteOptions from '../components/AbsoluteOptions';
import { GameCardItemProps } from '../types';
import { createStyles2 } from '../styles';
import { GameCardOptionsData } from '../../../data/DummyDataList';
import { useTheme } from '@styles/theme/ThemeProvider';

const GameCard = ({
  gameTitle,
  roundName,
  age = '',
  players = CountInt.count0,
  gameLevel = '',
  date = '',
}: GameCardItemProps) => {
  const [showOptions, setShowOptions] = useState<boolean>(false);
  const { theme } = useTheme();
  const gameCardStyles = createStyles2(theme);

  return (
    <View style={gameCardStyles.gameCard}>
      <View style={gameCardStyles.gameTitleRowContainer}>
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
          <AbsoluteOptions
            onClickMenuItem={() => {}}
            data={GameCardOptionsData}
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
    </View>
  );
};

export default GameCard;
