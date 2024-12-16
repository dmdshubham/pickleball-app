import React, { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import DealsListing from '../DealsListing';
import FilterTags from '../FilterTags';
import { useHomeFeedDeals } from '@redux/hooks/useHomeFeedDeals';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import globalStyles from '@styles/globalStyles';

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
          <DealsListing deals={dealsData?.location?.data ?? []} />
        </>
      )}
      <View style={styles.bottomHight} />
    </View>
  );
};
export default DealsTab;
