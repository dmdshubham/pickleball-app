import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './style';
import {
  DoublesBat,
  DrillsIcon,
  Pink_heart,
  PracticeNet,
  SinglesBat,
} from '@assets/images';
import { Dimension, Fonts, FontSizes, GameType } from '@constants/common';
import Text from '@components/Text';
import { GameCardProps } from '../GameCard/types';
import globalStyles from '@styles/globalStyles';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { ProfileImages } from '../../data/DummyDataList';
import SendButton from '@assets/images/sendButton';
import { alertBox, getGameBgColor } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { useTranslation } from 'react-i18next';

const UpcomingGameCard = ({ item }: GameCardProps) => {
  const { t } = useTranslation();

  // returns the icon for game card header with respect to gameType
  const getGameIcon = (gameType: string) => {
    switch (gameType) {
      case GameType.SINGLES:
        return (
          <SinglesBat height={Dimension.xxSmall3} width={Dimension.xxSmall3} />
        );
      case GameType.DOUBLES:
        return (
          <DoublesBat height={Dimension.xxSmall3} width={Dimension.xxSmall3} />
        );
      case GameType.PRACTICE:
        return (
          <PracticeNet height={Dimension.xxSmall3} width={Dimension.xxSmall3} />
        );
      case GameType.DRILLS:
        return (
          <DrillsIcon height={Dimension.xxSmall3} width={Dimension.xxSmall3} />
        );
      default:
        return (
          <SinglesBat height={Dimension.xxSmall3} width={Dimension.xxSmall3} />
        );
    }
  };

  const showGameInfo = () => {
    // navigate(screens.GAME_INFO, {
    //   gameDetails: item,
    // });
  };

  const openGameChat = () => {
    // if (item?.channel_url) {
    //   navigate(screens.GROUP_CHANNEL, {
    //     channelUrl: item?.channel_url,
    //   });
    // } else {
    //   alertBox({
    //     title: t('Alert.channelAccessError'),
    //     message: t('Alert.cannotAccessTheChannel'),
    //   });
    // }
  }

  return (
    <TouchableOpacity onPress={showGameInfo} style={styles.container}>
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
        <View
          style={[
            { backgroundColor: getGameBgColor(item.type) },
            styles.iconContainer,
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
        <TouchableOpacity onPress={openGameChat}>
          <SendButton />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default UpcomingGameCard;
