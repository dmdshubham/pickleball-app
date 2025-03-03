import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, View, RefreshControl } from 'react-native';
import moment from 'moment';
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
  PICKUP_CREATED_GAMES,
} from '@constants/screens';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import { isGuestUser } from '@utils/authRoles';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { scheduleGameDayData } from '../../../data/DummyDataList';
import { useFocusEffect } from '@react-navigation/native';

interface GameDayItemProps {
  uuid: string;
  start_time: string;
  user_status: string;
}

const MyGames = () => {
  const onEndReachedCalledDuringMomentum = useRef(false);
  const onEndReachedInvitedList = useRef(false);
  const [selectedTab, setSelectedTab] = useState<string>(
    BracketBuilderEnum.MY_GAMES,
  );
  const [showPickADateModal, setShowPickADateModal] = useState<boolean>(false);
  const [showGameDayModal, setShowGameDayModal] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [tabSelected, setTabSelected] = useState<string>('');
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

  const isGuestLogin = isGuestUser();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  useFocusEffect(
    useCallback(() => {
      fetchMyGames(CountInt.count1);
      fetchPickupInvitations(CountInt.count1, CountInt.count10);
    }, [selectedTab, requestActionSuccess]),
  );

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
    data: PickupGamesDataType,
  ) => {
    switch (val) {
      case BracketBuilderEnum.GAME_DAY:
        setShowGameDayModal(true);
        setSelectedGameData(data);
        setGameDateInfo({
          upcomingGameDay: data?.upcoming_game_days,
          pastGameDay: data?.past_game_days,
        });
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
    gameName: string,
  ) => {
    navigate(PICKUP_CREATED_GAMES, {
      gameId: gameId,
      isGameAccepted: true,
      isOrganiser: isOrganizer,
      gameFormatId: gameFormatId,
      gameDayId: gameDayId,
      gameName: gameName,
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
    gameName: string,
  ) => {
    navigate(PICKUP_CREATED_GAMES, {
      gameName: gameName,
      gameId: gameId,
      isGameAccepted: false,
      isOrganiser: isUserOrganizer(organizerUuid),
      gameFormatId: gameFormatId,
      gameDayId: gameDayId,
    });
  };

  const onRefresh = () => {
    setRefreshing(true);
    if (selectedTab === BracketBuilderEnum.MY_GAMES) {
      fetchMyGames(CountInt.count1).finally(() => setRefreshing(false));
    } else {
      fetchPickupInvitations(CountInt.count1, CountInt.count10).finally(() =>
        setRefreshing(false),
      );
    }
  };

  const onSelectGameDay = (item: GameDayItemProps) => {
    setShowGameDayModal(false);
    navigate(PICKUP_CREATED_GAMES, {
      gameName: selectedGameData?.name,
      gameId: selectedGameData?.uuid,
      isGameAccepted: true,
      isOrganiser: selectedGameData?.is_organizer,
      gameFormatId: selectedGameData?.game_format_id,
      gameDayId: item.uuid,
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
              onPress={() => setShowPickADateModal(true)}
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
            ListEmptyComponent={gameEmptyList}
            CellRendererComponent={gameCardCellRenderer}
            renderItem={({ item }) => (
              <GameCard
                gameTitle={item?.name}
                gameLevel={'10'} //TODO : This is static for now. WIll do it once get from API
                players={item?.players_count}
                age={item?.age_range_from + '-' + item?.age_range_to}
                roundName={getPickupGameFormat(item?.game_format_id)}
                date={moment(
                  item?.upcoming_game_days?.[0]?.start_time
                    ? item?.upcoming_game_days?.[0]?.start_time
                    : item?.past_game_days?.[0]?.start_time,
                ).format(DateFormat.ddd_MMM_DD_h_MM_A)}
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
                    item?.game_format_id,
                    item?.is_organizer,
                    item?.upcoming_game_days?.[0]?.uuid
                      ? item?.upcoming_game_days?.[0]?.uuid
                      : item?.past_game_days?.[0]?.uuid,
                    item?.name,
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
                age={item?.age_range_from + ' - ' + item?.age_range_to}
                gameLevel={'10'} // TODO : not getting
                tournamentName={item?.name}
                players={item?.players_count}
                gameFormat={getPickupGameFormat(item?.game_format_id)}
                date={moment(item.game_day_start_time).format(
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
                    item?.name,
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
        <GameDayModal
          onRequestClose={() => setShowPickADateModal(false)}
          isVisible={showPickADateModal}
          data={scheduleGameDayData}
          onChangeTab={val => setTabSelected(val)}
          isShowTopTabs={false}
          headerTitle="Labels.brackets.allGameDays"
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default MyGames;
