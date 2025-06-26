import React, { useEffect, useRef, useState } from 'react';
import { View, FlatList, Modal, StyleSheet } from 'react-native';
import globalStyles from '@styles/globalStyles';
import { useTranslation } from 'react-i18next';
import useSuggestedFollow from '@redux/hooks/useSuggestedFollow';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useGlobalSearchUser from '@redux/hooks/useGlobalSearchUser';
import PaginationFooter from '@components/PaginationFooter';
import { createStyles } from './styles';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import useBlockUser from '@screens/UserProfile/hooks/useBlockUser';
import { ItemProps, SearchUserForBlockProps } from '../types';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { Color } from '@constants/common';
import Header from '@components/Header';
import SearchBar from '@components/NewSearchBar';
import RenderUser from '../renderUser';
import NoDataComponent from '@components/NoDataComponent';
import { useTheme } from '@styles/theme/ThemeProvider';
import Text from '@components/Text';

const SearchUserForBlock = ({ setSheetVisible }: SearchUserForBlockProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [searchText, setSearchText] = useState('');
  const [others, setOthers] = useState([]);
  const { getSuggestedFollowList } = useSuggestedFollow();
  const [alertFor, setAlertFor] = useState('');
  const [alertModal, setAlertModal] = useState(false);
  const [isFriend, setIsFriend] = useState<boolean>(false);
  const [blockUserId, setBlockUserId] = useState<string | null>(null);

  const { handleBlockUser, loading } = useBlockUser();
  const {
    searchData,
    loadMoreUser,
    loadingMore,
    loading: loadingSearch,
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
    getSuggestedFollowList();
  }, []);

  const onPressBlock = (is_friend: boolean) => {
    setIsFriend(is_friend)
    setAlertFor(t('Labels.contacts.block'));
    setAlertModal(true);
  };
  const handleBlock = (item: ItemProps) => {
    if (item?.uuid) {
      onPressBlock(item?.is_friend);
      setBlockUserId(item?.uuid);
    }
  };

  const blockUser = () => {
    blockUserId ? handleBlockUser(blockUserId) : null;
    const filteredOthers = others.map((item: ItemProps) =>
      item?.uuid === blockUserId ? { ...item, is_blocked: true } : item,
    );
    setOthers(filteredOthers);
    setAlertModal(false);
  };

  const renderContactItem = ({ item }: any) => (
    <RenderUser
      item={item}
      handleUnblock={() => handleBlock(item)}
      title={t('Labels.contacts.block')}
      style={styles.listItemContainer}
      onPressUser={() => setSheetVisible(false)}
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
    <Modal
      transparent
      visible={true}
      animationType="fade"
      onRequestClose={() => setSheetVisible(false)}>
      <CommonSafeAreaView style={[globalStyles.flex1, styles.container]}>
        <Header
          goBack={() => setSheetVisible(false)}
          title={t('Buttons.BACK')}
          titleStyle={styles.headerTitle}
          containerStyle={styles.headerContainer}
        />
        <View style={styles.subContainer}>
          <Text
          content="Labels.myAccount.blockMoreAccountsHeading"
          style={styles.headerStyle}
        />
          <View style={styles.searchContainer}>
            <SearchBar
              searchText={searchText}
              handleSearch={val => setCurrentSearchText(val)}
              placeHolder={`${t('Labels.contacts.searchByName')}`}
              autoFocus={true}
              isNumberAccept={true}
              style={styles.searchBox}
              titleStyle={styles.searchTitle}
            />
          </View>

          <FlatList
            data={others}
            extraData={others}
            renderItem={renderContactItem}
            keyExtractor={item => item?.uuid}
            contentContainerStyle={styles.listContainer}
            ItemSeparatorComponent={() => <View style={styles.sepreterView} />}
            onEndReachedThreshold={0.5}
            onEndReached={handleLoadMore}
            ListEmptyComponent={() =>
              loadingSearch || loading || loadingMore ? null : (
                <NoDataComponent
                  noDataText={'Labels.homeFeed.NoUserForBlock'}
                />
              )
            }
            onMomentumScrollBegin={resetMomentumFlag}
            style={styles.innerContainer}
            ListFooterComponent={() =>
              loadingMore ? <PaginationFooter /> : null
            }
          />
          <AlertModal
            isSheetVisible={alertModal}
            setSheetVisible={setAlertModal}
            alertFor={alertFor}
            blockUser={blockUser}
            titleStyle={styles.alertText}
            subTitle={(alertFor === t('Labels.contacts.block') && isFriend) ? t('Labels.myAccount.userWillUnfriended') : ''}
          />
          <ActivityIndicatorComponent
            style={{
              ...StyleSheet.absoluteFillObject,
              backgroundColor: Color.transparentBlack80Percent,
            }}
            visible={loading || loadingSearch || loadingMore}
            withModal={false}
          />
        </View>
      </CommonSafeAreaView>
    </Modal>
  );
};

export default SearchUserForBlock;
