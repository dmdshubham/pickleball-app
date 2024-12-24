import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, SafeAreaView, TouchableOpacity, FlatList } from 'react-native';
import moment, { Moment } from 'moment';
import {
  FontSizes,
  Color,
  Fonts,
  DateFormat,
  ButtonRole,
  Percentages,
  Dimension,
  Timeout,
  CountInt,
} from '@constants/common';
import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import {
  getMonthDays,
  getDaysInWeek,
  pushCalendarEventsToDates,
  formatDate,
  rf,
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
import { ArrowLeft, CalendarOutlineIcon } from '@assets/images';
import { goBack } from '@utils/navUtils';
import Button from '@components/Button';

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

  const flatListRef = useRef<FlatList>(null);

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
      return `${startOfWeek.format(DateFormat.MMM)} ${startOfWeek.format(DateFormat.DD)} - ${endOfWeek.format(DateFormat.DD)}`;
    } else {
      return `${startOfWeek.format(DateFormat.MMM)} ${startOfWeek.format(DateFormat.DD)} - ${endOfWeek.format(DateFormat.DD)}`;
    }
  };

  const weekButtonRoleSwitch =
    viewType === CalendarGameType.WEEK
      ? ButtonRole.primarySelected
      : ButtonRole.transparentContainerYellow;

  const monthButtonRoleSwitch =
    viewType === CalendarGameType.MONTH
      ? ButtonRole.primarySelected
      : ButtonRole.transparentContainerYellow;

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

  const ITEM_HEIGHT = Dimension.medium4;

  const scrollToCurrentDate = () => {
    const today = moment();
    const currentMonth = today.month();
    const firstItemDate = moment(updatedCalendarData[CountInt.count0]?.date);
    const firstItemMonth = firstItemDate.month();
    if (currentMonth !== firstItemMonth && flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index: CountInt.count0,
        animated: false,
      });
      return;
    }
    const index = updatedCalendarData.findIndex(item => {
      const itemDate = moment(item.date).startOf(CalendarGameType.DAY);
      return itemDate.isSame(today, CalendarGameType.DAY);
    });
    if (index !== -1 && flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index,
        animated: false,
      });
    }
  };

  useEffect(() => {
    setTimeout(() => {
      scrollToCurrentDate();
    }, Timeout.timeout100);
  }, [updatedCalendarData]);

  const getItemLayout = (
    _: ArrayLike<CalendarEventsItemProps>,
    index: number,
  ) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  });

  const onScrollToIndexFailed = (error: { index: number }) => {
    flatListRef.current?.scrollToOffset({
      offset: error.index * ITEM_HEIGHT,
      animated: true,
    });
  };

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
          <View style={styles.iconAndTextWrapper}>
            <TouchableOpacity onPress={goBack} style={styles.backIcon}>
              <ArrowLeft />
            </TouchableOpacity>
            <Text
              color={Color.white}
              fontSize={FontSizes.fontLarge6}
              fontFamily={Fonts.workSansMedium}
              content={'Labels.calendarFeed.Calendar'}
            />
          </View>
          {/* <CalendarOutlineIcon fillRule="evenodd" stroke={Color.arcticLime} /> */}
        </TextWrapper>
        <View style={styles.buttonRowWrapper}>
          <Button
            color={Color.white}
            titleStyle={styles.buttonTitle}
            width={Percentages.percent45}
            fontSize={rf(FontSizes.fontSmall4)}
            onPress={_handleViewType}
            title="Buttons.WEEK"
            role={weekButtonRoleSwitch}
          />
          <Button
            color={Color.white}
            width={Percentages.percent45}
            onPress={_handleViewType}
            title="Buttons.MONTH"
            role={monthButtonRoleSwitch}
            titleStyle={styles.buttonTitle}
          />
        </View>
        <View>
          <CalendarHeading
            monthAndWeekText={calendarHeaderTitle}
            onPressNext={() => _handleArrowButtons(+1)}
            onPressPrevious={() => _handleArrowButtons(-1)}
            disabledPrevious={disablePrevious}
            disabledNext={disabledNext}
          />
          <FlatList
            ref={flatListRef}
            nestedScrollEnabled
            showsVerticalScrollIndicator={false}
            data={updatedCalendarData}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            ItemSeparatorComponent={itemSeparator}
            extraData={updatedCalendarData}
            contentContainerStyle={styles.dateListContainer}
            getItemLayout={getItemLayout}
            onScrollToIndexFailed={onScrollToIndexFailed}
          />
        </View>
      </View>
      <ActivityIndicator visible={loading} />
    </SafeAreaView>
  );
};

export default CalendarFeed;
