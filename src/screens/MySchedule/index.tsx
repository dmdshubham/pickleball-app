import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  View,
  SectionList,
  ActivityIndicator,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { createStyles as createStylesEvents } from '@screens/EventsTourney/styles';
import ScheduleCard from '@components/ScheduleCard';
import { createStyles } from './styles';
import { Labels } from '@constants/labels';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useSchedule } from '@redux/hooks/useSchedule';
import {
  CountInt,
  DateFormat,
  LoaderSize,
  PointValue,
  Timeout,
} from '@constants/common';
import NoDataComponent from '@components/NoDataComponent';
import Text from '@components/Text';
import { Game, Section } from './Types';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import CenterActionButtons from '@screens/CenterActionButtons';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  setShowActionSheet,
  setShowSignupModal,
} from '@redux/reducers/bottomTabActionSlice';
import moment from 'moment';
import { useTheme } from '@styles/theme/ThemeProvider';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import RefreshIcon from '@assets/images/refreshIcon';
import TouchableOpacity from '@components/Touchable';
import SignUpModal from '@components/SignUpModal';
import { isGuestTokenUser, isGuestUser } from '@utils/authRoles';

const SCROLL_THRESHOLD = CountInt.count100;
const PAGE_LIMIT = CountInt.count5;
const SCROLL_LIMIT = CountInt.count100;
const MAX_SCROLL_LIMIT = CountInt.count100;
const WINDOW_SIZE = CountInt.count24;
const SCROLL_EVENT_THROTTLE = CountInt.count16;
const COUNT_ZERO = CountInt.count0;
const COUNT_ONE = CountInt.count1;
const COUNT_TWO = CountInt.count2;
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
    clearScheduleData,
    setLoadingData,
  } = useSchedule();

  const listRef = useRef<SectionList>(null);
  const scrollOffsetY = useRef(COUNT_ZERO);
  const dispatch = useDispatch<AppDispatch>();
  const { showActionSheet } = useSelector(
    (state: RootState) => state.reducer.bottomTabActions,
  );
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const hasScrolled = useRef(false);
  const isDetailsOpen = useRef(false);
  const isMounted = useRef(false);
  const today = new Date();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const isGuestTokenLogin = isGuestTokenUser();

  const { theme } = useTheme();
  const styles = createStyles(theme);
  const EventTourneyStyles = createStylesEvents(theme);
  const [headerHeight, setHeaderHeight] = useState(COUNT_ZERO);

  const [hasScrolledState, setHasScrolledState] = useState(false);

  // Whenever you set hasScrolled.current, also update state:
  const updateHasScrolled = (value: boolean) => {
    hasScrolled.current = value;
    setHasScrolledState(value);
  };

  useFocusEffect(
    useCallback(() => {
      isMounted.current = true;
      if (isDetailsOpen.current) {
        isDetailsOpen.current = false;
      }
      if (hasScrolled.current) {
        updateHasScrolled(false);
      }
      if (!isDetailsOpen.current && !hasScrolled.current) {
        loadMore();
      }
      return () => {
        isMounted.current = false;
        if (hasScrolled.current && !isDetailsOpen.current) {
          clearScheduleData();
          updateHasScrolled(false);
          setHeaderHeight(COUNT_ZERO);
        }
      };
    }, []),
  );

  const loadMore = (view: number = COUNT_TWO) => {
    if (isGuestLogin && !isGuestTokenLogin) {
      setShowGuestModal(true);
      setTimeout(() => {
        setLoadingData(false);
      }, Timeout.timeoutHalfSec);
      return;
    }
    loadSchedule({
      page: view === COUNT_TWO ? pageDown : pageUp,
      limit: PAGE_LIMIT,
      view: view,
    });
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;

    const prevOffset = scrollOffsetY.current;
    const direction = offsetY > prevOffset ? 'down' : 'up';
    scrollOffsetY.current = offsetY;

    if (
      loading ||
      onEndReachedTop ||
      data?.length === COUNT_ZERO ||
      !hasScrolled.current
    ) {
      return;
    }

    if (direction === 'up' && offsetY < SCROLL_THRESHOLD) {
      loadMore(COUNT_ONE);
    }
  };

  const showLoaderToLoad = () => {
    const isDisabled = !hasScrolledState || loading;

    if (loading && data?.length > COUNT_ZERO) {
      return (
        <ActivityIndicator
          size={LoaderSize.Large}
          color={theme.colors.primary}
        />
      );
    }

    return (
      <TouchableOpacity
        disabled={isDisabled}
        style={{ opacity: isDisabled ? 0.5 : 1 }}
        onPress={() => {
          if (isDisabled) {
            return;
          }
          if (isGuestLogin && !isGuestTokenLogin) {
            setShowGuestModal(true);
            setTimeout(() => {
              setLoadingData(false);
            }, Timeout.timeoutHalfSec);
            return;
          }
          clearScheduleData();
          updateHasScrolled(false); // reset when refreshing
          isDetailsOpen.current = false;
          setHeaderHeight(COUNT_ZERO);
          setTimeout(
            () =>
              loadSchedule({
                page: COUNT_ONE,
                limit: PAGE_LIMIT,
                view: COUNT_TWO,
              }),
            Timeout.timeout1Sec,
          );
        }}>
        <RefreshIcon
          color={isDisabled ? theme.colors.dimGray : theme.colors.primary}
          height={CountInt.count24}
          width={CountInt.count24}
        />
      </TouchableOpacity>
    );
  };

  const sections = useMemo(() => {
    return data?.map(section => ({
      title: section?.month_year ?? '',
      data: section?.games ?? [],
    }));
  }, [data]);

  const onPressItem = () => {
    // commented for now due to game details page is opend from another stack and we need to refresh list each time
    // isDetailsOpen.current = true;
  };

  function renderScheduleItem({ item }: { item: Game }) {
    return <ScheduleCard {...item} key={item?.game_id} onPress={onPressItem} />;
  }

  const renderSectionHeader = useCallback(
    ({ section }: { section: Section }) => (
      <View
        onLayout={e => {
          if (headerHeight === COUNT_ZERO) {
            setHeaderHeight(e.nativeEvent.layout.height);
          }
        }}>
        <Header
          title={section?.title}
          goBack={goBack}
          isShowLeftArrow={false}
          containerStyle={styles.sectionHeader}
          key={section?.title}
        />
      </View>
    ),
    [headerHeight],
  );

  useEffect(() => {
    scrollToCurrentDate();
  }, [data]);

  const scrollToCurrentDate = () => {
    if (
      data?.length > COUNT_ZERO &&
      !hasScrolled.current &&
      !isDetailsOpen.current &&
      listRef.current &&
      isFocused
    ) {
      const todayStr = today.toISOString().split('T')[COUNT_ZERO];
      const todayMoment = moment(todayStr);

      const { targetSectionIndex, targetItemIndex } = findTargetIndices(
        todayStr,
        todayMoment,
      );

      if (
        targetSectionIndex !== MINUS_ONE &&
        targetItemIndex !== MINUS_ONE &&
        listRef?.current
      ) {
        scrollToTarget(targetSectionIndex, targetItemIndex);
      } else {
        updateHasScrolled(true);
      }
    }
  };

  const findTargetIndices = (todayStr: string, todayMoment: moment.Moment) => {
    const sectionIndex = findCurrentMonthSectionIndex(todayStr);
    let targetSectionIndex = MINUS_ONE;
    let targetItemIndex = MINUS_ONE;

    if (sectionIndex !== MINUS_ONE) {
      const { sectionTargetIndex, itemTargetIndex } = findInCurrentMonth(
        sectionIndex,
        todayStr,
        todayMoment,
      );
      targetSectionIndex = sectionTargetIndex;
      targetItemIndex = itemTargetIndex;
    }

    if (targetSectionIndex === MINUS_ONE || targetItemIndex === MINUS_ONE) {
      ({
        sectionTargetIndex: targetSectionIndex,
        itemTargetIndex: targetItemIndex,
      } = findInFutureMonths(sectionIndex, todayMoment));
    }

    return { targetSectionIndex, targetItemIndex };
  };

  const findCurrentMonthSectionIndex = (todayStr: string) =>
    data.findIndex(section =>
      section?.month_year
        ?.toLowerCase()
        ?.startsWith(moment(today).format(DateFormat.MMMM_YYYY).toLowerCase()),
    );

  const findInCurrentMonth = (
    sectionIndex: number,
    todayStr: string,
    todayMoment: moment.Moment,
  ) => {
    const section = data[sectionIndex];
    const games = section?.games || [];

    const todayGameIndex = games.findIndex(game =>
      game?.start_time?.startsWith(todayStr),
    );

    if (todayGameIndex !== MINUS_ONE) {
      return {
        sectionTargetIndex: sectionIndex,
        itemTargetIndex: todayGameIndex,
      };
    }

    const futureGameIndex = games.findIndex(game =>
      moment(game?.start_time).isAfter(todayMoment),
    );

    if (futureGameIndex !== MINUS_ONE) {
      return {
        sectionTargetIndex: sectionIndex,
        itemTargetIndex: futureGameIndex,
      };
    }

    return { sectionTargetIndex: MINUS_ONE, itemTargetIndex: MINUS_ONE };
  };

  const findInFutureMonths = (
    sectionIndex: number,
    todayMoment: moment.Moment,
  ) => {
    for (let i = sectionIndex + COUNT_ONE; i < data.length; i++) {
      const games = data[i]?.games || [];
      const futureGameIndex = games.findIndex(game =>
        moment(game?.start_time).isAfter(todayMoment),
      );

      if (futureGameIndex !== MINUS_ONE) {
        return { sectionTargetIndex: i, itemTargetIndex: futureGameIndex };
      } else if (games.length > COUNT_ZERO) {
        return { sectionTargetIndex: i, itemTargetIndex: COUNT_ZERO };
      }
    }
    return { sectionTargetIndex: MINUS_ONE, itemTargetIndex: MINUS_ONE };
  };

  const scrollToTarget = (sectionIndex: number, itemIndex: number) => {
    setTimeout(() => {
      if (isMounted.current) {
        listRef?.current?.scrollToLocation({
          sectionIndex,
          itemIndex: itemIndex + COUNT_ONE,
          animated: true,
          viewOffset: headerHeight || COUNT_ZERO,
        });
      }
      updateHasScrolled(true);
    }, Timeout.timeoutHalfSec);
  };

  return (
    <View style={EventTourneyStyles.container}>
      <CommonSafeAreaView>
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
          style={EventTourneyStyles.container}
          contentContainerStyle={styles.contentContainerStyle}
          ListFooterComponent={
            <View style={{ height: SECTION_HEADER_HEIGHT }} />
          }
          ItemSeparatorComponent={() => <View style={styles.separatorView} />}
          keyExtractor={item =>
            `${item?.game_id}-${item?.game_day_id}-${item?.format_id}`
          }
          renderItem={renderScheduleItem}
          ListEmptyComponent={() =>
            loading ? (
              <View style={EventTourneyStyles.container}>
                <ActivityIndicatorComponent
                  size={LoaderSize.Large}
                  visible={loading}
                  withModal={false}
                  style={EventTourneyStyles.loaderStyle}
                  color={theme.colors.loaderColor}
                />
              </View>
            ) : (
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
            !loading &&
            !onEndReachedEnd &&
            data?.length > COUNT_ZERO &&
            hasScrolled.current
              ? loadMore()
              : null
          }
          scrollEventThrottle={SCROLL_EVENT_THROTTLE}
          showsVerticalScrollIndicator={false}
          stickySectionHeadersEnabled={true}
          onScrollToIndexFailed={() => {
            scrollToCurrentDate();
          }}
          initialNumToRender={SCROLL_LIMIT}
          maxToRenderPerBatch={MAX_SCROLL_LIMIT}
          windowSize={WINDOW_SIZE}
          // maintainVisibleContentPosition={{ minIndexForVisible: COUNT_ZERO }}
        />
      </CommonSafeAreaView>
      {showActionSheet && (
        <CenterActionButtons
          hideCenterActionButtons={() => dispatch(setShowActionSheet(false))}
          showSignupModal={() => dispatch(setShowSignupModal(true))}
        />
      )}
      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
    </View>
  );
};

export default MyScheduleScreen;
