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
import {
  Color,
  Dimension,
  Durations,
  Fonts,
  FontSizes,
  GameType,
  ToastEnumType,
} from '@constants/common';
import Text from '@components/Text';
import { GameCardProps } from '../GameCard/types';
import globalStyles from '@styles/globalStyles';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { ProfileImages } from '../../data/DummyDataList';
import SendButton from '@assets/images/sendButton';
import {
  alertBox,
  getGameBgColor,
  getTimeInAmPmFormat,
  isTodayOrTomorrow,
} from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { useTranslation } from 'react-i18next';
import { ShowGlobalToast } from '@utils/toastProvider';
import { changeApiGameObj, getGameFullFormat } from '../../models/gameModel';

const UpcomingGameCard = ({ item }: GameCardProps) => {
  const { t } = useTranslation();

  // returns the icon for game card header with respect to gameType
  const getGameIcon = (gameType: string) => {
    switch (gameType) {
      case GameType.SINGLES:
        return (
          <SinglesBat height={Dimension.xxSmall3} width={Dimension.xxSmall3} color={Color.white} />
        );
      case GameType.DOUBLES:
        return (
          <DoublesBat height={Dimension.xxSmall3} width={Dimension.xxSmall3} color={Color.white}  />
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
          <SinglesBat height={Dimension.xxSmall3} width={Dimension.xxSmall3} color={Color.white} />
        );
    }
  };

  const showGameInfo = () => {
    navigate(screens.GAME_INFO, {
      gameDetails: changeApiGameObj(item),
    });
  };

  const openGameChat = () => {
    if (item?.channel_url) {
      navigate(screens.GROUP_CHANNEL, {
        channelUrl: item?.channel_url,
      });
    } else {
      ShowGlobalToast(
        'Alert.cannotAccessTheChannel',
        ToastEnumType.error,
        Durations.High,
        ToastEnumType.modal,
      );
    }
  };

  return (
    <TouchableOpacity onPress={showGameInfo} style={styles.container}>
      <View style={styles.topContainer}>
        <View style={globalStyles.points}>
          <Text
            content={isTodayOrTomorrow(item?.start_date)}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
          />
          <Text
            content={'Labels.homeFeed.at'}
            style={styles.textStyle}
            fontFamily={Fonts.workSansLight}
            fontSize={FontSizes.fontMedium3}
          />
          <Text
            content={getTimeInAmPmFormat(item?.start_date)}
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
            { backgroundColor: getGameBgColor(item.game_format.game_format) },
            styles.iconContainer,
          ]}>
          {getGameIcon(item.game_format.game_format)}
        </View>
        <Text
          content={getGameFullFormat(item.game_format_id, item.players_type_id)}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium5}
          style={[styles.gameTitleStyle]}
        />
      </View>
      <View style={styles.subContainer}>
        <View style={styles.rowView}>
          <Pink_heart />
          <Text
            content={item?.location_details.court_name}
            style={[styles.textStyle, globalStyles.secondaryText]}
            numberOfLines={1}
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
