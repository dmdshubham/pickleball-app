import React, { useEffect, useState } from 'react';
import { FlatList, Image, ScrollView } from 'react-native';
import { styles } from './styles';
import NewsList from '../NewsList';
import SinglesNews from '../SinglesNews';
import { AD_DUMMY } from '@assets/images';
import NewsVideoView from '../NewsVideoView';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';

const NewsTab = () => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  useEffect(() => {
    fetchHomeFeedNews();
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
