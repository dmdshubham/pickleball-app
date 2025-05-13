import React, { useEffect } from 'react';
import { View, SectionList, ActivityIndicator } from 'react-native';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { EventTourneyStyles } from '@screens/EventsTourney/styles';
import ScheduleCard from '@components/ScheduleCard';
import styles from './styles';
import { Labels } from '@constants/labels';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import moment from 'moment';
import { useSchedule } from '@redux/hooks/useSchedule';
import { getFutureRange } from '@utils/commonUtils';
import { CountInt, DateFormat, PointValue } from '@constants/common';
import NoDataComponent from '@components/NoDataComponent';
import Text from '@components/Text';

const MyScheduleScreen = () => {
  const { data, loading, loadSchedule } = useSchedule();

  useEffect(() => {
    const now = moment();
    const param = getFutureRange(now, CountInt.count10);
    loadSchedule(param);
  }, []);

  const loadMore = () => {
    const months = data
      .map(d => d?.month_year)
      .sort((a, b) =>
        moment(a, DateFormat.MMMM_YYYY).isAfter(moment(b, DateFormat.MMMM_YYYY))
          ? CountInt.count1
          : CountInt.countMinus1,
      );

    const lastLoadedMonth = moment(
      months[months.length - CountInt.count1],
      DateFormat.MMMM_YYYY,
    ).add(CountInt.count1, 'month');

    const params = getFutureRange(lastLoadedMonth, CountInt.count2);

    loadSchedule(params);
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
        />
        <SectionList
          sections={data?.map(section => ({
            title: section?.month_year ?? '',
            data: section?.games ?? [],
          }))}
          style={EventTourneyStyles.container}
          ItemSeparatorComponent={() => <View style={styles.separatorView} />}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <ScheduleCard {...item} key={index} />
          )}
          ListEmptyComponent={() =>
            loading ? null : (
              <NoDataComponent noDataText={'Labels.homeFeed.NoGamesRightNow'} />
            )
          }
          renderSectionHeader={({ section }) => (
            <Header
              title={section?.title}
              goBack={goBack}
              isShowLeftArrow={false}
              containerStyle={styles.sectionHeader}
            />
          )}
          renderSectionFooter={({ section }) =>
            section.data.length === CountInt.count0 ? (
              <View style={styles.emptyStateView}>
                <Text
                  content={'Labels.homeFeed.NoGamesThisMonth'}
                  style={styles.emptyStateText}></Text>
              </View>
            ) : null
          }
          onEndReachedThreshold={PointValue.point2}
          onEndReached={() =>
            !loading && data.length > CountInt.count0 ? loadMore() : null
          }
          ListFooterComponent={loading ? <ActivityIndicator /> : null}
          showsVerticalScrollIndicator={false}
        />
      </CommonSafeAreaView>
    </View>
  );
};

export default MyScheduleScreen;
