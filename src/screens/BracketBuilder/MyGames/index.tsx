import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, View, RefreshControl } from 'react-native';
import moment from 'moment';
import { DateData } from 'react-native-calendars';
import Text from '@components/Text';
import Header from '@components/Header';
import { BracketBuilderEnum, BracketFormatEnum } from '@enums/ENUM';
import { goBack, navigate } from '@utils/navUtils';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
  Length,
  Percentages,
  PointValue,
} from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { getPickupGameFormat, rf } from '@utils/commonUtils';
import Button from '@components/Button';
import { CalendarImg } from '@assets/images';
import { scheduleGameDayData } from '../../../data/DummyDataList';
import { CellRendererProps, PickupGamesDataType } from '../types';
import { bracketBuilderStyles, gameCardStyles } from '../styles';
import BracketsInviteCard from '../components/InviteCard';
import GameCard from '../components/MyGameCard';
import CalendarDateSelectModal from '@components/CalendarModal';
import GameDayModal from '../components/GameDayModal';
import { SwitchHeaderButton } from '../components/SwitchHeaderButton';
import PaginationFooter from '@components/PaginationFooter';
import useGetMyPickupGames from '@redux/hooks/useGetMyPickupGames';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  BRACKET_PICKUP_PICKLEBALL,
  PICKUP_CREATED_GAMES,
} from '@constants/screens';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import { isGuestUser } from '@utils/authRoles';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { Invite } from '@screens/HomeFeed/NewsList/Types/types';

