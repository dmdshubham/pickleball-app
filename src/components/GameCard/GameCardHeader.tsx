import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import {
  SinglesBat,
  DoublesBat,
  PracticeNet,
  DrillsIcon,
  DefaultUserImg,
  CrossIcon,
} from '@assets/images';
import {
  Alignment,
  Color,
  CountInt,
  Dimension,
  Fonts,
  FontSizes,
  GameType,
  HitSlop,
  ResizeMode,
  Spacing,
} from '@constants/common';
import Text from '@components/Text';
import { GameCardProps } from './types';
import { getGameBgColor } from '@utils/commonUtils';
import { Labels } from '@constants/labels';
import { goBack } from '@utils/navUtils';

const GameCardHeader = ({
  item,
  isGameInfoHeader = false,
  isGameRequest = false,
  gameRequestBy,
}: GameCardProps) => {
  // returns the icon for game card header with respect to gameType
  const getGameIcon = (gameType: string) => {
    switch (gameType) {
      case GameType.SINGLES:
        return <SinglesBat color={Color.white} />;
      case GameType.DOUBLES:
        return <DoublesBat color={Color.white} />;
      case GameType.PRACTICE:
        return <PracticeNet />;
      case GameType.DRILLS:
        return (
          <DrillsIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
        );
      default:
        return <SinglesBat color={Color.white}/>;
    }
  };

  const getGameTitleColor = (gameType: string) => {
    if (gameType === GameType.DOUBLES) {
      return Color.white;
    }
    return Color.black;
  };

  const invitedBy = () => {
    return `${gameRequestBy?.userName ?? ''} ${Labels.gameScreen.InvitedYou}`;
  };

  return (
    <View
      style={[
        styles.cardHeaderView,
        {
          backgroundColor: getGameBgColor(item.gameFormat),
          justifyContent: isGameInfoHeader
            ? Alignment.flex_start
            : Alignment.space_between,
        },
      ]}>
      {isGameInfoHeader && (
        <View style={[styles.singlesBatImg, styles.rightMargin]}>
          {getGameIcon(item.gameFormat)}
        </View>
      )}
      <View>
        <View style={styles.gameTypeView}>
          <Text
            content={item.type}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium5}
            style={item.levelRange ? styles.gameType : styles.gameTypeFull}
            color={getGameTitleColor(item.gameFormat)}
            numberOfLines={CountInt.count1}
          />
          {item.levelRange ? (
            <Text
              content={item.levelRange}
              fontFamily={Fonts.workSansLight}
              fontSize={FontSizes.fontMedium5}
              color={getGameTitleColor(item.gameFormat)}
              style={styles.level}
            />
          ) : null}
        </View>
        {isGameRequest ? (
          <View style={styles.invitedView}>
            <View style={styles.userImgView}>
              {gameRequestBy?.profileImage ? (
                <Image
                  source={{ uri: gameRequestBy?.profileImage }}
                  resizeMode={ResizeMode.cover}
                  style={styles.userImage}
                />
              ) : (
                <DefaultUserImg
                  height={Spacing.medium2}
                  width={Spacing.medium2}
                />
              )}
            </View>
            <Text
              content={invitedBy()}
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontSmall2}
              color={getGameTitleColor(item.gameFormat)}
            />
          </View>
        ) : null}
      </View>
      {!isGameInfoHeader && (
        <View style={styles.singlesBatImg}>{getGameIcon(item.gameFormat)}</View>
      )}
      {isGameInfoHeader && (
        <TouchableOpacity
          hitSlop={{
            top: HitSlop.hitSlop30,
            bottom: HitSlop.hitSlop30,
            left: HitSlop.hitSlop50,
            right: HitSlop.hitSlop50,
          }}
          style={styles.crossContainer}
          onPress={goBack}>
          <CrossIcon color={getGameTitleColor(item.gameFormat)} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default GameCardHeader;
