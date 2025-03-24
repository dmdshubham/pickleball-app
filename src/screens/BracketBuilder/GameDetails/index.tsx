import React, { useCallback, useEffect, useState } from 'react';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { get } from 'lodash';
import { RouteProp, useRoute } from '@react-navigation/native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import { goBack, navigate, pop, push } from '@utils/navUtils';
import {
  ArrowCircleLeft,
  ArrowCircleRight,
  CalendarYellow,
  CHAT_USER_DEFAULT_PIC,
  CrossIcon,
  PencilCircleIcon,
} from '@assets/images';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  FlexDirection,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  Percentages,
  ResizeMode,
  Spacing,
  Timeout,
} from '@constants/common';
import Text from '@components/Text';
import * as screens from '@constants/screens';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  DirectionEnum,
  GameRequestStatus,
  PickupGameStatusType,
  Status,
  updateStatusApiEnum,
} from '@enums/ENUM';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import CheckYellow from '@assets/images/checkYellow';
import CommonAlertModal from '@components/CommonAlertModal';
import { RootState } from '@redux/store';
import { GetPickupGameTypes } from '../../../types/common';
import { RootStackParamList } from '../../../types/navigationTypes';
import {
  GameDayTypeProps,
  InvitationComponentTypeProps,
  UserStatusComponentTypeProps,
} from '../types';
import { GameInfoStyles } from './styles';
import CustomBottomSheet from '@components/CustomBottomSheet';
import { ANIMATION_TYPE } from '@constants/enum';
import globalStyles from '@styles/globalStyles';
import {
  putUpdateGameDayStatus,
  getSingleGameDayDetails,
  postUpdateGameStatus,
} from '@redux/reducers/bracketsSlice';
import ComingSoonModal from '@components/ComingSoonModal';

type GameDetailsRouteProps = RouteProp<RootStackParamList, 'GameDetails'>;

