import { BracketBuilderIcon, CalendarYellow, UserFriends } from '@assets/images';
import Text from '@components/Text';
import { Alignment, Color, DateFormat, Dimension, Fonts, FontSizes } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { navigate } from '@utils/navUtils';
import React, { useCallback, useEffect } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { DummyUserImage } from '../../../../../data/DummyDataList';
import GameNotAcceptedButton from '../GameNotAcceptButton';
import { styles } from './style';
import {t} from 'i18next'
import { BRACKET_PICKUP_PICKLEBALL, PICKUP_CREATED_GAMES } from '@constants/screens';
import { BracketFormatEnum } from '@enums/ENUM';
import moment from 'moment';
import { getPickupGameFormat } from '@utils/commonUtils';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import { useDispatch } from 'react-redux';
import { resetActionStatus } from '@redux/reducers/gameRequestSlice';
import { useIsFocused } from '@react-navigation/native';

const GameNotAcceptedCard = ({gameData,handleAction}) => {
  const isFocused= useIsFocused();
  const {  acceptPickupGameRequest, rejectPickupGameRequest,requestActionSuccess} = useGameRequest();

  const dispatch=useDispatch();

  const showGameInfo = () => {
    navigate(BRACKET_PICKUP_PICKLEBALL, {
      screen:PICKUP_CREATED_GAMES,
      params: {gameId:gameData.uuid, isGameAccepted: false, isOrganiser: true,format: getPickupGameFormat(gameData.bracket_format_id) },
    });
  };

  const handlePressAccept=(useCallback(()=>{
    acceptPickupGameRequest(gameData.uuid);
  },[]));

  const handlePressDecline=(useCallback(()=>{
    rejectPickupGameRequest(gameData.uuid);
  },[]));

  useEffect(()=>{
    if(requestActionSuccess && isFocused) {
      handleAction(gameData.uuid);
    }
    return ()=>{
      dispatch(resetActionStatus());
    };
  },[requestActionSuccess,isFocused]);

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
            content={gameData?.name}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium5}
          />
          <Text
            content={ getPickupGameFormat(gameData?.bracket_format_id)}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
          />
          <View style={styles.rowView}>
            <CalendarYellow
              height={Dimension.xxSmall3}
              width={Dimension.xxSmall3}
            />
            <Text
              content={`${moment.utc(gameData.date_time_start).local().format(DateFormat.ddd_MMM_DD_h_MM_A)}`}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium3}
            />
          </View>
          <Text
            content={`Age: ${gameData.age_range_from}-${gameData.age_range_to}`}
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
              content={` ${gameData?.max_players} players`}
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
