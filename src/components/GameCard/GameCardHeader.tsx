import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { SinglesBat, DoublesBat, PracticeNet, DrillsIcon } from '@assets/images';
import {
  Alignment,
  Color,
  Dimension,
  Fonts,
  FontSizes,
  GameType,
} from '@constants/common';
import Text from '@components/Text';
import { GameCardProps } from './types';
import { getGameBgColor } from '@utils/commonUtils';

const GameCardHeader = ({ item, isGameInfoHeader = false }: GameCardProps) => {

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
        return <DrillsIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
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
      backgroundColor: getGameBgColor(item.type),
      justifyContent: isGameInfoHeader ? Alignment.flex_start : Alignment.space_between,
    }]}>
      {isGameInfoHeader && 
        <View style={[styles.singlesBatImg, styles.rightMargin]}>
          {getGameIcon(item.type)}
        </View>
      }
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
      {!isGameInfoHeader && 
        <View style={styles.singlesBatImg}>
          {getGameIcon(item.type)}
        </View>
      }
    </View>
  );
};

export default GameCardHeader;
