import React, { useState } from 'react';
import { View } from 'react-native';
import { t } from 'i18next';
import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import {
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
import { bracketBuilderStyles } from '../../styles';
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
import { createGameCardStyles } from './styles';
import { useIconOptions } from './useIconOptions';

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
  const styles = createGameCardStyles(theme);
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

  const iconOptions = useIconOptions({ isOrganizer, isNeverRepeated });

  return (
    <TouchableOpacity
      activeOpacity={Opacity.opacity8}
      onPress={() => onPressGame()}
      style={styles.gameCardContainer}>
      <View style={[styles.inviteGameCard, styles.zIndex1]}>
        <View style={[styles.myGamePlayersRowContainer, styles.zIndex1]}>
          <Text
            fontSize={FontSizes.fontMedium3}
            fontFamily={Fonts.workSansSemiBold}
            numberOfLines={CountInt.count1}
            content={gameTitle}
            style={bracketBuilderStyles.width90Percentage}
          />
          {isShowOptions ||
          selectedGameTab === BracketBuilderEnum.PAST ||
          (isNeverRepeated && !isOrganizer) ? null : (
            <TouchableOpacity
              style={styles.verticalDotsWrapper}
              onPress={() => setShowOptions(!showOptions)}
              activeOpacity={Opacity.opacity7}>
              <VerticalDotsIcon pathFill={theme.colors.VerticalDotsIconColor} />
            </TouchableOpacity>
          )}
          {showOptions ? (
            <AbsoluteOptions
              onClickMenuItem={item => {
                setShowOptions(false);
                onPressOptions(item);
              }}
              data={filterOptionsByDelete(iconOptions)}
              isVisible={showOptions}
            />
          ) : null}
        </View>
        <View style={[styles.ageAndLevelTextWrapper, styles.marginTopMedium1]}>
          <CalendarWithClock pathFill={theme.colors.iconColor} />
          <Text
            fontSize={rf(FontSizes.fontSmall4)}
            fontFamily={Fonts.interRegular}
            numberOfLines={CountInt.count1}
            content={date}
            style={[
              bracketBuilderStyles.width90Percentage,
              { marginLeft: Spacing.medium1 },
            ]}
          />
        </View>
        {gameLevel && (
          <View style={styles.ageAndLevelTextWrapper}>
            <RatingRange color={theme.colors.iconColor} />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.workSansRegular}
              content={gameLevel}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
        )}
        <View style={styles.myGamePlayersRowContainer}>
          <View style={styles.ageAndLevelTextWrapper}>
            <AgeRate color={theme.colors.iconColor} />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.interRegular}
              content={age}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
          {formatIcon}
        </View>
        <View style={styles.myGamePlayersRowContainer}>
          <View style={styles.rowFlexContainer}>
            <Players color={theme.colors.iconColor} />
            <Text
              fontSize={rf(FontSizes.fontSmall4)}
              fontFamily={Fonts.interRegular}
              content={String(players)}
              additionalText={t('Labels.brackets.players')}
              style={{ marginLeft: Spacing.medium1 }}
            />
          </View>
          <Text
            fontSize={FontSizes.fontSmall4}
            fontFamily={Fonts.interRegular}
            content={organizerName}
            color={theme.colors.primary}
            style={{ marginLeft: Spacing.medium1 }}
          />
        </View>
      </View>
      {(location || isPrivet) && (
        <View style={styles.cardBottom}>
          {location && (
            <View style={styles.inviterUserWrapper}>
              <Location_marker
                color={theme.colors.locationIconColor}
                height={Spacing.large3}
                width={Spacing.large3}
              />
              <Text
                fontSize={FontSizes.fontSmall4}
                fontFamily={Fonts.interRegular}
                content={location?.trim()}
                style={{ marginLeft: Spacing.small3 }}
              />
            </View>
          )}
          {isPrivet ? (
            <View style={styles.leftAuto}>
              <PrivetGameIcon pathFill={theme.colors.locationIconColor} />
            </View>
          ) : null}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default GameCard;
