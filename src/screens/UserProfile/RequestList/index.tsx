import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import { FlatList } from 'react-native-gesture-handler';
import ListComponent from '../component/ListComponent';
import SearchBar from '@components/NewSearchBar';
import { useEffect, useState } from 'react';
import CommonAlertModal from '@components/CommonAlertModal';
import globalStyles from '@styles/globalStyles';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { getPendingRequestList } from '@screens/Friends/reducers/pendingRequestSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  clearhandleRequestState,
  handleRequest,
} from '../reducers/handleRequestSlice';
import NoDataComponent from '@components/NoDataComponent';
import { useIsFocused } from '@react-navigation/native';
import { CountInt, Durations } from '@constants/common';

const RequestList = () => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [declineFriendId, setDeclineFriendId] = useState(null);
  const dispatch = useDispatch();
  const { pendingRequestData, loading } = useSelector(
    (state: RootState) => state.reducer.pendingRequestSlice,
  );
  const { state, loading: requestLoading } = useSelector(
    (state: RootState) => state.reducer.handleRequestSlice,
  );
  const isFocused = useIsFocused();
  const handleSearch = (value: string) => setSearchText(value);

  useEffect(() => {
    if (isFocused || state?.success) {
      dispatch(getPendingRequestList());
    }

    return () => dispatch(clearhandleRequestState());
  }, [isFocused, state?.success]);

  useEffect(() => {
    if (pendingRequestData) {
      setFilteredData(pendingRequestData?.data);
    }
  }, [pendingRequestData]);

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredData(pendingRequestData?.data);
    } else {
      const filtered = pendingRequestData?.data?.filter(item =>
        item?.first_name.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [searchText]);

  const confirmFriendRequest = (id: string) => {
    const params = {
      friend_user_id: id ?? declineFriendId,
      approve: id ? true : false,
    };
    setTimeout(() => {
      dispatch(clearhandleRequestState());
      dispatch(handleRequest(params));
    }, Durations.Low);
    setIsVisible(false);
  };
  const handleDeclineRequest = (id: string) => {
    setIsVisible(true);
    setDeclineFriendId(id);
  };
  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <ActivityIndicatorComponent visible={loading || requestLoading} />
      <Header
        goBack={goBack}
        title="Buttons.BACK"
        titleStyle={globalStyles.headerTitle}
        containerStyle={globalStyles.headerContainer}
      />
      <View style={styles.searchView}>
        {pendingRequestData?.data.length > CountInt.count0 ? (
          <SearchBar
            searchText={searchText}
            handleSearch={handleSearch}
            placeHolder={'Labels.myAccount.searchRequest'}
          />
        ) : null}
      </View>
      <FlatList
        data={filteredData}
        style={styles.marginBottom200}
        renderItem={({ item }) => (
          <ListComponent
            item={item}
            button1Title={'Buttons.CONFIRM'}
            button2Title={'Buttons.DECLINE'}
            onPressButton1={() => confirmFriendRequest(item?.uuid)}
            onPressButton2={() => handleDeclineRequest(item?.uuid)}
          />
        )}
        ListEmptyComponent={() => (
          <NoDataComponent noDataText={'Labels.myAccount.noRequest'} />
        )}
      />
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={isVisible}
        onPressFilledButton={() => confirmFriendRequest()} // call start over api here with pool ids
        onPressTransparentButton={() => setIsVisible(false)}
        content={'Labels.myAccount.declineRequestMsg'}
        contentStyle={styles.contentStyle}
      />
    </SafeAreaView>
  );
};

export default RequestList;
