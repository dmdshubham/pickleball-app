import PlusYellowHeader from '@assets/images/plusYellowHeader';
import Header from '@components/Header';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet, View } from 'react-native';
import { createStyles } from './styles';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import { useDispatch, useSelector } from 'react-redux';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import RenderUser from './renderUser';
import useUnblockUser from '@screens/UserProfile/hooks/useUnblockUser';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import SearchUserForBlock from './SearchUserForBlock';
import { Color } from '@constants/common';
import { clearBlockUserState } from '@screens/UserProfile/reducers/blockUserSlice';
import { clearUnblockUserState } from '@screens/UserProfile/reducers/unblockUserSlice';
import PlusBlackHeader from '@assets/images/plusBlackHeader';
import NoDataComponent from '@components/NoDataComponent';
import { useTheme } from '@styles/theme/ThemeProvider';

const BlockedList = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);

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
            <PlusBlackHeader stroke={theme.dark ? Color.chineseBlack : Color.white}/>
          </View>
        }
        onPressRightText={handlePlusButton}
      />
      <FlatList
        key="blockedList"
        data={blockUserList}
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
          loading ? null : (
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
