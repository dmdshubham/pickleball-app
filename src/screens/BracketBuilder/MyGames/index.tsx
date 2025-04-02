import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, View, RefreshControl } from 'react-native';
import moment from 'moment';
import Text from '@components/Text';
import Header from '@components/Header';
import { BracketBuilderEnum, GameRequestStatus, Status } from '@enums/ENUM';
import { goBack, navigate } from '@utils/navUtils';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  FlexDirection,
  Fonts,
  FontSizes,
  IconSize,
  Length,
  Percentages,
  PointValue,
  Timeout,
} from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { rf } from '@utils/commonUtils';
import Button from '@components/Button';
import { CalendarImg, RoundRobinIcon, ScrambleIcon } from '@assets/images';
import {
  CellRendererProps,
  MyPickupGamesResponseType,
  PickupGamesDataType,
} from '../types';
import { bracketBuilderStyles, gameCardStyles } from '../styles';
import BracketsInviteCard from '../components/InviteCard';
import GameCard from '../components/MyGameCard';
import GameDayModal from '../components/GameDayModal';
import { SwitchHeaderButton } from '../components/SwitchHeaderButton';
import PaginationFooter from '@components/PaginationFooter';
import useGetMyPickupGames from '@redux/hooks/useGetMyPickupGames';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  BRACKET_PICKUP_PICKLEBALL,
  MY_GAMES,
  PICKUP_CREATED_GAMES,
  SCRAMBLE_BASIC_INFO,
  GAME_DETAILS,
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
import { postUpdateGameStatus } from '@redux/reducers/bracketsSlice';
import { GameInfoStyles } from '../GameDetails/styles';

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
  const [showGameDayModal, setShowGameDayModal] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [tabSelected, setTabSelected] = useState<string>('');
  const [openDeleteAlert, setOpenDeleteAlert] = useState<boolean>(false);
  const [deleteGameId, setDeleteGameId] = useState<string>('');
  const [duplicateGameId, setDuplicateGameId] = useState<string>('');
  const [openDuplicateAlert, setOpenDuplicateAlert] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showDeclineModal, setShowDeclineModal] = useState<boolean>(false);
  const [declineInvitedGameId, setDeclineInvitedGameId] = useState<string>('');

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
      fetchMyGames(CountInt.count1, selectedGameTab);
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
        if (data.repeated === BracketBuilderEnum.REPEAT_NEVER) {
          onPressGameCard(
            data?.uuid,
            data?.is_organizer,
            data?.upcoming_game_days?.[0]?.uuid
              ? data?.upcoming_game_days?.[0]?.uuid
              : data?.past_game_days?.[0]?.uuid,
          );
        } else {
          setShowGameDayModal(true);
          setSelectedGameData(data);
          setGameDateInfo({
            upcomingGameDay: data?.upcoming_game_days,
            pastGameDay: data?.past_game_days,
          });
        }

        break;
      case BracketBuilderEnum.EDIT:
        navigate(SCRAMBLE_BASIC_INFO, {
          gameFormatId: gameFormatId,
          isEdit: true,
          gameId: gameId,
          routeFrom: MY_GAMES,
        });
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
  ) => {
    navigate(GAME_DETAILS, {
      gameId: gameId,
      isOrganizer: isOrganizer,
      gameDayId: gameDayId,
    });
  };

  const _handleUpdateRequestStatus = useCallback(
    (status: string, gameId: string) => {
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
              fetchPickupInvitations(CountInt.count1, CountInt.count10);
            }
          })
          .finally(() => setIsLoading(false));
      }
    },
    [dispatch, userData?.uuid],
  );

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

  const onSelectGameDay = (item: GameDayItemProps) => {
    setShowGameDayModal(false);
    navigate(PICKUP_CREATED_GAMES, {
      gameName: selectedGameData?.name,
      gameId: selectedGameData?.uuid,
      isOrganiser: selectedGameData?.is_organizer,
      gameFormatId: selectedGameData?.game_format_id,
      gameDayId: item.uuid,
    });
  };

  const checkIcon = formatId => {
    switch (formatId) {
      case CountInt.count1:
        return <ScrambleIcon />;
      case CountInt.count2:
        return <RoundRobinIcon />;
      default:
        return <ScrambleIcon />;
    }
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <Header
        titleStyle={bracketBuilderStyles.myGamesTitle}
        goBack={goBack}
        title={'Buttons.BACK'}
      />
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
        {myPickupGames &&
        myPickupGames?.data?.length > Length.length0 &&
        selectedTab === BracketBuilderEnum.MY_GAMES ? (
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
            ListEmptyComponent={gameEmptyList}
            CellRendererComponent={gameCardCellRenderer}
            contentContainerStyle={bracketBuilderStyles.paddingBottomLarge2}
            renderItem={({ item }) => (
              <GameCard
                gameTitle={item?.name}
                isOrganizer={item?.is_organizer}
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
                date={moment(
                  item?.upcoming_game_days?.[0]?.start_time
                    ? item?.upcoming_game_days?.[0]?.start_time
                    : item?.past_game_days?.[0]?.start_time,
                ).format(DateFormat.mmA_z_ddd_MM_D_h)}
                location={item.location_description}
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
                  )
                }
                isNeverRepeated={
                  item.repeated === BracketBuilderEnum.REPEAT_NEVER
                }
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
            ListEmptyComponent={gameEmptyList}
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
                acceptInvitedGame={() =>
                  _handleUpdateRequestStatus(
                    GameRequestStatus.accepted,
                    item?.uuid,
                  )
                }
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
              />
            )}
            ListFooterComponent={() =>
              inviteLoadMore ? <PaginationFooter /> : null
            }
          />
        )}
        <GameDayModal
          onRequestClose={() => setShowGameDayModal(false)}
          isVisible={showGameDayModal}
          data={
            tabSelected === BracketBuilderEnum.UPCOMING
              ? gameDayInfo?.upcomingGameDay
              : gameDayInfo?.pastGameDay
          }
          onChangeTab={val => setTabSelected(val)}
          isShowTopTabs
          headerTitle="Labels.brackets.gameDay"
          onSelectGameDay={onSelectGameDay}
        />

        <CommonAlertModal
          isSheetVisible={openDeleteAlert}
          setSheetVisible={setOpenDeleteAlert}
          content={'Labels.scramble.deleteGameText'}
          onPressFilledButton={() => deleteGameCall()}
          onPressTransparentButton={() => setOpenDeleteAlert(false)}
          filledButtonTitle={'Buttons.YES'}
          showBlurBackground={true}
        />

        <CommonAlertModal
          isSheetVisible={openDuplicateAlert}
          setSheetVisible={setOpenDuplicateAlert}
          content={'Labels.scramble.duplicateGameText'}
          onPressFilledButton={() => duplicateGameCall()}
          onPressTransparentButton={() => setOpenDuplicateAlert(false)}
          filledButtonTitle={'Buttons.YES'}
          showBlurBackground={true}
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
    </CommonSafeAreaView>
  );
};

export default MyGames;
