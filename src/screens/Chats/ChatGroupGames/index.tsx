import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import styles from './styles';
import { DateFormat, Length } from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { goBack, push } from '@utils/navUtils';
import CalendarHeading from '@screens/CalendarFeed/CalendarHeading';
import { CalendarViewTypeProps } from '@screens/CalendarFeed/types';
import { BracketBuilderEnum, CalendarGameType } from '@enums/ENUM';
import moment, { Moment } from 'moment';
import GameCard from '@components/GameCard';
import { GameCardProps } from '@components/GameCard/types';
import { useMatchesByGroupId } from '@redux/hooks/useMatchesByGroupId';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  getGameFullFormat,
  getGameType,
  getLevelRange,
} from '../../../models/gameModel';
import { useRoute } from '@react-navigation/native';
import TextButtonRow from '@components/TextButtonRow';
import * as screens from '../../../constants/screens';

const ChatGroupGames = () => {
  const [listData, setListData] = useState([]);
  const { getMatchesByGroupIdData, matches, loading } = useMatchesByGroupId();
  const route = useRoute();
  const { parseData } = route.params || {};
  const grpId = parseData?.group_id;

  const [viewType, setViewType] = useState<CalendarViewTypeProps>(
    CalendarGameType.MONTH,
  );
  const [currentDate, setCurrentDate] = useState<Moment>(moment());
  const [fromDate, setFromDate] = useState<Moment>(
    moment().startOf(CalendarGameType.MONTH),
  );
  const [toDate, setToDate] = useState<Moment>(
    moment().endOf(CalendarGameType.MONTH),
  );

  const updateDates = (date: Moment) => {
    setFromDate(date.clone().startOf(CalendarGameType.MONTH));
    setToDate(date.clone().endOf(CalendarGameType.MONTH));
  };

  useEffect(() => {
    const formattedFromDate = fromDate.format(DateFormat.YYYY_MM_DDTHH_mm_ss_z);
    const formattedToDate = toDate.format(DateFormat.YYYY_MM_DDTHH_mm_ss_z);
    getMatchesByGroupIdData(grpId, formattedFromDate, formattedToDate);
  }, [grpId, fromDate, toDate]);

  useEffect(() => {
    if (matches?.games && matches?.games?.length > 0) {
      const transformedData = matches.games.map(game => ({
        type: getGameFullFormat(game?.game_format_id, game?.players_type_id),
        gameFormat: getGameType(game.game_format_id),
        levelRange: `${getLevelRange(game?.skill_min_level, game?.skill_max_level)}`,
        date: moment(game.start_date).format(DateFormat.ddd_d_MMM),
        time: `${moment(game.start_date).format(DateFormat.HH_MM_A)}`,
        address: game?.location?.court_name,
        players: `${game?.how_many_joined}/${game?.max_players} ${BracketBuilderEnum.PLAYERS}`,
        is_joined: game?.is_joined,
        id: game?.id,
        channel_url: game?.channel_url,
      }));
      setListData(transformedData);
    } else {
      setListData([]);
    }
  }, [matches]);

  const _handleChangeMonth = useCallback((increment: number): void => {
    setCurrentDate((prev: Moment) => {
      const nextMonth = moment(prev).add(increment, CalendarGameType.MONTHS);
      updateDates(nextMonth);
      return nextMonth;
    });
  }, []);

  const _handleChangeWeek = useCallback((increment: number) => {
    setCurrentDate(prev => {
      const nextWeek = moment(prev).add(increment, CalendarGameType.WEEKS);
      return nextWeek;
    });
  }, []);

  const displayWeekRange = (): string => {
    const startOfWeek = moment(currentDate).startOf(CalendarGameType.WEEK);
    const endOfWeek = moment(currentDate).endOf(CalendarGameType.WEEK);
    if (startOfWeek.month() === endOfWeek.month()) {
      return `${startOfWeek.format(DateFormat.MMM_D)} - ${endOfWeek.format(DateFormat.MMM_D)}`;
    } else {
      return `${startOfWeek.format(DateFormat.MMM_D)} - ${endOfWeek.format(DateFormat.MMM_D)}`;
    }
  };

  const calendarHeaderTitle =
    viewType === CalendarGameType.WEEK
      ? displayWeekRange()
      : currentDate?.format(DateFormat.MMMM);

  const disablePrevious =
    viewType === CalendarGameType.WEEK
      ? currentDate.isSame(
          moment().startOf(CalendarGameType.YEAR),
          CalendarGameType.WEEK,
        )
      : currentDate.isSame(
          moment().startOf(CalendarGameType.YEAR),
          CalendarGameType.MONTH,
        );

  const disabledNext =
    viewType === CalendarGameType.WEEK
      ? currentDate.isSameOrAfter(
          moment()
            .add(1, CalendarGameType.MONTH)
            .startOf(CalendarGameType.WEEK),
          CalendarGameType.WEEK,
        )
      : currentDate.isSameOrAfter(
          moment()
            .add(1, CalendarGameType.MONTH)
            .startOf(CalendarGameType.MONTH),
          CalendarGameType.MONTH,
        );

  const _handleArrowButtons = useCallback(
    (val: number) => {
      viewType === CalendarGameType.MONTH
        ? _handleChangeMonth(val)
        : _handleChangeWeek(val);
    },
    [viewType],
  );

  const renderGameCard = ({ item }: GameCardProps) => <GameCard item={item} />;

  const createGame = () => push(screens.BRACKET_PICKUP_PICKLEBALL);

  return (
    <CommonSafeAreaView>
      <Header
        goBack={() => goBack()}
        title={Labels.exploreScreen.Games}
        titleStyle={styles.title}
      />

      <CalendarHeading
        monthAndWeekText={calendarHeaderTitle}
        onPressNext={() => _handleArrowButtons(+1)}
        onPressPrevious={() => _handleArrowButtons(-1)}
        disabledPrevious={disablePrevious}
        disabledNext={disabledNext}
      />

      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : listData.length === Length.length0 ? (
        <View style={styles.noGameView}>
          <TextButtonRow
            note={Labels.exploreScreen.NoGame}
            buttonName={Labels.exploreScreen.CreateGame}
            onButtonPress={createGame}
          />
        </View>
      ) : (
        <FlatList
          data={listData}
          extraData={listData}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatlistStyle}
          style={styles.listMainStyle}
          renderItem={renderGameCard}
        />
      )}
    </CommonSafeAreaView>
  );
};

export default ChatGroupGames;
