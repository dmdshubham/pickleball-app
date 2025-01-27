import { BracketBuilderIcon, CalendarYellow, UserFriends } from '@assets/images';
import Text from '@components/Text';
import { Alignment, Color, Dimension, Fonts, FontSizes } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { navigate } from '@utils/navUtils';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { DummyUserImage, gameId } from '../../../../../data/DummyDataList';
import GameNotAcceptedButton from '../GameNotAcceptButton';
import { styles } from './style';
import {t} from 'i18next'
import { BRACKET_PICKUP_PICKLEBALL, PICKUP_CREATED_GAMES } from '@constants/screens';
import { BracketFormatEnum } from '@enums/ENUM';

const GameNotAcceptedCard = () => {
  // TODO : format will dynamic once add API
  const showGameInfo = () => {
    navigate(BRACKET_PICKUP_PICKLEBALL, {
      screen:PICKUP_CREATED_GAMES,
      params: {gameId:gameId, isGameAccepted: false, isOrganiser: true,format: BracketFormatEnum.ROUND_ROBIN, },
    });
  };

  
  const handlePressAccept=(()=>{});
  const handlePressDecline=(()=>{});

  return (
    <TouchableOpacity onPress={showGameInfo} style={styles.wrapper}>
      <View
        style={[
          styles.cardHeaderView,
          {
            backgroundColor: Color.arcticLime,
            justifyContent:Alignment.space_between
          },
        ]}>
        <Text
          content={t('Labels.brackets.pickupPickleball')}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          color={Color.chineseBlack}
          style={styles.fontMedium500}
        />
        <View style={[styles.singlesBatImg]}>
          <BracketBuilderIcon color={Color.arcticLime} />
        </View>
      </View>
      <View style={styles.container}>
        <View style={{flexDirection:'row'}}>
          <Image source={{uri:DummyUserImage}} style={styles.profileIcon}/>
          <View style={styles.gameTitleStyle}>
            <Text
              content={'Jane Kelly'} // todo this will came from api, so time been not taking it from local
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
            />
            <Text
              content={t('Labels.gameScreen.youAreOrganiser')}
              style={[styles.textStyle, globalStyles.secondaryText]}
            />
          </View>
        </View>
        <View style={styles.topContainer}>
          <Text
            content={'Pickup Game Name B'}// todo this will came from api, so time been not taking it from local
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium5}
          />
          <Text
            content={'Round robin'}// todo this will came from api, so time been not taking it from local
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
          />
          <View style={styles.rowView}>
            <CalendarYellow
              height={Dimension.xxSmall3}
              width={Dimension.xxSmall3}
            />
            <Text
              content={'  Fri Dec 22 8:00 AM'}// todo this will came from api, so time been not taking it from local
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium3}
            />
          </View>
          <Text
            content={'Age: any MD: 3.0'}// todo this will came from api, so time been not taking it from local
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
          />
          <View style={styles.rowView}>
            <UserFriends
              height={Dimension.xxSmall3}
              width={Dimension.xxSmall3}
              color={Color.arcticLime}
            />
            <Text
              content={'  4 players'}// todo this will came from api, so time been not taking it from local
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium3}
            />
          </View>
          <Text
            content={t('Labels.brackets.invitesYouToPlay')}
            style={[styles.textStyle, globalStyles.secondaryText]}
          />
        </View>
      </View>
      <GameNotAcceptedButton
        handlePressAccept={handlePressAccept}
        handlePressDecline={handlePressDecline}
        isBackBtn={false}
        customStyle={styles.bottomBtnContainer}
      />
    </TouchableOpacity>
  );
};

export default GameNotAcceptedCard;
