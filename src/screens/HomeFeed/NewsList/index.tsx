import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { NewsDummyList } from '../../../data/DummyDataList';
import ListItem from './ListItem/ListItem';
import { ListItemProps } from './Types/types';
import NewsVideoView from '../NewsVideoView';

const NewsList = ({newsData}) => {
  const [listData, setListData] = useState(newsData);

  const renderNewsContent = ({item, index}) => {
    if(item.contentType.includes('photo')){
      return(
        <ListItem 
          item={{ 
            title : item.title,
            image: item.inAppImage,
            date : item.date_created,
            time: item.minutesOfRead ?? "0"
          }
        } />
      )
    }
    else if(item.contentType.includes('video')){
      return(
        <NewsVideoView item={{
          title: item.title,
          videoUrl: item.inAppVideo
        }} />
      )
    }
     
  }
  return (
    <View style={styles.listContainer}>
      <FlatList
        data={listData}
        extraData={listData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderNewsContent}
      />
    </View>
  );
};
export default NewsList;
