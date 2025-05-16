import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  View,
  SectionList,
  ActivityIndicator,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { EventTourneyStyles } from '@screens/EventsTourney/styles';
import ScheduleCard from '@components/ScheduleCard';
import styles from './styles';
import { Labels } from '@constants/labels';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import moment from 'moment';
import { useSchedule } from '@redux/hooks/useSchedule';
import { Direction, getRange } from '@utils/commonUtils';
import {
  Color,
  CountInt,
  DateFormat,
  LoaderSize,
  PointValue,
} from '@constants/common';
import NoDataComponent from '@components/NoDataComponent';
import Text from '@components/Text';
import { Game, Section } from './Types';

const SCROLL_THRESHOLD = CountInt.count100;
const PAGE_LIMIT = CountInt.count10;
const SCROLL_EVENT_THROTTLE = CountInt.count16;
const COUNT_ZERO = CountInt.count0;
const COUNT_ONE = CountInt.count1;
const COUNT_MINUS_ONE = CountInt.countMinus1;

const MyScheduleScreen = () => {
  const { data, loading, loadSchedule } = useSchedule();

  const listRef = useRef<SectionList>(null);
  const scrollOffsetY = useRef(COUNT_ZERO);

  useEffect(() => {
    const now = moment();
    const param = getRange(now, PAGE_LIMIT);
    loadSchedule(param);
  }, []);

  const loadMore = (direction: Direction = 'forward') => {
    const months = data
      .map(d => d?.month_year)
      .sort((a, b) => {
        const aDate = moment(a, DateFormat.MMMM_YYYY);
        const bDate = moment(b, DateFormat.MMMM_YYYY);
        return aDate.isAfter(bDate) ? COUNT_ONE : COUNT_MINUS_ONE;
      });
    let referenceMonth;
    if (direction === 'forward') {
      referenceMonth = moment(
        months[months.length - COUNT_ONE],
        DateFormat.MMMM_YYYY,
      ).add(COUNT_ONE, 'month');
    } else {
      referenceMonth = moment(months[COUNT_ZERO], DateFormat.MMMM_YYYY);
    }

    const params = getRange(referenceMonth, PAGE_LIMIT, direction);
    loadSchedule(params);
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;

    const direction = offsetY > scrollOffsetY?.current ? 'down' : 'up';
    if (scrollOffsetY.current) {
      scrollOffsetY.current = offsetY;
    }

    if (loading || data.length === CountInt.count0) {
      return;
    }

    if (direction === 'up' && offsetY < SCROLL_THRESHOLD) {
      loadMore('backward');
    }
  };

  const showLoaderToLoad = () =>
    loading ? (
      <ActivityIndicator size={LoaderSize.Large} color={Color.arcticLime} />
    ) : null;

  const sections = useMemo(() => {
    return data?.map(section => ({
      title: section?.month_year ?? '',
      data: section?.games ?? [],
    }));
  }, [data]);

  function renderScheduleItem({ item }: { item: Game }) {
    return <ScheduleCard {...item} key={item?.game_id} />;
  }

  const renderSectionHeader = useCallback(
    ({ section }: { section: Section }) => (
      <Header
        title={section?.title}
        goBack={goBack}
        isShowLeftArrow={false}
        containerStyle={styles.sectionHeader}
        key={section?.title}
      />
    ),
    [],
  );

  return (
    <View style={EventTourneyStyles.container}>
      <CommonSafeAreaView style={EventTourneyStyles.container}>
        <Header
          title={Labels.gameScreen.mySchedule}
          goBack={goBack}
          isShowLeftArrow={false}
          titleStyle={styles.headerTitle}
          containerStyle={styles.headerContainer}
          rightElement={showLoaderToLoad()}
        />
        <SectionList
          ref={listRef}
          sections={sections}
          extraData={data}
          style={EventTourneyStyles.container}
          ItemSeparatorComponent={() => <View style={styles.separatorView} />}
          keyExtractor={(item, index) =>
            `${item?.game_id}-${item?.game_day_id}`
          }
          renderItem={renderScheduleItem}
          ListEmptyComponent={() =>
            loading ? null : (
              <NoDataComponent noDataText={'Labels.homeFeed.NoGamesRightNow'} />
            )
          }
          renderSectionHeader={renderSectionHeader}
          renderSectionFooter={({ section }) =>
            section.data.length === COUNT_ZERO ? (
              <View style={styles.emptyStateView}>
                <Text
                  content={'Labels.homeFeed.NoGamesThisMonth'}
                  style={styles.emptyStateText}></Text>
              </View>
            ) : null
          }
          onScroll={handleScroll}
          onEndReachedThreshold={PointValue.point2}
          onEndReached={() =>
            !loading && data.length > CountInt.count0 ? loadMore() : null
          }
          scrollEventThrottle={SCROLL_EVENT_THROTTLE}
          showsVerticalScrollIndicator={false}
          stickySectionHeadersEnabled={false}
          initialNumToRender={PAGE_LIMIT}
          maxToRenderPerBatch={PAGE_LIMIT}
          windowSize={PAGE_LIMIT}
        />
      </CommonSafeAreaView>
    </View>
  );
};

export default MyScheduleScreen;
