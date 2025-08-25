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
import { Color, CountInt, Fonts, FontSizes } from '@constants/common';
import { getTimeWithCurrentTimeZone, getUserAddress } from '@utils/commonUtils';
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
}) => {
  const locationString = getUserAddress(location_details);
  const { theme } = useTheme();

  const globalStyles = commonStyles(theme);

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
          content={
            upcoming_game_days?.[0]?.start_time
              ? getTimeWithCurrentTimeZone(upcoming_game_days[0].start_time)
              : null
          }
          numberOfLines={CountInt.count1}
        />
        {location_description || locationString ? (
          <View style={globalStyles.divider} />
        ) : null}
        {location_description && (
          <Text
            numberOfLines={CountInt.count1}
            content={location_description}
            fontSize={FontSizes.fontSmall4}
            fontFamily={Fonts.interRegular}
          />
        )}
        {locationString && (
          <Text
            style={styles.info}
            content={locationString}
            numberOfLines={CountInt.count1}
          />
        )}
      </View>
    </Pressable>
  );
};

export default GameItem;
