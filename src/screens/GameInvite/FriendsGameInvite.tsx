import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import { styles } from './styles';
import {
  CountInt,
  FontSizes,
  Fonts,
  PointValue,
  Timeout,
} from '@constants/common';
import Text from '@components/Text';
import ProfileRatingCard from '@components/ProfileRatingCard';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import InviteLink from '@components/InviteLink';
import { FriendListProps } from '@components/ProfileRatingCard/types';
import { FriendsGameInviteProps } from './types';
import useGetUserFollowingList from '@redux/hooks/useGetUserFollowingList';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import PaginationFooter from '@components/PaginationFooter';
import { useFocusEffect } from '@react-navigation/native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const FriendsGameInvite = ({
  onFriendSelect,
  inviteLink,
  friendsList,
  selectedFriendIds,
  invitedMemberList,
}: FriendsGameInviteProps) => {
  const [searchText, setSearchText] = useState('');
  const [inviteFriendsList, setInviteFriendsList] = useState(friendsList);
  const [searchedFriendList, setSearchedFriendList] = useState(friendsList);
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');
  const {
    followingData,
    loading,
    error,
    getUserFollowingList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
  } = useGetUserFollowingList();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const onEndReachedCalledDuringMomentum = useRef(false);

  useEffect(() => {
    if (followingData && followingData?.length) {
      const friendList = followingData?.map(friendData => {
        const userDetails = {
          userId: friendData.uuid,
          userName: `${friendData.first_name} ${friendData.last_name}`,
          profileImage: friendData.profile_image,
        };
        return {
          userDetails,
          isSelected: !!selectedFriendIds?.includes(friendData?.uuid),
          isAlreadySelected: !!invitedMemberList?.some(
            member => member?.member_id === friendData?.uuid,
          ),
        };
      });
      setSearchedFriendList(friendList);
      setInviteFriendsList(friendList);
    }
  }, [followingData, loading]);

  // TODO : Need to pass invitationCode
  const selectFriend = (friendId: number) => {
    const updatedFriendsList = inviteFriendsList.map(friend => {
      if (friend.userDetails.userId === friendId) {
        friend.isSelected = !friend.isSelected;
      }
      return friend;
    });
    setInviteFriendsList(updatedFriendsList);
    onFriendSelect(friendId);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, Timeout.timeout200);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  useEffect(() => {
    const filteredList = inviteFriendsList?.filter(existingUser => {
      return followingData?.some(
        filteredUser =>
          filteredUser?.uuid === existingUser?.userDetails?.userId,
      );
    });

    setSearchedFriendList(filteredList);
  }, [followingData, inviteFriendsList]);

  useFocusEffect(
    useCallback(() => {
      getUserFollowingList(userData?.uuid ?? '', page, debouncedSearchText);
    }, [page]),
  );

  useEffect(() => {
    getUserFollowingList(
      userData?.uuid ?? '',
      CountInt.count1,
      debouncedSearchText,
    );
  }, [debouncedSearchText]);

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreUser();
    }
  };

  const renderProfiles = ({
    item,
    index,
  }: {
    item: FriendListProps;
    index: number;
  }) => {
    return (
      <ProfileRatingCard
        userDetails={item.userDetails}
        showSelector={true}
        isSelected={item.isSelected}
        isAlreadySelected={item.isAlreadySelected}
        onSelect={selectFriend}
      />
    );
  };

  const renderListTitle = () => (
    <Text
      content={'Labels.gameInvite.Friends'}
      fontSize={FontSizes.fontMedium5}
      fontFamily={Fonts.workSansMedium}
      style={styles.listTitle}
    />
  );

  const handleSearch = (text: string) => {
    const searchedText = text.replace(/[.*+?^!-@~_${}()|[\]\\]/g, '');
    setSearchText(searchedText);
  };

  return (
    <View style={styles.friendsContainer}>
      {loading && <ActivityIndicatorComponent visible={loading} />}
      <InviteLink link={inviteLink ?? ''} />
      <Text
        content={'Labels.gameInvite.SearchContact'}
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.workSansMedium}
        style={styles.searchHeader}
      />
      <SearchBar
        searchText={searchText}
        handleSearch={handleSearch}
        placeHolder={'Labels.gameInvite.SearchName'}
      />
      <FlatList
        data={searchedFriendList}
        extraData={searchedFriendList}
        keyExtractor={item => item?.userDetails?.userId?.toString()}
        scrollEnabled={true}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderListTitle}
        renderItem={renderProfiles}
        ListEmptyComponent={() => (
          <View>
            {!loading && (
              <Text
                content={'Labels.exploreScreen.NoFriendsAdded'}
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
              />
            )}
          </View>
        )}
        contentContainerStyle={styles.playerList}
        onMomentumScrollBegin={resetMomentumFlag}
        onEndReachedThreshold={PointValue.point1}
        onEndReached={handleLoadMore}
        ListFooterComponent={() => (loadingMore ? <PaginationFooter /> : null)}
      />
    </View>
  );
};

export default FriendsGameInvite;
