import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { SinglesBat, DoublesBat, PracticeNet } from '@assets/images';
import {
  Color,
  Fonts,
  FontSizes,
  GameType,
} from '@constants/common';
import Text from '@components/Text';
import { GameCardProps } from './types';
import { getGameBgColor } from '@utils/commonUtils';

const GameCardHeader = ({ item }: GameCardProps) => {

  // returns the icon for game card header with respect to gameType 
  const getGameIcon = (gameType: string) => {
    switch (gameType) {
      case GameType.singles:
        return <SinglesBat />
      case GameType.doubles:
        return <DoublesBat />
      case GameType.practice:
        return <PracticeNet />
      case GameType.drills:
        return <SinglesBat />
      default:
        return <SinglesBat />
    }
  }

  const getGameTitleColor = (gameType: string) => {
    if (gameType === GameType.doubles) return Color.white;
    return Color.black
  }

  return (
    <View style={[styles.cardHeaderView, {
      backgroundColor: getGameBgColor(item.type)
    }]}>
      <View style={styles.gameTypeView}>
        <Text
          content={item.type}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          color={getGameTitleColor(item.type)}
        />
        <Text
          content={item.levelRange}
          fontFamily={Fonts.workSansLight}
          fontSize={FontSizes.fontLarge2}
          color={getGameTitleColor(item.type)}
          style={styles.level}
        />
      </View>
      <View style={styles.singlesBatImg}>
        {getGameIcon(item.type)}
      </View>
    </View>
  );
};

export default GameCardHeader;
