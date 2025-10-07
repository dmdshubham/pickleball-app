/* eslint-disable complexity */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Image, View } from 'react-native';
import { RouteProp, useIsFocused, useRoute } from '@react-navigation/native';

import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  FlexDirection,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Percentages,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import Button from '@components/Button';
import { CHAT_USER_DEFAULT_PIC, PlusBlack } from '@assets/images';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  PickupGameStatusType,
  RecordGameStatusEnum,
  Status,
} from '@enums/ENUM';
import CommonAlertModal from '@components/CommonAlertModal';
import Draggable from '@components/Draggeble';
import { goBack, pop, push } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { useRecordGames } from '@redux/hooks/useRecordGames';
import Header from '@components/Header';
import EditableScoreCard from '../components/EditableScoreCard';
import { IDraggablePosition } from '../../../types/common';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { updateRecordMatches } from '../../../models/recordMatchesModal';
import { RootStackParamList } from '../../../types/navigationTypes';
import PlayerSearchModal from '../components/PlayerSearchModal';
import PlayerStatusBadge from '../components/PlayerStatusBadge';
import { createRecordYourGameStyles } from './styles';
import {
  AlertModalDataTypes,
  CloneApiParamsProps,
  FriendsDataPropType,
  MatchPlayerTypeProps,
  swapPlayersData,
} from '../types';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { RecordGameAddPlayerParams } from '../BracketPools/types';
import { get } from 'lodash';
import { ShowGlobalToast } from '@utils/toastProvider';
import { fixUserDuprRating, getUserAddress } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isiOS } from '@constants/platform';
import DuprIcon from '@assets/images/duprIcon';

type RecordYourGameRouteProps = RouteProp<RootStackParamList, 'RecordYourGame'>;

