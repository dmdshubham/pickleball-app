import { PlusBlack } from '@assets/images';
import GameNotAcceptedButton from '@components/BracketBuilder/UI/Game/GameNotAcceptButton';
import { Fragment, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { EmptyFriendsIcon } from '@assets/images';
import ScrollableTabs from '@components/BracketBuilder/UI/Game/ScrollableTabs';
import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ProfileRatingCard from '@components/ProfileRatingCard';
import {
  Color,
  CountInt,
  DateFormat,
  Durations,
  FlexDirection,
  Fonts,
  FontSizes,
  Length,
  Percentages,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import { AppDispatch, RootState } from '@redux/store';
import JoinGameSuccessPopup from '@screens/GameInfo/JoinGameSuccessPopup';
import { pop } from '@utils/navUtils';
import { useEffect } from 'react';
import { scrollableTabs } from '../../../data/DummyDataList';
import GameListEmptyView from '../components/GameListEmptyView';
import { bracketBuilderStyles } from '../styles';
import {
  GameDayTypeProps,
  GamesCreatedProps,
  InviteAcceptResponseTypes,
  Members,
  UpdatedGameInvitations,
} from '../types';
import { styles } from './style';
import { fixUserDuprRating, rf } from '@utils/commonUtils';
import {
  NavigationProp,
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from '@react-navigation/native';
import Text from '@components/Text';
import {
  resetActionStatus,
  resetGameInvitationsData,
} from '@redux/reducers/gameRequestSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import {
  resetJoinGameStatus,
  setActivePlayerTypeIndex,
} from '@redux/reducers/inviteToGameSlice';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import {
  BracketBuilderEnum,
  GameRequestStatus,
  PickupGameStatusType,
  Status,
  updateStatusApiEnum,
} from '@enums/ENUM';
import {
  getSingleGameDayDetails,
  postUpdateGameStatus,
  putUpdateGameDayStatus,
} from '@redux/reducers/bracketsSlice';
import { ShowGlobalToast } from '@utils/toastProvider';
import CommonAlertModal from '@components/CommonAlertModal';
import {
  InviteAcceptedSheet,
  PublicInviteAcceptedSheet,
} from '../components/InviteAcceptedSheet';
import moment from 'moment-timezone';
import globalStyles from '@styles/globalStyles';

interface RenderProfileProps {
  item: {
    email: string;
    first_name: string;
    handle: string | null;
    last_name: string;
    profile_image: string;
    status: string;
    uuid: string;
  };
}

const GamesCreated = ({
  isGameAccepted,
  isOrganizer,
  gameDayData,
  isInviteEnable,
  isPrivateGame,
  isRepeated,
}: GamesCreatedProps) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const [isInviteListNotPrepared, setIsInviteListNotPrepared] =
    useState<boolean>(true);
  const [isInviteAccepted, setIsInviteAccepted] =
    useState<boolean>(isGameAccepted);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const { getPickupGameData } = useGetPickupGameDetails();

  const gameId = gameDayData?.PickupGameUUID;
  const gameDayId = gameDayData?.UUID;

  const { activePlayerTypeIndex } = useSelector(
    (state: RootState) => state.reducer.inviteToGame,
  );
  useEffect(() => {
    setActiveTab(activePlayerTypeIndex);
  }, [activePlayerTypeIndex]);

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { gameInvitations, getPickupGameInvitations } = useGameRequest();

  const isFocused = useIsFocused();
  const [updatedGameInvitations, setUpdatedGameInvitations] =
    useState<UpdatedGameInvitations | null>(null);

  const [activeTab, setActiveTab] = useState<number>(0);
  const [memberList, setMemberList] = useState<Members[] | null>(null);
  const [showInviteAcceptedSheet, setShowInviteAcceptedSheet] =
    useState<boolean>(false);
  const [showDeclineModal, setShowDeclineModal] = useState<boolean>(false);
  const [showDeleteInviteModal, setShowDeleteInviteModal] =
    useState<boolean>(false);
  const [loadingButtons, setLoadingButtons] = useState<{
    [key: string]: boolean;
  }>({});
  const [playerUid, setPlayerUid] = useState<string>('');
  const [updateStatus, setUpdateStatus] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentGameDay, setCurrentGameDay] = useState<GameDayTypeProps>();
  const [requestUpdateType, setRequestUpdateType] = useState<string>('');
  const [showPublicInviteAcceptedSheet, setShowPublicInviteAcceptedSheet] =
    useState<boolean>(false);
  const [acceptReqInfo, setAcceptReqInfo] =
    useState<InviteAcceptResponseTypes>();

  const hideStatusChangeOption =
    currentGameDay?.Status === PickupGameStatusType.MatchStarted ||
    currentGameDay?.Status === PickupGameStatusType.PoolsCreated ||
    currentGameDay?.Status === PickupGameStatusType.OptIn;
  useEffect(() => {
    if (gameDayData) {
      setCurrentGameDay(gameDayData);
    }
  }, [gameDayData]);

  useEffect(() => {
    if (isFocused) {
      setIsInviteListNotPrepared(true);
    }
    return () => {
      dispatch(resetGameInvitationsData());
      dispatch(resetJoinGameStatus());
      setUpdatedGameInvitations(null);
    };
  }, [isFocused]);

  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        setIsInviteListNotPrepared(true);
        getPickupGameInvitations(gameId, gameDayId);
      }
      // REDIRECTING TO THE TAB ON THE BASIS OF PLAYER STATUS
      if (gameDayData?.user_status === BracketBuilderEnum.WAITING) {
        dispatch(setActivePlayerTypeIndex(CountInt.count2));
      } else if (gameDayData?.user_status === BracketBuilderEnum.PENDING) {
        dispatch(setActivePlayerTypeIndex(CountInt.count3));
      } else if (gameDayData?.user_status === BracketBuilderEnum.NOT_PLAYING) {
        dispatch(setActivePlayerTypeIndex(CountInt.count1));
      } else {
        dispatch(setActivePlayerTypeIndex(CountInt.count0));
      }
      return () => {
        dispatch(setActivePlayerTypeIndex(CountInt.count0));
      };
    }, [gameId, gameDayId, gameDayData?.user_status, dispatch]),
  );

  useEffect(() => {
    if (gameInvitations?.response) {
      const updatedResponse = JSON.parse(
        JSON.stringify(gameInvitations?.response?.player_status),
      );
      scrollableTabs.forEach(item => {
        const key = item.label.toLowerCase().replace(' ', '_');
        if (updatedResponse[key] !== undefined) {
          updatedResponse[key] = {
            ...updatedResponse[key],
            label: item?.label,
          };
        }
      });
      setUpdatedGameInvitations({
        ...gameInvitations,
        response: updatedResponse,
      });
    }
  }, [gameInvitations, scrollableTabs]);

  const [showJoinSuccess, setShowJoinSuccess] = useState<boolean>(false);

  const handleScrollableTabPress = (index: number) => {
    setActiveTab(index);
  };

  const getMemberListByTabId = (tabId: number) => {
    const tabsArray = Object.values(updatedGameInvitations?.response || {});
    if (tabId >= Length.length0 && tabId < tabsArray.length) {
      setMemberList(tabsArray[tabId].list);
      setIsInviteListNotPrepared(false);
      return tabsArray[tabId].list;
    } else {
      setMemberList([]);
      setIsInviteListNotPrepared(false);
      return [];
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (updatedGameInvitations?.response) {
        getMemberListByTabId(activeTab);
      }
    }, [activeTab, updatedGameInvitations?.response]),
  );

  const _handleSingleGameDayDetails = (
    game_day_id: string,
    game_id: string,
  ) => {
    setIsLoading(true);
    dispatch(
      getSingleGameDayDetails({
        gameDayId: game_day_id,
        gameId: game_id,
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

  const _handleUpdateGameDayStatus = (
    updateStatus: string,
    player_id: string,
  ) => {
    if (currentGameDay) {
      setLoadingButtons(prev => ({ ...prev, [player_id]: true }));
      setIsLoading(true);
      dispatch(
        putUpdateGameDayStatus({
          game_day_id: currentGameDay.UUID,
          status: updateStatus,
          player_id: player_id,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            getPickupGameInvitations(
              currentGameDay.PickupGameUUID,
              currentGameDay.UUID,
            );
            _handleSingleGameDayDetails(
              currentGameDay.UUID,
              currentGameDay.PickupGameUUID,
            );
          }
        })
        .finally(() => {
          setLoadingButtons(prev => {
            const updatedState = { ...prev };
            delete updatedState[player_id];
            return updatedState;
          });
          setIsLoading(false);
          setShowInviteAcceptedSheet(false);
          setShowPublicInviteAcceptedSheet(false);
        });
    }
  };
  const _handleUpdateRequestStatus = (status: string, player_id: string) => {
    if (currentGameDay && userData?.uuid) {
      setLoadingButtons(prev => ({ ...prev, [player_id]: true }));
      dispatch(
        postUpdateGameStatus({
          game_id: currentGameDay?.PickupGameUUID,
          status: status,
          player_id: player_id,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            if (status === GameRequestStatus.accepted) {
              setAcceptReqInfo(res?.payload as InviteAcceptResponseTypes);
              _handleSingleGameDayDetails(
                currentGameDay?.UUID,
                currentGameDay?.PickupGameUUID,
              );
              setTimeout(() => {
                isPrivateGame
                  ? setShowInviteAcceptedSheet(true)
                  : setShowPublicInviteAcceptedSheet(true);
              });
            } else if (status === GameRequestStatus.deleted && !isOrganizer) {
              pop(2);
              setPlayerUid('');
            } else {
              ShowGlobalToast(
                'Labels.toast.invitationRevoked',
                ToastEnumType.success,
                Durations.High,
                ToastEnumType.modal,
              );
              setPlayerUid('');
            }
            getPickupGameInvitations(
              currentGameDay.PickupGameUUID,
              currentGameDay?.UUID,
            );
          }
        })
        .finally(() => {
          setLoadingButtons(prev => {
            const updatedState = { ...prev };
            delete updatedState[player_id];
            return updatedState;
          });
          setRequestUpdateType('');
        });
    }
  };

  const handleStatusButton = (player_status: string, user_id: string) => {
    if (player_status === BracketBuilderEnum.PLAYING) {
      _handleUpdateGameDayStatus(updateStatusApiEnum.not_paying, user_id);
    } else if (
      player_status === BracketBuilderEnum.NOT_PLAYING &&
      !currentGameDay?.is_waiting
    ) {
      _handleUpdateGameDayStatus(updateStatusApiEnum.playing, user_id);
    } else if (
      player_status === BracketBuilderEnum.NOT_PLAYING &&
      currentGameDay?.is_waiting
    ) {
      _handleUpdateGameDayStatus(updateStatusApiEnum.waitlisted, user_id);
    } else if (player_status === BracketBuilderEnum.WAITING) {
      _handleUpdateGameDayStatus(updateStatusApiEnum.not_paying, user_id);
    }
  };

  const handleDeletePlayer = (player_id: string) => {
    setPlayerUid(player_id);
    setShowDeleteInviteModal(true);
  };

  const handlePressAccept = (player_id: string) => {
    _handleUpdateRequestStatus(GameRequestStatus.accepted, player_id);
  };

  const handlePressDecline = (player_id: string) => {
    setRequestUpdateType(GameRequestStatus.deleted);
    setShowDeclineModal(true);
    setPlayerUid(player_id);
  };

  const renderProfiles = ({ item }: RenderProfileProps) => {
    const userDetails = {
      userName:
        item?.first_name + ' ' + item?.last_name + ' ' + item?.name_suffix,
      userId: item?.uuid,
      profileImage: item?.profile_image,
      ratings: `D: ${fixUserDuprRating(item?.rating_doubles)}  S: ${fixUserDuprRating(item?.rating_singles)}  SS: ${fixUserDuprRating(item?.rating_skinny_singles)}`,
    };

    const buttonTitle =
      item?.status === BracketBuilderEnum.PLAYING ||
      item?.status === BracketBuilderEnum.WAITING
        ? 'Buttons.OPT_OUT'
        : item?.status === BracketBuilderEnum.PENDING
          ? 'Buttons.DELETE'
          : item?.status === BracketBuilderEnum.NOT_PLAYING &&
              currentGameDay?.is_waiting
            ? 'Buttons.WAIT_LIST'
            : 'Buttons.OPT_IN';

    const isLoggedInUser =
      userDetails.userId?.toLowerCase() === userData?.uuid?.toLowerCase();
    if (isLoggedInUser) {
      userDetails.userName = t('Labels.setStatus.You');
    }
    const showStatusButtons = isOrganizer
      ? true
      : !isOrganizer &&
          isLoggedInUser &&
          item?.status !== BracketBuilderEnum.PENDING
        ? true
        : false;

    return (
      <ProfileRatingCard
        userDetails={userDetails}
        allowStatusChangeOption={!hideStatusChangeOption && showStatusButtons}
        showAcceptDeclineOption={
          !hideStatusChangeOption &&
          item?.status === BracketBuilderEnum.PENDING &&
          isLoggedInUser
        }
        buttonTitle={buttonTitle}
        onPressButton={() => {
          if (item?.status === BracketBuilderEnum.PENDING && isLoggedInUser) {
            handleDeletePlayer(item?.uuid);
          } else {
            handleStatusButton(item.status, item?.uuid);
          }
        }}
        onPressAccept={() => handlePressAccept(item?.uuid)}
        onPressDecline={() => handlePressDecline(item?.uuid)}
        buttonIndicator={loadingButtons[item?.uuid]}
        acceptBtnIndicator={
          loadingButtons[item?.uuid] &&
          requestUpdateType !== GameRequestStatus.deleted
        }
        deleteBtnIndicator={
          loadingButtons[item?.uuid] &&
          requestUpdateType === GameRequestStatus.deleted
        }
        style={styles.playerContainerStyle}
        nameTextStyle={styles.playerNameTextStyle}
        showRating
        ratingContainerStyle={styles.playerRatingContainer}
        profileImageStyle={styles.nameRatingContainer}
      />
    );
  };

  const continueJoinGame = () => {
    setIsInviteAccepted(true);
    setShowJoinSuccess(false);
  };

  const undoJoinGame = () => {
    setIsInviteAccepted(true);
    setShowJoinSuccess(false);
  };
  const ListEmptyComponent = () => {
    return (
      <View style={{ alignItems: 'center' }}>
        <EmptyFriendsIcon fillRule="evenodd" style={styles.emptyFriendsIcon} />
        <View style={bracketBuilderStyles.descriptionText}>
          <Text
            content="Labels.common.notInvitedAnyPlayersDes"
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontMedium1)}
            color={Color.lightWhite}
          />
        </View>
      </View>
    );
  };

  useEffect(() => {
    setIsInviteAccepted(isGameAccepted);
  }, [isGameAccepted]);

  const onRefresh = () => {
    setRefreshing(true);
    if (gameId && gameDayId) {
      getPickupGameInvitations(gameId, gameDayId);
      setTimeout(() => {
        setRefreshing(false);
      }, Timeout.Timeout700);
    }
  };

  const isShowTabs =
    updatedGameInvitations &&
    (updatedGameInvitations?.response?.playing?.count > CountInt.count0 ||
      updatedGameInvitations?.response?.not_playing?.count > CountInt.count0 ||
      updatedGameInvitations?.response?.waitlist?.count > CountInt.count0 ||
      updatedGameInvitations?.response?.no_reply?.count > CountInt.count0);

  const deviceTimezone = moment.tz.guess();

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      {isInviteListNotPrepared ? (
        <ActivityIndicatorComponent
          visible={isInviteListNotPrepared}
          withModal={false}
        />
      ) : (
        <View
          style={[globalStyles.backgroundColorJetBlack, globalStyles.flex1]}>
          {!isShowTabs ? <ListEmptyComponent /> : null}
          <Fragment>
            {isShowTabs && updatedGameInvitations?.response && (
              <ScrollableTabs
                tabs={updatedGameInvitations?.response}
                onTabChange={handleScrollableTabPress}
                activeTab={activeTab}
              />
            )}
            {isShowTabs ? (
              <FlatList
                data={memberList}
                extraData={memberList}
                scrollEnabled={true}
                keyExtractor={item => item?.uuid?.toString()}
                renderItem={renderProfiles}
                contentContainerStyle={styles.playerList}
                ListEmptyComponent={<GameListEmptyView tab={activeTab} />}
                showsVerticalScrollIndicator={false}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    tintColor={Color.white}
                    colors={[Color.white]}
                  />
                }
              />
            ) : null}
          </Fragment>
        </View>
      )}
      {/* TODO: AS PER THE NEW UI I HAVE COMMENTED THIS BUTTONS */}
      {/* {!isInviteAccepted && (
        <GameNotAcceptedButton
          handlePressAccept={handlePressAccept}
          handlePressDecline={handlePressDecline}
          isBackBtn={false}
          customStyle={styles.bottomBtnContainer}
        />
      )} */}
      {showJoinSuccess && (
        <JoinGameSuccessPopup
          onContinue={continueJoinGame}
          isUndoEnable={false}
          undoJoin={undoJoinGame}
        />
      )}
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showDeclineModal}
        setSheetVisible={setShowDeclineModal}
        onPressFilledButton={() => setShowDeclineModal(false)}
        onPressTransparentButton={() => {
          setShowDeclineModal(false);
          setTimeout(() => {
            _handleUpdateRequestStatus(GameRequestStatus.deleted, playerUid);
          }, Timeout.timeout200);
        }}
        filledButtonTitle={'Buttons.CANCEL'}
        transparentButtonTitle="Buttons.YES"
        buttonDirection={FlexDirection.row}
        content="Alert.decliningTheInvitation"
        contentStyle={styles.contentTextStyle}
        modalContainerStyle={styles.alertBoxContainer}
        buttonContainerStyle={styles.alertModalButtonWrapper}>
        <Text
          fontSize={FontSizes.fontSmall4}
          fontFamily={Fonts.interRegular}
          content="Alert.areYouSureWantToDeclineInvitation"
          style={styles.areYouSureText}
        />
      </CommonAlertModal>
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showDeleteInviteModal}
        setSheetVisible={setShowDeleteInviteModal}
        onPressFilledButton={() => {
          setShowDeleteInviteModal(false);
          setTimeout(() => {
            _handleUpdateRequestStatus(GameRequestStatus.deleted, playerUid);
          }, Timeout.timeout200);
        }}
        onPressTransparentButton={() => {
          setShowDeleteInviteModal(false);
          setPlayerUid('');
        }}
        filledButtonTitle={'Buttons.YES'}
        transparentButtonTitle="Buttons.CANCEL"
        buttonDirection={FlexDirection.row}
        content="Alert.areYouSureWantToDeleteInvite"
        contentStyle={styles.deleteModalTextStyle}
        modalContainerStyle={styles.alertBoxContainer}
        buttonContainerStyle={styles.deleteInviteModalButtonWrapper}
      />
      <InviteAcceptedSheet
        onClose={() => {
          setShowInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        visible={showInviteAcceptedSheet}
        onPressClose={() => {
          setShowInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        onPressCancelButton={() => {
          setShowInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        onPressSaveButton={() => {
          if (userData) {
            _handleUpdateGameDayStatus(updateStatus, userData?.uuid);
          }
        }}
        isLoading={isLoading}
        currentGameDay={currentGameDay}
        nextGameDay={moment(currentGameDay?.StartTime)
          .tz(deviceTimezone)
          .format(DateFormat.ddd_MMM_DD_h_MM_A_z)}
        updateStatus={updateStatus}
        onPressNotPlaying={() => {
          setUpdateStatus(updateStatusApiEnum.not_paying);
        }}
        onPressPlaying={() => {
          if (currentGameDay?.is_waiting) {
            setUpdateStatus(updateStatusApiEnum.waitlisted);
          } else {
            setUpdateStatus(updateStatusApiEnum.playing);
          }
        }}
        isRepeated={isRepeated}
        gameDayInfo={{
          gameDayStartDate: acceptReqInfo?.next_game_day.StartTime,
          gameId: acceptReqInfo?.next_game_day.PickupGameUUID,
          gameDayId: acceptReqInfo?.next_game_day.UUID,
          userStatus: acceptReqInfo?.next_game_day.user_status,
          isWaiting: acceptReqInfo?.next_game_day.is_waiting,
        }}
      />
      <PublicInviteAcceptedSheet
        onClose={() => {
          setShowPublicInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        visible={showPublicInviteAcceptedSheet}
        onPressClose={() => {
          setShowPublicInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        onPressCancelButton={() => {
          setShowPublicInviteAcceptedSheet(false);
          setUpdateStatus('');
        }}
        onPressSaveButton={() => {
          if (userData) {
            _handleUpdateGameDayStatus(updateStatus, userData?.uuid);
          }
        }}
        isLoading={isLoading}
        currentGameDay={currentGameDay}
        nextGameDay={moment(currentGameDay?.StartTime)
          .tz(deviceTimezone)
          .format(DateFormat.ddd_MMM_DD_h_MM_A_z)}
        updateStatus={updateStatus}
        onPressPlaying={() => {
          if (currentGameDay?.is_waiting) {
            setUpdateStatus(updateStatusApiEnum.waitlisted);
          } else {
            setUpdateStatus(updateStatusApiEnum.playing);
          }
        }}
        isRepeated={
          acceptReqInfo?.repeated === BracketBuilderEnum.REPEAT_NEVER
            ? false
            : true
        }
        gameDayInfo={{
          gameDayStartDate: acceptReqInfo?.next_game_day.StartTime,
          gameId: acceptReqInfo?.next_game_day.PickupGameUUID,
          gameDayId: acceptReqInfo?.next_game_day.UUID,
          userStatus: acceptReqInfo?.next_game_day.user_status,
          isWaiting: acceptReqInfo?.next_game_day.is_waiting,
        }}
      />
    </CommonSafeAreaView>
  );
};

export default GamesCreated;
