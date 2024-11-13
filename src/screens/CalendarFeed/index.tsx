import React, { useCallback, useEffect, useState } from 'react';
import { View, SafeAreaView, TouchableOpacity, FlatList } from 'react-native';
import moment, { Moment } from 'moment';
import { FontSizes, Color, Fonts, DateFormat, Opacity } from '@constants/common';
import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import {
  getMonthDays,
  getDaysInWeek,
  pushCalendarEventsToDates,
  formatDate,
} from '@utils/commonUtils';
import { styles } from './styles';
import { CalendarViewTypeProps } from './types';
import CalendarHeading from './CalendarHeading';
import CalendarDate from './CalendarDate';
import {
  CalendarDateEvents,
  CalendarEventsItemProps,
} from '../../types/common';
import { useCalendarGameInfo } from '@redux/hooks/useCalendarGameInfo';
import { CalendarGameType } from '@enums/ENUM';
import ActivityIndicator from '@components/ActivityIndicator';

const CalendarFeed = () => {
  const { CalenderEventGameInfo, fetchCalendarMonthEvents, loading } =
    useCalendarGameInfo();
  const [viewType, setViewType] = useState<CalendarViewTypeProps>(
    CalendarGameType.MONTH,
  );
  const [currentDate, setCurrentDate] = useState<Moment>(moment());
  const [calendarEventsInfo, setCalendarEventsInfo] = useState<
    CalendarDateEvents[]
  >([]);

  useEffect(() => {
    fetchCalendarMonthEvents(
      currentDate.format(DateFormat.MM),
      currentDate.format(DateFormat.YYYY),
    );
  }, []);

  useEffect(() => {
    setCalendarEventsInfo(CalenderEventGameInfo);
  }, [CalenderEventGameInfo]);

  const _handleChangeMonth = useCallback((increment: number): void => {
    setCurrentDate((prev: Moment) => {
      const nextMonth = moment(prev).add(increment, CalendarGameType.MONTHS);
      fetchCalendarMonthEvents(
        nextMonth.format(DateFormat.MM),
        nextMonth.format(DateFormat.YYYY),
      );
      return nextMonth;
    });
  }, []);

  const _handleChangeWeek = useCallback((increment: number) => {
    setCurrentDate(prev => {
      const nextWeek = moment(prev).add(increment, CalendarGameType.WEEKS);
      fetchCalendarMonthEvents(
        nextWeek.format(DateFormat.MM),
        nextWeek.format(DateFormat.YYYY),
      );
      return nextWeek;
    });
  }, []);

  const _handleArrowButtons = useCallback(
    (val: number) => {
      viewType === CalendarGameType.MONTH
        ? _handleChangeMonth(val)
        : _handleChangeWeek(val);
    },
    [viewType],
  );

  const _handleViewType = useCallback(() => {
    viewType === CalendarGameType.MONTH
      ? setViewType(CalendarGameType.WEEK)
      : setViewType(CalendarGameType.MONTH);
  }, [viewType]);

  const renderItem = ({
    item,
    index,
  }: {
    item: CalendarEventsItemProps;
    index: number;
  }) => {
    return (
      <CalendarDate
        date={formatDate(item?.date, DateFormat.ddd_d_MMM)}
        eventCount={item.games.length}
        dateEvents={item?.games}
      />
    );
  };

  const itemSeparator = () => <View style={styles.separatorLine} />;

  const displayWeekRange = (): string => {
    const startOfWeek = moment(currentDate).startOf(CalendarGameType.WEEK);
    const endOfWeek = moment(currentDate).endOf(CalendarGameType.WEEK);
    if (startOfWeek.month() === endOfWeek.month()) {
      return `${startOfWeek.format(DateFormat.MMM_D)} - ${endOfWeek.format(DateFormat.MMM_D)}`;
    } else {
      return `${startOfWeek.format(DateFormat.MMM_D)} - ${endOfWeek.format(DateFormat.MMM_D)}`;
    }
  };

  const labelSwitchText =
    viewType === CalendarGameType.WEEK
      ? 'Labels.calendarFeed.ViewMonth'
      : 'Labels.calendarFeed.ViewWeek';

  const calendarHeaderTitle =
    viewType === CalendarGameType.WEEK
      ? displayWeekRange()
      : currentDate?.format(DateFormat.MMMM);

  const arrayDateArrayType =
    viewType === CalendarGameType.WEEK
      ? getDaysInWeek(currentDate)
      : getMonthDays(currentDate);

  const updatedCalendarData = pushCalendarEventsToDates(
    arrayDateArrayType,
    calendarEventsInfo,
  );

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

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.container}>
        <TextWrapper style={styles.header}>
          <Text
            color={Color.white}
            fontSize={FontSizes.fontLarge6}
            fontFamily={Fonts.workSansMedium}
            content={'Labels.calendarFeed.Calendar'}
          />
          <TouchableOpacity activeOpacity={Opacity.opacity6} onPress={_handleViewType}>
            <Text
              color={Color.arcticLime}
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.workSansMedium}
              content={labelSwitchText}
            />
          </TouchableOpacity>
        </TextWrapper>
        <View>
          <CalendarHeading
            monthAndWeekText={calendarHeaderTitle}
            onPressNext={() => _handleArrowButtons(+1)}
            onPressPrevious={() => _handleArrowButtons(-1)}
            disabledPrevious={disablePrevious}
            disabledNext={disabledNext}
          />
          <FlatList
            nestedScrollEnabled
            data={updatedCalendarData}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            ItemSeparatorComponent={itemSeparator}
            extraData={updatedCalendarData}
            contentContainerStyle={styles.dateListContainer}
          />
        </View>
      </View>
      <ActivityIndicator visible={loading} />
    </SafeAreaView>
  );
};

export default CalendarFeed;
