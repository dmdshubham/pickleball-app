import Header from '@components/Header';
import Text from '@components/Text';
import { goBack, navigate } from '@utils/navUtils';
import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet, View } from 'react-native';
import { createStyles } from './styles';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import { useDispatch } from 'react-redux';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import RenderUser from './renderUser';
import useUnblockUser from '@screens/UserProfile/hooks/useUnblockUser';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import { Color } from '@constants/common';
import { clearBlockUserState } from '@screens/UserProfile/reducers/blockUserSlice';
import { clearUnblockUserState } from '@screens/UserProfile/reducers/unblockUserSlice';
import PlusBlackHeader from '@assets/images/plusBlackHeader';
import NoDataComponent from '@components/NoDataComponent';
import { useTheme } from '@styles/theme/ThemeProvider';
import { SEARCH_USER_FOR_BLOCK } from '@constants/screens';
import type { AppDispatch } from '@redux/store';
import { useFocusEffect } from '@react-navigation/native';

const BlockedList = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const dispatch = useDispatch<AppDispatch>();
  const {
    getBlockList,
    blockUserList,
    loading: listLoading,
  } = useBlockedAccounts();
  const {
    handleUnblockUser,
    unblockUserData,
    loading: unblockLoading,
  } = useUnblockUser();

  const [alertFor, setAlertFor] = useState('');
  const [alertModal, setAlertModal] = useState(false);
  const [unblockUserId, setUnblockUserId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      dispatch(clearBlockUserState());
      dispatch(clearUnblockUserState());
    };
  }, [dispatch]);

  useFocusEffect(
    useCallback(() => {
      getBlockList();
      return () => {};
    }, [getBlockList]),
  );

  useEffect(() => {
    if (unblockUserData?.success) {
      getBlockList();
      dispatch(clearUnblockUserState());
    }
  }, [unblockUserData?.success, getBlockList, dispatch]);

  const renderSeparator = useCallback(() => {
    return <View style={styles.seperator} />;
  }, [styles.seperator]);

  const onPressBlock = useCallback(() => {
    setAlertFor(t('Labels.contacts.unBlock'));
    setAlertModal(true);
  }, [t]);

  const handleUnblock = useCallback(
    (item: { uuid?: string }) => {
      if (item?.uuid) {
        onPressBlock();
        setUnblockUserId(item.uuid);
      }
    },
    [onPressBlock],
  );

  const handlePlusButton = useCallback(() => {
    navigate(SEARCH_USER_FOR_BLOCK);
  }, []);

  const confirmUnblock = useCallback(() => {
    if (unblockUserId) {
      handleUnblockUser(unblockUserId);
    }
    setAlertModal(false);
  }, [handleUnblockUser, unblockUserId]);

  return (
    <CommonSafeAreaView>
      <Header
        goBack={() => goBack()}
        title={t('Buttons.BACK')}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
        rightElement={
          <View style={styles.headerRightView}>
            <PlusBlackHeader
              stroke={theme.dark ? Color.chineseBlack : Color.white}
            />
          </View>
        }
        onPressRightText={handlePlusButton}
      />
      <FlatList
        key="blockedList"
        data={blockUserList ?? []}
        extraData={blockUserList}
        renderItem={({ item }) => (
          <RenderUser
            item={item}
            handleUnblock={handleUnblock}
            style={styles.listItemContainer}
          />
        )}
        keyExtractor={(item, index) => index?.toString()}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={renderSeparator}
        ListEmptyComponent={
          listLoading ? null : (
            <NoDataComponent noDataText="Labels.contacts.noBlockedListFound" />
          )
        }
        ListHeaderComponent={
          <View>
            <Text
              content={'Labels.contacts.blockedAccounts'}
              style={styles.headText}
            />
            <Text
              content={'Labels.myAccount.blockedAccountDesc'}
              style={[styles.descText, styles.marginBtm]}
            />
          </View>
        }
        style={styles.innerContainer}
      />
      <AlertModal
        isSheetVisible={alertModal}
        setSheetVisible={setAlertModal}
        alertFor={alertFor}
        blockUser={confirmUnblock}
        titleStyle={styles.alertText}
      />
      <ActivityIndicatorComponent
        style={{
          ...StyleSheet.absoluteFillObject,
          backgroundColor: theme.colors.popupBgColor,
        }}
        visible={listLoading || unblockLoading}
        withModal={false}
      />
    </CommonSafeAreaView>
  );
};

export default BlockedList;
