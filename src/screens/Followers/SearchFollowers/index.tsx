import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View, SafeAreaView, FlatList } from 'react-native';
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

  const handleFollow = (id: string, listType: 'suggested' | 'others') => {
    const updateList = (list: any[]) => {
      return list.map(contact =>
        contact.id === id
          ? { ...contact, isFollowing: !contact.isFollowing }
          : contact,
      );
    };
    switch (listType) {
      case 'suggested':
        setSuggested(updateList(suggested));
        break;
      case 'others':
        setOthers(updateList(others));
        break;
    }
  };

  const renderSuggestedItem = ({ item }: any) => (
    <SuggestedCard
      item={item}
      onFollow={() => handleFollow(item.id, 'suggested')}
      onPressUser={() => navigate(USER_PROFILE)}
      onClose={() => {}}
    />
  );

  const renderContactItem = ({ item }: any) => (
    <ContactListItem
      contact={item}
      onFollow={() => handleFollow(item.id, 'others')}
      onPressUser={() => navigate(USER_PROFILE)}
    />
  );

  const handleSearch = () => {};
  return (
    <SafeAreaView style={[globalStyles.flex1, styles.container]}>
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

      {suggested?.length > 0 ? (
        <>
          <Text
            content={t('Labels.contacts.suggested')}
            style={styles.sectionTitle}
          />
          <FlatList
            horizontal
            data={suggested}
            renderItem={renderSuggestedItem}
            keyExtractor={item => item.uuid}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsContainer}
          />
        </>
      ) : null}

      <FlatList
        data={others}
        renderItem={renderContactItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={styles.sepreterView}></View>}
        ListHeaderComponent={() => (
          <Text
            content={t('Labels.contacts.othersToFollow')}
            style={styles.sectionTitle}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default SearchFollowers;
