import React, { useCallback, useEffect, useState } from 'react';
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

const FollowersList = () => {
  const { t } = useTranslation();
  const route = useRoute();
  const { userId } = route?.params;
  const [searchText, setSearchText] = useState('');
  const [followersList, setFollowersList] = useState([]);

  const { followersData, loading, error, getUserFollowersList } =
    useGetUserFollowingList();
  const { followUser, unFollowUser } = useFollowUser();

  useEffect(() => {
    setFollowersList(followersData);
  }, [followersData]);

  useFocusEffect(
    useCallback(() => {
      getUserFollowersList(userId);
    }, []),
  );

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
        keyExtractor={item => item.uuid}
        ItemSeparatorComponent={() => <View style={styles.sepreterView}></View>}
        ListEmptyComponent={() => (
          <View style={styles.alignCenter}>
            {!loading && <EmptyStateComponent text={''} />}
          </View>
        )}
      />
    </View>
  );
};

export default FollowersList;
