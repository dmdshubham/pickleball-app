import React, { useEffect, useRef, useState } from 'react';
import { View, FlatList, Modal, StyleSheet } from 'react-native';
import globalStyles from '@styles/globalStyles';
import { useTranslation } from 'react-i18next';
import useSuggestedFollow from '@redux/hooks/useSuggestedFollow';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useGlobalSearchUser from '@redux/hooks/useGlobalSearchUser';
import PaginationFooter from '@components/PaginationFooter';
import { styles } from './styles';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import useBlockUser from '@screens/UserProfile/hooks/useBlockUser';
import { ItemProps, SearchUserForBlockProps } from '../types';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { Color } from '@constants/common';
import Header from '@components/Header';
import SearchBar from '@components/NewSearchBar';
import RenderUser from '../renderUser';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { USER_PROFILE_OTHER } from '@constants/screens';
import { push } from '@utils/navUtils';

const SearchUserForBlock = ({ setSheetVisible }: SearchUserForBlockProps) => {
  const { t } = useTranslation();
  const [searchText, setSearchText] = useState('');
  const [others, setOthers] = useState([]);
  const { getSuggestedFollowList } = useSuggestedFollow();
  const [alertFor, setAlertFor] = useState('');
  const [alertModal, setAlertModal] = useState(false);
  const [blockUserId, setBlockUserId] = useState<string | null>(null);

  const { handleBlockUser, loading } = useBlockUser();
  const {
    searchData,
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
    getSuggestedFollowList();
  }, []);

  const onPressBlock = () => {
    setAlertFor(t('Labels.contacts.block'));
    setAlertModal(true);
  };
  const handleBlock = (item: ItemProps) => {
    if (item?.uuid) {
      onPressBlock();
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

  const openUserDetails = (item) => {
    setSheetVisible(false)
    push(USER_PROFILE_OTHER, {
      userId: item?.uuid,
    })
  };

  const renderContactItem = ({ item }: any) => (
    <RenderUser
      item={item}
      handleUnblock={() => handleBlock(item)}
      title={t('Labels.contacts.block')}
      style={styles.listItemContainer}
      onPressUser={()=>openUserDetails(item)}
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
          <View style={styles.searchContainer}>
            <SearchBar
              searchText={searchText}
              handleSearch={val => setCurrentSearchText(val)}
              placeHolder={`${t('Labels.contacts.searchUser')}`}
              autoFocus={false}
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
            ListEmptyComponent={() => (
              <Text
                content={Labels.contacts.noUserFound}
                style={styles.noUserFound}
                numberOfLines={1}
              />
            )}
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
          />
          <ActivityIndicatorComponent
            style={{
              ...StyleSheet.absoluteFillObject,
              backgroundColor: Color.transparentBlack80Percent,
            }}
            visible={loading}
            withModal={false}
          />
        </View>
      </CommonSafeAreaView>
    </Modal>
  );
};

export default SearchUserForBlock;
