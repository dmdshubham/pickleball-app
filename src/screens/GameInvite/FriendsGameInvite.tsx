import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { styles } from './styles';
import { FontSizes, Fonts, Timeout } from '@constants/common';
import Text from '@components/Text';
import ProfileRatingCard from '@components/ProfileRatingCard';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import InviteLink from '@components/InviteLink';
import { FriendListProps } from '@components/ProfileRatingCard/types';
import { FriendsGameInviteProps } from './types';
import useGetUserFollowingList from '@redux/hooks/useGetUserFollowingList';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const FriendsGameInvite = ({
  onFriendSelect,
  inviteLink,
  friendsList,
}: FriendsGameInviteProps) => {
  const [searchText, setSearchText] = useState('');
  const [inviteFriendsList, setInviteFriendsList] = useState(friendsList);
  const [searchedFriendList, setSearchedFriendList] = useState(friendsList);
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');
  const { getUserFollowingList, followingData } = useGetUserFollowingList();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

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
    getUserFollowingList(userData?.uuid ?? '', debouncedSearchText);
  }, [debouncedSearchText]);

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
        filteredUser => filteredUser.uuid === existingUser.userDetails.userId,
      );
    });
    setSearchedFriendList(filteredList);
  }, [followingData]);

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
        scrollEnabled={false}
        ListHeaderComponent={renderListTitle}
        renderItem={renderProfiles}
        contentContainerStyle={styles.playerList}
      />
    </View>
  );
};

export default FriendsGameInvite;
