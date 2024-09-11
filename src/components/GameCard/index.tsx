import React, { useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { Pink_heart, Singles_bat, DoublesBat, PracticeNet } from '@assets/images';
import Button from '@components/Button';
import {
  ButtonRole,
  Percentages,
  Color,
  Fonts,
  FontSizes,
  GameType,
} from '@constants/common';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { ListItemProps } from './types';
import SignUpModal from '@components/SignUpModal';

const GameCard = ({ item }: ListItemProps) => {
  const [showSignupModal, setShowSignupModal] = useState(false);

  // returns the background color for game card header with respect to gameType 
  const getGameBgColor = (gameType: string) => {
    switch (gameType) {
      case GameType.singles:
        return Color.skyBlue
      case GameType.doubles:
        return Color.iris
      case GameType.practice:
        return Color.pink
      case GameType.drills:
        return Color.americanOrange
      default:
        return Color.skyBlue
    }
  }

  // returns the icon for game card header with respect to gameType 
  const getGameIcon = (gameType: string) => {
    switch (gameType) {
      case GameType.singles:
        return <Singles_bat />
      case GameType.doubles:
        return <DoublesBat />
      case GameType.practice:
        return <PracticeNet />
      case GameType.drills:
        return <Singles_bat />
      default:
        return <Singles_bat />
    }
  }

  const getGameTitleColor = (gameType: string) => {
    if(gameType === GameType.doubles) return Color.white;
    return Color.black
  }

  return (
    <View style={styles.listMainView}>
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
      <View style={styles.listFooterView}>
        <Text
          content={item.date}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium5}
        />
        <Text
          content={item.time}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontMedium3}
          style={styles.dateText}
        />
        <View style={styles.pinkHeartView}>
          <Pink_heart />
          <Text
            content={item.address}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
            style={styles.addressText}
          />
        </View>
        <Text
          content={Labels.homeFeed.Private + item.players}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.addressText}
        />
        <View style={styles.buttonsView}>
          <Button
            width={Percentages.percent45}
            title={Labels.homeFeed.View}
            role={ButtonRole.transparentContainerYellow}
            color={Color.white}
            onPress={() => {}}
          />
          <Button
            width={Percentages.percent45}
            color={Color.chineseBlack}
            title={Labels.homeFeed.Join}
            role={ButtonRole.primary}
            onPress={() => setShowSignupModal(true)}
          />
        </View>
        {showSignupModal ? (
          <SignUpModal
            handleClose={() => setShowSignupModal(false)}
            handleSignUp={() => {}}
          />
        ) : null}
      </View>
    </View>
  );
};

export default GameCard;
