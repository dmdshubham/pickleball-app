import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  FlexDirection,
  FontSizes,
  Fonts,
  Opacity,
  Percentages,
} from '@constants/common';
import Text from '@components/Text';
import {
  bracketBuilderStyles,
  createAndPlayStyles,
} from '@screens/BracketBuilder/styles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { styles } from './styles';
import RefreshIcon from '@assets/images/refreshIcon';
import { friendList } from '../../../../data/DummyDataList';
import { FriendsDataPropType } from '@screens/BracketBuilder/types';
import Button from '@components/Button';
import CommonAlertModal from '@components/CommonAlertModal';
import SubPlayerModal from '@screens/BracketBuilder/components/SubPlayerModal';
import PlayerSearchModal from '@screens/BracketBuilder/components/PlayerSearchModal';
import PlayerStatusBadge from '@screens/BracketBuilder/components/PlayerStatusBadge';
import { alertBox, formatNumber, rf } from '@utils/commonUtils';
import EditableScoreCard from '@screens/BracketBuilder/components/EditableScoreCard';
import { BracketFormatEnum, PickupGameStatusType, Status } from '@enums/ENUM';
import { usePickupGames } from '@redux/hooks/usePickupGames';
import { useTranslation } from 'react-i18next';
import {
  GetPickupGameResponseTypes,
  UpdatedMatchesType,
} from '../../../../types/common';
import { updatePoolsMatches } from '../../../../models/bracketMatchesModal';
import { useFocusEffect } from '@react-navigation/native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import usePickupGameDayDetail from '@redux/hooks/usePickupGameDayDetail';
import {
  postCreateMatchFromPools,
  setActiveMatchPoolIndex,
  updateMatchesScoreFormat,
} from '@redux/reducers/bracketsSlice';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { errorMessage } from '@constants/errorMessage';
import { push } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { startOverMatchesThunk } from '@redux/reducers/startOverMatchesSlice';
import { useGameComplete } from '@screens/BracketBuilder/LeaderBoard/hooks/useGameComplete';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

interface MatchesListProps {
  gameDayId?: string;
  isOrganizer: boolean;
  pickupGameInfo?: GetPickupGameResponseTypes | null;
  currentGameDayInfo?: {
    uuid: string;
    start_time: string;
    user_status: string;
    status: string;
  };
  gameId?: string;
}
interface SwitchTabPropsTypes {
  tabItem: {
    pool_id: string;
    team_size: number;
  };
  idx: number;
}

interface GameCardItemProps {
  item: UpdatedMatchesType;
  index: number;
}

