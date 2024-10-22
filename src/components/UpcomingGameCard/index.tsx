import React from 'react';
import { View } from 'react-native';
import { styles } from './style';
import { DoublesBat, DrillsIcon, Pink_heart, PracticeNet, ProfileEdit, SinglesBat } from '@assets/images';
import {
  Dimension,
  Fonts,
  FontSizes,
  GameType,
} from '@constants/common';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { GameCardProps } from '../GameCard/types';
import globalStyles from '@styles/globalStyles';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { ProfileImages } from '../../data/DummyDataList';
import SendButton from '@assets/images/sendButton';
import { getGameBgColor } from '@utils/commonUtils';

const UpcomingGameCard = ({ item }: GameCardProps) => {
   // returns the icon for game card header with respect to gameType 
   const getGameIcon = (gameType: string) => {
    switch (gameType) {
      case GameType.singles:
        return <SinglesBat height={Dimension.xxSmall3} width={Dimension.xxSmall3} />
      case GameType.doubles:
        return <DoublesBat height={Dimension.xxSmall3} width={Dimension.xxSmall3} />
      case GameType.practice:
        return <PracticeNet height={Dimension.xxSmall3} width={Dimension.xxSmall3} />
      case GameType.drills:
        return <DrillsIcon height={Dimension.xxSmall3} width={Dimension.xxSmall3} />
      default:
        return <SinglesBat height={Dimension.xxSmall3} width={Dimension.xxSmall3}  />
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <View style={globalStyles.points}>
          <Text
            content={'Labels.gameScreen.tomorrow'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
          />
          <Text
            content={'Labels.gameScreen.gameTime'} // Todo: time will come from API.
            style={styles.textStyle}
            fontFamily={Fonts.workSansLight}
            fontSize={FontSizes.fontMedium3}
          />
        </View>
        <OverlappingProfileCircles
          images={ProfileImages}
          imageDimension={Dimension.xSmall1}
        />
      </View>
      <View style={[styles.rowView, styles.marginTop]}>
        <View style={[
          {backgroundColor: getGameBgColor(item.type)},
          styles.iconContainer
        ]}>
          {getGameIcon(item.type)}
        </View>
        <Text
          content={item.type}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium5}
          style={[styles.gameTitleStyle]}
        />
      </View>
      <View style={styles.subContainer}>
        <View style={styles.rowView}>
          <Pink_heart />
          <Text
            content={item.address}
            style={[styles.textStyle, globalStyles.secondaryText]}
          />
        </View>
        <SendButton />
      </View>

    </View>
  );
};

export default UpcomingGameCard;
