import React, { useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  SafeAreaView,
  FlatList,
  ScrollView,
} from 'react-native';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import CloseGray from '@assets/images/closeGray';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import SuggestedCard from '../components/SuggestedCard';
import ContactListItem from '../components/ContactListItem';
import { otherContacts } from '../../../data/DummyDataList';
import { navigate, popToTop } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import { USER_PROFILE } from '@constants/screens';
import useSuggestedFollow from '@redux/hooks/useSuggestedFollow';
import { SuggestedContact } from '../components/types';
import { UserFollowersEnum } from '@enums/ENUM';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const SearchFollowers = ({}) => {
  const { t } = useTranslation();
  const [searchText, setSearchText] = useState('');
  const [others, setOthers] = useState(otherContacts);
  const [suggested, setSuggested] = useState<SuggestedContact[]>([]);
  const { data, loading, error, getSuggestedFollowList } = useSuggestedFollow();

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
      return list.map(contact =>
        contact.uuid === id
          ? { ...contact, isFollowing: !contact.isFollowing }
          : contact,
      );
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
    <ContactListItem
      contact={item}
      onFollow={() => handleFollow(item.uuid, UserFollowersEnum.OTHERS)}
      onPressUser={() => {}}
    />
  );

  const handleSearch = () => {};
  return (
    <SafeAreaView style={[globalStyles.flex1, styles.container]}>
      <ActivityIndicatorComponent visible={loading} />
      <TouchableOpacity onPress={() => popToTop()} style={styles.skipButton}>
        <CloseGray />
      </TouchableOpacity>
      <View style={styles.searchContainer}>
        <SearchBar
          searchText={searchText}
          handleSearch={handleSearch}
          placeHolder={`${t('Labels.contacts.searchPlayers')}`}
          autoFocus={false}
        />
      </View>
      <ScrollView>
        {suggested?.length > 0 ? (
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

        <FlatList
          data={others}
          extraData={others}
          renderItem={renderContactItem}
          keyExtractor={item => item.id}
          ItemSeparatorComponent={() => (
            <View style={styles.sepreterView}></View>
          )}
          ListHeaderComponent={() => (
            <Text
              content={t('Labels.contacts.othersToFollow')}
              style={styles.sectionTitle}
            />
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default SearchFollowers;