const MyGames = () => {
  const onEndReachedCalledDuringMomentum = useRef(false);
  const onEndReachedInvitedList = useRef(false);
  const [selectedTab, setSelectedTab] = useState<string>(
    BracketBuilderEnum.MY_GAMES,
  );
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<DateData>({
    year: CountInt.count0,
    month: CountInt.count0,
    day: CountInt.count0,
    timestamp: CountInt.count0,
    dateString: '',
  });
  const [showGameDayModal, setShowGameDayModal] = useState<boolean>(false);
  const [filterInvitesByDate, setFilterInvitesByDate] = useState<Invite[]>([]);
  const [filterGamesByDate, setFilterGamesByDate] = useState<
    PickupGamesDataType[]
  >([]);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const {
    myPickupGames,
    loading,
    loadMoreUser,
    loadingMore,
    hasMoreData,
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
  const {
    acceptPickupGameRequest,
    rejectPickupGameRequest,
    requestActionSuccess,
  } = useGameRequest();

  useEffect(() => {
    if (invitedList?.data) {
      setFilterInvitesByDate(invitedList?.data);
    }
  }, [invitedList?.data]);

  useEffect(() => {
    if (myPickupGames?.data) {
      setFilterGamesByDate(myPickupGames?.data);
    }
  }, [myPickupGames?.data]);

  const today = new Date();
  const maxDate = today.setMonth(today.getMonth() + Length.length1);
  const minDate = today.setMonth(today.getMonth() - Length.length2);
  const isGuestLogin = isGuestUser();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  useEffect(() => {
    fetchMyGames(CountInt.count1);
    fetchPickupInvitations(CountInt.count1, CountInt.count10);
  }, [selectedTab]);

  useEffect(() => {
    if (requestActionSuccess) {
      fetchPickupInvitations(CountInt.count1, CountInt.count10);
      fetchMyGames(CountInt.count1);
    }
  }, [requestActionSuccess]);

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
    val: string,
    gameId: string,
    gameFormatId: number,
  ) => {
    switch (val) {
      case BracketBuilderEnum.GAME_DAY:
        setShowGameDayModal(true);
        break;
      case BracketBuilderEnum.EDIT:
        navigate(BRACKET_PICKUP_PICKLEBALL, {
          screen: PICKUP_CREATED_GAMES,
          params: {
            gameId: gameId,
            isGameAccepted: true,
            isOrganiser: true,
            format: gameFormatId,
          },
        });
        break;
      case BracketBuilderEnum.DUPLICATE:
        break;
      case BracketBuilderEnum.DELETE:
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
    gameFormatId: number,
    isOrganizer: boolean,
    gameDayId: string,
  ) => {
    navigate(BRACKET_PICKUP_PICKLEBALL, {
      screen: PICKUP_CREATED_GAMES,
      params: {
        gameId: gameId,
        isGameAccepted: true,
        isOrganiser: isOrganizer,
        gameFormatId: gameFormatId,
        gameDayId: gameDayId,
      },
    });
  };

  const handlePressAccept = (gameId: string, gameDayId: string) => {
    acceptPickupGameRequest(gameId, gameDayId);
  };
  const handlePressReject = (gameId: string, gameDayId: string) => {
    rejectPickupGameRequest(gameId, gameDayId);
  };

  const isUserOrganizer = (organizerUuid: string) => {
    return !isGuestLogin && userData?.uuid === organizerUuid;
  };

  const onPressInviteCard = (
    gameId: string,
    gameFormatId: number,
    organizerUuid: string,
    gameDayId: string,
  ) => {
    navigate(BRACKET_PICKUP_PICKLEBALL, {
      screen: PICKUP_CREATED_GAMES,
      params: {
        gameId: gameId,
        isGameAccepted: false,
        isOrganiser: isUserOrganizer(organizerUuid),
        gameFormatId: gameFormatId,
        gameDayId: gameDayId,
      },
    });
  };

  const _filterInvites = useCallback(
    (date: string) => {
      if (invitedList?.data) {
        let updateData = invitedList?.data.filter(
          item =>
            moment(item?.date_time_start).format(DateFormat.MMM_DD_YYYY) ===
            moment(date).format(DateFormat.MMM_DD_YYYY),
        );
        setFilterInvitesByDate(updateData);
      }
    },
    [invitedList?.data],
  );

  const _filterGames = useCallback(
    (date: string) => {
      if (myPickupGames?.data) {
        let updateData = myPickupGames?.data.filter(
          item =>
            moment(item?.date_time_start).format(DateFormat.MMM_DD_YYYY) ===
            moment(date).format(DateFormat.MMM_DD_YYYY),
        );
        setFilterGamesByDate(updateData);
      }
    },
    [myPickupGames?.data],
  );

  const onRefresh = () => {
    setRefreshing(true);
    if (selectedTab === BracketBuilderEnum.MY_GAMES) {
      fetchMyGames(CountInt.count1).finally(() => setRefreshing(false));
    } else {
      fetchPickupInvitations(CountInt.count1, CountInt.count10).finally(() =>
        setRefreshing(false),
      );
    }
    setSelectedDate({
      year: CountInt.count0,
      month: CountInt.count0,
      day: CountInt.count0,
      timestamp: CountInt.count0,
      dateString: '',
    });
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <Header
        titleStyle={bracketBuilderStyles.myGamesTitle}
        goBack={goBack}
        title={BracketBuilderEnum.MY_GAMES}
      />
      <ActivityIndicatorComponent visible={loading} />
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
        {(myPickupGames && myPickupGames?.data?.length > Length.length0) ||
        (invitedList && invitedList?.data?.length > Length.length0) ? (
          <View style={bracketBuilderStyles.topButtonRowContainer}>
            <Button
              onPress={() => {}}
              title="Buttons.ALL_GAMES"
              role={ButtonRole.primarySelected}
              width={Percentages.percent48}
            />
            <Button
              title={'Buttons.PICK_DATE'}
              onPress={() => setShowCalendar(true)}
              color={Color.white}
              sideImageComponent={
                <CalendarImg
                  width={IconSize.large2}
                  height={IconSize.large2}
                  color={Color.white}
                />
              }
              role={ButtonRole.transparentContainerYellow}
              width={Percentages.percent48}
              titleStyle={bracketBuilderStyles.pickDateButtonTextStyle}
            />
          </View>
        ) : null}
        {selectedTab === BracketBuilderEnum.MY_GAMES ? (
          <FlatList
            data={filterGamesByDate}
            extraData={filterGamesByDate}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
            onEndReachedThreshold={PointValue.point5}
            onEndReached={handleLoadMore}
            onMomentumScrollBegin={resetMomentumFlag}
            ListEmptyComponent={gameEmptyList}
            CellRendererComponent={gameCardCellRenderer}
            renderItem={({ item }) => (
              <GameCard
                gameTitle={item?.name}
                gameLevel={'10'} //TODO : This is static for now. WIll do it once get from API
                players={item?.players_count}
                age={item?.age_range_from + '-' + item?.age_range_to}
                roundName={getPickupGameFormat(item?.game_format_id)}
                date={moment(item.date_time_start).format(
                  DateFormat.ddd_MMM_DD_h_MM_A,
                )}
                location={item.location_description}
                onPressOptions={val =>
                  _handleOptionSelect(val, item?.uuid, item?.game_format_id)
                }
                onPressGame={() =>
                  onPressGameCard(
                    item?.uuid,
                    item?.game_format_id,
                    item?.is_organizer,
                    item?.past_game_days?.[0]?.uuid
                      ? item?.past_game_days?.[0]?.uuid
                      : item?.upcoming_game_days?.[0]?.uuid,
                  )
                }
              />
            )}
            ListFooterComponent={() =>
              loadingMore ? <PaginationFooter /> : null
            }
          />
        ) : (
          <FlatList
            data={filterInvitesByDate}
            extraData={filterInvitesByDate}
            showsVerticalScrollIndicator={false}
            onEndReached={handleLoadMoreInvited}
            onMomentumScrollBegin={resetMomentumInvited}
            ListEmptyComponent={gameEmptyList}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            renderItem={({ item }) => (
              <BracketsInviteCard
                inviterUserImg={item?.organizer?.organizer_profile_image}
                inviterName={
                  item?.organizer?.organizer_first_name +
                  ' ' +
                  item?.organizer?.organizer_last_name
                }
                age={item?.age_range_from + ' - ' + item?.age_range_to}
                gameLevel={'10'} // TODO : not getting
                tournamentName={item?.name}
                players={item?.players_count}
                gameFormat={getPickupGameFormat(item?.game_format_id)}
                date={moment(item.date_time_start).format(
                  DateFormat.ddd_MMM_DD_h_MM_A,
                )}
                invitedDate={moment(item.invited_on).format(
                  DateFormat.MMM_DD_h_MM_A,
                )}
                location={item.location_description}
                acceptInvitedGame={() =>
                  handlePressAccept(item?.uuid, item.game_day_id)
                }
                declineInvitedGame={() =>
                  handlePressReject(item?.uuid, item.game_day_id)
                }
                onPressInviteCard={() =>
                  onPressInviteCard(
                    item?.uuid,
                    item?.game_format_id,
                    item?.organizer?.organizer_uuid,
                    item.game_day_id,
                  )
                }
              />
            )}
            ListFooterComponent={() =>
              inviteLoadMore ? <PaginationFooter /> : null
            }
          />
        )}
        <CalendarDateSelectModal
          isVisible={showCalendar}
          minDate={minDate}
          maxDate={maxDate}
          onPressClose={() => setShowCalendar(false)}
          markedDates={{
            [selectedDate?.dateString]: {
              selected: true,
              disableTouchEvent: true,
            },
          }}
          onDayPress={(day: DateData) => {
            setSelectedDate(day);
            setShowCalendar(false);
            if (selectedTab === BracketBuilderEnum.MY_GAMES) {
              _filterGames(day.dateString);
            } else {
              _filterInvites(day.dateString);
            }
          }}
        />
        <GameDayModal
          onRequestClose={() => setShowGameDayModal(false)}
          isVisible={showGameDayModal}
          data={scheduleGameDayData}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default MyGames;