const MatchesList = ({
  gameDayId,
  isOrganizer,
  pickupGameInfo,
  gameId,
  currentGameDayInfo,
}: MatchesListProps) => {
  const {
    loading,
    matchesPools,
    poolMatches,
    fetchPoolIdAndSize,
    getMatchesFromPool,
    dispatch,
  } = usePickupGames();

  const { t } = useTranslation();
  const { activeMatchPoolIndex } = useSelector(
    (state: RootState) => state.reducer.bracketGame,
  );
  const [activeRound, setActiveRound] = useState(CountInt.count0);
  const [openCompletedModal, setOpenCompletedModal] = useState<boolean>(false);
  const [openNewRoundModal, setOpenNewRoundModal] = useState<boolean>(false);
  const [openCompleteGameModal, setOpenCompleteGameModal] =
    useState<boolean>(false);
  const [startOverModal, setStartOverModal] = useState<boolean>(false);
  const [openCancelGameModal, setOpenCancelGameModal] =
    useState<boolean>(false);
  const [backToRoundModal, setBackToRoundModal] = useState<boolean>(false);
  const [showSubPlayerModal, setShowSubPlayerModal] = useState<boolean>(false);
  const [showSearchPlayerModal, setShowSearchPlayerModal] =
    useState<boolean>(false);
  const [showSubstituteAlert, setShowSubstituteAlert] =
    useState<boolean>(false);
  const [outPlayerDetails, setOutPlayerDetails] = useState<
    FriendsDataPropType | undefined
  >(undefined);
  const [inPlayerDetails, setInPlayerDetails] = useState<
    FriendsDataPropType | undefined
  >(undefined);
  const [playerCount, setPlayerCount] = useState<number>(CountInt.count0);
  const { getGameDayDetails, gameDayData } = usePickupGameDayDetail();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [updateMatchPools, setUpdateMatchPools] = useState<boolean>(false);

  const cardRefs = useRef<{ show: () => void; hide: () => void } | null>(null);

  const { setGameComplete, gameComplete, clearGameComplete } =
    useGameComplete();
  useEffect(() => {
    if (
      isOrganizer &&
      gameComplete &&
      gameComplete?.status === PickupGameStatusType.GameComplete
    ) {
      alertBox({
        title: t('Labels.brackets.gameCompleted'),
        message: gameComplete?.message,
        onOkClick: () => getGameDayDetails(gameId, gameDayId),
      });
    }
    return () => clearGameComplete();
  }, [gameComplete]);
  useEffect(() => {
    if (activeMatchPoolIndex) {
      setActiveRound(activeMatchPoolIndex);
    }
  }, [activeMatchPoolIndex]);

  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        getGameDayDetails(gameId, gameDayId);
      }
    }, [gameId, gameDayId]),
  );

  useEffect(() => {
    if (
      (gameDayData?.Status === PickupGameStatusType.OptIn ||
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
          currentGameDayInfo?.status === PickupGameStatusType.GameComplete) &&
        matchesPools &&
        matchesPools?.pools.length > CountInt.count0
      ) {
        _handlePoolTabChange({
          tabItem: matchesPools.pools[activeRound],
          idx: activeRound,
        });
      }
    }, [matchesPools?.pools, gameDayData?.Status, updateMatchPools]),
  );

  const handleClickOutside = () => {
    cardRefs.current?.hide();
  };

  const handleChangeScore = (scoreId: string, uuid: string) => {
    const params = {
      uuid: uuid,
      score_format_uuid: scoreId,
    };
    dispatch(updateMatchesScoreFormat(params)).then(response => {
      if (response.meta.requestStatus === Status.FULLFILLED) {
        setUpdateMatchPools(!updateMatchPools);
      }
    });
  };

  const renderItem = ({ item, index }: GameCardItemProps) => {
    const gameType =
      pickupGameInfo?.pickup_game?.format_id === CountInt.count1
        ? BracketFormatEnum.DOUBLES
        : BracketFormatEnum.SINGLES;

    return (
      <EditableScoreCard
        topLeftText={t('Labels.brackets.match', {
          number: index + CountInt.count1,
        })}
        ref={cardRefs}
        matchesScoreCard
        gameType={gameType}
        onClickCancelGame={() => setOpenCancelGameModal(true)}
        onPressSubPlayer={() => setShowSubPlayerModal(true)}
        firstPlayerInfo={item?.player_one_info}
        secondPlayerInfo={item?.player_two_info}
        thirdPlayerInfo={item?.player_three_info}
        fourthPlayerInfo={item?.player_four_info}
        disabledPlayerButton
        scoreEditable={false}
        scoreFormatId={item?.score_format_uuid}
        roundScores={item?.scores}
        onPressScore={() => {
          push(screens.UPDATE_GAME_SCORE, {
            matchInfo: item,
            pickupGameDetails: pickupGameInfo,
            currentTabIndex: activeRound,
          });
        }}
        disabledScoreClick={
          currentGameDayInfo?.status === PickupGameStatusType.GameComplete
        }
        handleOnChangeScore={val => handleChangeScore(val, item.match_uuid)}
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
    return (
      <View>
        <PlayerStatusBadge
          profileUrl={outPlayerDetails?.profile_image ?? ''}
          disabledTextButton={true}
          subTitle={outPlayerDetails?.last_name ?? ''}
          title={outPlayerDetails?.first_name ?? ''}
          buttonTitle="Labels.brackets.out"
        />
        <Text
          fontSize={rf(FontSizes.fontMedium5)}
          style={createAndPlayStyles.willBeReplacedText}
          content={'Labels.brackets.willBeReplacedBy'}
        />
        <PlayerStatusBadge
          profileUrl={inPlayerDetails?.profile_image ?? ''}
          disabledTextButton={true}
          subTitle={'US UT, ' + formatNumber(inPlayerDetails?.phone ?? '')}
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

  const handleComplete = () => {
    setOpenCompleteGameModal(false);
    setGameComplete(gameDayId);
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
      dispatch(startOverMatchesThunk(poolsIds))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            _handlePoolTabChange({
              tabItem: matchesPools.pools[CountInt.count0],
              idx: CountInt.count0,
            });
          }
        })
        .finally(() => setIsLoading(false));
    }
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      {(loading || isLoading) && (
        <ActivityIndicatorComponent visible={loading || isLoading} />
      )}
      {gameDayData?.Status === PickupGameStatusType.MatchStarted ||
      gameDayData?.Status === PickupGameStatusType.GameComplete ? (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.container}>
            <TouchableWithoutFeedback onPress={handleClickOutside}>
              <View>
                {isOrganizer &&
                  currentGameDayInfo?.status !==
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
                          content={t('Labels.brackets.pool', {
                            number: index + CountInt.count1,
                          })}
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
                  contentContainerStyle={styles.list}
                />
              </View>
            </TouchableWithoutFeedback>
          </ScrollView>
        </>
      ) : (
        <>
          <View style={bracketBuilderStyles.groupCreatedMatchesText}>
            <Text
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontMedium1}
              color={Color.lightWhite}
              content={
                isOrganizer &&
                gameDayData?.Status === PickupGameStatusType.OptIn
                  ? 'Labels.brackets.groupCreatedClickToStart'
                  : 'Labels.brackets.matchesNotStarted'
              }
            />
          </View>
          {isOrganizer &&
            gameDayData?.Status === PickupGameStatusType.OptIn && (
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
      {gameDayData?.Status === PickupGameStatusType.MatchStarted && (
        <Button
          onPress={() => setOpenCompletedModal(true)}
          activeOpacity={Opacity.opacity7}
          color={Color.chineseBlack}
          title={'Buttons.COMPLETE'}
          role={ButtonRole.primary}
          style={bracketBuilderStyles.inviteCardTitleText}
          width={Percentages.percent90}
        />
      )}
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={startOverModal}
        onPressFilledButton={_handleStartOverMatches} // call start over api here with pool ids
        onPressTransparentButton={() => setStartOverModal(false)}
        setSheetVisible={setStartOverModal}
        content={'Labels.brackets.deleteAllRoundsDescription'}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={openCancelGameModal}
        setSheetVisible={setOpenCancelGameModal}
        content={'Labels.brackets.cancelGameDesc'}
        onPressFilledButton={() => setOpenCancelGameModal(false)}
        onPressTransparentButton={() => setOpenCancelGameModal(false)}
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
          setOpenCompletedModal(false), setOpenNewRoundModal(true);
        }}
        onPressTransparentButton={() => {
          setOpenCompletedModal(false);
          handleComplete();
        }}
        filledButtonTitle={'Labels.brackets.completeStartNewRound'}
        transparentButtonTitle={'Labels.brackets.completeGameDay'}
        buttonDirection={FlexDirection.column}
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
        onPressFilledButton={() => setOpenCompleteGameModal(false)}
        onPressTransparentButton={() => setOpenCompleteGameModal(false)}
      />
      <SubPlayerModal
        data={friendList.slice(CountInt.count0, CountInt.count4)}
        onRequestClose={() => setShowSubPlayerModal(false)}
        isVisible={showSubPlayerModal}
        selectedPlayer={outPlayerDetails}
        onPressItem={val => {
          setOutPlayerDetails(val);
          setShowSubPlayerModal(false);
          setShowSearchPlayerModal(true);
        }}
      />
      <PlayerSearchModal
        onPressArrowLeft={() => setShowSearchPlayerModal(false)}
        onPressUser={_handleSelectPlayer}
        isVisible={showSearchPlayerModal}
        isMultiSelect={false}
        data={friendList}
        subPlayerDetails={outPlayerDetails}
        onPressBlankSubstitution={_handleBlankSubstitution}
      />
      <CommonAlertModal
        content={''}
        setSheetVisible={() => setShowSubstituteAlert(false)}
        isSheetVisible={showSubstituteAlert}
        showBlurBackground
        onPressFilledButton={() => setShowSubstituteAlert(false)}
        onPressTransparentButton={() => setShowSubstituteAlert(false)}
        filledButtonTitle={'Buttons.CONTINUE'}
        hideTextContent={true}
        transparentButtonTitle={'Buttons.CANCEL'}>
        <SubstitutePlayerComponent />
      </CommonAlertModal>
    </CommonSafeAreaView>
  );
};

export default MatchesList;
