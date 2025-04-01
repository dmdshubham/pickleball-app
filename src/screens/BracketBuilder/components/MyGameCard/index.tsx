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
  Opacity,
  Spacing,
} from '@constants/common';
import { Location_marker, VerticalDotsIcon } from '@assets/images';
import { GameCardItemProps } from '../../types';
import {
  bracketBuilderStyles,
  gameCardStyles,
  inviteCardStyles,
} from '../../styles';
import {
  GameCardOptionsData,
  GameCardOrganizerOptionsData,
  OrganizerOptionsWithoutGameDay,
} from '../../../../data/DummyDataList';
import AbsoluteOptions from '../AbsoluteOptions';
import RatingRange from '@assets/images/ratingRange';
import AgeRate from '@assets/images/ageRate';
import Players from '@assets/images/players';

const GameCard = ({
  gameTitle,
  formatIcon,
  age = '',
  players = CountInt.count0,
  gameLevel = '',
  date = '',
  location,
  onPressOptions,
  onPressGame,
  isOrganizer,
  isNeverRepeated,
}: GameCardItemProps) => {
  const [showOptions, setShowOptions] = useState<boolean>(false);

  return (
    <TouchableOpacity
      activeOpacity={Opacity.opacity5}
      onPress={() => onPressGame()}
      style={gameCardStyles.gameCardContainer}>
      <View style={[gameCardStyles.inviteGameCard, gameCardStyles.zIndex1]}>
        <View
          style={[
            gameCardStyles.myGamePlayersRowContainer,
            gameCardStyles.zIndex1,
          ]}>
          <Text
            fontSize={rf(FontSizes.fontMedium1)}
            fontFamily={Fonts.workSansMedium}
            color={Color.white}
            numberOfLines={CountInt.count1}
            content={date}
            style={bracketBuilderStyles.width90Percentage}
          />
          {isNeverRepeated && !isOrganizer ? null : (
            <TouchableOpacity
              style={gameCardStyles.verticalDotsWrapper}
              onPress={() => setShowOptions(!showOptions)}
              activeOpacity={Opacity.opacity7}>
              <VerticalDotsIcon />
            </TouchableOpacity>
          )}
          {showOptions ? (
            <AbsoluteOptions
              onClickMenuItem={item => {
                setShowOptions(false);
                onPressOptions(item);
              }}
              data={
                isOrganizer
                  ? isNeverRepeated
                    ? OrganizerOptionsWithoutGameDay
                    : GameCardOrganizerOptionsData
                  : GameCardOptionsData
              }
              isVisible={showOptions}
            />
          ) : null}
        </View>
        {gameLevel && (
          <View
            style={[
              gameCardStyles.ageAndLevelTextWrapper,
              gameCardStyles.marginTopMedium1,
            ]}>
            <RatingRange />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.workSansRegular}
              color={Color.aquaMarine1}
              content={gameLevel}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
        )}
        <View style={gameCardStyles.ageAndLevelTextWrapper}>
          <AgeRate />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            content={age}
            color={Color.aquaMarine1}
            style={{ marginLeft: Spacing.medium1 }}
          />
        </View>
        <View style={gameCardStyles.myGamePlayersRowContainer}>
          <View style={gameCardStyles.rowFlexContainer}>
            <Players />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.interRegular}
              content={String(players)}
              additionalText={t('Labels.brackets.players')}
              color={Color.aquaMarine1}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
          {formatIcon}
        </View>
      </View>
      {location && (
        <View style={inviteCardStyles.cardBottom}>
          <Location_marker
            color={Color.textLight}
            height={Spacing.large3}
            width={Spacing.large3}
          />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            content={location}
            style={{ marginLeft: Spacing.small3 }}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default GameCard;