const RecordYourGames = () => {
  const route = useRoute<RecordYourGameRouteProps>();
  const { recordGameId, recordGameType, routeFrom, isOrganizer } = route.params;
  const {
    dispatch,
    createRecordResultMatch,
    fetchRecordResultList,
    recordGameMatchList,
    updateRecordResultMatchFormat,
    deleteRecordResultMatch,
    addRecordResultMatchPlayer,
    cloneRecordResultMatch,
    completeRecordGameDay,
    changeRecordResultMatchPlayer,
  } = useRecordGames();
  const isFocused = useIsFocused();
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const { theme } = useTheme();
  const recordYourGameStyles = createRecordYourGameStyles(theme);
  const insets = useSafeAreaInsets();
  const [showAddMatchAlert, setShowAddMatchAlert] = useState<boolean>(false);
  const [alertModalData, setAlertModalData] = useState<AlertModalDataTypes>({
    filledButtonText: '',
    alertTitle: '',
    TransparentButtonText: '',
    hideTitleText: false,
  });
  const [buttonTitle, setButtonTitle] = useState<string>('');
  const [showPlayerList, setShowPlayerList] = useState<boolean>(false);
  const [subPlayerDetails, setSubPlayerDetails] = useState<
    MatchPlayerTypeProps | undefined
  >();
  const [newPlayerDetails, setNewPlayerDetails] = useState<
    FriendsDataPropType | undefined
  >();
  const [data, setData] = useState<swapPlayersData[]>([]);
  const [alertChildrenType, setAlertChildrenType] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showCompleteAlert, setShowCompleteAlert] = useState<boolean>(false);
  const [showCompleteWarningMessage, setShowCompleteWarningMessage] =
    useState<boolean>(false);
  const [modalType, setModalType] = useState<string>('');
  const [matchInfo, setMatchInfo] = useState<{
    match_id: string;
    game_id: string;
  }>({
    match_id: '',
    game_id: '',
  });
  const [addPlayerNumber, setAddPlayerNumber] = useState<number | null>(null);
  const [addedPlayersArray, setAddedPlayersArray] = useState<string[]>([]);
  const [cloneApiParams, setCloneApiParams] = useState<CloneApiParamsProps>({
    recording_game_uuid: '',
  });

  const recordResultMatches = useMemo(() => {
    return recordGameMatchList ? updateRecordMatches(recordGameMatchList) : [];
  }, [recordGameMatchList]);

  const recordGameUuid = get(recordGameMatchList?.results, 'uuid', '');
  const recordGameName = get(recordGameMatchList?.results, 'title', '');
  const countInDuprRatings = get(
    recordGameMatchList?.results,
    'count_in_dupr_ratings',
    false,
  );
  const isRecordGameComplete =
    recordGameMatchList?.results?.status === PickupGameStatusType.GameComplete
      ? true
      : false;

  const LastMatchAdded = useMemo(() => {
    return recordResultMatches[CountInt.count0];
  }, [recordResultMatches]);

  const lastAddedMatchPlayers = useMemo(() => {
    return LastMatchAdded?.match_players_uuid?.filter(val => val != null);
  }, [LastMatchAdded]);

  const playersDataForSwap = useMemo(() => {
    if (!LastMatchAdded) return [];
    return [
      LastMatchAdded.player_one_info,
      LastMatchAdded.player_three_info,
      LastMatchAdded.player_two_info,
      LastMatchAdded.player_four_info,
    ];
  }, [LastMatchAdded]);

  useEffect(() => {
    if (
      lastAddedMatchPlayers?.length === CountInt.count4 &&
      playersDataForSwap.length === CountInt.count4
    ) {
      setData(playersDataForSwap);
      updateTeamData(playersDataForSwap);
    }
  }, [playersDataForSwap]);

  useEffect(() => {
    if (recordGameId) {
      _handleRecordMatchList(recordGameId, true);
    }
  }, [isFocused, recordGameId]);

  const _handleRecordMatchList = useCallback(
    (match_id: string, isLoading: boolean) => {
      try {
        setLoading(isLoading);
        dispatch(fetchRecordResultList(match_id)).finally(() =>
          setLoading(false),
        );
      } catch (error) {
        setLoading(false);
      }
    },
    [dispatch],
  );

  const createRecordGameMatch = useCallback(
    (game_id: string) => {
      setIsLoading(true);
      dispatch(createRecordResultMatch(game_id))
        .then(response => {
          if (response.meta.requestStatus === Status.FULLFILLED) {
            _handleRecordMatchList(game_id, false);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );

  const _handleCloneRecordGameMatch = useCallback(
    (
      match_id: string,
      game_id: string,
      apiParams: CloneApiParamsProps | null,
    ) => {
      setIsLoading(true);
      dispatch(
        cloneRecordResultMatch({
          lastMatchId: match_id,
          recordGameId: game_id,
          apiParams: apiParams,
        }),
      )
        .then(response => {
          if (response.meta.requestStatus === Status.FULLFILLED) {
            _handleRecordMatchList(game_id, false);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );

  const _handleRecordGameAddPlayer = useCallback(
    (match_id: string, game_id: string, player_uuid: string) => {
      const keyMap: Record<number, string> = {
        2: 'team_one_player_two_uuid',
        3: 'team_two_player_one_uuid',
        4: 'team_two_player_two_uuid',
      };
      const dynamicKey = addPlayerNumber && keyMap[addPlayerNumber];
      const addPlayerParams: RecordGameAddPlayerParams = {
        uuid: match_id,
      };

      if (dynamicKey && player_uuid) {
        addPlayerParams[dynamicKey] = player_uuid;
      }
      setIsLoading(true);
      dispatch(addRecordResultMatchPlayer(addPlayerParams))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            _handleRecordMatchList(game_id, false);
          }
        })
        .finally(() => {
          setMatchInfo({
            game_id: '',
            match_id: '',
          });
          setAddPlayerNumber(null);
          setIsLoading(false);
        });
    },
    [dispatch, addPlayerNumber],
  );

  const _handleDeleteRecordGameMatch = useCallback(
    (match_id: string, game_id: string) => {
      setIsLoading(true);
      dispatch(deleteRecordResultMatch(match_id))
        .then(response => {
          if (response.meta.requestStatus === Status.FULLFILLED) {
            _handleRecordMatchList(game_id, false);
          }
        })
        .finally(() => {
          setIsLoading(false);
          setModalType('');
          setMatchInfo({
            match_id: '',
            game_id: '',
          });
        });
    },
    [dispatch],
  );

  const _handleUpdateRecordGameFormat = useCallback(
    (score_id: string | number, game_id: string, match_uuid: string) => {
      let apiParams = {
        uuid: match_uuid,
        score_format_id: Number(score_id),
      };
      setIsLoading(true);
      dispatch(updateRecordResultMatchFormat(apiParams))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            _handleRecordMatchList(game_id, false);
          }
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );

  const _handleCompleteRecordGame = useCallback(
    (game_id: string) => {
      setIsLoading(true);
      dispatch(completeRecordGameDay(game_id))
        .then(response => {
          if (response.meta.requestStatus === Status.FULLFILLED) {
            _handleRecordMatchList(game_id, true);
          }
        })
        .catch(() => {
          ShowGlobalToast(
            'Alert.failedToCompleteRecordGame',
            ToastEnumType.error,
            Timeout.timeout0,
            ToastEnumType.modal,
          );
        })
        .finally(() => setIsLoading(false));
    },
    [dispatch],
  );

  const _handleChangeRecordGamePlayer = useCallback(
    (
      match_id: string,
      game_id: string,
      old_player_id: string,
      new_player_id: string,
    ) => {
      setIsLoading(true);
      dispatch(
        changeRecordResultMatchPlayer({
          uuid: match_id,
          old_player_uuid: old_player_id,
          new_player_uuid: new_player_id,
        }),
      )
        .then(response => {
          if (response.meta.requestStatus === Status.FULLFILLED) {
            _handleRecordMatchList(game_id, false);
          }
        })
        .finally(() => {
          setIsLoading(false);
          setMatchInfo({
            match_id: '',
            game_id: '',
          });
        });
    },
    [dispatch],
  );

  // TODO: THIS FUNCTION IS HANDLES ON PRESS EVENT OF ADD A MATCH BUTTON
  const _handleAddMatchButton = () => {
    if (
      recordResultMatches?.length === CountInt.count0 ||
      lastAddedMatchPlayers?.length === CountInt.count1
    ) {
      createRecordGameMatch(recordGameId);
    } else {
      setButtonTitle(BracketFormatEnum.ADD_A_MATCH);
      setShowAddMatchAlert(true);
      setAlertModalData({
        ...alertModalData,
        filledButtonText: 'Buttons.USE_THE_SAME_PLAYERS',
        alertTitle: 'Labels.brackets.whatWouldYouLike',
        TransparentButtonText: 'Buttons.PICK_NEW_PLAYERS',
        hideTitleText: false,
        buttonDirection: FlexDirection.column,
      });
    }
  };
  // TODO: THIS FUNCTION IS HANDLES ON PRESS EVENT OF FILLED BUTTON OF ALERT MODAL BASED ON THE TITLE OF THE BUTTON
  const _handlePressFilledButton = () => {
    if (buttonTitle === BracketFormatEnum.ADD_A_MATCH) {
      if (recordGameType !== BracketFormatEnum.DOUBLES) {
        // TODO :  FOR SINGLES MATCH NO NEED TO GRAD PLAYER JUST CREATE A MATCH DIRECTLY
        setShowAddMatchAlert(false);
        setTimeout(() => {
          _handleCloneRecordGameMatch(
            LastMatchAdded.match_uuid,
            recordGameUuid,
            null,
          );
        }, Timeout.timeout150);
      } else {
        if (lastAddedMatchPlayers?.length === CountInt.count4) {
          setAlertModalData({
            ...alertModalData,
            filledButtonText: 'Buttons.DONE',
            alertTitle: '',
            TransparentButtonText: '',
            hideTitleText: true,
            buttonDirection: FlexDirection.row,
          });
          setButtonTitle(BracketFormatEnum.DONE);
          setAlertChildrenType(BracketFormatEnum.DRAG_PLAYER_COMPONENT);
        } else {
          setShowAddMatchAlert(false);
          setTimeout(() => {
            _handleCloneRecordGameMatch(
              LastMatchAdded.match_uuid,
              recordGameUuid,
              null,
            );
          }, Timeout.timeout150);
        }
      }
    } else if (buttonTitle === BracketFormatEnum.DONE) {
      setShowAddMatchAlert(false);
      setTimeout(() => {
        _handleCloneRecordGameMatch(
          LastMatchAdded.match_uuid,
          recordGameUuid,
          cloneApiParams,
        );
      }, Timeout.timeout150);
    } else if (buttonTitle === BracketFormatEnum.CONTINUE) {
      if (modalType === BracketBuilderEnum.DELETE) {
        setShowAddMatchAlert(false);
        setTimeout(() => {
          _handleDeleteRecordGameMatch(matchInfo.match_id, matchInfo.game_id);
        }, Timeout.timeout100);
      }
      if (
        modalType === BracketFormatEnum.SUBSTITUTE_PLAYER_COMPONENT &&
        subPlayerDetails &&
        newPlayerDetails
      ) {
        setShowAddMatchAlert(false);
        setTimeout(() => {
          _handleChangeRecordGamePlayer(
            matchInfo.match_id,
            matchInfo.game_id,
            subPlayerDetails?.uuid,
            newPlayerDetails?.uuid,
          );
        }, Timeout.timeout150);
      }
    }
  };
  // TODO: THIS FUNCTION IS HANDLES ON PRESS EVENT OF TRANSPARENT BUTTON OF ALERT MODAL BASED ON THE TITLE OF THE BUTTON
  const _handlePressTransparentButton = () => {
    if (alertModalData.TransparentButtonText === 'Buttons.PICK_NEW_PLAYERS') {
      setShowAddMatchAlert(false);
      setTimeout(() => {
        createRecordGameMatch(recordGameUuid);
      }, Timeout.timeout150);
    } else {
      setCloneApiParams({
        recording_game_uuid: '',
        team_one_player_one_uuid: '',
        team_one_player_two_uuid: '',
        team_two_player_one_uuid: '',
        team_two_player_two_uuid: '',
      });
      setData(playersDataForSwap);
      setShowAddMatchAlert(false);
      setMatchInfo({
        match_id: '',
        game_id: '',
      });
    }
  };

  const _handleDeleteMatchCard = () => {
    setShowAddMatchAlert(true);
    setModalType(BracketBuilderEnum.DELETE);
    setAlertModalData({
      ...alertModalData,
      filledButtonText: '',
      alertTitle: 'Labels.brackets.deleteThisMatchDes',
      TransparentButtonText: '',
      hideTitleText: false,
      buttonDirection: FlexDirection.row,
    });
    setButtonTitle(BracketFormatEnum.CONTINUE);
  };
  // TODO: THIS FUNCTION IS HANDLES ON PRESS EVENT OF SEARCHED PLAYER CLICK.
  const _handleSelectPlayer = (val: FriendsDataPropType) => {
    if (subPlayerDetails) {
      setShowPlayerList(false);
      setShowAddMatchAlert(true);
      setButtonTitle(BracketFormatEnum.CONTINUE);
      setAlertChildrenType(BracketFormatEnum.SUBSTITUTE_PLAYER_COMPONENT);
      setModalType(BracketFormatEnum.SUBSTITUTE_PLAYER_COMPONENT);
      setAlertModalData({
        ...alertModalData,
        filledButtonText: 'Buttons.CONTINUE',
        alertTitle: '',
        TransparentButtonText: '',
        hideTitleText: true,
        buttonDirection: FlexDirection.row,
      });
      setNewPlayerDetails(val);
    } else {
      setShowPlayerList(false);
      setTimeout(() => {
        _handleRecordGameAddPlayer(
          matchInfo.match_id,
          matchInfo.game_id,
          val.uuid,
        );
      }, Timeout.timeoutHalfSec);
    }
  };
  // Function to map the current data to team structure
  const updateTeamData = (players: swapPlayersData[]) => {
    const newTeamData = {
      recording_game_uuid: recordGameId,
      team_one_player_one_uuid: players[CountInt.count0]?.uuid,
      team_one_player_two_uuid: players[CountInt.count2]?.uuid,
      team_two_player_one_uuid: players[CountInt.count1]?.uuid,
      team_two_player_two_uuid: players[CountInt.count3]?.uuid,
    };
    setCloneApiParams(newTeamData);
  };

  const DragAndDropPlayerComponent = () => {
    const [movingDraggable, setMovingDraggable] =
      useState<IDraggablePosition>(null);
    const [releaseDraggable, setReleaseDraggable] =
      useState<IDraggablePosition>(null);

    useEffect(() => {
      setMovingDraggable(null);
      setReleaseDraggable(null);
      return () => {};
    }, [JSON.stringify(data)]);
    // TODO: FUNCTION TO MOVE THE  DRAG PLAYER
    const onMovingDraggable = (movingDraggableP: IDraggablePosition) => {
      setMovingDraggable(movingDraggableP);
    };
    // TODO: FUNCTION WHEN WE RELEASE THE DRAGGABLE PLAYER
    const onReleaseDraggable = (releaseDraggableP: IDraggablePosition) => {
      setMovingDraggable(null);
      setReleaseDraggable(releaseDraggableP);
    };
    // TODO: REQUIRED FOR SWAPPING THE PLAYER WHILE DRAG AND DROP
    const swap = (index1: number, index2: number) => {
      var arr = [...data];
      var temp = arr[index1];
      arr[index1] = arr[index2];
      arr[index2] = temp;
      setData(arr);
      updateTeamData(arr);
    };

    return (
      <View>
        <Text
          fontSize={FontSizes.fontMedium1}
          content="Labels.brackets.dragPlayersToMove"
        />
        <View style={recordYourGameStyles.dragViewContainer}>
          {data?.map((item, index) => (
            <Draggable
              key={index}
              index={index}
              movingDraggable={movingDraggable}
              onMovingDraggable={onMovingDraggable}
              releaseDraggable={releaseDraggable}
              onReleaseDraggable={onReleaseDraggable}
              swap={swap}
              isDragItem={item?.fixed}
              renderChild={isMovedOver => (
                <View
                  style={[
                    recordYourGameStyles.playerDragCard,
                    item?.fixed && recordYourGameStyles.fixedPlayerCard,
                    isMovedOver &&
                      !item.fixed &&
                      recordYourGameStyles.moveOverCard,
                  ]}>
                  {!item?.fixed ? (
                    <View style={recordYourGameStyles.dottedCircleWrapper}>
                      {Array.from({ length: Length.length8 }).map(
                        (item, index) => (
                          <View
                            key={index}
                            style={recordYourGameStyles.dottedLines}
                          />
                        ),
                      )}
                    </View>
                  ) : null}
                  <View style={recordYourGameStyles.playerProfileAndTextStyle}>
                    <View style={recordYourGameStyles.dragPlayersImageWrapper}>
                      <Image
                        source={
                          item?.profile
                            ? { uri: item?.profile }
                            : CHAT_USER_DEFAULT_PIC
                        }
                        style={recordYourGameStyles.playerProfileStyle}
                      />
                    </View>
                    <Text
                      numberOfLines={CountInt.count2}
                      fontSize={FontSizes.fontSmall2}
                      style={recordYourGameStyles.playerNameText}
                      content={item?.name}
                      fontFamily={Fonts.workSansMedium}
                      lineHeight={Spacing.medium4}
                    />
                  </View>
                </View>
              )}
            />
          ))}
        </View>
      </View>
    );
  };

  const SubstitutePlayerComponent = () => {
    const newPlayerName =
      newPlayerDetails?.name_suffix + ' ' + newPlayerDetails?.last_name;
    return (
      <View>
        <PlayerStatusBadge
          profileUrl={subPlayerDetails?.profile ?? ''}
          disabledTextButton={true}
          title={subPlayerDetails?.name ?? ''}
          subTitle={''}
          buttonTitle="Labels.brackets.out"
          playerInfoStyle={recordYourGameStyles.outPlayerInfoStyle}
          playerRowContainer={recordYourGameStyles.outPlayerContainerStyle}
          style={recordYourGameStyles.outPlayerStyles}
          buttonColor={Color.tomatoRed}
          backgroundColor={Color.lightRose}
        />
        <Text
          fontSize={FontSizes.fontMedium3}
          fontFamily={Fonts.workSansSemiBold}
          style={recordYourGameStyles.willBeReplacedText}
          content={'Labels.brackets.willBeReplacedBy'}
          lineHeight={Spacing.large3}
        />
        <PlayerStatusBadge
          profileUrl={newPlayerDetails?.profile_image ?? ''}
          disabledTextButton={true}
          title={newPlayerName ?? 'Labels.brackets.unnamedSubstitution'}
          subTitle={`${getUserAddress(newPlayerDetails)}, ${newPlayerDetails?.phone}`}
          buttonTitle="Labels.brackets.in"
          backgroundColor={Color.paleMintGreen}
          isBlankSubstitution={!newPlayerDetails}
          ratings={`D: ${fixUserDuprRating(newPlayerDetails?.rating_doubles)} S: ${fixUserDuprRating(newPlayerDetails?.rating_singles)} SS: ${fixUserDuprRating(newPlayerDetails?.rating_skinny_singles)}`}
          address={`${newPlayerDetails?.city ? newPlayerDetails?.city + ', ' : ''}${[newPlayerDetails?.state_abbreviation, newPlayerDetails?.country_abbreviation].filter(Boolean).join(' ')}`}
          style={recordYourGameStyles.inPlayerStyle}
          buttonColor={Color.deepGreen}
        />
      </View>
    );
  };

  const renderCommonAlertChildren = (childrenType: string) => {
    switch (childrenType) {
      case BracketFormatEnum.DRAG_PLAYER_COMPONENT:
        return <DragAndDropPlayerComponent />;
      case BracketFormatEnum.SUBSTITUTE_PLAYER_COMPONENT:
        return <SubstitutePlayerComponent />;
      default:
        return null;
    }
  };

  const listEmptyComponent = () => {
    return isRecordGameComplete ? (
      <>
        <View>
          <Text
            color={Color.dimGray}
            fontSize={FontSizes.fontMedium2}
            fontFamily={Fonts.workSansMedium}
            content="Labels.brackets.recordGameEmptyMessage"
          />
        </View>
      </>
    ) : null;
  };

  return (
    <CommonSafeAreaView disableBottomPadding={true}>
      <Header
        goBack={() => {
          if (routeFrom === screens.RECORD_GAME_SCREEN) {
            pop(CountInt.count3);
          } else {
            goBack();
          }
        }}
        titleStyle={recordYourGameStyles.backTitleStyle}
        title="Buttons.BACK"
        disabledHeaderRight={true}
        activeOpacity={Opacity.opacity8}
        disableOtherElement={true}
      />
      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : (
        <View style={recordYourGameStyles.flexFull}>
          {isLoading && <ActivityIndicatorComponent visible={isLoading} />}
          <View style={recordYourGameStyles.container}>
            {countInDuprRatings ? (
              <View style={recordYourGameStyles.rowFlex}>
                <Text
                  fontFamily={Fonts.interRegular}
                  fontSize={FontSizes.fontSmall4}
                  lineHeight={Spacing.large2}
                  content={'Labels.brackets.matchResultsDUPR'}
                />
                <DuprIcon />
              </View>
            ) : null}
            <Text
              fontSize={FontSizes.fontLarge2}
              fontFamily={Fonts.workSansSemiBold}
              lineHeight={Spacing.xLarge3}
              content={
                isRecordGameComplete || !isOrganizer
                  ? recordGameName
                  : 'Labels.brackets.recordYourGames'
              }
              style={recordYourGameStyles.recordYourGamesText}
              numberOfLines={CountInt.count1}
            />
            {isOrganizer && !isRecordGameComplete && (
              <Button
                role={ButtonRole.primary}
                activeOpacity={Opacity.opacity5}
                width={Percentages.hundred}
                onPress={_handleAddMatchButton}
                title="Buttons.ADD_A_MATCH"
                rightImageComponent={
                  <PlusBlack color={theme.colors.background} />
                }
                titleStyle={recordYourGameStyles.addMatchButtonTextStyle}
                style={recordYourGameStyles.addButtonStyle}
              />
            )}
            <FlatList
              data={recordResultMatches}
              extraData={recordResultMatches}
              renderItem={({ item, index }) => (
                <EditableScoreCard
                  scoreError={false}
                  gameType={
                    item?.format_id === CountInt.count1
                      ? BracketFormatEnum.DOUBLES
                      : BracketFormatEnum.SINGLES
                  }
                  onPressDelete={() => {
                    _handleDeleteMatchCard();
                    setMatchInfo({
                      match_id: item.match_uuid,
                      game_id: item.record_game_uuid,
                    });
                  }}
                  firstPlayerInfo={item?.player_one_info}
                  secondPlayerInfo={item?.player_two_info}
                  thirdPlayerInfo={item?.player_three_info}
                  fourthPlayerInfo={item.player_four_info}
                  disabledScoreClick={
                    userData?.uuid !== item.player_one_info.uuid
                  }
                  onPressScore={() => {
                    if (
                      item?.format_id === CountInt.count1 &&
                      item?.player_two_info.uuid &&
                      item?.player_three_info?.uuid &&
                      item?.player_four_info?.uuid
                    ) {
                      push(screens.UPDATE_RECORD_GAME_SCORE, {
                        matchInfo: item,
                        gameType:
                          item?.format_id === CountInt.count1
                            ? BracketFormatEnum.DOUBLES
                            : BracketFormatEnum.SINGLES,
                      });
                    } else if (
                      item?.format_id !== CountInt.count1 &&
                      item?.player_three_info.uuid
                    ) {
                      push(screens.UPDATE_RECORD_GAME_SCORE, {
                        matchInfo: item,
                        gameType:
                          item?.format_id === CountInt.count1
                            ? BracketFormatEnum.DOUBLES
                            : BracketFormatEnum.SINGLES,
                      });
                    } else {
                      ShowGlobalToast(
                        'Labels.toast.addPlayerToEnterScore',
                        ToastEnumType.error,
                        Timeout.timeout1Sec,
                        ToastEnumType.modal,
                      );
                    }
                  }}
                  addSecondPlayer={() => {
                    setShowPlayerList(true);
                    setAddPlayerNumber(2);
                    setMatchInfo({
                      match_id: item.match_uuid,
                      game_id: item.record_game_uuid,
                    });
                    setAddedPlayersArray(item?.match_players_uuid);
                    if (item.player_two_info.uuid) {
                      setSubPlayerDetails({
                        profile: item.player_two_info.profile,
                        uuid: item.player_two_info.uuid,
                        name: item.player_two_info.name,
                        match_uuid: item.match_uuid,
                        country: '',
                      });
                    } else {
                      setSubPlayerDetails(undefined);
                    }
                  }}
                  addThirdPlayer={() => {
                    setAddPlayerNumber(3);
                    setMatchInfo({
                      match_id: item.match_uuid,
                      game_id: item.record_game_uuid,
                    });
                    setAddedPlayersArray(item.match_players_uuid);
                    if (item.player_three_info.uuid) {
                      setSubPlayerDetails({
                        profile: item.player_three_info.profile,
                        uuid: item.player_three_info.uuid,
                        name: item.player_three_info.name,
                        match_uuid: item.match_uuid,
                        country: '',
                      });
                    } else {
                      setSubPlayerDetails(undefined);
                    }
                    setShowPlayerList(true);
                  }}
                  addFourthPlayer={() => {
                    setShowPlayerList(true);
                    setAddPlayerNumber(4);
                    setMatchInfo({
                      match_id: item.match_uuid,
                      game_id: item.record_game_uuid,
                    });
                    setAddedPlayersArray(item.match_players_uuid);
                    if (item.player_four_info.uuid) {
                      setSubPlayerDetails({
                        profile: item.player_four_info.profile,
                        uuid: item.player_four_info.uuid,
                        name: item.player_four_info.name,
                        match_uuid: item.match_uuid,
                        country: '',
                      });
                    } else {
                      setSubPlayerDetails(undefined);
                    }
                  }}
                  roundScores={item?.scores}
                  disabledPlayerButton={
                    userData?.uuid !== item.player_one_info.uuid ||
                    isRecordGameComplete
                  }
                  scoreEditable={false}
                  scoreFormatId={String(item?.score_format_id)}
                  matchesScoreCard={!isOrganizer || isRecordGameComplete}
                  showScoreFormat={!isOrganizer || isRecordGameComplete}
                  isOrganizer={userData?.uuid === item.player_one_info.uuid}
                  isGameComplete={isRecordGameComplete}
                  handleOnChangeScore={val => {
                    _handleUpdateRecordGameFormat(
                      val,
                      item.record_game_uuid,
                      item.match_uuid,
                    );
                  }}
                  style={
                    index === recordResultMatches?.length - CountInt.count1
                      ? { marginBottom: Length.length0 }
                      : {}
                  }
                />
              )}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={listEmptyComponent}
            />
            {isOrganizer &&
              !isRecordGameComplete &&
              recordResultMatches?.length > Length.length0 && (
                <Button
                  title="Buttons.COMPLETE_ALL_MATCHES"
                  role={ButtonRole.primary}
                  onPress={() => setShowCompleteAlert(true)}
                  activeOpacity={Opacity.opacity7}
                  style={[
                    recordYourGameStyles.completeAllMatchesButton,
                    {
                      marginBottom: isiOS
                        ? insets.bottom
                        : insets.bottom + Spacing.small3,
                    },
                  ]}
                />
              )}
          </View>
          {/* TODO: COMMON ALERT MODAL BASED ON THE CONDITION LIKE - "DELETE", DRAG PLAYER OR SUBS PLAYER */}
          <CommonAlertModal
            content={alertModalData.alertTitle}
            setSheetVisible={() => setShowAddMatchAlert(false)}
            isSheetVisible={showAddMatchAlert}
            showBlurBackground
            disableOutsideClick={alertModalData.hideTitleText}
            buttonDirection={alertModalData.buttonDirection}
            onPressFilledButton={_handlePressFilledButton}
            onPressTransparentButton={_handlePressTransparentButton}
            filledButtonTitle={alertModalData.filledButtonText}
            hideTextContent={alertModalData.hideTitleText}
            transparentButtonTitle={alertModalData.TransparentButtonText}>
            {alertModalData.hideTitleText
              ? renderCommonAlertChildren(alertChildrenType)
              : null}
          </CommonAlertModal>
          <CommonAlertModal
            content={'Labels.brackets.whatWouldYouLike'}
            setSheetVisible={() => setShowCompleteAlert(false)}
            isSheetVisible={showCompleteAlert}
            showBlurBackground
            buttonDirection={FlexDirection.column}
            onPressFilledButton={() => {
              setShowCompleteAlert(false);
              setTimeout(() => {
                setShowCompleteWarningMessage(true);
              }, Timeout.timeout150);
            }}
            onPressTransparentButton={() => setShowCompleteAlert(false)}
            filledButtonTitle={'Buttons.COMPLETE_ALL_MATCHES'}
            hideTextContent={false}
            transparentButtonTitle={'Buttons.CANCEL'}
          />
          <CommonAlertModal
            content={'Labels.brackets.recordGameCompletedAlertText'}
            setSheetVisible={() => setShowCompleteWarningMessage(false)}
            isSheetVisible={showCompleteWarningMessage}
            showBlurBackground
            buttonDirection={FlexDirection.row}
            onPressFilledButton={() => {
              setShowCompleteWarningMessage(false);
              setTimeout(() => {
                _handleCompleteRecordGame(recordGameUuid);
              }, Timeout.timeout150);
            }}
            onPressTransparentButton={() =>
              setShowCompleteWarningMessage(false)
            }
            filledButtonTitle={'Buttons.CONTINUE'}
            hideTextContent={false}
            transparentButtonTitle={'Buttons.CANCEL'}
          />
          {showPlayerList && (
            <PlayerSearchModal
              onPressArrowLeft={() => setShowPlayerList(false)}
              onPressUser={val => {
                _handleSelectPlayer(val);
              }}
              isVisible={showPlayerList}
              isMultiSelect={false}
              subPlayerDetails={subPlayerDetails}
              isShowAddButton={!subPlayerDetails}
              onPressAdd={val => _handleSelectPlayer(val)}
              addedPlayers={addedPlayersArray}
              isShowUnnamedSub={false}
            />
          )}
        </View>
      )}
    </CommonSafeAreaView>
  );
};

export default RecordYourGames;