const GameDetails = () => {
  const route = useRoute<GameDetailsRouteProps>();
  const {
    dispatch,
    pickupGameDetails,
    pickupGameData,
    setPickupGameDetailData,
  } = useGetPickupGameDetails();
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const { gameDayId, gameId, isOrganizer, routeFrom } = route.params;
  const [gameInfoLoading, setGameInfoLoading] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showDeclineModal, setShowDeclineModal] = useState<boolean>(false);
  const [showUpdateStatusSheet, setShowUpdateStatusSheet] =
    useState<boolean>(false);
  const [currentGameDay, setCurrentGameDay] = useState<GameDayTypeProps>();
  const [updateStatus, setUpdateStatus] = useState<string>('');
  const [statusSelected, setStatusSelected] = useState<boolean>(false);
  const [showInviteAcceptedSheet, setShowInviteAcceptedSheet] =
    useState<boolean>(false);
  const [showComingSoonModal, setShowComingSoonModal] =
    useState<boolean>(false);

  useEffect(() => {
    _handleSingleGameDayDetails(gameDayId, gameId);
  }, [gameDayId, gameId]);

  useEffect(() => {
    _handlePickupGameInfo(gameId);
  }, [gameId]);

  const _handleSingleGameDayDetails = (gameDayId: string, gameId: string) => {
    setIsLoading(true);
    dispatch(
      getSingleGameDayDetails({
        gameDayId: gameDayId,
        gameId: gameId,
      }),
    )
      .then(res => {
        if (res.meta.requestStatus === Status.FULLFILLED) {
          let response = res.payload as GameDayTypeProps;
          setCurrentGameDay(response);
        }
      })
      .finally(() => setIsLoading(false));
  };

  const _handlePickupGameInfo = useCallback(
    (game_id: string) => {
      setGameInfoLoading(true);
      dispatch(pickupGameDetails(game_id))
        .then(gameResp => {
          if (gameResp.meta.requestStatus === Status.FULLFILLED) {
            setPickupGameDetailData(gameResp.payload);
          }
        })
        .finally(() => setGameInfoLoading(false));
    },
    [dispatch, pickupGameDetails],
  );

  const allGameDays = pickupGameData
    ? [...pickupGameData.past_game_days, ...pickupGameData.upcoming_game_days]
    : [];

  const pickupGameInfo: GetPickupGameTypes | null = get(
    pickupGameData,
    'pickup_game',
    null,
  );

  const organizerInfo = get(pickupGameData, 'organizer', null);

  const separatorLine = () => <View style={GameInfoStyles.separatorLine} />;

  const InvitationComponent = ({
    onPressAccept,
    onPressDecline,
  }: InvitationComponentTypeProps) => {
    return (
      <View style={GameInfoStyles.inviteContainer}>
        <Text
          lineHeight={Spacing.large3}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          content="Labels.brackets.youHaveBeenInvited"
        />
        <View style={GameInfoStyles.buttonRowWrapper}>
          <Button
            sideImageComponent={<CrossIcon />}
            titleStyle={GameInfoStyles.inviteButtonTextStyle}
            width={Percentages.percent48}
            color={Color.white}
            title="Buttons.DECLINE"
            role={ButtonRole.transparentContainerYellow}
            onPress={onPressDecline}
            activeOpacity={Opacity.opacity8}
          />
          <Button
            sideImageComponent={<CheckYellow color={Color.black} />}
            width={Percentages.percent48}
            titleStyle={GameInfoStyles.inviteButtonTextStyle}
            color={Color.white}
            title="Buttons.ACCEPT"
            role={ButtonRole.primary}
            onPress={onPressAccept}
            activeOpacity={Opacity.opacity8}
          />
        </View>
      </View>
    );
  };
  const UserStatusComponent = ({
    onPressUpdate,
  }: UserStatusComponentTypeProps) => {
    return (
      <View style={GameInfoStyles.userStatusRowContainer}>
        <View style={GameInfoStyles.userProfilePicture}>
          <Image
            source={
              userData?.profile_image
                ? { uri: userData?.profile_image }
                : CHAT_USER_DEFAULT_PIC
            }
            style={GameInfoStyles.profileImageStyle}
          />
        </View>
        <View style={GameInfoStyles.useNameWrapper}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            content={userData?.first_name + ' ' + userData?.last_name}
            style={GameInfoStyles.userNameTextStyle}
          />
          {currentGameDay?.user_status && (
            <Text
              fontFamily={Fonts.workSansRegular}
              fontSize={FontSizes.fontSmall4}
              style={GameInfoStyles.userStatusTextStyle}
              content={currentGameDay?.user_status}
            />
          )}
        </View>
        <Button
          width={Percentages.percent35}
          style={GameInfoStyles.updateButton}
          color={Color.white}
          title="Buttons.UPDATE"
          role={ButtonRole.transparentContainerYellow}
          onPress={onPressUpdate}
          activeOpacity={Opacity.opacity8}
        />
      </View>
    );
  };

  const _handleGoToGameDay = useCallback(() => {
    push(screens.PICKUP_CREATED_GAMES, {
      gameId: pickupGameInfo?.uuid,
      isOrganiser: isOrganizer,
      gameFormatId: pickupGameInfo?.game_format_id,
      gameDayId: currentGameDay?.UUID,
    });
  }, [
    navigate,
    currentGameDay?.UUID,
    pickupGameInfo?.uuid,
    isOrganizer,
    pickupGameInfo?.game_format_id,
  ]);

  const isPastGameDay = () => {
    if (
      !Array.isArray(pickupGameData?.past_game_days) ||
      !currentGameDay?.UUID
    ) {
      return false;
    }
    return pickupGameData.past_game_days.some(
      item => item?.uuid === currentGameDay?.UUID,
    );
  };

  const isGameDayCompleted =
    currentGameDay?.Status === PickupGameStatusType.GameComplete;

  const switchGameDay = (
    direction: DirectionEnum.PREV | DirectionEnum.NEXT,
  ) => {
    if (!currentGameDay) return;
    const currentIndex = allGameDays.findIndex(
      day => day.uuid === currentGameDay?.UUID,
    );
    if (currentIndex === -CountInt.count1) return;
    let newIndex =
      direction === DirectionEnum.NEXT
        ? currentIndex + CountInt.count1
        : currentIndex - CountInt.count1;
    if (newIndex >= CountInt.count0 && newIndex < allGameDays.length) {
      _handleSingleGameDayDetails(
        allGameDays[newIndex].uuid,
        pickupGameInfo?.uuid,
      );
    }
  };

  const updateStatusTitle =
    currentGameDay?.user_status === BracketBuilderEnum.PLAYING ||
    currentGameDay?.user_status === BracketBuilderEnum.WAITING
      ? 'Buttons.NOT_PLAYING'
      : currentGameDay?.user_status === BracketBuilderEnum.NOT_PLAYING &&
          !currentGameDay.is_waiting
        ? 'Buttons.PLAYING'
        : currentGameDay?.user_status === BracketBuilderEnum.NOT_PLAYING &&
            currentGameDay.is_waiting
          ? 'Buttons.WAITING_LIST'
          : 'Buttons.WAITING_LIST';

  useEffect(() => {
    if (statusSelected) {
      if (
        currentGameDay?.user_status === BracketBuilderEnum.PLAYING ||
        currentGameDay?.user_status === BracketBuilderEnum.WAITING
      ) {
        setUpdateStatus(updateStatusApiEnum.not_paying);
      } else if (
        currentGameDay?.user_status === BracketBuilderEnum.NOT_PLAYING &&
        currentGameDay.is_waiting
      ) {
        setUpdateStatus(updateStatusApiEnum.waitlisted);
      } else if (
        currentGameDay?.user_status === BracketBuilderEnum.NOT_PLAYING &&
        !currentGameDay?.is_waiting
      ) {
        setUpdateStatus(updateStatusApiEnum.playing);
      } else {
        setUpdateStatus(updateStatusApiEnum.waitlisted);
      }
    } else {
      setUpdateStatus('');
    }
  }, [statusSelected]);

  const _handleUpdateGameDayStatus = useCallback(() => {
    if (currentGameDay) {
      setIsLoading(true);
      dispatch(
        putUpdateGameDayStatus({
          game_day_id: currentGameDay?.UUID,
          status: updateStatus,
          player_id: userData?.uuid,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            _handleSingleGameDayDetails(
              currentGameDay?.UUID,
              pickupGameInfo?.uuid,
            );
          }
        })
        .finally(() => {
          setIsLoading(false);
          setStatusSelected(false);
          setShowUpdateStatusSheet(false);
        });
    }
  }, [
    dispatch,
    updateStatus,
    currentGameDay?.UUID,
    pickupGameInfo?.uuid,
    _handleSingleGameDayDetails,
    userData?.uuid,
  ]);
  const _handleUpdateRequestStatus = useCallback(
    (status: string) => {
      if (currentGameDay && pickupGameInfo && userData?.uuid) {
        setIsLoading(true);
        dispatch(
          postUpdateGameStatus({
            game_id: pickupGameInfo?.uuid,
            status: status,
            player_id: userData?.uuid,
          }),
        )
          .then(res => {
            if (res.meta.requestStatus === Status.FULLFILLED) {
              if (status === GameRequestStatus.accepted) {
                _handleSingleGameDayDetails(
                  currentGameDay?.UUID,
                  pickupGameInfo?.uuid,
                );
                setShowInviteAcceptedSheet(true);
              } else {
                goBack();
              }
            }
          })
          .finally(() => setIsLoading(false));
      }
    },
    [
      dispatch,
      pickupGameInfo?.uuid,
      userData?.uuid,
      currentGameDay?.UUID,
      _handleSingleGameDayDetails,
    ],
  );

  return (
    <CommonSafeAreaView style={GameInfoStyles.commonSafeArea}>
      <Header
        goBack={() => {
          if (routeFrom === BracketFormatEnum.BASIC_INFO) {
            pop(CountInt.count2);
          } else {
            goBack();
          }
        }}
        containerStyle={GameInfoStyles.headerContainerStyle}
        titleStyle={GameInfoStyles.backTitleStyle}
        title="Buttons.BACK"
        rightElement={isOrganizer ? <PencilCircleIcon /> : null}
        disabledHeaderRight={false}
        activeOpacity={Opacity.opacity8}
        onPressRightText={() => {}}
      />
      <View style={GameInfoStyles.parentContainer}>
        {gameInfoLoading ? (
          <ActivityIndicatorComponent visible={gameInfoLoading} />
        ) : (
          <ScrollView>
            <>
              {isLoading && <ActivityIndicatorComponent visible={isLoading} />}
              <View style={GameInfoStyles.userAndGameNameContainer}>
                <View style={GameInfoStyles.inviterUserWrapper}>
                  <Image
                    resizeMode={ResizeMode.contain}
                    style={GameInfoStyles.inviterUserImage}
                    source={
                      organizerInfo?.organizer_profile_image
                        ? { uri: organizerInfo?.organizer_profile_image }
                        : CHAT_USER_DEFAULT_PIC
                    }
                  />
                  <View>
                    <Text
                      fontSize={FontSizes.fontMedium1}
                      fontFamily={Fonts.workSansMedium}
                      content={
                        organizerInfo?.organizer_first_name +
                        ' ' +
                        organizerInfo?.organizer_last_name
                      }
                      color={Color.white}
                      lineHeight={Spacing.large3}
                      style={GameInfoStyles.inviterNameText}
                    />
                    <Text
                      fontSize={FontSizes.fontSmall4}
                      fontFamily={Fonts.workSansRegular}
                      content={'Labels.brackets.organizer'}
                      color={Color.white}
                      lineHeight={Spacing.large2}
                    />
                  </View>
                </View>
                <Text
                  fontSize={FontSizes.fontMedium1}
                  fontFamily={Fonts.workSansMedium}
                  content={pickupGameInfo?.name ?? ''}
                  numberOfLines={CountInt.count1}
                  lineHeight={Spacing.large3}
                  color={Color.white}
                />
              </View>
              {pickupGameInfo?.repeated ===
              BracketBuilderEnum.REPEAT_NEVER ? null : (
                <View style={GameInfoStyles.gameDayDateWrapper}>
                  <TouchableOpacity
                    onPress={() => switchGameDay(DirectionEnum.PREV)}
                    disabled={
                      currentGameDay?.UUID ===
                      allGameDays[CountInt.count0]?.uuid
                    }>
                    <ArrowCircleLeft
                      RectStroke={
                        currentGameDay?.UUID ===
                        allGameDays[CountInt.count0]?.uuid
                          ? Color.dimGray
                          : Color.arcticLime
                      }
                      width={IconSize.iconSize40}
                      height={IconSize.iconSize40}
                    />
                  </TouchableOpacity>

                  <Button
                    width={Percentages.percent65}
                    sideImageComponent={
                      <CalendarYellow pathFill={Color.white} />
                    }
                    style={GameInfoStyles.gameDayDateButton}
                    color={Color.white}
                    title={moment(currentGameDay?.StartTime).format(
                      DateFormat.ddd_MMM_DD,
                    )}
                    role={ButtonRole.transparentContainerYellow}
                    onPress={() => {
                      navigate(screens.GAME_DAY_DETAILS, {
                        gameDaysList: allGameDays,
                        gameName: pickupGameInfo?.name,
                        gameId: pickupGameInfo?.uuid,
                        isOrganizer: isOrganizer,
                        gameFormatId: pickupGameInfo?.game_format_id,
                      });
                    }}
                    activeOpacity={Opacity.opacity8}
                    titleStyle={GameInfoStyles.gameDayTextTitleStyle}
                  />
                  <TouchableOpacity
                    onPress={() => switchGameDay(DirectionEnum.NEXT)}
                    disabled={
                      currentGameDay?.UUID ===
                      allGameDays[allGameDays.length - CountInt.count1]?.uuid
                    }
                    activeOpacity={Opacity.opacity8}>
                    <ArrowCircleRight
                      RectStroke={
                        currentGameDay?.UUID ===
                        allGameDays[allGameDays.length - CountInt.count1]?.uuid
                          ? Color.dimGray
                          : Color.arcticLime
                      }
                      width={IconSize.iconSize40}
                      height={IconSize.iconSize40}
                    />
                  </TouchableOpacity>
                </View>
              )}
              <Button
                width={Percentages.percent88}
                style={GameInfoStyles.goToGameDayButton}
                color={Color.white}
                title="Buttons.GO_TO_GAME_DAY"
                role={ButtonRole.transparentContainer}
                onPress={_handleGoToGameDay}
                activeOpacity={Opacity.opacity8}
              />
              {!isGameDayCompleted || !isPastGameDay() ? (
                <>
                  {separatorLine()}
                  {routeFrom === BracketBuilderEnum.InviteCard &&
                  currentGameDay?.user_status === BracketBuilderEnum.PENDING ? (
                    <InvitationComponent
                      onPressDecline={() => setShowDeclineModal(true)}
                      onPressAccept={() =>
                        _handleUpdateRequestStatus(GameRequestStatus.accepted)
                      }
                    />
                  ) : (
                    <UserStatusComponent
                      onPressUpdate={() => {
                        // setShowUpdateStatusSheet(true);
                        setShowComingSoonModal(true);
                      }}
                    />
                  )}
                  {separatorLine()}
                </>
              ) : null}
            </>
          </ScrollView>
        )}
      </View>
      <CustomBottomSheet
        animationType={ANIMATION_TYPE.SLIDE}
        closeActionSheet
        onClose={() => {
          setShowUpdateStatusSheet(false);
          setUpdateStatus('');
        }}
        showBlurBackground
        containerStyle={GameInfoStyles.updateSheetContainer}
        visible={showUpdateStatusSheet}>
        <>
          <View style={GameInfoStyles.updateSheetHeader}>
            <View style={globalStyles.flex1}>
              <Text
                fontSize={FontSizes.fontMedium3}
                fontFamily={Fonts.workSansSemiBold}
                content="Labels.brackets.updateStatus"
                lineHeight={Spacing.large3}
              />
              <Text
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansRegular}
                content={moment(currentGameDay?.StartTime).format(
                  DateFormat.dddd_MMM_DD,
                )}
                lineHeight={Spacing.large3}
              />
            </View>
            <TouchableOpacity
              onPress={() => {
                setShowUpdateStatusSheet(false);
                setUpdateStatus('');
              }}>
              <CrossIcon />
            </TouchableOpacity>
          </View>
          <View style={GameInfoStyles.sheetContentWrapper}>
            <Text
              fontFamily={Fonts.workSansRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content="Labels.brackets.currentStatus"
              additionalText={currentGameDay?.user_status}
            />
            <Button
              onPress={() => {
                setStatusSelected(!statusSelected);
              }}
              width={Percentages.percent48}
              color={Color.white}
              role={
                statusSelected
                  ? ButtonRole.primary
                  : ButtonRole.transparentContainerYellow
              }
              title={updateStatusTitle}
              style={GameInfoStyles.statusUpdateOption}
            />
            <View style={GameInfoStyles.sheetButtonRowContainer}>
              <Button
                width={Percentages.percent45}
                color={Color.white}
                title="Buttons.CANCEL"
                role={ButtonRole.transparentContainerYellow}
                onPress={() => setShowUpdateStatusSheet(false)}
                activeOpacity={Opacity.opacity8}
              />
              <Button
                width={Percentages.percent45}
                color={Color.white}
                title="Buttons.SAVE"
                role={ButtonRole.primary}
                loading={isLoading}
                showLoadingIndicator
                onPress={() => {
                  _handleUpdateGameDayStatus();
                }}
                activeOpacity={Opacity.opacity8}
              />
            </View>
          </View>
        </>
      </CustomBottomSheet>
      <CustomBottomSheet
        animationType={ANIMATION_TYPE.SLIDE}
        closeActionSheet
        onClose={() => {
          setShowInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        showBlurBackground
        containerStyle={GameInfoStyles.updateSheetContainer}
        visible={showInviteAcceptedSheet}>
        <>
          <View style={GameInfoStyles.updateSheetHeader}>
            <View style={globalStyles.flex1}>
              <Text
                fontSize={FontSizes.fontMedium3}
                fontFamily={Fonts.workSansSemiBold}
                content="Labels.brackets.inviteAccepted"
                lineHeight={Spacing.large3}
              />
            </View>
            <TouchableOpacity
              onPress={() => {
                setShowInviteAcceptedSheet(false);
                setUpdateStatus('');
              }}>
              <CrossIcon />
            </TouchableOpacity>
          </View>
          <View style={GameInfoStyles.sheetContentWrapper}>
            <Text
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content="Labels.brackets.thankyouForAccepting"
              color={Color.textLight}
            />
            <View style={GameInfoStyles.rowContainer}>
              <Text
                fontFamily={Fonts.sfProMedium}
                fontSize={FontSizes.fontMedium1}
                lineHeight={Spacing.large3}
                content="Labels.brackets.nextGameDay"
                style={GameInfoStyles.nextGameDayText}
                additionalText=" "
              />
              <Text
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontMedium1}
                lineHeight={Spacing.large3}
                content={moment(currentGameDay?.StartTime).format(
                  DateFormat.dddd_MMM_DD,
                )}
                color={Color.textLight}
                style={GameInfoStyles.nextGameDayText}
              />
            </View>
            <Text
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content="Labels.brackets.pleaseSetYourStatus"
              color={Color.textLight}
            />
            {currentGameDay?.is_waiting && (
              <Text
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontMedium1}
                lineHeight={Spacing.large3}
                content="Labels.brackets.currentGameDayIsFull"
                color={Color.textLight}
                style={GameInfoStyles.currentGameDayFullText}
              />
            )}
            <View style={GameInfoStyles.statusButtonRowContainer}>
              <Button
                onPress={() => setUpdateStatus(updateStatusApiEnum.not_paying)}
                width={Percentages.percent48}
                color={Color.white}
                role={
                  updateStatus === updateStatusApiEnum.not_paying
                    ? ButtonRole.primary
                    : ButtonRole.transparentContainerYellow
                }
                title={'Buttons.NOT_PLAYING'}
              />
              <Button
                onPress={() => {
                  if (currentGameDay?.is_waiting) {
                    setUpdateStatus(updateStatusApiEnum.waitlisted);
                  } else {
                    setUpdateStatus(updateStatusApiEnum.playing);
                  }
                }}
                width={Percentages.percent48}
                color={Color.white}
                role={
                  updateStatus === updateStatusApiEnum.waitlisted ||
                  updateStatus === updateStatusApiEnum.playing
                    ? ButtonRole.primary
                    : ButtonRole.transparentContainerYellow
                }
                title={
                  currentGameDay?.is_waiting
                    ? 'Buttons.WAITING_LIST'
                    : 'Buttons.PLAYING'
                }
              />
            </View>
            <View style={GameInfoStyles.inviteAcceptButtonContainer}>
              <Button
                width={Percentages.percent45}
                color={Color.white}
                title="Buttons.CANCEL"
                role={ButtonRole.transparentContainerYellow}
                onPress={() => setShowInviteAcceptedSheet(false)}
                activeOpacity={Opacity.opacity8}
              />
              <Button
                width={Percentages.percent45}
                color={Color.white}
                title="Buttons.SAVE"
                role={ButtonRole.primary}
                onPress={_handleUpdateGameDayStatus}
                activeOpacity={Opacity.opacity8}
              />
            </View>
          </View>
        </>
      </CustomBottomSheet>
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showDeclineModal}
        setSheetVisible={setShowDeclineModal}
        onPressFilledButton={() => setShowDeclineModal(false)}
        onPressTransparentButton={() => {
          setShowDeclineModal(false);
          setTimeout(() => {
            _handleUpdateRequestStatus(GameRequestStatus.deleted);
          }, Timeout.timeout200);
        }}
        filledButtonTitle={'Buttons.CANCEL'}
        transparentButtonTitle="Buttons.YES"
        buttonDirection={FlexDirection.row}
        content="Alert.decliningTheInvitation"
        contentStyle={GameInfoStyles.contentTextStyle}
        modalContainerStyle={GameInfoStyles.alertBoxContainer}
        buttonContainerStyle={GameInfoStyles.alertModalButtonWrapper}>
        <Text
          fontSize={FontSizes.fontSmall4}
          fontFamily={Fonts.workSansMedium}
          content="Alert.areYouSureWantToDeclineInvitation"
        />
      </CommonAlertModal>
      <ComingSoonModal
        onRequestClose={() => setShowComingSoonModal(false)}
        visible={showComingSoonModal}
      />
    </CommonSafeAreaView>
  );
};

export default GameDetails;
