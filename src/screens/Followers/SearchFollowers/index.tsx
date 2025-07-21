import React, { useEffect, useRef, useState } from 'react';
import { TouchableOpacity, View, FlatList } from 'react-native';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import CloseGray from '@assets/images/closeGray';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import SuggestedCard from '../components/SuggestedCard';
import ContactListItem from '../components/ContactListItem';
import { otherContacts } from '../../../data/DummyDataList';
import { navigate, popToTop, push } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import { USER_PROFILE } from '@constants/screens';
import useSuggestedFollow from '@redux/hooks/useSuggestedFollow';
import { SuggestedContact } from '../components/types';
import { UserFollowersEnum } from '@enums/ENUM';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useFollowUser from '@redux/hooks/useFollowUser';
import useGlobalSearchUser from '@redux/hooks/useGlobalSearchUser';
import FollowingListItem from '@screens/UserProfile/component/FollowingListItem';
import PaginationFooter from '@components/PaginationFooter';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const SearchFollowers = ({}) => {
  const { t } = useTranslation();
  const [searchText, setSearchText] = useState('');
  const [others, setOthers] = useState([]);
  const [suggested, setSuggested] = useState<SuggestedContact[]>([]);
  const { data, error, getSuggestedFollowList } = useSuggestedFollow();
  const { followUser, unFollowUser } = useFollowUser();
  const {
    searchData,
    loading,
    loadMoreUser,
    loadingMore,
    hasMoreData,
    setCurrentSearchText,
  } = useGlobalSearchUser();
  const onEndReachedCalledDuringMomentum = useRef(false);

  useEffect(() => {
    if (searchData?.data) {
      setOthers(searchData?.data);
    } else {
      setOthers([]);
    }
  }, [searchData]);

  useEffect(() => {
    setSuggested(data);
  }, [data]);

  useEffect(() => {
    getSuggestedFollowList();
  }, []);

  const handleFollow = (
    id: string,
    listType: UserFollowersEnum.SUGGESTED | UserFollowersEnum.OTHERS,
  ) => {
    const updateList = (list: any[]) => {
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
    switch (listType) {
      case UserFollowersEnum.SUGGESTED:
        setSuggested(updateList(suggested));
        break;
      case UserFollowersEnum.OTHERS:
        setOthers(updateList(others));
        break;
    }
  };

  const renderSuggestedItem = ({ item }: any) => (
    <SuggestedCard
      item={item}
      onFollow={() => handleFollow(item.uuid, UserFollowersEnum.SUGGESTED)}
      onPressUser={() => navigate(USER_PROFILE, { userId: item.uuid })}
      onClose={() => {}}
    />
  );

  const renderContactItem = ({ item }: any) => (
    <FollowingListItem
      contact={item}
      onFollow={() => handleFollow(item.uuid, UserFollowersEnum.OTHERS)}
      onPressUser={() =>
        push(USER_PROFILE, {
          userId: item?.uuid,
        })
      }
    />
  );

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreUser();
    }
  };

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={loading} />
      <TouchableOpacity onPress={() => popToTop()} style={styles.skipButton}>
        <CloseGray />
      </TouchableOpacity>
      <View style={styles.searchContainer}>
        <SearchBar
          searchText={searchText}
          handleSearch={val => setCurrentSearchText(val)}
          placeHolder={`${t('Labels.contacts.searchPlayers')}`}
          autoFocus={false}
          isNumberAccept={true}
        />
      </View>

      <View>
        {suggested?.length > 0 && others.length == 0 ? (
          <>
            <Text
              content={t('Labels.contacts.suggested')}
              style={styles.sectionTitle}
            />
            <FlatList
              horizontal
              data={suggested}
              extraData={suggested}
              renderItem={renderSuggestedItem}
              keyExtractor={item => item.uuid}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsContainer}
            />
          </>
        ) : null}
      </View>

      <FlatList
        data={others}
        extraData={others}
        renderItem={renderContactItem}
        keyExtractor={item => item.uuid}
        ItemSeparatorComponent={() => <View style={styles.sepreterView}></View>}
        onEndReachedThreshold={0.5}
        onEndReached={handleLoadMore}
        onMomentumScrollBegin={resetMomentumFlag}
        ListFooterComponent={() => (loadingMore ? <PaginationFooter /> : null)}
      />
    </CommonSafeAreaView>
  );
};

export default SearchFollowers;
