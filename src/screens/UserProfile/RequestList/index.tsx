import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import { FlatList } from 'react-native-gesture-handler';
import ListComponent from '../component/ListComponent';
import SearchBar from '@components/NewSearchBar';
import { useEffect, useState } from 'react';
import CommonAlertModal from '@components/CommonAlertModal';

const dummyData = [
  { name: 'Dwaine Wright', address: 'New York, NY US', date: '3d', image: '' },
  { name: 'John Jones', address: 'New Hampton, NH', date: '4d', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
  { name: 'Dwaine Wright', address: 'New York, NY US', date: '3d', image: '' },
  { name: 'John Jones', address: 'New Hampton, NH', date: '4d', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
];

const RequestList = () => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState(dummyData);
  const [isVisible, setIsVisible] = useState(false);

  const handleSearch = (value: string) => setSearchText(value);

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredData(dummyData);
    } else {
      const filtered = dummyData?.filter(item =>
        item?.name.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [searchText, dummyData]);
  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <Header goBack={goBack} title="Buttons.BACK" />
      <View style={styles.searchView}>
        <SearchBar
          searchText={searchText}
          handleSearch={handleSearch}
          placeHolder={'Placeholders.SEARCH_COURT'}
        />
      </View>
      <FlatList
        data={filteredData}
        style={styles.marginBottom200}
        renderItem={({ item }) => (
          <ListComponent
            item={item}
            button1Title={'Buttons.CONFIRM'}
            button2Title={'Buttons.DECLINE'}
            onPressButton1={() => {}}
            onPressButton2={() => setIsVisible(true)}
          />
        )}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={isVisible}
        onPressFilledButton={() => setIsVisible(false)} // call start over api here with pool ids
        onPressTransparentButton={() => setIsVisible(false)}
        content={'Labels.myAccount.declineRequestMsg'}
        contentStyle={styles.contentStyle}
      />
    </SafeAreaView>
  );
};

export default RequestList;
