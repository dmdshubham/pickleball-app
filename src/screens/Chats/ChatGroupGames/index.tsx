import { FlatList, TouchableOpacity, View } from 'react-native';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import styles from './styles';
import { useCallback, useState } from 'react';
import { DateFormat } from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { goBack } from '@utils/navUtils';
import CalendarHeading from '@screens/CalendarFeed/CalendarHeading';
import { CalendarViewTypeProps } from '@screens/CalendarFeed/types';
import { CalendarGameType } from '@enums/ENUM';
import moment, { Moment } from 'moment';
import { SinglesNewsDummyList } from '../../../data/DummyDataList';
import GameCard from '@components/GameCard';
import { GameCardProps } from '@components/GameCard/types';

const ChatGroupGames = () => {
  const [listData, setListData] = useState(SinglesNewsDummyList);

  const [viewType, setViewType] = useState<CalendarViewTypeProps>(
    CalendarGameType.MONTH,
  );
  const [currentDate, setCurrentDate] = useState<Moment>(moment());

  const _handleChangeMonth = useCallback((increment: number): void => {
    setCurrentDate((prev: Moment) => {
      const nextMonth = moment(prev).add(increment, CalendarGameType.MONTHS);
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

      <FlatList
        data={listData}
        extraData={listData}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.flatlistStyle}
        style={styles.listMainStyle}
        renderItem={renderGameCard}
      />
    </CommonSafeAreaView>
  );
};

export default ChatGroupGames;
