import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { View, SectionList, ActivityIndicator } from 'react-native';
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
  UnitOfTime,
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
import { useTheme } from '@styles/theme/ThemeProvider';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import RefreshIcon from '@assets/images/refreshIcon';
import TouchableOpacity from '@components/Touchable';
import SignUpModal from '@components/SignUpModal';
import { isGuestTokenUser, isGuestUser } from '@utils/authRoles';
import AnimatedToggleSwitch, {
  AnimatedToggleOptionProps,
} from '@components/AnimatedSegmentView';

const PAGE_LIMIT = CountInt.count5;
const SCROLL_LIMIT = CountInt.count100;
const MAX_SCROLL_LIMIT = CountInt.count100;
const WINDOW_SIZE = CountInt.count24;
const SCROLL_EVENT_THROTTLE = CountInt.count16;
const COUNT_ZERO = CountInt.count0;
const COUNT_ONE = CountInt.count1;
const COUNT_TWO = CountInt.count2;
const SECTION_HEADER_HEIGHT = CountInt.count48;
const ANIMATED_TABS_OPTIONS: AnimatedToggleOptionProps[] = [
  { id: 'active', title: 'Active' },
  { id: 'past', title: 'Past' },
];

const MyScheduleScreen = () => {
  const {
    activeData,
    pastData,
    pageActive,
    pagePast,
    onEndReachedActive,
    onEndReachedPast,
    loading,
    loadSchedule,
    clearScheduleData,
    setLoadingData,
  } = useSchedule();

  const listRef = useRef<SectionList>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { showActionSheet } = useSelector(
    (state: RootState) => state.reducer.bottomTabActions,
  );
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const [selected, setSelected] = useState<string | number>('active');
  const isGuestLogin = isGuestUser();
  const isGuestTokenLogin = isGuestTokenUser();
  const [dateForm, setDateForm] = useState(
    moment().utc().format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
  );
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const EventTourneyStyles = createStylesEvents(theme);
  const [headerHeight, setHeaderHeight] = useState(COUNT_ZERO);

  useFocusEffect(
    useCallback(() => {
      setSelected('active');
      loadMore();
      return () => {
        clearScheduleData();
        setHeaderHeight(COUNT_ZERO);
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
      page: view === COUNT_TWO ? pageActive : pagePast,
      limit: PAGE_LIMIT,
      view: view,
      date: moment(dateForm)
        .startOf(UnitOfTime.day)
        .utc()
        .format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
    });
  };

  const showLoaderToLoad = () => {
    const data = selected === 'active' ? activeData : pastData;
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
        disabled={loading}
        style={{ opacity: loading ? 0.5 : 1 }}
        onPress={() => {
          if (loading) {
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
          setHeaderHeight(COUNT_ZERO);
          setSelected('active');
          setTimeout(
            () =>
              loadSchedule({
                page: COUNT_ONE,
                limit: PAGE_LIMIT,
                view: COUNT_TWO,
                date: moment(dateForm)
                  .startOf(UnitOfTime.day)
                  .utc()
                  .format(DateFormat.YYYY_MM_DDTHH_mm_ss_z),
              }),
            Timeout.timeout1Sec,
          );
        }}>
        <RefreshIcon
          color={loading ? theme.colors.dimGray : theme.colors.primary}
          height={CountInt.count24}
          width={CountInt.count24}
        />
      </TouchableOpacity>
    );
  };

  const sections = useMemo(() => {
    const data = selected === 'active' ? activeData : pastData;
    return data?.map(section => ({
      title: section?.month_year ?? '',
      data: section?.games ?? [],
    }));
  }, [activeData, pastData, selected]);

  function renderScheduleItem({ item }: { item: Game }) {
    return <ScheduleCard {...item} key={item?.game_id} />;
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
    if (
      selected !== 'active' &&
      !loading &&
      !onEndReachedPast &&
      pastData?.length === COUNT_ZERO
    ) {
      loadMore(CountInt.count1);
    }
  }, [selected]);

  const onEndReachedAction = () => {
    if (selected === 'active') {
      !loading && !onEndReachedActive && activeData?.length > COUNT_ZERO
        ? loadMore()
        : null;
    } else {
      !loading && !onEndReachedPast && pastData?.length > COUNT_ZERO
        ? loadMore(CountInt.count1)
        : null;
    }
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
        <AnimatedToggleSwitch
          options={ANIMATED_TABS_OPTIONS}
          selectedId={selected}
          onChange={setSelected}
        />
        <SectionList
          ref={listRef}
          sections={sections}
          extraData={sections}
          key={`${selected}-${sections?.length}`}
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
          onEndReachedThreshold={PointValue.point2}
          onEndReached={onEndReachedAction}
          scrollEventThrottle={SCROLL_EVENT_THROTTLE}
          showsVerticalScrollIndicator={false}
          stickySectionHeadersEnabled={true}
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
      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
    </View>
  );
};

export default MyScheduleScreen;
