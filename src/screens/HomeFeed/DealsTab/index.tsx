import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import DealsListing from '../DealsListing';
import FilterTags from '../FilterTags';
import { useHomeFeedDeals } from '@redux/hooks/useHomeFeedDeals';

const DealsTab = () => {
  const { dealsData, fetchHomeFeedDeals } = useHomeFeedDeals();
  useEffect(()=>{
    fetchHomeFeedDeals()
  }, [])
  return (
    <View style={styles.container}>
      <FilterTags />
      <DealsListing deals={dealsData?.location?.data ?? []} />
    </View>
  );
};
export default DealsTab;
