import {
  BracketBuilderIcon,
  CalendarYellow,
  CHAT_USER_DEFAULT_PIC,
  Location_marker,
  UserFriends,
} from '@assets/images';
import Text from '@components/Text';
import {
  Alignment,
  Color,
  CountInt,
  DateFormat,
  Dimension,
  Fonts,
  FontSizes,
  IconSize,
} from '@constants/common';
import {
  BRACKET_PICKUP_PICKLEBALL,
  PICKUP_CREATED_GAMES,
} from '@constants/screens';
import { useIsFocused } from '@react-navigation/native';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import { resetActionStatus } from '@redux/reducers/gameRequestSlice';
import globalStyles from '@styles/globalStyles';
import { getPickupGameFormat, rf } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { t } from 'i18next';
import moment from 'moment';
import React, { useCallback, useEffect } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import GameNotAcceptedButton from '../GameNotAcceptButton';
import { styles } from './style';
import { isGuestUser } from '@utils/authRoles';
import { RootState } from '@redux/store';
import { GameNotAcceptedCardProps } from './types';

const GameNotAcceptedCard: React.FC<GameNotAcceptedCardProps> = ({
  gameData,
  handleAction,
}) => {
  const isFocused = useIsFocused();
  const {
    acceptPickupGameRequest,
    rejectPickupGameRequest,
    requestActionSuccess,
  } = useGameRequest();

  const dispatch = useDispatch();

  const isGuestLogin = isGuestUser();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const isUserOrganiser = () => {
    return (
      !isGuestLogin && userData.uuid === gameData?.organizer?.organizer_uuid
    );
  };

  const showGameInfo = () => {
    navigate(PICKUP_CREATED_GAMES, {
      gameId: gameData.uuid,
      isGameAccepted: false,
      isOrganiser: isUserOrganiser(),
      gameFormatId: gameData.game_format_id,
      gameDayId: gameData.game_day_id,
      gameName: gameData?.name,
    });
  };

  const handlePressAccept = useCallback(() => {
    acceptPickupGameRequest(gameData.uuid, gameData.game_day_id);
  }, []);

  const handlePressDecline = useCallback(() => {
    rejectPickupGameRequest(gameData.uuid, gameData.game_day_id);
  }, []);

  useEffect(() => {
    if (requestActionSuccess && isFocused) {
      handleAction(gameData.uuid);
      dispatch(resetActionStatus());
    }
  }, [requestActionSuccess, isFocused]);

  const profileUrl = gameData?.organizer?.organizer_profile_image
    ? { uri: gameData?.organizer?.organizer_profile_image }
    : CHAT_USER_DEFAULT_PIC;

  return (
    <TouchableOpacity onPress={showGameInfo} style={styles.wrapper}>
      <View
        style={[
          styles.cardHeaderView,
          {
            backgroundColor: Color.arcticLime,
            justifyContent: Alignment.space_between,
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
        <View style={{ flexDirection: 'row' }}>
          <Image source={profileUrl} style={styles.profileIcon} />
          <View style={styles.gameTitleStyle}>
            <Text
              content={
                gameData?.organizer?.organizer_first_name +
                ' ' +
                gameData?.organizer?.organizer_last_name
              }
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
            />
            <Text
              content={t('Labels.brackets.organizer')}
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
            content={getPickupGameFormat(gameData?.game_format_id)}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
          />
          <View style={styles.rowView}>
            <CalendarYellow
              height={IconSize.large4}
              width={IconSize.large4}
              style={styles.iconStyle}
            />
            <Text
              content={`${moment.utc(gameData.game_day_start_time).local().format(DateFormat.ddd_MMM_DD_h_MM_A)}`}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium3}
            />
          </View>
          {gameData?.location_description && (
            <View style={styles.rowView}>
              <Location_marker
                height={IconSize.large4}
                width={IconSize.large4}
                style={styles.iconStyle}
              />
              <Text
                fontSize={rf(FontSizes.fontMedium3)}
                fontFamily={Fonts.workSansRegular}
                color={Color.white}
                content={gameData?.location_description}
                style={styles.locationTextWidth}
              />
            </View>
          )}
          <Text
            content={`Age: ${
              gameData?.age_range_from === CountInt.countMinus1
                ? t('Labels.brackets.any')
                : gameData?.age_range_from + ' - ' + gameData?.age_range_to
            }`}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
          />
          <View style={styles.rowView}>
            <UserFriends
              height={IconSize.large4}
              width={IconSize.large4}
              color={Color.arcticLime}
              style={styles.iconStyle}
            />
            <Text
              content={`${gameData?.players_count} players`}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium3}
            />
          </View>
          <View style={styles.rowView}>
            <Text
              content={t('Labels.brackets.invited')}
              style={[styles.textStyle, globalStyles.secondaryText]}
            />
            <Text
              content={moment(gameData.invited_on).format(
                DateFormat.MMM_DD_h_MM_A,
              )}
              style={[styles.textStyle, globalStyles.secondaryText]}
            />
          </View>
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
