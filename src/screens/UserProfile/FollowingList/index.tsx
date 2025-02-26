import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import globalStyles from '@styles/globalStyles';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { otherContacts } from '../../../data/DummyDataList';
import ContactListItem from '@screens/Followers/components/ContactListItem';
import { styles } from './styles';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import useGetUserFollowingList from '@redux/hooks/useGetUserFollowingList';
import FollowingListItem from '../component/FollowingListItem';
import useFollowUser from '@redux/hooks/useFollowUser';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import EmptyStateComponent from '../component/EmptyStateComponent';
import { push } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';
import PaginationFooter from '@components/PaginationFooter';
import { CountInt, PointValue } from '@constants/common';

const FollowingList = ({}) => {
  const onEndReachedCalledDuringMomentum = useRef(false);
  const { t } = useTranslation();
  const route = useRoute();
  const { userId } = route?.params;
  const [searchText, setSearchText] = useState('');
  const [followingList, setFollowingList] = useState([]);
  const {
    followingData,
    loading,
    error,
    getUserFollowingList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
    setLoading,
  } = useGetUserFollowingList();
  const { followUser, unFollowUser } = useFollowUser();

  useEffect(() => {
    setFollowingList(followingData);
  }, [followingData]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getUserFollowingList(userId, page);
    }, []),
  );

  useEffect(() => {
    if (page > CountInt.count1) {
      getUserFollowingList(userId, page);
    }
  }, [page]);

  const handleSearch = () => {};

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
    setFollowingList(updateList(followingList));
  };

  const renderContactItem = ({ item, index }: any) => {
    return (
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
  };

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
      {/* {followingList?.length > 0 ? (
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
        data={followingList}
        extraData={followingList}
        renderItem={renderContactItem}
        keyExtractor={(item, index) => index.toString()}
        ItemSeparatorComponent={() => <View style={styles.sepreterView} />}
        onMomentumScrollBegin={resetMomentumFlag}
        onEndReachedThreshold={PointValue.point5}
        onEndReached={handleLoadMore}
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

export default FollowingList;
