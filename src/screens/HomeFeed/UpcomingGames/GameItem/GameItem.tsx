import React from 'react';
import { View, Text } from 'react-native';
import moment from 'moment-timezone';
import { DoubleElimination, DuprRatingIcon, KingOfCourtIcon, RoundRobinIcon, ScrambleIcon, SingleElimination, TeamIcon } from '@assets/images';
import { styles } from './styles';
import { BracketFormatEnum, EllipsizeMode } from '@enums/ENUM';
import { CountInt, windowWidth } from '@constants/common';
import { formatDateTimeWithPipe, getPickupGameFormat } from '@utils/commonUtils';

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
}

const itemWidth = windowWidth * 0.7;

export const getGameIcon = (gameType: string) => {
  switch (gameType) {
    case BracketFormatEnum.SCRAMBLE:
      return <ScrambleIcon />;
    case BracketFormatEnum.ROUND_ROBIN:
      return <RoundRobinIcon />;
    case BracketFormatEnum.KING_OF_THE_COURT:
      return <KingOfCourtIcon />;
    case BracketFormatEnum.DUPR_RATING_SESSION:
      return <DuprRatingIcon />;
    case BracketFormatEnum.TEAM:
      return <TeamIcon />;
    case BracketFormatEnum.SINGLE_ELIMINATION:
      return <SingleElimination />;
    case BracketFormatEnum.DOUBLE_ELIMINATION:
      return <DoubleElimination />;
    default:
      return null;
  }
};

const GameItem: React.FC<GameItemProps> = ({
  name,
  date_time_start,
  city,
  country,
  state,
  isLastItem,
  format_id,
  location_description,
}) => (
  <View style={[styles.container, { width: itemWidth }]}>
    <View style={styles.iconContainer}>{getGameIcon(getPickupGameFormat(format_id))}</View>

    <View style={styles.content}>
      <Text style={styles.name} numberOfLines={CountInt.count1} ellipsizeMode={EllipsizeMode.TAIL}>{name}</Text>
      <Text style={styles.info}>{formatDateTimeWithPipe(date_time_start)}</Text>
      <Text style={styles.info} numberOfLines={CountInt.count1} ellipsizeMode={EllipsizeMode.TAIL}>{location_description}</Text>
      {(city || country || state) && (
        <Text style={styles.info}>
          {[city, country, state].filter(Boolean).join(', ')}
        </Text>
      )}
    </View>

    <View style={styles.verticalLine} />
  </View>
);

export default GameItem;
