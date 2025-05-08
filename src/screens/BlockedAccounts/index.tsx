import PlusYellowHeader from '@assets/images/plusYellowHeader';
import Header from '@components/Header';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet, View } from 'react-native';
import { styles } from './styles';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import { useDispatch, useSelector } from 'react-redux';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import RenderUser from './renderUser';
import useUnblockUser from '@screens/UserProfile/hooks/useUnblockUser';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import SearchUserForBlock from './SearchUserForBlock';
import { Labels } from '@constants/labels';
import { Color, CountInt } from '@constants/common';
import { clearBlockUserState } from '@screens/UserProfile/reducers/blockUserSlice';
import { clearUnblockUserState } from '@screens/UserProfile/reducers/unblockUserSlice';
import PlusBlackHeader from '@assets/images/plusBlackHeader';

const BlockedList = () => {
  const { t } = useTranslation();

  const { getBlockList } = useBlockedAccounts();
  const { blockUserList } = useSelector(state => state?.reducer?.blockUserList);
  const { handleUnblockUser, unblockUserData, loading } = useUnblockUser();
  const [alertFor, setAlertFor] = useState('');
  const [alertModal, setAlertModal] = useState(false);
  const [unblockUserId, setUnblockUserId] = useState(null);
  const [sheetVisible, setSheetVisible] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    getBlockList();
    return () => {
      dispatch(clearBlockUserState());
      dispatch(clearUnblockUserState());
    };
  }, [unblockUserData]);

  const renderSeparator = () => {
    return <View style={styles.seperator} />;
  };

  const onPressBlock = () => {
    setAlertFor(t('Labels.contacts.unBlock'));
    setAlertModal(true);
  };
  const handleUnblock = item => {
    if (item?.uuid) {
      onPressBlock();
      setUnblockUserId(item?.uuid);
    }
  };

  const handlePlusButton = () => {
    setSheetVisible(true);
  };

  const blockUser = () => {
    handleUnblockUser(unblockUserId);
    setAlertModal(false);
  };

  return (
    <CommonSafeAreaView style={[globalStyles.flex1, styles.container]}>
      <Header
        goBack={() => goBack()}
        title={t('Buttons.BACK')}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
        rightElement={
          <View style={styles.headerRightView}>
            <PlusBlackHeader />
          </View>
        }
        onPressRightText={handlePlusButton}
      />
      <FlatList
        key="blockedList"
        data={blockUserList}
        extraData={blockUserList}
        renderItem={({ item }) => (
          <RenderUser item={item} handleUnblock={handleUnblock} />
        )}
        keyExtractor={(item, index) => index?.toString()}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={renderSeparator}
        ListHeaderComponent={
          <>
            <Text
              content={'Labels.contacts.blockedAccounts'}
              style={styles.noUserFound}
              numberOfLines={1}
            />
            {blockUserList?.length === CountInt.count0 ? (
              <Text
                content={'Labels.contacts.noBlockedListFound'}
                style={[styles.noUserFound, styles.noTopSpace]}
                numberOfLines={1}
              />
            ) : null}
            <Text
              content={Labels.myAccount.blockedAccountDesc}
              style={[styles.headerDesc, styles.marginBottom]}
            />
          </>
        }
        style={styles.innerContainer}
      />
      <AlertModal
        isSheetVisible={alertModal}
        setSheetVisible={setAlertModal}
        alertFor={alertFor}
        blockUser={blockUser}
        titleStyle={styles.alertText}
      />
      {sheetVisible ? (
        <SearchUserForBlock setSheetVisible={setSheetVisible} />
      ) : null}
      <ActivityIndicatorComponent
        style={{
          ...StyleSheet.absoluteFillObject,
          backgroundColor: Color.transparentBlack80Percent,
        }}
        visible={loading}
        withModal={false}
      />
    </CommonSafeAreaView>
  );
};

export default BlockedList;
