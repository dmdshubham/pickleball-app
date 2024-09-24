import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import DealsListing from '../DealsListing';
import FilterTags from '../FilterTags';
import { useHomeFeedDeals } from '@redux/hooks/useHomeFeedDeals';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';

const DealsTab = () => {
  const { dealsData, loading, fetchHomeFeedDeals } = useHomeFeedDeals();
  useEffect(()=>{
    fetchHomeFeedDeals()
  }, [])
  return (
    <ScrollView style={styles.container}>
      {loading ?
        <ActivityIndicatorComponent
          size="large"
          color={Color.white}
          visible={true}
      /> : 
      <>
        <FilterTags />
        <DealsListing deals={dealsData?.location?.data ?? []} />
      </>
      }
      <View style={styles.bottomHight} />
    </ScrollView>
  );
};
export default DealsTab;
