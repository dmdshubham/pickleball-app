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
import { useSchedule } from '@redux/hooks/useSchedule';
import {
  Color,
  CountInt,
  DateFormat,
  LoaderSize,
  PointValue,
  Timeout,
} from '@constants/common';
import NoDataComponent from '@components/NoDataComponent';
import Text from '@components/Text';
import { Game, Section } from './Types';
import { useFocusEffect } from '@react-navigation/native';
import CenterActionButtons from '@screens/CenterActionButtons';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  setShowActionSheet,
  setShowSignupModal,
} from '@redux/reducers/bottomTabActionSlice';
import moment from 'moment';

const SCROLL_THRESHOLD = CountInt.count100;
const PAGE_LIMIT = CountInt.count5;
const SCROLL_LIMIT = CountInt.count20;
const MAX_SCROLL_LIMIT = CountInt.count20;
const WINDOW_SIZE = CountInt.count24;
const SCROLL_EVENT_THROTTLE = CountInt.count16;
const COUNT_ZERO = CountInt.count0;
const COUNT_ONE = CountInt.count1;
const COUNT_TWO = CountInt.count2;
const ITEM_HEIGHT = CountInt.count133;
const MINUS_ONE = CountInt.countMinus1;
const SECTION_HEADER_HEIGHT = CountInt.count48;

const MyScheduleScreen = () => {
  const {
    data,
    pageDown,
    pageUp,
    onEndReachedEnd,
    onEndReachedTop,
    loading,
    loadSchedule,
  } = useSchedule();

  const listRef = useRef<SectionList>(null);
  const scrollOffsetY = useRef(COUNT_ZERO);
  const dispatch = useDispatch<AppDispatch>();
  const { showActionSheet } = useSelector(
    (state: RootState) => state.reducer.bottomTabActions,
  );

  const hasScrolled = useRef(false);
  const today = new Date();

  useFocusEffect(
    useCallback(() => {
      scrollToCurrentDate();
    }, [data]),
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        hasScrolled.current = false;
      };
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

  const onPressItem = () => {
    hasScrolled.current = true;
  };

  function renderScheduleItem({ item }: { item: Game }) {
    return <ScheduleCard {...item} key={item?.game_id} onPress={onPressItem} />;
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

  useEffect(() => {
    loadMore();
  }, []);

  const scrollToCurrentDate = () => {
    if (data?.length > COUNT_ZERO && !hasScrolled.current && listRef.current) {
      const sectionStr = moment(today)
        .format(DateFormat.MMMM_YYYY)
        .toLowerCase();
      const sectionIndex = data?.findIndex(section =>
        section?.month_year?.toLowerCase()?.startsWith(sectionStr),
      );
      if (sectionIndex !== MINUS_ONE) {
        const firstSection = data[sectionIndex];
        const todayStr = today.toISOString().split('T')[COUNT_ZERO];

        const index = firstSection?.games?.findIndex(game =>
          game?.start_time?.startsWith(todayStr),
        );

        if (index !== MINUS_ONE && listRef?.current) {
          setTimeout(() => {
            listRef?.current?.scrollToLocation({
              sectionIndex: sectionIndex ?? COUNT_ZERO,
              itemIndex: index ?? COUNT_ZERO,
              animated: true,
              viewOffset: ITEM_HEIGHT - SECTION_HEADER_HEIGHT,
              viewPosition: COUNT_ZERO,
            });
            hasScrolled.current = true;
          }, Timeout.timeoutHalfSec);
        }
      }
    }
  };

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
            `${item?.game_id}-${item?.game_day_id}-${item.format_id}-${index}`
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
          stickySectionHeadersEnabled={true}
          onScrollToIndexFailed={() => {
            scrollToCurrentDate();
          }}
          getItemLayout={(data, index) => ({
            length: ITEM_HEIGHT,
            offset:
              ITEM_HEIGHT * index + sections.length * SECTION_HEADER_HEIGHT,
            index,
          })}
          initialNumToRender={SCROLL_LIMIT}
          maxToRenderPerBatch={MAX_SCROLL_LIMIT}
          windowSize={WINDOW_SIZE}
        />
      </CommonSafeAreaView>
      {showActionSheet && (
        <CenterActionButtons
          hideCenterActionButtons={() => dispatch(setShowActionSheet(false))}
          showSignupModal={() => dispatch(setShowSignupModal(true))}
        />
      )}
    </View>
  );
};

export default MyScheduleScreen;
