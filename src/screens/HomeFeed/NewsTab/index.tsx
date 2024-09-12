import React from 'react';
import { Image, ScrollView } from 'react-native';
import { styles } from './styles';
import NewsList from '../NewsList';
import SinglesNews from '../SinglesNews';
import { AD_DUMMY } from '@assets/images';
import NewsVideoView from '../NewsVideoView';

const NewsTab = () => {
  return (
    <ScrollView style={styles.container}>
      <NewsList />
      <Image style={styles.adImg} source={AD_DUMMY} />
      <NewsVideoView />
      <SinglesNews />
    </ScrollView>
  );
};
export default NewsTab;
