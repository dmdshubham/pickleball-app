import { useEffect, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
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

import {
  MyGamesData,
  BracketsInviteData,
  scheduleGameDayData,
} from '../../../data/DummyDataList';
import { CellRendererProps } from '../types';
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

const MyGames = () => {
  const onEndReachedCalledDuringMomentum = useRef(false);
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

  const {
    myPickupGames,
    loading,
    loadMoreUser,
    loadingMore,
    hasMoreData,
    fetchUserData,
  } = useGetMyPickupGames();

  const today = new Date();
  const maxDate = today.setMonth(today.getMonth() + Length.length1);
  const minDate = today.setMonth(today.getMonth() - Length.length2);

  useEffect(() => {
    fetchUserData(CountInt.count1);
  }, []);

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
          { zIndex: myPickupGames?.data?.length - props.index },
        ]}>
        {props.children}
      </View>
    );
  };
  const _handleOptionSelect = (
    val: string,
    gameId: string,
    bracketFormatId: number,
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
            format: getPickupGameFormat(bracketFormatId),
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

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreUser();
    }
  };

  const onPressGameCard = (gameId: string, bracketFormatId: number) => {
    navigate(BRACKET_PICKUP_PICKLEBALL, {
      screen: PICKUP_CREATED_GAMES,
      params: {
        gameId: gameId,
        isGameAccepted: true,
        isOrganiser: true,
        format: getPickupGameFormat(bracketFormatId),
      },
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
            count={BracketsInviteData?.length}
            onPress={() => setSelectedTab(BracketBuilderEnum.INVITES)}
          />
        </View>
        {myPickupGames?.data?.length > Length.length0 ||
        BracketsInviteData?.length > Length.length0 ? (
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
            data={myPickupGames?.data}
            extraData={myPickupGames?.data}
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
                players={String(item?.max_players)}
                age={String(item?.age_range_from + ' - ' + item?.age_range_to)}
                roundName={getPickupGameFormat(item?.bracket_format_id)}
                date={moment(item.date_time_start).format(
                  DateFormat.ddd_MMM_DD_h_MM_A,
                )}
                onPressOptions={val =>
                  _handleOptionSelect(val, item?.uuid, item?.bracket_format_id)
                }
                onPressGame={() =>
                  onPressGameCard(item?.uuid, item?.bracket_format_id)
                }
              />
            )}
            ListFooterComponent={() =>
              loadingMore ? <PaginationFooter /> : null
            }
          />
        ) : (
          <FlatList
            data={BracketsInviteData}
            extraData={BracketsInviteData}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <BracketsInviteCard
                inviterUserImg={item?.inviter.avatar}
                inviterName={item?.inviter.name}
                age={item?.ageGroup}
                gameLevel={item?.matchDifficulty}
                tournamentName={item?.tournamentName}
                players={item?.playersCount}
                gameFormat={item?.format}
                date={moment(item?.date).format(DateFormat.ddd_MMM_DD_h_MM_A)}
                invitedDate={moment(item?.invitedDate).format(
                  DateFormat.MMM_DD_h_MM_A,
                )}
                location={item.location}
              />
            )}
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
