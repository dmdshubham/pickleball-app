import React, { useEffect } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import DealsListing from '../DealsListing';
import FilterTags from '../FilterTags';
import { useHomeFeedDeals } from '@redux/hooks/useHomeFeedDeals';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import globalStyles from '@styles/globalStyles';
import NoDataComponent from '@components/NoDataComponent';
import { NoDealsIcon } from '@assets/images';

const DealsTab = ({isRefreshing}: {isRefreshing: boolean}) => {
  const { dealsData, loading, fetchHomeFeedDeals } = useHomeFeedDeals();
  useEffect(() => {
    fetchHomeFeedDeals();
  }, []);

  useEffect(()=> {
    if(isRefreshing){
      fetchHomeFeedDeals();
    }
  }, [isRefreshing])
  return (
    <View style={globalStyles.flex1}>
      {loading && !isRefreshing ? (
        <ActivityIndicatorComponent
          visible={true}
          style={globalStyles.indicatorOverlay}
        />
      ) : (
        <>
          {/* <FilterTags /> */}
          {/* TODO: Filter will be implemented later on.  */}
          {
            dealsData && dealsData?.results?.length ? 
            <DealsListing deals={dealsData.results ?? []} />:
            <NoDataComponent noDataIcon={<NoDealsIcon />} noDataText={'Labels.homeFeed.NoDeals'} />
          }
        </>
      )}
      <View style={styles.bottomHight} />
    </View>
  );
};
export default DealsTab;
