import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem/ListItem';
import NewsVideoView from '../NewsVideoView';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import { HOMEFEED_NEWS } from '@constants/enum';
import { isGuestUser } from '@utils/authRoles';

import SignupBox from '../NewsTab/SignupBox/SignupBox';
import GameCard from '@components/GameCard';
import {
  PaddleNewsCardDetails,
  SinglesNewsDummyList,
} from '../../../data/DummyDataList';
import UpcomingGameCard from '@components/UpcomingGameCard';
import PaddleNewsCard from '@screens/PaddlePassport/components/PaddleNewsCard';
import AdView from '@components/AdView';
import { useGetPaddles } from '@redux/hooks/useGetPaddles';
import { HOME_FEED, WEBVIEW } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import { alertBox, isValidUrl } from '@utils/commonUtils';
import NewsTextView from './NewsTextView';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const NewsList = ({ newsData }) => {
  const [listData, setListData] = useState(newsData);
  const { getAdd, advertiseData } = useGetAdvertise();
  const { getUserRecentPaddle, newsPaddle } = useGetPaddles();
  const userProps = useUserTrackingProps();

  const isGuestLogin = isGuestUser();
  useEffect(() => {
    !isGuestLogin && getUserRecentPaddle();
    getAdd();
  }, []);

  const openNewsDetails = item => {
    const links = item?.externalLinks?.blocks ?? [];
    const link = links[0]?.data?.text;
    if (!link || !isValidUrl(link)) {
      alertBox({
        title: Labels.onboarding.Open_Email_Error,
        message: Labels.homeFeed.newsError,
      });
      return;
    }
    navigate(WEBVIEW, {
      url: link,
      title: Labels.homeFeed.News,
    });
    amplitudeTrackEvent(`${item} clicked`, userProps, {
      screenName: HOME_FEED
    });
  };

  const renderAdView = item => {
    if (!item.contentType.includes(HOMEFEED_NEWS.TEXT)) {
      // TODO: will remove this check later once we got UI for Text type
      return (
        <AdView
          url={advertiseData?.placements?.placement_1?.redirect_url}
          imageUrl={advertiseData?.placements?.placement_1?.image_url}
          imageStyle={styles.adImg}
        />
      );
    } else {
      return null;
    }
  };

  const renderNewsCardUi = item => {
    if (item.contentType.includes(HOMEFEED_NEWS.PHOTO))
      return (
        <ListItem
          item={{
            title: item.title,
            image: item.inAppImage,
            date: item.date_created,
            time: item.minutesOfRead ?? '0',
          }}
          onNewsPress={() => openNewsDetails(item)}
        />
      );
    else if (item.contentType.includes(HOMEFEED_NEWS.VIDEO))
      return (
        <NewsVideoView
          item={{
            title: item.title,
            videoUrl: item.inAppVideo,
          }}
        />
      );
    else // HOMEFEED_NEWS.TEXT
      return(
        <NewsTextView item={item} />
      )
  };

  const renderNewsContent = ({ item, index }: { item: any; index: number }) => {
    return (
      <>
        {!isGuestLogin && index === 0 && newsPaddle && newsPaddle.name !== '' ? (
          <PaddleNewsCard
            isOthers={false} // TODO: After Friend flow implemented, card can be shown for friends also.
            userDetails={PaddleNewsCardDetails.userDetails}
            paddleDetails={newsPaddle}
          />
        ) : null}
        {/* TODO: Condition needs to be modify according to API data */}
        {!isGuestLogin && index === 0 ? (
          <UpcomingGameCard item={SinglesNewsDummyList[1]} />
        ) : null}
        {renderNewsCardUi(item)}
        {advertiseData && advertiseData.placements.placement_1.image_url
          ? renderAdView(item)
          : null}
        {isGuestLogin && index === 3 ? <SignupBox /> : null}
        {/* TODO: placement of Signup up box to be decided */}

        {!isGuestLogin && index === 3 ? (
          <View style={styles.adMargin}>
            <GameCard item={SinglesNewsDummyList[0]} />
          </View>
        ) : null}
      </>
    );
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
