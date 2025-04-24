/* eslint-disable complexity */
import React, { useCallback, useEffect, useState } from 'react';
import { View, FlatList, Linking } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem/ListItem';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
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
import { HOME_FEED } from '@constants/screens';
import { Labels } from '@constants/labels';
import { alertBox, isValidUrl } from '@utils/commonUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useGetZones } from '@redux/hooks/useGetZones';
import { removeadvertiseData } from '@redux/reducers/getAdvertiseSlice';
import { useDispatch } from 'react-redux';
import { getToken } from '@utils/storageUtils';
import AlreadyAcceptedCard from '@components/BracketBuilder/UI/Game/AlreadyAcceptedCard';
import GameNotAcceptedCard from '@components/BracketBuilder/UI/Game/NotAcceptedCard';
import {
  CountInt,
  Fonts,
  FontSizes,
  Length,
  pickupGameViewType,
} from '@constants/common';
import useUpcomingGame from '../NewsTab/hooks/useUpcomingGame';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { PickupInvitesResponse } from './Types/types';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import Text from '@components/Text';
import { PickleballCom } from '@assets/images';
import { Links } from '@constants/links';
import TouchableOpacity from '@components/Touchable';
import { dealHeader } from '../DealsListing';
import { EventTourneyStyles } from '@screens/EventsTourney/styles';

