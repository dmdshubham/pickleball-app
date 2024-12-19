import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import globalStyles from '@styles/globalStyles';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { otherContacts } from '../../../data/DummyDataList';
import ContactListItem from '@screens/Followers/components/ContactListItem';
import { styles } from './styles';
import { useRoute } from '@react-navigation/native';
import useGetUserFollowingList from '@redux/hooks/useGetUserFollowingList';
import FollowingListItem from '../component/FollowingListItem';
import useFollowUser from '@redux/hooks/useFollowUser';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import EmptyStateComponent from '../component/EmptyStateComponent';
import { push } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import { useSelector } from 'react-redux';

const FollowingList = ({}) => {
  const { t } = useTranslation();
  const route = useRoute();
  const { userId } = route?.params;
  const [searchText, setSearchText] = useState('');
  const [followingList, setFollowingList] = useState([]);
  const { followingData, loading, error, getUserFollowingList } =
    useGetUserFollowingList();
  const { followUser, unFollowUser } = useFollowUser();
  const { getBlockList } = useBlockedAccounts();
  const { blockUserList } = useSelector(state => state?.reducer?.blockUserList);

  useEffect(() => {
    getBlockList();
  }, []);

  useEffect(() => {
    const updatedList = followingList?.map(followingUser => ({
      ...followingUser,
      isBlock: blockUserList.some(
        blockedUser => blockedUser.uuid === followingUser.uuid,
      ),
    }));
    setFollowingList(updatedList);
  }, [blockUserList, followingData]);

  useEffect(() => {
    setFollowingList(followingData);
  }, [followingData]);

  useEffect(() => {
    getUserFollowingList(userId);
  }, []);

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
    console.log('item', item);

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
        keyExtractor={item => item?.uuid}
        ItemSeparatorComponent={() => <View style={styles.sepreterView} />}
        ListEmptyComponent={() => (
          <View style={styles.alignCenter}>
            <EmptyStateComponent text={''} />
          </View>
        )}
      />
    </View>
  );
};

export default FollowingList;
