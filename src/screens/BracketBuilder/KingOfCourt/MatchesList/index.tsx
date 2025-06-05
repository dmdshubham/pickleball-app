import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
  Alert,
  RefreshControl,
} from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  Durations,
  FlexDirection,
  FontSizes,
  Fonts,
  Opacity,
  Percentages,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import Text from '@components/Text';
import {
  bracketBuilderStyles,
  createAndPlayStyles,
} from '@screens/BracketBuilder/styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { styles } from './styles';
import RefreshIcon from '@assets/images/refreshIcon';
import {
  FriendsDataPropType,
  MatchesListProps,
  MatchPlayerTypeProps,
  SwitchTabPropsTypes,
} from '@screens/BracketBuilder/types';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import SubPlayerModal from '@screens/BracketBuilder/components/SubPlayerModal';
import PlayerSearchModal from '@screens/BracketBuilder/components/PlayerSearchModal';
import PlayerStatusBadge from '@screens/BracketBuilder/components/PlayerStatusBadge';
import { alertBox, formatNumber, rf } from '@utils/commonUtils';
import EditableScoreCard from '@screens/BracketBuilder/components/EditableScoreCard';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  MatchCompletedEnum,
  MatchStatusEnum,
  PickupGameStatusType,
  Status,
} from '@enums/ENUM';
import { usePickupGames } from '@redux/hooks/usePickupGames';
import { useTranslation } from 'react-i18next';
import { updatePoolsMatches } from '../../../../models/bracketMatchesModal';
import { useFocusEffect } from '@react-navigation/native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import {
  postCreateMatchFromPools,
  setActiveMatchPoolIndex,
  updateMatchesScoreFormat,
  patchSubstitutePlayer,
} from '@redux/reducers/bracketsSlice';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { errorMessage } from '@constants/errorMessage';
import { push } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { startOverMatchesThunk } from '@redux/reducers/startOverMatchesSlice';
import { useGameComplete } from '@screens/BracketBuilder/LeaderBoard/hooks/useGameComplete';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { ShowGlobalToast, Toast } from '@utils/toastProvider';
import { UpdatedMatchesType } from '../../../../types/common';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';

export interface GameCardItemProps {
  item: UpdatedMatchesType;
  index: number;
}

