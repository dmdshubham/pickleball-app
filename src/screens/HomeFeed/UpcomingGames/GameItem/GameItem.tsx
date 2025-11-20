import React from 'react';
import { View, Pressable } from 'react-native';
import {
  DoubleElimination,
  DuprRatingIcon,
  KingOfCourtIcon,
  RoundRobinIcon,
  ScrambleIcon,
  SingleElimination,
  TeamIcon,
} from '@assets/images';
import { styles } from './styles';
import { BracketFormatEnum } from '@enums/ENUM';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  FontStyles,
} from '@constants/common';
import {
  convertUTCtoTimezone,
  getTimeWithCurrentTimeZone,
  getUserAddress,
} from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import {
  BRACKET_PICKUP_PICKLEBALL,
  GAME_DETAILS,
  RECORD_YOUR_GAMES,
} from '@constants/screens';
import Text from '@components/Text';
import { GameItemProps } from '../types';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { useLookupTimezones } from '@screens/HomeFeed/YourProfile/hooks/useLookupTimezones';

export const getGameIcon = (
  gameType: string,
  size?: number,
  color: string = Color.black,
) => {
  switch (gameType) {
    case BracketFormatEnum.SCRAMBLE:
      return <ScrambleIcon size={size ?? null} color={color} />;
    case BracketFormatEnum.ROUND_ROBIN:
      return <RoundRobinIcon size={size ?? null} color={color} />;
    case BracketFormatEnum.KING_OF_THE_COURT:
      return <KingOfCourtIcon size={size ?? null} color={color} />;
    case BracketFormatEnum.DUPR_RATING_SESSION:
      return <DuprRatingIcon size={size ?? null} color={color} />;
    case BracketFormatEnum.TEAM:
      return <TeamIcon size={size ?? null} color={color} />;
    case BracketFormatEnum.SINGLE_ELIMINATION:
      return <SingleElimination size={size ?? null} color={color} />;
    case BracketFormatEnum.DOUBLE_ELIMINATION:
      return <DoubleElimination size={size ?? null} color={color} />;
    default:
      return null;
  }
};

const GameItem: React.FC<GameItemProps> = ({
  name,
  format_id,
  location_description,
  location_details,
  upcoming_game_days,
  uuid,
  is_organizer,
  category_id,
  past_game_days,
  game_format_id,
  timezone_id,
  custom_address,
}) => {
  const locationString = getUserAddress(location_details);
  const { theme } = useTheme();

  const globalStyles = commonStyles(theme);
  const { lookupTimezone } = useLookupTimezones();

  const convertTimezone = (timezoneId: number, time: string) => {
    if (timezoneId == CountInt.count0) {
      const formatTime = getTimeWithCurrentTimeZone(time);
      return formatTime;
    }
    const timezone = Array.isArray(lookupTimezone)
      ? lookupTimezone?.find(tz => tz.id == timezoneId)
      : null;
    if (!timezone) {
      const formatTime = getTimeWithCurrentTimeZone(time);
      return formatTime;
    }
    const formatedTime = convertUTCtoTimezone(timezone, time);
    return formatedTime;
  };

  const onPressGameCard = () => {
    if (category_id === CountInt.count3) {
      // Record game might not code in 3 day schedule
      navigate(RECORD_YOUR_GAMES, {
        recordGameId: uuid,
        recordGameType: format_id === CountInt.count1 ? 'Doubles' : 'Singles',
        isOrganizer: is_organizer,
      });
    } else {
      navigate(BRACKET_PICKUP_PICKLEBALL, {
        screen: GAME_DETAILS,
        params: {
          gameId: uuid,
          isOrganizer: is_organizer,
          gameDayId: upcoming_game_days?.[0]?.uuid
            ? upcoming_game_days?.[0]?.uuid
            : past_game_days?.[0]?.uuid,
          categoryId: category_id,
        },
      });
    }
  };

  return (
    <Pressable onPress={onPressGameCard}>
      <View style={[globalStyles.cardBorder, globalStyles.cardStyle]}>
        <Text
          style={styles.name}
          numberOfLines={CountInt.count1}
          content={name}
        />
        <Text
          style={[styles.info, styles.dateContainer]}
          content={convertTimezone(
            timezone_id,
            upcoming_game_days[0]?.start_time,
          )}
          numberOfLines={CountInt.count1}
        />
        {location_description || locationString || custom_address ? (
          <View style={globalStyles.divider} />
        ) : (
          <View style={styles.devider} />
        )}
        {!locationString && !custom_address ?
          <Text
            numberOfLines={CountInt.count1}
            content={
              location_description
                ? location_description
                : 'Labels.brackets.noLocationEntered'
            }
            fontSize={FontSizes.fontSmall4}
            fontStyle={
              location_description ? FontStyles.normal : FontStyles.italic
            }
            fontFamily={
              location_description ? Fonts.interRegular : Fonts.interItalic
            }
            style={{
              transform: [{ skewX: location_description ? '0deg' : '-10deg' }],
            }}
          /> : null}
        <Text
          style={styles.info}
          content={locationString || custom_address || ''}
          numberOfLines={CountInt.count1}
        />
      </View>
    </Pressable>
  );
};

export default GameItem;
