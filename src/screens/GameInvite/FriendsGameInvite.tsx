import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { styles } from './styles';
import { FontSizes, Fonts } from '@constants/common';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import ProfileRatingCard from '@components/ProfileRatingCard';
import { GameInviteLink, InviteFriendsList } from '../../data/DummyDataList';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import InviteLink from '@components/InviteLink';
import { FriendListProps } from '@components/ProfileRatingCard/types';
import { FriendsGameInviteProps } from './types';

const FriendsGameInvite = ({ onFriendSelect }: FriendsGameInviteProps) => {
  const [searchText, setSearchText] = useState('');
  const [inviteFriendsList, setInviteFriendsList] = useState(InviteFriendsList);

  const selectFriend = (friendId: number) => {
    onFriendSelect(friendId);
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
    setSearchText(text);
  };

  return (
    <View style={styles.friendsContainer}>
      <InviteLink link={GameInviteLink} />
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
        data={inviteFriendsList}
        extraData={inviteFriendsList}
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
