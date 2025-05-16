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
import { BracketFormatEnum, EllipsizeMode } from '@enums/ENUM';
import { CountInt, windowWidth } from '@constants/common';
import {
  getPickupGameFormat,
  getTimeWithCurrentTimeZone,
} from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { GAME_DETAILS } from '@constants/screens';
import { ITEM_WIDTH } from '../../UpcomingGames';
import Text from '@components/Text';

interface GameItemProps {
  name: string;
  date_time_start: string;
  location_description: string;
  city?: string;
  country?: string;
  state?: string;
  gameType: string;
  isLastItem?: boolean;
  format_id: number;
  location_details?: {
    city?: string;
    state_abbreviation?: string;
    country_abbreviation?: string;
  };
  upcoming_game_days?: [];
  uuid?: string;
  is_organizer?: boolean;
  category_id?: number;
  past_game_days?: object;
}

const itemWidth = windowWidth * 0.7;

export const getGameIcon = (gameType: string, size?: Number) => {
  switch (gameType) {
    case BracketFormatEnum.SCRAMBLE:
      return <ScrambleIcon size={size ?? null} />;
    case BracketFormatEnum.ROUND_ROBIN:
      return <RoundRobinIcon size={size ?? null} />;
    case BracketFormatEnum.KING_OF_THE_COURT:
      return <KingOfCourtIcon size={size ?? null} />;
    case BracketFormatEnum.DUPR_RATING_SESSION:
      return <DuprRatingIcon size={size ?? null} />;
    case BracketFormatEnum.TEAM:
      return <TeamIcon size={size ?? null} />;
    case BracketFormatEnum.SINGLE_ELIMINATION:
      return <SingleElimination size={size ?? null} />;
    case BracketFormatEnum.DOUBLE_ELIMINATION:
      return <DoubleElimination size={size ?? null} />;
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
}) => {
  const city = location_details?.city || '';
  const state_abbreviation = location_details?.state_abbreviation || '';
  const country_abbreviation = location_details?.country_abbreviation || '';

  const locationString = [city, state_abbreviation, country_abbreviation]
    .filter(Boolean)
    .join(', ');

  return (
    <Pressable
      onPress={() => {
        navigate(GAME_DETAILS, {
          gameId: uuid,
          isOrganizer: is_organizer,
          gameDayId: upcoming_game_days?.[0]?.uuid
            ? upcoming_game_days?.[0]?.uuid
            : past_game_days?.[0]?.uuid,
          categoryId: category_id,
        });
      }}>
      <View style={[styles.container, { width: ITEM_WIDTH }]}>
        <View style={styles.iconContainer}>
          {getGameIcon(getPickupGameFormat(format_id))}
        </View>

        <View style={styles.content}>
          <Text
            style={styles.name}
            numberOfLines={CountInt.count1}
            ellipsizeMode={EllipsizeMode.TAIL}
            content={name}
          />
          <Text
            style={styles.info}
            content={
              upcoming_game_days?.[0]?.start_time
                ? getTimeWithCurrentTimeZone(upcoming_game_days[0].start_time)
                : null
            }
            numberOfLines={CountInt.count1}
            ellipsizeMode={EllipsizeMode.TAIL}
          />
          {location_description && (
            <Text
              style={styles.info}
              numberOfLines={CountInt.count1}
              ellipsizeMode={EllipsizeMode.TAIL}
              content={location_description}
            />
          )}
          {locationString && (
            <Text
              style={styles.info}
              content={locationString}
              numberOfLines={CountInt.count1}
              ellipsizeMode={EllipsizeMode.TAIL}
            />
          )}
        </View>
      </View>
    </Pressable>
  );
};

export default GameItem;
