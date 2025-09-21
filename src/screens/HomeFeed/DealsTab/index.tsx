import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { createStyles } from './styles';
import DealsListing from '../DealsListing';
import FilterTags from '../FilterTags';
import { useHomeFeedDeals } from '@redux/hooks/useHomeFeedDeals';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import globalStyles from '@styles/globalStyles';
import NoDataComponent from '@components/NoDataComponent';
import { NoDealsIcon } from '@assets/images';
import { CountInt, Timeout } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';

const DealsTab = ({ isRefreshing }: { isRefreshing?: boolean }) => {
  const { dealsData, loading, fetchHomeFeedDeals } = useHomeFeedDeals();
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [pageNum, setPageNum] = useState<number>(1);

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const EventTourneyStyles = createStylesEvent(theme);

  useEffect(() => {
    fetchHomeFeedDeals(CountInt.count1);
    setPageNum(CountInt.count1);
  }, []);

  useEffect(() => {
    if (isRefreshing) {
      fetchHomeFeedDeals(CountInt.count1);
      setPageNum(CountInt.count1);
    }
  }, [isRefreshing]);

  const hasMoreDeals = () => {
    return (
      dealsData?.current_page * dealsData?.page_size < dealsData?.total_records
    );
  };

  const _handleLoadMore = () => {
    if (!isLoadingMore) {
      if (hasMoreDeals()) {
        setIsLoadingMore(true);
        setPageNum(pageNum + 1);
        fetchHomeFeedDeals(pageNum + 1);
        setTimeout(() => {
          setIsLoadingMore(false);
        }, Timeout.Timeout700);
      }
    }
  };

  return (
    <View>
      <Header
        goBack={goBack}
        title={'Buttons.BACK'}
        titleStyle={EventTourneyStyles.headerTitle}
        containerStyle={EventTourneyStyles.headerContainer}
      />
      <ScrollView
        style={globalStyles.flexGrow}
        showsVerticalScrollIndicator={false}>
        <View style={globalStyles.flex1}>
          {loading && !isRefreshing && !isLoadingMore ? (
            <ActivityIndicatorComponent
              visible={true}
              style={globalStyles.indicatorOverlay}
            />
          ) : (
            <>
              {/* <FilterTags /> */}
              {/* TODO: Filter will be implemented later on.  */}
              {dealsData && dealsData?.results?.length ? (
                <DealsListing
                  deals={dealsData.results ?? []}
                  handleLoadMore={_handleLoadMore}
                />
              ) : (
                <NoDataComponent
                  noDataIcon={<NoDealsIcon />}
                  noDataText={'Labels.homeFeed.NoDeals'}
                />
              )}
            </>
          )}
          <View style={styles.bottomHight} />
        </View>
      </ScrollView>
    </View>
  );
};
export default DealsTab;
