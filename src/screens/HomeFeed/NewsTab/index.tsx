import React, {useEffect, useState} from 'react';
import { FlatList, Image, ScrollView } from 'react-native';
import { styles } from './styles';
import NewsList from '../NewsList';
import SinglesNews from '../SinglesNews';
import { AD_DUMMY } from '@assets/images';
import NewsVideoView from '../NewsVideoView';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';

const NewsTab = () => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  useEffect(()=>{
    fetchHomeFeedNews()
  }, [])

  return (
    <ScrollView style={styles.container}>
      <NewsList newsData={newsData?.location?.data ?? []} />
      {/* <Image style={styles.adImg} source={AD_DUMMY} />
      <NewsVideoView />
      <SinglesNews /> */}
    </ScrollView>
  );
};
export default NewsTab;
