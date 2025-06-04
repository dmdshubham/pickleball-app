import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, View, RefreshControl } from 'react-native';
import moment from 'moment-timezone';
import Text from '@components/Text';
import Header from '@components/Header';
import {
  BracketBuilderEnum,
  GameRequestStatus,
  Status,
  updateStatusApiEnum,
} from '@enums/ENUM';
import { goBack, navigate } from '@utils/navUtils';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  PointValue,
  Timeout,
} from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { getTimeWithCurrentTimeZone, rf } from '@utils/commonUtils';
import Button from '@components/Button';
import {
  DuprRatingIcon,
  KingOfCourtIcon,
  RoundRobinIcon,
  ScrambleIcon,
} from '@assets/images';
import {
  CellRendererProps,
  PickupGamesDataType,
  InviteAcceptResponseTypes,
} from '../types';
import { bracketBuilderStyles, gameCardStyles } from '../styles';
import BracketsInviteCard from '../components/InviteCard';
import GameCard from '../components/MyGameCard';
import { SwitchHeaderButton } from '../components/SwitchHeaderButton';
import PaginationFooter from '@components/PaginationFooter';
import useGetMyPickupGames from '@redux/hooks/useGetMyPickupGames';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  MY_GAMES,
  SCRAMBLE_BASIC_INFO,
  GAME_DETAILS,
  GAME_DAY_DETAILS,
  CREATE_AND_PLAY,
  RECORD_YOUR_GAMES,
} from '@constants/screens';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { isGuestUser } from '@utils/authRoles';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  RouteProp,
  useFocusEffect,
  useIsFocused,
  useRoute,
} from '@react-navigation/native';
import CommonAlertModal from '@components/CommonAlertModal';
import useDeletePickupGame from '@redux/hooks/useDeletePickupGame';
import { t } from 'i18next';
import useDuplicatePickupGame from '@redux/hooks/useDuplicatePickupGame';
import {
  postUpdateGameStatus,
  putUpdateGameDayStatus,
} from '@redux/reducers/bracketsSlice';
import { GameInfoStyles } from '../GameDetails/styles';
import {
  InviteAcceptedSheet,
  PublicInviteAcceptedSheet,
} from '../components/InviteAcceptedSheet';
import { Invite } from '@screens/HomeFeed/NewsList/Types/types';
import globalStyles from '@styles/globalStyles';

interface GameDayItemProps {
  uuid: string;
  start_time: string;
  user_status: string;
}

interface MyGamesRouteParams {
  params?: {
    showTab?: BracketBuilderEnum;
  };
}
interface GameDayStatusInfoProps {
  gameDayStartDate?: string;
  gameId?: string;
  gameDayId?: string;
  userStatus?: string;
  isWaiting?: boolean;
}

