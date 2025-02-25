import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { otherContacts } from '../../../data/DummyDataList';
import ContactListItem from '@screens/Followers/components/ContactListItem';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import useGetUserFollowingList from '@redux/hooks/useGetUserFollowingList';
import useFollowUser from '@redux/hooks/useFollowUser';
import FollowingListItem from '../component/FollowingListItem';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import EmptyStateComponent from '../component/EmptyStateComponent';
import { push } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';
import { CountInt, PointValue } from '@constants/common';
import PaginationFooter from '@components/PaginationFooter';

const FollowersList = () => {
  const { t } = useTranslation();
  const route = useRoute();
  const onEndReachedCalledDuringMomentum = useRef(false);
  const { userId } = route?.params;
  const [searchText, setSearchText] = useState('');
  const [followersList, setFollowersList] = useState([]);

  const {
    followersData,
    loading,
    error,
    getUserFollowersList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
    setLoading,
  } = useGetUserFollowingList();
  const { followUser, unFollowUser } = useFollowUser();

  useEffect(() => {
    setFollowersList(followersData);
  }, [followersData]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getUserFollowersList(userId, page);
    }, []),
  );

  useEffect(() => {
    if (page > CountInt.count1) {
      getUserFollowersList(userId, page);
    }
  }, [page]);

  const handleFollow = (id: string) => {
    const updateList = (list: any) => {
      return list.map(contact => {
        if (contact.uuid === id) {
          contact.is_followed = !contact.is_followed;
          if (contact.is_followed) {
            followUser(id);
          } else {
            unFollowUser(id);
          }
        }
        return contact;
      });
    };
    setFollowersList(updateList(followersList));
  };

  const renderContactItem = ({ item }: any) => (
    <FollowingListItem
      contact={item}
      onFollow={() => handleFollow(item.uuid)}
      onPressUser={() =>
        push(USER_PROFILE, {
          userId: item?.uuid,
        })
      }
    />
  );

  const handleSearch = () => {};

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreUser();
    }
  };

  return (
    <View style={[globalStyles.flex1, styles.container]}>
      <ActivityIndicatorComponent visible={loading} />
      {/* {followersList?.length > 0 ? (
        <View style={styles.searchContainer}>
          <SearchBar
            searchText={searchText}
            handleSearch={handleSearch}
            placeHolder={`${t('Labels.contacts.searchPlayers')}`}
            autoFocus={false}
          />
        </View>
      ) : null} */}

      <FlatList
        data={followersList}
        extraData={followersList}
        renderItem={renderContactItem}
        keyExtractor={(item, index) => index.toString()}
        onMomentumScrollBegin={resetMomentumFlag}
        onEndReachedThreshold={PointValue.point5}
        onEndReached={handleLoadMore}
        ItemSeparatorComponent={() => <View style={styles.sepreterView}></View>}
        ListEmptyComponent={() => (
          <View style={styles.alignCenter}>
            {!loading && <EmptyStateComponent text={''} />}
          </View>
        )}
        ListFooterComponent={() => (loadingMore ? <PaginationFooter /> : null)}
      />
    </View>
  );
};

export default FollowersList;