const NewsList = ({ newsData }) => {
  const [listData, setListData] = useState(newsData);
  const { getAd, advertiseData } = useGetAdvertise();
  const { getUserRecentPaddle, newsPaddle } = useGetPaddles();
  const [pickupGameInviteList, setPickupGameInviteList] =
    useState<PickupInvitesResponse>();

  const isFocused = useIsFocused();
  const { invitedList, fetchPickupInvitations } = usePickupInvites();
  const isGuestLogin = isGuestUser();

  const {
    handleUpcomingGame,
    upcomingGameData,
    pickupUpcomingGameData,
    getPickupUpcomingGameData,
  } = useUpcomingGame();

  useEffect(() => {
    setPickupGameInviteList(invitedList);
  }, [invitedList, isFocused]);

  useFocusEffect(
    useCallback(() => {
      if (!isGuestLogin) {
        const pickupParams = {
          page: CountInt.count1,
          limit: CountInt.count1,
          view: pickupGameViewType.upcomingGames,
        };
        getPickupUpcomingGameData(pickupParams);
        fetchPickupInvitations(CountInt.count1, CountInt.count2);
      }
    }, [isFocused]),
  );

  const { zonesData } = useGetZones();
  const userProps = useUserTrackingProps();
  const dispatch = useDispatch();
  useEffect(() => {
    const getUserRecentPaddleCall = async () => {
      const token = await getToken();
      if (token) {
        getUserRecentPaddle();
        const params = {
          page: CountInt.count0,
          limit: CountInt.count2,
        };
        handleUpcomingGame(params);
      }
    };
    getUserRecentPaddleCall();
  }, []);

  useEffect(() => {
    if (zonesData?.length > 0) {
      dispatch(removeadvertiseData());
      getMultipleAds();
    }
  }, [zonesData]);

  const getMultipleAds = () => {
    zonesData.forEach(zone => {
      getAd(zone.id);
    });
  };

  const removeInviteByUuid = (
    obj: PickupInvitesResponse,
    uuid: string,
  ): PickupInvitesResponse => {
    const filteredData = obj.data.filter(invite => invite.uuid !== uuid);
    return {
      ...obj,
      data: filteredData,
      total_count: filteredData.length,
    };
  };

  const handleAction = (uuid: string) => {
    const filteredData = removeInviteByUuid(pickupGameInviteList, uuid);
    setPickupGameInviteList(filteredData);
  };

  const openNewsDetails = item => {
    const link = item.detailsUrl;
    if (!link || !isValidUrl(link)) {
      alertBox({
        title: Labels.onboarding.Open_Email_Error,
        message: Labels.homeFeed.newsError,
      });
      return;
    }
    Linking.openURL(link);
    amplitudeTrackEvent(`${item} clicked`, userProps, {
      screenName: HOME_FEED,
    });
  };

  // Repeat ad in list
  const lesserAdCheck = (index: number) => {
    if (listData.length > advertiseData.length) {
      return (listData.length % advertiseData.length) - 1;
    }
    return index;
  };

  const renderAdView = (index: number) => {
    const lessAdIndex = lesserAdCheck(index);
    return (
      <AdView
        url={advertiseData[lessAdIndex]?.redirect_url}
        imageUrl={advertiseData[lessAdIndex]?.image_url}
        imageStyle={styles.adImg}
      />
    );
  };

  const isLargeView = index => {
    // Logic need to be discussed;
    return index % 2 === 0;
  };

  const renderNewsCardUi = ({ item, index }) => {
    return (
      <>
        <ListItem
          item={{
            title: item.title,
            desc: item.description,
            image: item.imageUrl,
            date: item.publishDateDisplayed,
            author: item.authorFullName,
          }}
          isLargeView={isLargeView(index)}
          onNewsPress={() => openNewsDetails(item)}
        />
        {/* {advertiseData && advertiseData?.length && (index+1) % 2 === 0 ? renderAdView(index) : null} */}
        {/* <NewsVideoView
          item={{
            title: item.title,
            videoUrl: item.inAppVideo,
          }}
        /> */}
      </>
    );
  };

  const showPaddleCard = (index: number) => {
    const isPaddleAvailable = newsPaddle && newsPaddle.name !== '';
    return !isGuestLogin && index === 0 && isPaddleAvailable;
  };

  const renderNewsContent = ({ item, index }: { item: any; index: number }) => {
    return (
      <>
        {showPaddleCard(index) ? (
          <PaddleNewsCard
            isOthers={false} // TODO: After Friend flow implemented, card can be shown for friends also.
            userDetails={PaddleNewsCardDetails.userDetails}
            paddleDetails={newsPaddle}
          />
        ) : null}
        {/* TODO: Condition needs to be modify according to API data */}
        {!isGuestLogin &&
        index === CountInt.count0 &&
        upcomingGameData?.data ? (
          <UpcomingGameCard item={upcomingGameData?.data[0]} />
        ) : null}
        {renderNewsCardUi(item)}

        {!isGuestLogin && index === Length.length0 ? (
          <View style={styles.listContainer}>
            {pickupUpcomingGameData?.data?.map(item => (
              <AlreadyAcceptedCard key={item.uuid} gameData={item} />
            ))}
            {pickupGameInviteList?.data?.map(item => (
              <GameNotAcceptedCard
                key={item.uuid}
                handleAction={id => handleAction(id)}
                gameData={item}
              />
            ))}
          </View>
        ) : null}

        {advertiseData && advertiseData?.length ? renderAdView(index) : null}
        {isGuestLogin && index === 3 ? <SignupBox /> : null}
        {/* TODO: placement of Signup up box to be decided */}
        {/* TODO: Game card API needed */}
        {!isGuestLogin && index === 3 ? (
          <View style={styles.adMargin}>
            <GameCard item={SinglesNewsDummyList[0]} />
          </View>
        ) : null}
      </>
    );
  };

  const openPickleballWeb = () => {
    Linking.openURL(Links.Pickleball_Url);
  };

  const newsHeader = () => {
    return dealHeader({
      listData: listData,
      openCentral: openPickleballWeb,
      icon: <PickleballCom />,
      title: 'Labels.homeFeed.DealsHeader',
      style: {
        ...EventTourneyStyles.bottomSpace,
        ...EventTourneyStyles.purpleColorLogo,
        ...EventTourneyStyles.noSpaceNews,
      },
      titleStyle: EventTourneyStyles.bannerTitleStyle,
    });
  };
  return (
    <FlatList
      data={listData}
      extraData={listData}
      scrollEnabled={false}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderNewsCardUi}
      contentContainerStyle={styles.listContainer}
      ListHeaderComponent={newsHeader}
      ListFooterComponent={<View style={styles.bottomHight} />}
    />
  );
};
export default NewsList;
