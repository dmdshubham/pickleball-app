import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import globalStyles from '@styles/globalStyles';

import ProfileStatusCard from '@components/ProfileStatusCard';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import CustomSearch from '@components/CustomSearch';
import ComingSoonModal from '@components/ComingSoonModal';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import { CountInt, PointValue, Timeout } from '@constants/common';
import NoDataComponent from '@components/NoDataComponent';
import { changeFriendObj } from '../../../models/friendsGameModel';
import PaginationFooter from '@components/PaginationFooter';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { push } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';

const LookingToPlay = () => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState<boolean>(false);
  const [isListView, setIsListView] = useState<boolean>(true);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [isComingSoonVisible, setIsComingSoonVisible] = useState(false);
  const { friendsLookingToPlayData, getFriendsLookingToPlay, pageNum } =
    useFriendsPlay();
  const dispatch = useDispatch<AppDispatch>();
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const openUserDetails = (item) => {
    setIsComingSoonVisible(true);
    // push(USER_PROFILE, {  // Commented this as new UI not developed
    //   userId: item?.uuid,
    // })
  };

  useEffect(() => {
    getFriendsLookingToPlay(CountInt.count1);
  }, []);

  const _handleLoadMore = () => {
    if (!isLoadingMore) {
      if (pageNum < friendsLookingToPlayData?.total_pages) {
        setIsLoadingMore(true);
        getFriendsLookingToPlay(pageNum + 1);
        setTimeout(() => {
          setIsLoadingMore(false);
        }, Timeout.Timeout700);
      }
    }
  };

  const noFriends = () => {
    return <NoDataComponent noDataText={'Labels.homeFeed.NoPlayer'} />;
  };
  return (
    <>
      <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={() => {
          setIsComingSoonVisible(true);
        }}
        isFilterOpen={isVisibleGamesNear}
        toggleListOrMapView={() => {
          setIsComingSoonVisible(true);
        }}
        isListView={isListView}
      />
      <FlatList
        style={globalStyles.marginTop16}
        data={friendsLookingToPlayData ? friendsLookingToPlayData?.data : []}
        renderItem={({ item }) => (
          <ProfileStatusCard
            item={changeFriendObj(item, 'Labels.setStatus.LookingToPlay')} // All user status will be looking to play
            onCardPress={()=>openUserDetails(item)}
          />
        )}
        ListEmptyComponent={noFriends}
        ListFooterComponent={() =>
          isLoadingMore ? (
            <PaginationFooter />
          ) : (
            <View style={globalStyles.listBottomLargeView} />
          )
        }
        keyExtractor={({ index }) => index + ''}
        onEndReached={_handleLoadMore}
        onEndReachedThreshold={PointValue.point8}
      />
      <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
    </>
  );
};
export default LookingToPlay;