const MatchesList = ({
  gameDayId,
  isOrganizer,
  pickupGameInfo,
  gameId,
  setActiveTabId,
  setGameDayData,
}: MatchesListProps) => {
  const {
    loading,
    poolMatchLoading,
    matchesPools,
    poolMatches,
    fetchPoolIdAndSize,
    getMatchesFromPool,
    dispatch,
    CancelMatch,
    UnCancelMatch,
  } = usePickupGames();
  const { t } = useTranslation();
  const { activeMatchPoolIndex } = useSelector(
    (state: RootState) => state.reducer.bracketGame,
  );
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();
  const [activeRound, setActiveRound] = useState(CountInt.count0);
  const [openCompletedModal, setOpenCompletedModal] = useState<boolean>(false);
  const [openNewRoundModal, setOpenNewRoundModal] = useState<boolean>(false);
  const [openCompleteGameModal, setOpenCompleteGameModal] =
    useState<boolean>(false);
  const [startOverModal, setStartOverModal] = useState<boolean>(false);
  const [openCancelGameModal, setOpenCancelGameModal] =
    useState<boolean>(false);
  const [showUnCancelGameModal, setShowUnCancelGameModal] =
    useState<boolean>(false);
  const [backToRoundModal, setBackToRoundModal] = useState<boolean>(false);
  const [showSubPlayerModal, setShowSubPlayerModal] = useState<boolean>(false);
  const [showSearchPlayerModal, setShowSearchPlayerModal] =
    useState<boolean>(false);
  const [showSubstituteAlert, setShowSubstituteAlert] =
    useState<boolean>(false);
  const [outPlayerDetails, setOutPlayerDetails] = useState<
    MatchPlayerTypeProps | undefined
  >(undefined);
  const [inPlayerDetails, setInPlayerDetails] = useState<
    FriendsDataPropType | undefined
  >(undefined);
  const [playerCount, setPlayerCount] = useState<number>(CountInt.count0);
  const { getGameDayDetails, gameDayData, gameDayLoading } =
    usePickupGameDayDetail();

  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        getGameDayDetails(gameId, gameDayId);
      }
      if (activeMatchPoolIndex) {
        setActiveRound(activeMatchPoolIndex);
      }
    }, [gameId, gameDayId, activeMatchPoolIndex]),
  );

  useEffect(() => {
    getScoreFormatsList();
  }, []);

  useEffect(() => {
    if (gameDayData?.Status === PickupGameStatusType.MatchStarted) {
      setGameDayData && setGameDayData(gameDayData);
    }
  }, [gameDayData?.Status]);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const cardRefs = useRef<{ show: () => void; hide: () => void } | null>(null);
  const [allGamePlayers, setAllGamePlayers] = useState<{
    match_uuid: string;
    playersList: MatchPlayerTypeProps[];
  }>();
  const { patchGameCompleteCall } = useGameComplete();
  const matchIdRef = useRef<string>('');
  const [cancelMatchLoading, setCancelMatchLoading] = useState<boolean>(false);
  const [showErrorToast, setShowErrorToast] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useEffect(() => {
    if (
      gameDayData &&
      (gameDayData?.Status === PickupGameStatusType.PoolsCreated ||
        gameDayData?.Status === PickupGameStatusType.MatchStarted ||
        gameDayData?.Status === PickupGameStatusType.GameComplete) &&
      gameDayId
    ) {
      fetchPoolIdAndSize(gameDayId);
    }
  }, [gameDayId, gameDayData?.Status]);

  useFocusEffect(
    useCallback(() => {
      if (
        (gameDayData?.Status === PickupGameStatusType.MatchStarted ||
          gameDayData?.Status === PickupGameStatusType.GameComplete) &&
        matchesPools &&
        matchesPools?.pools.length > CountInt.count0
      ) {
        _handlePoolTabChange({
          tabItem: matchesPools.pools[activeRound],
          idx: activeRound,
        });
      }
    }, [matchesPools?.pools, gameDayData?.Status, activeRound]),
  );

  const handleClickOutside = () => {
    cardRefs.current?.hide();
  };

  const handleChangeScore = (scoreId: string, uuid: string) => {
    const params = {
      uuid: uuid,
      score_format_id: scoreId,
    };
    dispatch(updateMatchesScoreFormat(params)).then(response => {
      if (response.meta.requestStatus === Status.FULLFILLED) {
        let successMessage = response?.payload?.message;
        ShowGlobalToast(
          successMessage as string,
          ToastEnumType.success,
          Durations.VeryHigh,
          ToastEnumType.modal,
        );
        matchesPools &&
          _handlePoolTabChange({
            tabItem: matchesPools?.pools[activeRound],
            idx: activeRound,
          });
      }
    });
  };

  const _handleCancelGame = () => {
    setOpenCancelGameModal(false);
    if (matchIdRef.current) {
      setCancelMatchLoading(true);
      dispatch(CancelMatch(matchIdRef.current))
        .then(cancelRes => {
          if (cancelRes.meta?.requestStatus === Status.FULLFILLED) {
            let successMessage = cancelRes.payload?.message;
            ShowGlobalToast(
              successMessage,
              ToastEnumType.success,
              Durations.VeryHigh,
              ToastEnumType.modal,
            );
            matchIdRef.current = '';
            matchesPools &&
              _handlePoolTabChange({
                tabItem: matchesPools?.pools[activeRound],
                idx: activeRound,
              });
          }
        })
        .finally(() => setCancelMatchLoading(false));
    }
  };

  const _handleUnCancelGame = () => {
    setShowUnCancelGameModal(false);
    if (matchIdRef.current) {
      setCancelMatchLoading(true);
      dispatch(UnCancelMatch(matchIdRef.current))
        .then(uncancelRes => {
          if (uncancelRes.meta?.requestStatus === Status.FULLFILLED) {
            let successMessage = uncancelRes.payload?.message;
            ShowGlobalToast(
              successMessage,
              ToastEnumType.success,
              Durations.VeryHigh,
              ToastEnumType.modal,
            );
            matchIdRef.current = '';
            matchesPools &&
              _handlePoolTabChange({
                tabItem: matchesPools?.pools[activeRound],
                idx: activeRound,
              });
          }
        })
        .finally(() => setCancelMatchLoading(false));
    }
  };

  const renderItem = ({ item, index }: GameCardItemProps) => {
    const gameType =
      pickupGameInfo?.pickup_game?.format_id === CountInt.count7 ||
      pickupGameInfo?.pickup_game?.format_id === CountInt.count1
        ? BracketFormatEnum.DOUBLES
        : BracketFormatEnum.SINGLES;

    const isGameCancelled =
      Number(item?.match_status) === MatchStatusEnum.COMPLETED_MATCH_STATUS &&
      Number(item?.match_completed_type) ===
        MatchCompletedEnum.CANCELED_MATCH_COMPLETED_TYPE;

    const allPlayerOfMatch = [
      item.player_one_info,
      item?.player_two_info,
      item?.player_three_info,
      item?.player_four_info,
    ];
    const twoPlayerOfMatch = [item.player_one_info, item?.player_three_info];
    const subPlayerList =
      gameType === BracketFormatEnum.DOUBLES
        ? allPlayerOfMatch
        : twoPlayerOfMatch;

    const filterScoreFormat =
      scoreFormat &&
      scoreFormat?.filter(
        val => val.score_format_id === item.score_format_uuid,
      );

    const warningMessage = !pickupGameInfo?.pickup_game
      ?.allow_players_to_enter_score
      ? 'Labels.toast.enterScoreNotGivenAccess'
      : 'Labels.toast.enterScoreWarning';
    return (
      <EditableScoreCard
        topLeftText={t('Labels.brackets.match', {
          number: item?.match_number,
        })}
        ref={cardRefs}
        matchesScoreCard
        gameType={gameType}
        onClickCancelGame={() => {
          setOpenCancelGameModal(true);
          matchIdRef.current = item?.match_uuid;
        }}
        onPressSubPlayer={() => {
          setShowSubPlayerModal(true);
          setAllGamePlayers({
            match_uuid: item?.match_uuid,
            playersList: subPlayerList,
          });
        }}
        firstPlayerInfo={item?.player_one_info}
        secondPlayerInfo={item?.player_two_info}
        thirdPlayerInfo={item?.player_three_info}
        fourthPlayerInfo={item?.player_four_info}
        disabledPlayerButton
        scoreEditable={false}
        scoreFormatId={item?.score_format_uuid}
        roundScores={item?.scores}
        onPressScore={() => {
          if (
            !isOrganizer &&
            pickupGameInfo?.pickup_game?.allow_players_to_enter_score &&
            userData?.uuid &&
            item?.playersIds.includes(userData?.uuid)
          ) {
            push(screens.UPDATE_GAME_SCORE, {
              matchInfo: item,
              pickupGameDetails: pickupGameInfo,
              currentTabIndex: activeRound,
              isSingleRound:
                filterScoreFormat?.[CountInt.count0]?.max_games ===
                CountInt.count1,
              gameType: gameType,
            });
          } else if (isOrganizer) {
            push(screens.UPDATE_GAME_SCORE, {
              matchInfo: item,
              pickupGameDetails: pickupGameInfo,
              currentTabIndex: activeRound,
              isSingleRound:
                filterScoreFormat?.[CountInt.count0]?.max_games ===
                CountInt.count1,
              gameType: gameType,
            });
          } else {
            ShowGlobalToast(
              warningMessage,
              ToastEnumType.notice,
              Timeout.timeout100,
              ToastEnumType.modal,
            );
          }
        }}
        disabledScoreClick={isGameCancelled}
        handleOnChangeScore={val => handleChangeScore(val, item.match_uuid)}
        isOrganizer={isOrganizer}
        isGameComplete={
          gameDayData?.Status === PickupGameStatusType.GameComplete
        }
        isGameCancelled={isGameCancelled}
        onPressUnCancel={() => {
          setShowUnCancelGameModal(true);
          matchIdRef.current = item?.match_uuid;
        }}
      />
    );
  };

  const _handleSelectPlayer = (val: FriendsDataPropType) => {
    setInPlayerDetails(val);
    setShowSearchPlayerModal(false);
    setShowSubstituteAlert(true);
  };

  const _handleBlankSubstitution = () => {
    setInPlayerDetails(undefined);
    setShowSearchPlayerModal(false);
    setShowSubstituteAlert(true);
  };

  const SubstitutePlayerComponent = () => {
    let player_name = outPlayerDetails?.name.split(' ') ?? '';
    return (
      <View>
        <PlayerStatusBadge
          profileUrl={outPlayerDetails?.profile ?? ''}
          disabledTextButton={true}
          subTitle={player_name[CountInt.count1]}
          title={player_name[CountInt.count0]}
          buttonTitle="Labels.brackets.out"
        />
        <Text
          fontSize={rf(FontSizes.fontMedium5)}
          style={createAndPlayStyles.willBeReplacedText}
          content={'Labels.brackets.willBeReplacedBy'}
        />
        <PlayerStatusBadge
          profileUrl={inPlayerDetails?.profile_picture_url ?? ''}
          disabledTextButton={true}
          subTitle={formatNumber(inPlayerDetails?.phone ?? '')}
          title={
            inPlayerDetails?.first_name ?? 'Labels.brackets.unnamedSubstitution'
          }
          buttonTitle="Labels.brackets.in"
          backgroundColor={Color.dimGray}
          isBlankSubstitution={!inPlayerDetails}
        />
      </View>
    );
  };

  const _handlePoolTabChange = ({ tabItem, idx }: SwitchTabPropsTypes) => {
    setActiveRound(idx);
    getMatchesFromPool(tabItem.pool_id);
    setPlayerCount(tabItem.team_size);
    dispatch(setActiveMatchPoolIndex(idx));
  };

  let updateMatchesData = poolMatches
    ? updatePoolsMatches(poolMatches?.results?.system_matches_info)
    : [];

  const _handleStartMatches = async () => {
    if (gameDayId && matchesPools) {
      const poolsIds = matchesPools?.pools.map(val => val.pool_id);
      setIsLoading(true);
      try {
        await dispatch(
          postCreateMatchFromPools({
            poolIds: poolsIds,
            gameDayId: gameDayId,
          }),
        )
          .then(res => {
            if (res.meta.requestStatus === Status.FULLFILLED) {
              getGameDayDetails(gameId, gameDayId);
            }
          })
          .finally(() => setIsLoading(false));
      } catch (error) {
        sentryCaptureException(
          error,
          errorMessage.ERROR_START_MATCHES_FROM_POOLS,
        );
      } finally {
        setIsLoading(false);
      }
    }
  };
  const _handleStartOverMatches = () => {
    if (matchesPools) {
      setIsLoading(true);
      setStartOverModal(false);
      const poolsIds = matchesPools?.pools.map(val => val.pool_id);
      dispatch(
        startOverMatchesThunk({
          gameDayId: gameDayId,
          params: poolsIds,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            getGameDayDetails(gameId, gameDayId);
            setActiveTabId(BracketBuilderEnum.POOLS);
          }
        })
        .finally(() => setIsLoading(false));
    }
  };
  const _handleSubstituteButton = () => {
    if (inPlayerDetails?.uuid !== outPlayerDetails?.uuid) {
      let subPlayerParams = {
        match_uuid: allGamePlayers?.match_uuid,
        uuid_in: inPlayerDetails?.uuid ?? '',
        uuid_out: outPlayerDetails?.uuid,
        pool_id: matchesPools?.pools[activeRound].pool_id,
      };
      setShowSubstituteAlert(false);
      setCancelMatchLoading(true);
      dispatch(patchSubstitutePlayer(subPlayerParams))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            let successMessage = res.payload?.message;
            ShowGlobalToast(
              successMessage,
              ToastEnumType.success,
              Durations.VeryHigh,
              ToastEnumType.modal,
            );
            if (matchesPools) {
              _handlePoolTabChange({
                tabItem: matchesPools?.pools[activeRound],
                idx: activeRound,
              });
            }
            setOutPlayerDetails(undefined);
          }
        })
        .catch(() => setCancelMatchLoading(false))
        .finally(() => setCancelMatchLoading(false));
    } else {
      setShowErrorToast(true);
    }
  };
  const _handleGameDayComplete = useCallback(
    (game_day_id: string) => {
      setIsLoading(true);
      dispatch(patchGameCompleteCall(game_day_id))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            if (gameId) {
              getGameDayDetails(gameId, game_day_id);
            }
            setActiveTabId(BracketBuilderEnum.FINAL);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      _handlePoolTabChange({
        tabItem: matchesPools?.pools[activeRound],
        idx: activeRound,
      });
      setRefreshing(false);
    }, Timeout.timeout1Sec);
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      {loading || isLoading || gameDayLoading ? (
        <ActivityIndicatorComponent
          style={styles.indicatorBackground}
          withModal={false}
          visible={loading || isLoading || gameDayLoading}
        />
      ) : (
        <View style={styles.parentContainer}>
          <ActivityIndicatorComponent
            visible={poolMatchLoading || cancelMatchLoading}
          />
          {gameDayData?.Status === PickupGameStatusType.MatchStarted ||
          gameDayData?.Status === PickupGameStatusType.GameComplete ? (
            <>
              <ScrollView
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                  />
                }
                showsVerticalScrollIndicator={false}
                style={styles.container}>
                <TouchableWithoutFeedback onPress={handleClickOutside}>
                  <View>
                    {isOrganizer &&
                      gameDayData?.Status !==
                        PickupGameStatusType.GameComplete && (
                        <View style={styles.startMatchContainer}>
                          {/* Data is not coming from so comments as of now */}
                          {/* <Text
                          content={t('Labels.brackets.matchesRemaining', {
                            totalMatches: 11,
                          })}
                          fontFamily={Fonts.workSansMedium}
                          fontSize={FontSizes.fontMedium1}
                          style={styles.remainMatch}
                        /> */}
                          <TouchableOpacity
                            onPress={() => setStartOverModal(true)}
                            style={styles.startOverContainer}>
                            <Text
                              content={'Labels.brackets.startOver'}
                              fontFamily={Fonts.workSansMedium}
                              fontSize={FontSizes.fontMedium1}
                              style={styles.remainMatch}
                            />
                            <View style={styles.refreshIconView}>
                              <RefreshIcon />
                            </View>
                          </TouchableOpacity>
                        </View>
                      )}

                    {/* {isOrganizer && (
                      <TouchableOpacity
                        onPress={() => setBackToRoundModal(true)}
                        style={[styles.startOverContainer, styles.backRoundButton]}>
                        <Text
                          content={'Labels.brackets.backRound'}
                          fontFamily={Fonts.workSansMedium}
                          fontSize={FontSizes.fontMedium1}
                          style={styles.remainMatch}
                        />
                      </TouchableOpacity>
                    )} */}

                    {matchesPools && (
                      <ScrollView
                        showsHorizontalScrollIndicator={false}
                        horizontal
                        style={styles.roundsRow}>
                        {matchesPools?.pools.map((round, index) => (
                          <TouchableOpacity
                            key={index}
                            style={styles.roundsView}
                            onPress={() =>
                              _handlePoolTabChange({
                                tabItem: round,
                                idx: index,
                              })
                            }>
                            <Text
                              content={round?.title}
                              fontFamily={Fonts.workSansMedium}
                              fontSize={FontSizes.fontMedium1}
                              style={[
                                styles.roundText,
                                index === activeRound
                                  ? styles.roundActive
                                  : styles.roundInactive,
                              ]}
                            />
                            {index === activeRound ? (
                              <View style={styles.bottomBorder} />
                            ) : null}
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    )}
                    <Text
                      fontFamily={Fonts.sfProRegular}
                      fontSize={FontSizes.fontSmall2}
                      style={styles.poolDesTextStyle}
                      content={t('Labels.brackets.poolMatchDescription', {
                        pool: activeRound + CountInt.count1,
                        player: playerCount,
                        matches: poolMatches?.remaining_matches,
                      })}
                    />
                    <FlatList
                      data={updateMatchesData}
                      extraData={updateMatchesData}
                      renderItem={renderItem}
                      scrollEnabled={false}
                      keyExtractor={(_, index) => index?.toString()}
                      contentContainerStyle={styles.matchesListContentContainer}
                    />
                  </View>
                </TouchableWithoutFeedback>
              </ScrollView>
            </>
          ) : (
            <>
              {gameDayData && (
                <View style={bracketBuilderStyles.groupCreatedMatchesText}>
                  <Text
                    fontFamily={Fonts.sfProRegular}
                    fontSize={FontSizes.fontMedium1}
                    color={Color.white}
                    content={
                      isOrganizer &&
                      gameDayData?.Status === PickupGameStatusType.PoolsCreated
                        ? 'Labels.brackets.groupCreatedClickToStart'
                        : 'Labels.brackets.matchesNotStarted'
                    }
                  />
                </View>
              )}
              {isOrganizer &&
                gameDayData?.Status === PickupGameStatusType.PoolsCreated && (
                  <Button
                    onPress={_handleStartMatches}
                    activeOpacity={Opacity.opacity7}
                    color={Color.chineseBlack}
                    title={'Buttons.START_MATCHES'}
                    role={ButtonRole.primary}
                    style={bracketBuilderStyles.startMatchesButton}
                  />
                )}
            </>
          )}
          {isOrganizer &&
            gameDayData?.Status === PickupGameStatusType.MatchStarted && (
              <Button
                onPress={() => setOpenCompletedModal(true)}
                activeOpacity={Opacity.opacity7}
                color={Color.chineseBlack}
                title={'Buttons.COMPLETE_ALL_MATCHES'}
                role={ButtonRole.primary}
                style={styles.completeButtonStyle}
                width={Percentages.percent90}
              />
            )}
        </View>
      )}
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={startOverModal}
        onPressFilledButton={_handleStartOverMatches} // call start over api here with pool ids
        onPressTransparentButton={() => setStartOverModal(false)}
        setSheetVisible={setStartOverModal}
        content={'Labels.brackets.deleteAllRoundsDescription'}
        contentStyle={styles.whatWouldYouTextStyle}
        blurBackgroundColor={Color.transparentGrey90Per}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCancelGameModal}
        setSheetVisible={setOpenCancelGameModal}
        content={'Labels.brackets.cancelGameDesc'}
        onPressFilledButton={_handleCancelGame}
        onPressTransparentButton={() => {
          setOpenCancelGameModal(false);
          matchIdRef.current = '';
        }}
        blurBackgroundColor={Color.transparentGrey90Per}
        contentStyle={styles.whatWouldYouTextStyle}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showUnCancelGameModal}
        setSheetVisible={setShowUnCancelGameModal}
        content={'Labels.brackets.uncancelGameDes'}
        onPressFilledButton={_handleUnCancelGame}
        onPressTransparentButton={() => {
          setShowUnCancelGameModal(false);
          matchIdRef.current = '';
        }}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={backToRoundModal}
        setSheetVisible={setBackToRoundModal}
        content={'Labels.brackets.deleteAllMatchesRound'}
        onPressFilledButton={() => setBackToRoundModal(false)}
        onPressTransparentButton={() => setBackToRoundModal(false)}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCompletedModal}
        setSheetVisible={setOpenCompletedModal}
        content={'Labels.brackets.whatWouldYouLike'}
        onPressFilledButton={() => {
          setOpenCompletedModal(false);
          setOpenCompleteGameModal(true);
        }}
        filledButtonTitle={'Buttons.COMPLETE_AND_START_PLAYOFF'}
        buttonDirection={FlexDirection.column}
        hideTransparentButton
        blurBackgroundColor={Color.transparentGrey90Per}
        contentStyle={styles.whatWouldYouTextStyle}
        filledButtonStyle={styles.completeAndPlayOffBtn}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openNewRoundModal}
        setSheetVisible={setOpenNewRoundModal}
        content={'Labels.brackets.startNewRoundAlertMessage'}
        onPressFilledButton={() => setOpenNewRoundModal(false)}
        onPressTransparentButton={() => setOpenNewRoundModal(false)}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCompleteGameModal}
        setSheetVisible={setOpenCompleteGameModal}
        content={'Labels.brackets.completeGameDayAlertMessage'}
        onPressFilledButton={() => {
          setOpenCompleteGameModal(false);
          setTimeout(() => {
            _handleGameDayComplete(gameDayId);
          }, Timeout.timeout100);
        }}
        contentStyle={styles.whatWouldYouTextStyle}
        onPressTransparentButton={() => setOpenCompleteGameModal(false)}
        blurBackgroundColor={Color.transparentGrey90Per}
      />
      <SubPlayerModal
        data={allGamePlayers}
        onRequestClose={() => {
          setShowSubPlayerModal(false);
          setOutPlayerDetails(undefined);
        }}
        isVisible={showSubPlayerModal}
        selectedPlayer={outPlayerDetails}
        onPressItem={val => {
          setOutPlayerDetails(val);
          setShowSubPlayerModal(false);
          setShowSearchPlayerModal(true);
        }}
      />
      <PlayerSearchModal
        onPressArrowLeft={() => {
          setShowSearchPlayerModal(false);
          setOutPlayerDetails(undefined);
        }}
        onPressUser={_handleSelectPlayer}
        isVisible={showSearchPlayerModal}
        isMultiSelect={false}
        subPlayerDetails={outPlayerDetails}
        onPressBlankSubstitution={_handleBlankSubstitution}
      />
      <CommonAlertModal
        content={''}
        setSheetVisible={() => {
          setShowSubstituteAlert(false);
          setOutPlayerDetails(undefined);
          setInPlayerDetails(undefined);
        }}
        isSheetVisible={showSubstituteAlert}
        showBlurBackground
        onPressFilledButton={_handleSubstituteButton}
        onPressTransparentButton={() => {
          setShowSubstituteAlert(false);
          setOutPlayerDetails(undefined);
          setInPlayerDetails(undefined);
        }}
        filledButtonTitle={'Buttons.CONTINUE'}
        hideTextContent={true}
        transparentButtonTitle={'Buttons.CANCEL'}
        isShowToast={showErrorToast}
        onToastHide={() => setShowErrorToast(false)}
        toastMessage={{
          message: 'Alert.samePlayerAlert',
          type: ToastEnumType.error,
          duration: Timeout.timeout2Sec,
        }}>
        <SubstitutePlayerComponent />
      </CommonAlertModal>
    </CommonSafeAreaView>
  );
};

export default MatchesList;
