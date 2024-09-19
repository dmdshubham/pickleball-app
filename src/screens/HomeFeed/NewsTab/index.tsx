import React, { useEffect } from 'react';
import NewsList from '../NewsList';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';
import { useGetZones } from '@redux/hooks/useGetZones';

const NewsTab = () => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  const { zonesData, fetchZones } = useGetZones();
  useEffect(() => {
    fetchHomeFeedNews();
    // fetchZones() // Need to clear the functionality to fetch Ad acc to zone ID.
  }, []);

  return (
    <>
      {loading ? (
        <ActivityIndicatorComponent
          size="large"
          color={Color.white}
          visible={true}
        />
      ) : (
        <NewsList newsData={newsData?.location?.data ?? []} />
      )}
    </>
  );
};
export default NewsTab;