const MyGames = () => {
  const flatListRef = useRef<FlatList>(null);
  const dispatch = useDispatch<AppDispatch>();
  const onEndReachedCalledDuringMomentum = useRef(false);
  const onEndReachedInvitedList = useRef(false);
  const [selectedTab, setSelectedTab] = useState<string>(
    BracketBuilderEnum.MY_GAMES,
  );
  const [selectedGameTab, setSelectedGameTab] = useState<string>(
    BracketBuilderEnum.ACTIVE,
  );
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [tabSelected, setTabSelected] = useState<string>('');
  const [openDeleteAlert, setOpenDeleteAlert] = useState<boolean>(false);
  const [deleteGameId, setDeleteGameId] = useState<string>('');
  const [duplicateGameId, setDuplicateGameId] = useState<string>('');
  const [openDuplicateAlert, setOpenDuplicateAlert] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showDeclineModal, setShowDeclineModal] = useState<boolean>(false);
  const [declineInvitedGameId, setDeclineInvitedGameId] = useState<string>('');
  const [showInviteAcceptedSheet, setShowInviteAcceptedSheet] =
    useState<boolean>(false);
  const [updateStatus, setUpdateStatus] = useState<string>('');
  const [acceptReqInfo, setAcceptReqInfo] =
    useState<InviteAcceptResponseTypes>();
  const [currentGameDay, setCurrentGameDay] = useState<any>();

  const [gameDayInfo, setGameDateInfo] = useState<{
    upcomingGameDay: GameDayItemProps[];
    pastGameDay: GameDayItemProps[];
  }>({
    upcomingGameDay: [],
    pastGameDay: [],
  });
  const [selectedGameData, setSelectedGameData] =
    useState<PickupGamesDataType>();

  const {
    myPickupGames,
    loading,
    loadMoreUser,
    loadingMore,
    hasMoreData,
    page,
    fetchMyGames,
  } = useGetMyPickupGames();
  const {
    invitedList,
    inviteLoading,
    loadMoreInvitedList,
    inviteLoadMore,
    inviteHasMoreData,
    fetchPickupInvitations,
  } = usePickupInvites();
  const { deleteGameResponse, deletePickupGameCall } = useDeletePickupGame();
  const { duplicateGameResponse, duplicatePickupGameCall } =
    useDuplicatePickupGame();

  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const route =
    useRoute<RouteProp<{ MyGames: MyGamesRouteParams }, 'MyGames'>>();
  const [showPublicInviteAcceptedSheet, setShowPublicInviteAcceptedSheet] =
    useState<boolean>(false);
  const [gameDayStatusInfo, setGameDayStatusInfo] =
    useState<GameDayStatusInfoProps>();

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
    }
  }, [selectedGameTab]);

  useEffect(() => {
    if (page > CountInt.count1) {
      fetchMyGames(page, selectedGameTab);
    }
  }, [page]);

  useFocusEffect(
    useCallback(() => {
      fetchMyGames(CountInt.count1, selectedGameTab, true);
      fetchPickupInvitations(CountInt.count1, CountInt.count10);
    }, [
      selectedTab,
      deleteGameResponse,
      duplicateGameResponse,
      selectedGameTab,
    ]),
  );

  useEffect(() => {
    if (route.params?.showTab) {
      setSelectedTab(route.params.showTab as BracketBuilderEnum);
    }
  }, [route.params?.showTab]);

  const gameEmptyList = () => {
    return (
      <View style={gameCardStyles.listEmptyContainer}>
        <Text
          style={bracketBuilderStyles.noGamesText}
          color={Color.lightWhite}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.noGamesToShowYet"
        />
      </View>
    );
  };
  const gameCardCellRenderer = <T,>(props: CellRendererProps<T>) => {
    return (
      <View
        style={[
          props.style,
          myPickupGames && {
            zIndex: myPickupGames?.data?.length - props.index,
          },
        ]}>
        {props.children}
      </View>
    );
  };
  const _handleOptionSelect = (
    val: string | number,
    gameId: string,
    gameFormatId: number,
    data: PickupGamesDataType,
  ) => {
    switch (val) {
      case BracketBuilderEnum.GAME_DAY:
        navigate(GAME_DAY_DETAILS, {
          gameName: data?.name,
          gameId: data?.uuid,
          isOrganizer: data?.is_organizer,
          gameFormatId: data?.game_format_id,
        });
        break;
      case BracketBuilderEnum.EDIT:
        if (data.category_id === CountInt.count1) {
          navigate(SCRAMBLE_BASIC_INFO, {
            gameFormatId: gameFormatId,
            isEdit: true,
            gameId: gameId,
            routeFrom: MY_GAMES,
            bracket_format_id: data?.bracket_format_id,
          });
        } else {
          navigate(CREATE_AND_PLAY, {
            isEdit: true,
            gameId: gameId,
            gameFormatId: gameFormatId,
            routeFrom: MY_GAMES,
          });
        }
        break;
      case BracketBuilderEnum.DUPLICATE:
        setOpenDuplicateAlert(true);
        setDuplicateGameId(gameId);
        break;
      case BracketBuilderEnum.DELETE:
        setOpenDeleteAlert(true);
        setDeleteGameId(gameId);
        break;
    }
  };

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };
  const resetMomentumInvited = () => {
    onEndReachedInvitedList.current = false;
  };

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreUser();
    }
  };
  const handleLoadMoreInvited = () => {
    if (inviteHasMoreData && !inviteLoadMore) {
      onEndReachedInvitedList.current = true;
      loadMoreInvitedList();
    }
  };

  const onPressGameCard = (
    gameId: string,
    isOrganizer: boolean,
    gameDayId: string,
    category_id: number,
    format_id: number,
  ) => {
    if (category_id === CountInt.count3) {
      navigate(RECORD_YOUR_GAMES, {
        routeFrom: MY_GAMES,
        recordGameId: gameId,
        recordGameType: format_id === CountInt.count1 ? 'Doubles' : 'Singles',
        isOrganizer: isOrganizer,
      });
    } else {
      navigate(GAME_DETAILS, {
        gameId: gameId,
        isOrganizer: isOrganizer,
        gameDayId: gameDayId,
        categoryId: category_id,
      });
    }
  };

  const _handleUpdateRequestStatus = useCallback(
    (status: string, gameId: string, item: Invite) => {
      if (userData?.uuid) {
        setIsLoading(true);
        dispatch(
          postUpdateGameStatus({
            game_id: gameId,
            status: status,
            player_id: userData?.uuid,
          }),
        )
          .then(res => {
            if (res.meta.requestStatus === Status.FULLFILLED) {
              if (status === GameRequestStatus.accepted) {
                let acceptResponse = res.payload as InviteAcceptResponseTypes;
                setAcceptReqInfo(res?.payload as InviteAcceptResponseTypes);
                setGameDayStatusInfo({
                  gameDayId: acceptResponse?.next_game_day.UUID,
                  gameDayStartDate: acceptResponse?.next_game_day?.StartTime,
                  gameId: acceptResponse?.next_game_day.PickupGameUUID,
                  userStatus: acceptResponse?.next_game_day?.user_status,
                  isWaiting: acceptResponse?.next_game_day.is_waiting,
                });
                setCurrentGameDay({
                  is_waiting: acceptResponse?.next_game_day?.is_waiting,
                });
                item.set_private
                  ? setShowInviteAcceptedSheet(true)
                  : setShowPublicInviteAcceptedSheet(true);
                fetchPickupInvitations(CountInt.count1, CountInt.count10);
              }
            }
          })
          .finally(() => setIsLoading(false));
      }
    },
    [dispatch, userData?.uuid],
  );

  const _handleUpdateGameDayStatus = useCallback(() => {
    if (acceptReqInfo?.next_game_day?.UUID && userData) {
      setIsLoading(true);
      dispatch(
        putUpdateGameDayStatus({
          game_day_id: acceptReqInfo?.next_game_day?.UUID,
          status: updateStatus,
          player_id: userData?.uuid,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            fetchPickupInvitations(CountInt.count1, CountInt.count10);
            setUpdateStatus('');
          }
        })
        .finally(() => {
          setIsLoading(false);
          setShowInviteAcceptedSheet(false);
          setShowPublicInviteAcceptedSheet(false);
        });
    }
  }, [dispatch, updateStatus, userData?.uuid, currentGameDay?.UUID]);

  const isUserOrganizer = (organizerUuid: string) => {
    return !isGuestLogin && userData?.uuid === organizerUuid;
  };

  const onPressInviteCard = (
    gameId: string,
    organizerUuid: string,
    gameDayId: string,
  ) => {
    navigate(GAME_DETAILS, {
      gameId: gameId,
      isOrganizer: isUserOrganizer(organizerUuid),
      gameDayId: gameDayId,
      routeFrom: BracketBuilderEnum.InviteCard,
    });
  };

  const onRefresh = () => {
    setRefreshing(true);
    if (selectedTab === BracketBuilderEnum.MY_GAMES) {
      fetchMyGames(CountInt.count1, selectedGameTab).finally(() =>
        setRefreshing(false),
      );
    } else {
      fetchPickupInvitations(CountInt.count1, CountInt.count10).finally(() =>
        setRefreshing(false),
      );
    }
  };

  const deleteGameCall = () => {
    setOpenDeleteAlert(false);
    deletePickupGameCall(deleteGameId);
    setDeleteGameId('');
  };
  const duplicateGameCall = () => {
    setOpenDuplicateAlert(false);
    duplicatePickupGameCall(duplicateGameId);
    setDuplicateGameId('');
  };

  const checkIcon = formatId => {
    switch (formatId) {
      case CountInt.count1:
        return <ScrambleIcon />;
      case CountInt.count2:
        return <RoundRobinIcon />;
      case CountInt.count3:
        return <KingOfCourtIcon />;
      case CountInt.count4:
        return <DuprRatingIcon />;
      default:
        return <ScrambleIcon />;
    }
  };

  const deviceTimezone = moment.tz.guess();

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <Header
        titleStyle={bracketBuilderStyles.myGamesTitle}
        goBack={goBack}
        title={'Buttons.BACK'}
        containerStyle={globalStyles.backgroundColorChineseBlack}
      />
      <View
        style={[globalStyles.backgroundColorJetBlack, { flex: Flex.flex1 }]}>
        {isFocused && (
          <ActivityIndicatorComponent visible={loading || isLoading} />
        )}
        <View style={bracketBuilderStyles.myGameContainer}>
          <View style={bracketBuilderStyles.switchHeaderTab}>
            <SwitchHeaderButton
              selected={selectedTab === BracketBuilderEnum.MY_GAMES}
              title={BracketBuilderEnum.MY_GAMES}
              count={myPickupGames?.total_count}
              onPress={() => setSelectedTab(BracketBuilderEnum.MY_GAMES)}
            />
            <SwitchHeaderButton
              selected={selectedTab === BracketBuilderEnum.INVITES}
              title={BracketBuilderEnum.INVITES}
              count={invitedList?.total_count}
              onPress={() => setSelectedTab(BracketBuilderEnum.INVITES)}
            />
          </View>
          {selectedTab === BracketBuilderEnum.MY_GAMES ? (
            <View style={bracketBuilderStyles.topButtonRowContainer}>
              <Button
                onPress={() => setSelectedGameTab(BracketBuilderEnum.ACTIVE)}
                title="Buttons.ACTIVE"
                role={
                  selectedGameTab == BracketBuilderEnum.ACTIVE
                    ? ButtonRole.primary
                    : ButtonRole.transparentContainerYellow
                }
                color={
                  selectedGameTab == BracketBuilderEnum.ACTIVE
                    ? Color.black
                    : Color.white
                }
                width={Percentages.percent48}
              />
              <Button
                title={'Buttons.PAST'}
                onPress={() => setSelectedGameTab(BracketBuilderEnum.PAST)}
                color={
                  selectedGameTab == BracketBuilderEnum.PAST
                    ? Color.black
                    : Color.white
                }
                role={
                  selectedGameTab == BracketBuilderEnum.PAST
                    ? ButtonRole.primary
                    : ButtonRole.transparentContainerYellow
                }
                width={Percentages.percent48}
                titleStyle={bracketBuilderStyles.pickDateButtonTextStyle}
              />
            </View>
          ) : null}
          {selectedTab === BracketBuilderEnum.MY_GAMES ? (
            <FlatList
              ref={flatListRef}
              data={myPickupGames?.data}
              extraData={myPickupGames?.data}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  tintColor={Color.white}
                  colors={[Color.white]}
                />
              }
              showsVerticalScrollIndicator={false}
              onEndReachedThreshold={PointValue.point5}
              onEndReached={handleLoadMore}
              onMomentumScrollBegin={resetMomentumFlag}
              windowSize={1} // This is for not render again
              ListEmptyComponent={() => {
                return loading || isLoading ? null : gameEmptyList();
              }}
              CellRendererComponent={gameCardCellRenderer}
              contentContainerStyle={bracketBuilderStyles.paddingBottomLarge2}
              renderItem={({ item }) => (
                <GameCard
                  gameTitle={item?.name}
                  isOrganizer={
                    item?.is_organizer || userData?.role_permissions?.PBGO_ADMIN
                  }
                  organizerName={
                    item?.organizer_first_name
                      ? item?.organizer_first_name +
                        ' ' +
                        item.organizer_last_name
                      : ''
                  }
                  gameLevel={
                    item?.rating_range_from === CountInt.countMinus1 ||
                    item?.rating_range_to === CountInt.countMinus1
                      ? t('Labels.scramble.any')
                      : item?.rating_range_from + ' - ' + item?.rating_range_to
                  }
                  players={item?.players_count}
                  age={
                    item?.age_range_from === CountInt.countMinus1
                      ? t('Labels.scramble.any')
                      : item?.age_range_from + ' - ' + item?.age_range_to
                  }
                  formatIcon={checkIcon(item?.game_format_id)}
                  date={getTimeWithCurrentTimeZone(
                    item?.upcoming_game_days?.[0]?.start_time
                      ? item?.upcoming_game_days?.[0]?.start_time
                      : item?.past_game_days?.[0]?.start_time,
                  )}
                  gameStatus={
                    item?.upcoming_game_days?.[CountInt.count0]?.status
                      ? item?.upcoming_game_days?.[CountInt.count0]?.status
                      : item?.past_game_days?.[CountInt.count0]?.status
                  }
                  location={item?.location_details?.court_name}
                  onPressOptions={val =>
                    _handleOptionSelect(
                      val,
                      item?.uuid,
                      item?.game_format_id,
                      item,
                    )
                  }
                  onPressGame={() =>
                    onPressGameCard(
                      item?.uuid,
                      item?.is_organizer,
                      item?.upcoming_game_days?.[0]?.uuid
                        ? item?.upcoming_game_days?.[0]?.uuid
                        : item?.past_game_days?.[0]?.uuid,
                      item?.category_id,
                      item?.format_id,
                    )
                  }
                  isNeverRepeated={
                    item.repeated === BracketBuilderEnum.REPEAT_NEVER
                  }
                  is_Delete_enabled={item?.is_Delete_enabled}
                  isShowOptions={item?.category_id === CountInt.count3}
                  isPrivet={item.set_private}
                />
              )}
              ListFooterComponent={() =>
                loadingMore ? <PaginationFooter /> : null
              }
            />
          ) : (
            <FlatList
              data={invitedList?.data}
              extraData={invitedList?.data}
              showsVerticalScrollIndicator={false}
              onEndReached={handleLoadMoreInvited}
              onMomentumScrollBegin={resetMomentumInvited}
              ListEmptyComponent={() => {
                return loading || isLoading ? null : gameEmptyList();
              }}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  tintColor={Color.white}
                  colors={[Color.white]}
                />
              }
              renderItem={({ item }) => (
                <BracketsInviteCard
                  inviterUserImg={item?.organizer?.organizer_profile_image}
                  inviterName={
                    item?.organizer?.organizer_first_name +
                    ' ' +
                    item?.organizer?.organizer_last_name
                  }
                  ratingRange={
                    item?.rating_range_from === CountInt.countMinus1 ||
                    item?.rating_range_to === CountInt.countMinus1
                      ? t('Labels.scramble.any')
                      : item?.rating_range_from + ' - ' + item?.rating_range_to
                  }
                  age={
                    item?.age_range_from == CountInt.countMinus1
                      ? t('Labels.scramble.any')
                      : item?.age_range_from + ' - ' + item?.age_range_to
                  }
                  tournamentName={item?.name}
                  players={item?.players_count}
                  formatIcon={checkIcon(item?.game_format_id)}
                  date={moment(item.game_day_start_time).format(
                    DateFormat.ddd_MMM_DD_h_MM_A,
                  )}
                  invitedDate={moment(item.invited_on).format(
                    DateFormat.MMM_DD_h_MM_A,
                  )}
                  location={item.location_description}
                  acceptInvitedGame={() => {
                    _handleUpdateRequestStatus(
                      GameRequestStatus.accepted,
                      item?.uuid,
                      item,
                    );
                  }}
                  declineInvitedGame={() => {
                    setDeclineInvitedGameId(item?.uuid),
                      setShowDeclineModal(true);
                  }}
                  onPressInviteCard={() =>
                    onPressInviteCard(
                      item?.uuid,
                      item?.organizer?.organizer_uuid,
                      item?.game_day_id,
                    )
                  }
                  isPrivet={item.set_private}
                />
              )}
              ListFooterComponent={() =>
                inviteLoadMore ? <PaginationFooter /> : null
              }
            />
          )}

          <CommonAlertModal
            showBlurBackground
            isSheetVisible={openDeleteAlert}
            setSheetVisible={setOpenDeleteAlert}
            onPressFilledButton={() => setOpenDeleteAlert(false)}
            onPressTransparentButton={() => {
              setOpenDeleteAlert(false);
              setTimeout(() => {
                deleteGameCall();
              }, Timeout.timeout200);
            }}
            CellRendererComponent={gameCardCellRenderer}
            contentContainerStyle={bracketBuilderStyles.paddingBottomLarge2}
            renderItem={({ item }) => (
              <GameCard
                gameTitle={item?.name}
                isOrganizer={
                  item?.is_organizer || userData?.role_permissions?.PBGO_ADMIN
                }
                organizerName={
                  item?.organizer_first_name
                    ? item?.organizer_first_name +
                      ' ' +
                      item.organizer_last_name
                    : ''
                }
                gameLevel={
                  item?.rating_range_from === CountInt.countMinus1 ||
                  item?.rating_range_to === CountInt.countMinus1
                    ? t('Labels.scramble.any')
                    : item?.rating_range_from + ' - ' + item?.rating_range_to
                }
                players={item?.players_count}
                age={
                  item?.age_range_from === CountInt.countMinus1
                    ? t('Labels.scramble.any')
                    : item?.age_range_from + ' - ' + item?.age_range_to
                }
                formatIcon={checkIcon(item?.game_format_id)}
                date={getTimeWithCurrentTimeZone(
                  item?.upcoming_game_days?.[0]?.start_time
                    ? item?.upcoming_game_days?.[0]?.start_time
                    : item?.past_game_days?.[0]?.start_time,
                )}
                gameStatus={
                  item?.upcoming_game_days?.[CountInt.count0]?.status
                    ? item?.upcoming_game_days?.[CountInt.count0]?.status
                    : item?.past_game_days?.[CountInt.count0]?.status
                }
                location={item?.location_details?.court_name}
                onPressOptions={val =>
                  _handleOptionSelect(
                    val,
                    item?.uuid,
                    item?.game_format_id,
                    item,
                  )
                }
                onPressGame={() =>
                  onPressGameCard(
                    item?.uuid,
                    item?.is_organizer,
                    item?.upcoming_game_days?.[0]?.uuid
                      ? item?.upcoming_game_days?.[0]?.uuid
                      : item?.past_game_days?.[0]?.uuid,
                    item?.category_id,
                    item?.format_id,
                  )
                }
                isNeverRepeated={
                  item.repeated === BracketBuilderEnum.REPEAT_NEVER
                }
                is_Delete_enabled={item?.is_Delete_enabled}
                isShowOptions={item?.category_id === CountInt.count3}
                isPrivet={item.set_private}
                selectedGameTab={selectedGameTab}
              />
            )}
            ListFooterComponent={() =>
              loadingMore ? <PaginationFooter /> : null
            }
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
            onPressSaveButton={() => _handleUpdateGameDayStatus()}
            isLoading={isLoading}
            currentGameDay={currentGameDay}
            nextGameDay={moment(acceptReqInfo?.next_game_day?.StartTime)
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
            isRepeated={
              acceptReqInfo?.repeated === BracketBuilderEnum.REPEAT_NEVER
                ? false
                : true
            }
            gameDayInfo={gameDayStatusInfo}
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
            onPressSaveButton={() => _handleUpdateGameDayStatus()}
            isLoading={isLoading}
            currentGameDay={currentGameDay}
            nextGameDay={moment(gameDayStatusInfo?.gameDayStartDate)
              .tz(deviceTimezone)
              .format(DateFormat.ddd_MMM_DD_h_MM_A_z)}
            updateStatus={updateStatus}
            onPressPlaying={() => {
              if (gameDayStatusInfo?.isWaiting) {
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
            gameDayInfo={gameDayStatusInfo}
          />
          <CommonAlertModal
            showBlurBackground
            isSheetVisible={showDeclineModal}
            setSheetVisible={setShowDeclineModal}
            onPressFilledButton={() => setShowDeclineModal(false)}
            onPressTransparentButton={() => {
              setShowDeclineModal(false);
              setTimeout(() => {
                _handleUpdateRequestStatus(
                  GameRequestStatus.deleted,
                  declineInvitedGameId,
                );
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
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default MyGames;
