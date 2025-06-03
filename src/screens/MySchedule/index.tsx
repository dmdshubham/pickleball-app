import React, { useCallback, useMemo, useRef } from 'react';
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
import { useSchedule } from '@redux/hooks/useSchedule';
import { Color, CountInt, LoaderSize, PointValue } from '@constants/common';
import NoDataComponent from '@components/NoDataComponent';
import Text from '@components/Text';
import { Game, Section } from './Types';
import { useFocusEffect } from '@react-navigation/native';

const SCROLL_THRESHOLD = CountInt.count100;
const PAGE_LIMIT = CountInt.count5;
const SCROLL_EVENT_THROTTLE = CountInt.count16;
const COUNT_ZERO = CountInt.count0;
const COUNT_ONE = CountInt.count1;
const COUNT_TWO = CountInt.count2;

const MyScheduleScreen = () => {
  const {
    data,
    pageDown,
    pageUp,
    onEndReachedEnd,
    onEndReachedTop,
    loading,
    loadSchedule,
    clearScheduleData,
  } = useSchedule();

  const listRef = useRef<SectionList>(null);
  const scrollOffsetY = useRef(COUNT_ZERO);

  useFocusEffect(
    useCallback(() => {
      loadMore();
      return () => clearScheduleData();
    }, []),
  );

  const loadMore = (view: number = COUNT_TWO) => {
    loadSchedule({
      page: view === COUNT_TWO ? pageDown : pageUp,
      limit: PAGE_LIMIT,
      view: view,
    });
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;

    const direction = offsetY > scrollOffsetY?.current ? 'down' : 'up';
    if (scrollOffsetY.current) {
      scrollOffsetY.current = offsetY;
    }

    if (loading || onEndReachedTop || data?.length === COUNT_ZERO) {
      return;
    }

    if (direction === 'up' && offsetY < SCROLL_THRESHOLD) {
      loadMore(COUNT_ONE);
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
          contentContainerStyle={styles.contentContainerStyle}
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
            !loading && !onEndReachedEnd && data?.length > COUNT_ZERO
              ? loadMore()
              : null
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
