import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import globalStyles from '@styles/globalStyles';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { otherContacts } from '../../../data/DummyDataList';
import ContactListItem from '@screens/Followers/components/ContactListItem';
import { styles } from './styles';
import { useRoute } from '@react-navigation/native';

const FollowingList = ({}) => {
  const { t } = useTranslation();
  const route = useRoute();
  const { userId } = route?.params;
  const [searchText, setSearchText] = useState('');
  const [others, setOthers] = useState(otherContacts);

  const handleSearch = () => {};

  const renderContactItem = ({ item }: any) => (
    <ContactListItem
      contact={item}
      onFollow={() => {}}
      onPressUser={() => {}}
    />
  );

  return (
    <View style={[globalStyles.flex1, styles.container]}>
      <View style={styles.searchContainer}>
        <SearchBar
          searchText={searchText}
          handleSearch={handleSearch}
          placeHolder={`${t('Labels.contacts.searchPlayers')}`}
          autoFocus={false}
        />
      </View>

      <FlatList
        data={others}
        extraData={others}
        renderItem={renderContactItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={styles.sepreterView}></View>}
      />
    </View>
  );
};

export default FollowingList;
