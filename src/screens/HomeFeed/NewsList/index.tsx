import React, { useEffect, useState } from 'react';
import { View, FlatList, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { NewsDummyList } from '../../../data/DummyDataList';
import ListItem from './ListItem/ListItem';
import { ListItemProps } from './Types/types';
import NewsVideoView from '../NewsVideoView';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import CommonWebView from '@components/WebView';
import globalStyles from '@styles/globalStyles';
import { HOMEFEED_NEWS } from '@constants/enum';

const NewsList = ({ newsData }) => {
  const [listData, setListData] = useState(newsData);
  const [visibleWebview, setVisibleWebview] = useState(false);
  const { getAdd, advertiseData } = useGetAdvertise();

  useEffect(() => {
    getAdd();
  }, []);

  const renderNewsContent = ({ item, index }) => {
    if (item.contentType.includes(HOMEFEED_NEWS.PHOTO)) {
      return (
        <View>
          <ListItem
            item={{
              title: item.title,
              image: item.inAppImage,
              date: item.date_created,
              time: item.minutesOfRead ?? '0',
            }}
          />
          {advertiseData.placements.placement_1.image_url && (
            <TouchableOpacity onPress={() => setVisibleWebview(true)}>
              <Image
                style={styles.adImg}
                source={{ uri: advertiseData.placements.placement_1.image_url }}
              />
            </TouchableOpacity>
          )}
        </View>
      );
    } else if (item.contentType.includes(HOMEFEED_NEWS.VIDEO)) {
      return (
        <NewsVideoView
          item={{
            title: item.title,
            videoUrl: item.inAppVideo,
          }}
        />
      );
    }
  };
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
