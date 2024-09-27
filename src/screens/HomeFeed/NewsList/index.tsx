import React, { useEffect, useState } from 'react';
import { View, FlatList, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem/ListItem';
import NewsVideoView from '../NewsVideoView';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import { navigate } from '@utils/navUtils';
import { WEBVIEW } from '@constants/screens';
import { HOMEFEED_NEWS } from '@constants/enum';
import { getIsGuestUser } from '@utils/authRoles';

import SignupBox from '../NewsTab/SignupBox/SignupBox';

const NewsList = ({ newsData }) => {
  const [listData, setListData] = useState(newsData);
  const { getAdd, advertiseData } = useGetAdvertise();
  const isGuestUser = getIsGuestUser()
  useEffect(() => {
    getAdd();
  }, []);

  const renderNewsContent = ({ item, index }  : { item: any; index: number; }) => {
    if (item.contentType.includes(HOMEFEED_NEWS.PHOTO)) {
      return (
        <>
          <ListItem
            item={{
              title: item.title,
              image: item.inAppImage,
              date: item.date_created,
              time: item.minutesOfRead ?? '0',
            }}
          />
          {advertiseData && advertiseData.placements.placement_1.image_url && (
            <TouchableOpacity
              onPress={() =>
                navigate(WEBVIEW, {
                  url: advertiseData?.placements?.placement_1?.redirect_url,
                })
              }
              style={styles.adMargin}
            >
              <Image
                style={styles.adImg}
                source={{ uri: advertiseData?.placements?.placement_1?.image_url }}
              />
            </TouchableOpacity>
          )}
        </>
      );
    } else if (item.contentType.includes(HOMEFEED_NEWS.VIDEO)) {
      return (
        <>
          {isGuestUser && <SignupBox />}
          <NewsVideoView
          item={{
            title: item.title,
            videoUrl: item.inAppVideo,
          }}
        />
        </>
      );
    }
  };
  return (
      <FlatList
        data={listData}
        extraData={listData}
        scrollEnabled={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderNewsContent}
        contentContainerStyle={styles.listContainer}
        ListFooterComponent={<View style={styles.bottomHight} />}
      />
  );
};
export default NewsList;
