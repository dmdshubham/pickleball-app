import React, { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import SearchBar from '@components/NewSearchBar';
import { useIsFocused } from '@react-navigation/native';
import { createStyles } from '../styles';
import MyGroupHeader from '@components/MyGroupHeader';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import { useGetFriends } from '@screens/Friends/hooks/useGetFriends';
import { CountInt } from '@constants/common';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { createStyles1 } from '../GroupFriends/styles';
import MyGroupFriend from '@components/MyGroupFriend';
import { MyGroupFriendProps } from '@components/MyGroupCard/Types';
import NoDataComponent from '@components/NoDataComponent';
import { useTheme } from '@styles/theme/ThemeProvider';

const AddGroupsFriends = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const MyGroupsStyles = createStyles(theme);
  const ownStyle = createStyles1(theme);
  const onEndReachedFriendsList = useRef(false);
  const [filteredFriends, setFilteredFriends] = useState([]);

  const {
    friendsList,
    friendsLoading,
    loadMorefriendsList,
    friendsLoadMore,
    friendsHasMoreData,
    fetchFriends,
  } = useGetFriends();

  const { groupObj, loadingFriends } = useCreateNewGroup();
  const [searchText, setSearchText] = useState('');
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      fetchFriends(CountInt.count1, CountInt.count10);
    }
  }, [isFocused]);

  const handleSearch = (text: string) => {
    setSearchText(text);
    if (text?.trim() === '') {
      setFilteredFriends(friendsList?.data);
    } else {
      const newFiltered = friendsList?.data.filter(
        (friend: MyGroupFriendProps) =>
          `${friend.first_name} ${friend.last_name}`
            ?.toLowerCase()
            .includes(text.toLowerCase()),
      );
      setFilteredFriends(newFiltered);
    }
  };

  useEffect(() => {
    if (friendsList?.data?.length > CountInt.count0) {
      setFilteredFriends(friendsList.data);
    }
  }, [friendsList?.data]);

  const resetMomentumFriends = () => {
    onEndReachedFriendsList.current = false;
  };

  const handleLoadMoreFriends = () => {
    if (friendsHasMoreData && !friendsLoadMore) {
      onEndReachedFriendsList.current = true;
      loadMorefriendsList();
    }
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: MyGroupFriendProps;
    index: number;
  }) => <MyGroupFriend item={item} key={index} isGroup={false} />;

  return (
    <View style={MyGroupsStyles.container}>
      <CommonSafeAreaView style={MyGroupsStyles.container}>
        <Header
          goBack={goBack}
          title={t('Buttons.BACK')}
          titleStyle={MyGroupsStyles.headerTitle}
          containerStyle={MyGroupsStyles.headerContainer}
        />
        <MyGroupHeader {...groupObj} />
        {(friendsList?.data?.length ?? CountInt.count0) > CountInt.count0 ? (
          <View style={ownStyle.searchContainer}>
            <SearchBar
              searchText={searchText}
              handleSearch={val => handleSearch(val)}
              placeHolder={t('Labels.homeFeed.SearchFriends')}
              isNumberAccept={true}
              style={MyGroupsStyles.searchBox}
              titleStyle={MyGroupsStyles.searchTitle}
              isLeftIcon
            />
          </View>
        ) : null}
        <FlatList
          style={ownStyle.subView}
          data={filteredFriends}
          renderItem={renderItem}
          ListEmptyComponent={() =>
            friendsLoading || loadingFriends ? null : (
              <NoDataComponent noDataText={'Labels.homeFeed.NoFriends'} />
            )
          }
          keyExtractor={item => `${item.uuid}`}
          onMomentumScrollBegin={resetMomentumFriends}
          onEndReached={() => handleLoadMoreFriends()}
        />
        {friendsLoading || loadingFriends ? (
          <View style={StyleSheet.absoluteFill}>
            <ActivityIndicatorComponent visible withModal={false} />
          </View>
        ) : null}
      </CommonSafeAreaView>
    </View>
  );
};

export default AddGroupsFriends;
