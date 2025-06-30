import React, { useState } from 'react';
import { View } from 'react-native';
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
import {
  CalendarWithClock,
  Location_marker,
  VerticalDotsIcon,
} from '@assets/images';
import { GameCardItemProps } from '../../types';
import { createStyles, createStyles2, inviteCardStyless } from '../../styles';
import {
  GameCardOptionsData,
  GameCardOrganizerOptionsData,
  OrganizerOptionsWithoutGameDay,
} from '../../../../data/DummyDataList';
import AbsoluteOptions from '../AbsoluteOptions';
import RatingRange from '@assets/images/ratingRange';
import AgeRate from '@assets/images/ageRate';
import Players from '@assets/images/players';
import { TouchableOpacity } from 'react-native-gesture-handler';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  PickupGameStatusType,
} from '@enums/ENUM';
import PrivetGameIcon from '@assets/images/privetGameIcon';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  organizerName,
  is_Delete_enabled,
  isShowOptions,
  gameStatus,
  isPrivet,
  selectedGameTab,
}: GameCardItemProps) => {
  const { theme } = useTheme();
  const bracketBuilderStyles = createStyles(theme);
  const gameCardStyles = createStyles2(theme);
  const inviteCardStyles = inviteCardStyless(theme);
  const [showOptions, setShowOptions] = useState<boolean>(false);

  const isGameDayCompleted = gameStatus === PickupGameStatusType.GameComplete;
  const isGameDayStarted = gameStatus === PickupGameStatusType.MatchStarted;
  const isGameOptInOrCreated =
    gameStatus === PickupGameStatusType.OptIn ||
    gameStatus === PickupGameStatusType.PoolsCreated;

  const filterOptionsByDelete = (options: any[]) => {
    return options.filter(option => {
      const isDelete = option.value === BracketFormatEnum.DELETE;
      const isEdit = option.value === BracketFormatEnum.EDIT;
      if (isDelete && !is_Delete_enabled) {
        return false;
      }
      if (
        isEdit &&
        (isGameDayCompleted || isGameDayStarted || isGameOptInOrCreated)
      ) {
        return false;
      }
      return true;
    });
  };

  return (
    <TouchableOpacity
      onPress={() => onPressGame()}
      style={gameCardStyles.gameCardContainer}>
      <View style={[gameCardStyles.inviteGameCard, gameCardStyles.zIndex1]}>
        <View
          style={[
            gameCardStyles.myGamePlayersRowContainer,
            gameCardStyles.zIndex1,
          ]}>
          <Text
            fontSize={rf(FontSizes.fontMedium3)}
            fontFamily={Fonts.workSansSemiBold}
            color={theme.colors.textActive}
            numberOfLines={CountInt.count1}
            content={gameTitle}
            style={bracketBuilderStyles.width90Percentage}
          />
          {isShowOptions ||
          selectedGameTab === BracketBuilderEnum.PAST ||
          (isNeverRepeated && !isOrganizer) ? null : (
            <TouchableOpacity
              style={gameCardStyles.verticalDotsWrapper}
              onPress={() => setShowOptions(!showOptions)}
              activeOpacity={Opacity.opacity7}>
              <VerticalDotsIcon color={!theme.dark ? Color.iris : null} />
            </TouchableOpacity>
          )}
          {showOptions ? (
            <AbsoluteOptions
              onClickMenuItem={item => {
                setShowOptions(false);
                onPressOptions(item);
              }}
              data={filterOptionsByDelete(
                isOrganizer
                  ? isNeverRepeated
                    ? OrganizerOptionsWithoutGameDay
                    : GameCardOrganizerOptionsData
                  : GameCardOptionsData,
              )}
              isVisible={showOptions}
            />
          ) : null}
        </View>
        <View
          style={[
            gameCardStyles.ageAndLevelTextWrapper,
            gameCardStyles.marginTopMedium1,
          ]}>
          <CalendarWithClock color={!theme.dark ? Color.black : null} />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            color={theme.colors.textActive}
            numberOfLines={CountInt.count1}
            content={date}
            style={[
              bracketBuilderStyles.width90Percentage,
              { marginLeft: Spacing.medium1 },
            ]}
          />
        </View>
        {gameLevel && (
          <View style={gameCardStyles.ageAndLevelTextWrapper}>
            <RatingRange color={!theme.dark ? Color.black : null} />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.workSansRegular}
              color={theme.colors.textActive}
              content={gameLevel}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
        )}
        <View style={gameCardStyles.myGamePlayersRowContainer}>
          <View style={gameCardStyles.ageAndLevelTextWrapper}>
            <AgeRate color={!theme.dark ? Color.black : null} />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.interRegular}
              content={age}
              color={theme.colors.textActive}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
          {formatIcon}
        </View>
        <View style={gameCardStyles.myGamePlayersRowContainer}>
          <View style={gameCardStyles.rowFlexContainer}>
            <Players color={!theme.dark ? Color.black : Color.white} />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.interRegular}
              content={String(players)}
              additionalText={t('Labels.brackets.players')}
              color={theme.colors.textActive}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
          <Text
            fontSize={rf(FontSizes.fontSize10)}
            fontFamily={Fonts.interRegular}
            content={organizerName}
            color={theme.colors.primary}
            style={{ marginLeft: Spacing.medium1 }}
          />
        </View>
      </View>
      {(location || isPrivet) && (
        <View style={inviteCardStyles.cardBottom}>
          {location && (
            <View style={inviteCardStyles.inviterUserWrapper}>
              <Location_marker
                color={theme.dark ? Color.textLight : Color.black}
                height={Spacing.large3}
                width={Spacing.large3}
              />
              <Text
                fontSize={rf(FontSizes.fontSmall4)}
                fontFamily={Fonts.interRegular}
                content={location?.trim()}
                style={{ marginLeft: Spacing.small3 }}
              />
            </View>
          )}
          {isPrivet ? (
            <View style={inviteCardStyles.leftAuto}>
              <PrivetGameIcon color={!theme.dark ? Color.black : null} />
            </View>
          ) : null}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default GameCard;
