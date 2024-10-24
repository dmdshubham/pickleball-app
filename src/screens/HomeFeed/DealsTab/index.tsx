import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { styles } from './styles';
import DealsListing from '../DealsListing';
import FilterTags from '../FilterTags';
import { useHomeFeedDeals } from '@redux/hooks/useHomeFeedDeals';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';
import globalStyles from '@styles/globalStyles';

const DealsTab = () => {
  const { dealsData, loading, fetchHomeFeedDeals } = useHomeFeedDeals();
  const [isRefreshing, setIsRefreshing] = useState(false);
  useEffect(() => {
    fetchHomeFeedDeals();
  }, []);

  const onRefresh = async () => {
    setIsRefreshing(true);
    await fetchHomeFeedDeals();
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };
  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          tintColor={Color.white}
          colors={[Color.white]}
        />
      }>
      {loading && !isRefreshing ? (
        <ActivityIndicatorComponent visible={true} style={globalStyles.indicatorOverlay} />
      ) : (
        <>
          {/* <FilterTags /> */}
          {/* TODO: Filter will be implemented later on.  */}
          <DealsListing deals={dealsData?.location?.data ?? []} />
        </>
      )}
      <View style={styles.bottomHight} />
    </ScrollView>
  );
};
export default DealsTab;
