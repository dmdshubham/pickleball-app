import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { RefreshControl, View } from 'react-native';
import { createStyles } from './styles';
import { FlatList } from 'react-native-gesture-handler';
import ListComponent from '../component/ListComponent';
import SearchBar from '@components/NewSearchBar';
import { useEffect, useRef, useState } from 'react';
import CommonAlertModal from '@components/CommonAlertModal';
import { commonStyles } from '@styles/globalStyles';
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
import { CountInt, Durations, Flex } from '@constants/common';
import { useGetRequest } from '@screens/Friends/hooks/useGetRequest';
import PaginationFooter from '@components/PaginationFooter';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const RequestList = () => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [declineFriendId, setDeclineFriendId] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const onEndReachedRequestList = useRef(false);

  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const dispatch = useDispatch();
  const { state, loading } = useSelector(
    (state: RootState) => state.reducer.handleRequestSlice,
  );
  const isFocused = useIsFocused();
  const handleSearch = (value: string) => setSearchText(value);
  const {
    requestList,
    requestLoading,
    loadMorerequestList,
    requestLoadMore,
    requestHasMoreData,
    fetchrequest,
  } = useGetRequest();
  useEffect(() => {
    if (isFocused || state?.success) {
      fetchrequest(CountInt.count1, CountInt.count10);
    }

    return () => dispatch(clearhandleRequestState());
  }, [isFocused, state?.success]);

  useEffect(() => {
    if (requestList) {
      setFilteredData(requestList?.data);
      setIsProcessing(false);
    }
  }, [requestList]);

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredData(requestList?.data);
    } else {
      const filtered = requestList?.data?.filter(item =>
        `${item?.first_name} ${item?.last_name}`
          ?.toLowerCase()
          .includes(searchText?.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [searchText]);

  const confirmFriendRequest = (id?: string) => {
    setIsProcessing(true);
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

  const resetMomentumInvited = () => {
    onEndReachedRequestList.current = false;
  };

  const handleLoadMoreInvited = () => {
    if (requestHasMoreData && !requestLoadMore) {
      onEndReachedRequestList.current = true;
      loadMorerequestList();
    }
  };

  const onRefresh = async () => {
    setIsRefreshing(true);
    fetchrequest(CountInt.count1, CountInt.count10);
    setIsRefreshing(false);
  };

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={requestLoading || loading} />
      <Header
        goBack={goBack}
        title="Buttons.BACK"
        titleStyle={globalStyles.headerTitle}
        containerStyle={globalStyles.headerContainer}
      />
      <View
        style={[globalStyles.backgroundColorJetBlack, { flex: Flex.flex1 }]}>
        <Text
          content="Labels.myAccount.friendRequestsHeading"
          style={styles.headerStyle}
        />
        <View style={styles.searchView}>
          {requestList?.data.length > CountInt.count0 ? (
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
              button1Title={'Buttons.ACCEPT'}
              button2Title={'Buttons.DECLINE'}
              onPressButton1={() => confirmFriendRequest(item?.uuid)}
              onPressButton2={() => handleDeclineRequest(item?.uuid)}
              disabled={isProcessing}
            />
          )}
          ListEmptyComponent={() => (
            <NoDataComponent noDataText={'Labels.myAccount.noRequest'} />
          )}
          onMomentumScrollBegin={resetMomentumInvited}
          onEndReached={() => handleLoadMoreInvited()}
          ListFooterComponent={() =>
            requestLoadMore ? <PaginationFooter /> : null
          }
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          }
        />
        <CommonAlertModal
          showBlurBackground
          isSheetVisible={isVisible}
          setSheetVisible={() => setIsVisible(false)}
          onPressFilledButton={() => confirmFriendRequest()} // call start over api here with pool ids
          onPressTransparentButton={() => setIsVisible(false)}
          content={'Labels.myAccount.declineRequestMsg'}
          contentStyle={styles.contentStyle}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default RequestList;
