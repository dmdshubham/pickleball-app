import React, { useEffect, useState } from 'react';
import { View, FlatList, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem/ListItem';
import NewsVideoView from '../NewsVideoView';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import { navigate } from '@utils/navUtils';
import { WEBVIEW } from '@constants/screens';
import { HOMEFEED_NEWS } from '@constants/enum';
import { isGuestUser } from '@utils/authRoles';

import SignupBox from '../NewsTab/SignupBox/SignupBox';
import GameCard from '@components/GameCard';
import { PaddleNewsCardDetails, SinglesNewsDummyList } from '../../../data/DummyDataList';
import UpcomingGameCard from '@components/UpcomingGameCard';
import PaddleNewsCard from '@screens/PaddlePassport/components/PaddleNewsCard';

const NewsList = ({ newsData }) => {
  const [listData, setListData] = useState(newsData);
  const { getAdd, advertiseData } = useGetAdvertise();
  const isGuestLogin = isGuestUser()
  useEffect(() => {
    getAdd();
  }, []);

  const renderAdView = (item) => {
    if(!item.contentType.includes(HOMEFEED_NEWS.TEXT)) // TODO: will remove this check later once we got UI for Text type
      return(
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
      )
    else
      return null;
  }

  const renderNewsContent = ({ item, index }: { item: any; index: number; }) => {
    return (
      <>
      {!isGuestLogin && index === 0 ? <PaddleNewsCard isOthers={PaddleNewsCardDetails.isOthers} userDetails={PaddleNewsCardDetails.userDetails} /> : null}
      {/* TODO: Condition needs to be modify according to API data */}
      {!isGuestLogin && index === 0 ? <UpcomingGameCard item={SinglesNewsDummyList[1]} /> : null}
      {item.contentType.includes(HOMEFEED_NEWS.PHOTO) ?
        <ListItem
          item={{
            title: item.title,
            image: item.inAppImage,
            date: item.date_created,
            time: item.minutesOfRead ?? '0',
          }}
        /> :
        item.contentType.includes(HOMEFEED_NEWS.VIDEO) ?
          <NewsVideoView
            item={{
              title: item.title,
              videoUrl: item.inAppVideo,
            }}
          />
          : null
      }
      {advertiseData && advertiseData.placements.placement_1.image_url ? (
        renderAdView(item)
      ): null}
      {isGuestLogin && index === 3 ? <SignupBox /> : null} 
      {/* TODO: placement of Signup up box to be decided */}

      {!isGuestLogin && index === 3 ? 
        <View style={styles.adMargin}>
          <GameCard item={SinglesNewsDummyList[0]} /> 
        </View>: null
      }
      </>
    )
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
