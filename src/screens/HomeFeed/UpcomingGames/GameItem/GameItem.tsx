import React from 'react';
import { View, Text } from 'react-native';
import { DoubleElimination, DuprRatingIcon, KingOfCourtIcon, RoundRobinIcon, ScrambleIcon, SingleElimination, TeamIcon } from '@assets/images';
import {styles} from './styles';
import { BracketFormatEnum } from '@enums/ENUM';
import { windowWidth } from '@constants/common';

interface GameItemProps {
  name: string;
  date: string;
  time: string;
  location: string;
  city?: string;
  country?: string;
  state?: string;
  gameType: string;
  isLastItem?: boolean;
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
  date,
  time,
  location,
  city,
  country,
  state,
  gameType,
  isLastItem,
}) => (
  <View style={[styles.container, { width: itemWidth }]}>
    <View style={styles.iconContainer}>{getGameIcon(gameType)}</View>

    <View style={styles.content}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.info}>{`${date} | ${time}`}</Text>
      <Text style={styles.info}>{location}</Text>
      {(city || country || state) && (
        <Text style={styles.info}>
          {[city, country, state].filter(Boolean).join(', ')}
        </Text>
      )}
    </View>

    {!isLastItem && <View style={styles.verticalLine} />}
  </View>
);

export default GameItem;
