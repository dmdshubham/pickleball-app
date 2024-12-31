import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PlusYellowHeader from '@assets/images/plusYellowHeader';
import Header from '@components/Header';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import { useSelector } from 'react-redux';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import RenderUser from './renderUser';
import useUnblockUser from '@screens/UserProfile/hooks/useUnblockUser';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import AlertModal from '@screens/UserProfile/component/AlertModal';

const BlockedList = () => {
  const { t } = useTranslation();

  const { getBlockList } = useBlockedAccounts();
  const { blockUserList } = useSelector(state => state?.reducer?.blockUserList);
  const { handleUnblockUser, unblockUserData, loading } = useUnblockUser();
  const [alertFor, setAlertFor] = useState('');
  const [alertModal, setAlertModal] = useState(false);
  const [unblockUserId, setUnblockUserId] = useState(null);
  useEffect(() => {
    getBlockList();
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
    //TODO
    //Plus button click will implement here
  };

  const blockUser = () => {
    handleUnblockUser(unblockUserId);
    setAlertModal(false);
  };

  const renderUser = ({ item }: any) => {
    return (
      <View>
        <View style={styles.userprofileView}>
          <View style={styles.contentContainer}>
            <Image
              source={
                item?.profile_image
                  ? { uri: item?.profile_image }
                  : CHAT_USER_DEFAULT_PIC
              }
              style={styles.profileImageView}
            />
            <View style={styles.detailContainer}>
              <Text
                content={item?.first_name + ' ' + item?.last_name}
                style={styles.userNameFont}
                numberOfLines={1}
              />
            </View>
          </View>
          <TouchableOpacity
            onPress={() => handleUnblock(item)}
            style={styles.followButton}>
            <Text content={'Unblock'} style={styles.buttonText} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <CommonSafeAreaView style={[globalStyles.flex1, styles.container]}>
      <ActivityIndicatorComponent visible={loading} />
      <Header
        goBack={() => goBack()}
        title={t('Labels.myAccount.blockedAccounts')}
        titleStyle={styles.headerTitle}
        rightElement={<PlusYellowHeader />}
        onPressRightText={() => handlePlusButton()}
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
        ListEmptyComponent={() => (
          <Text
            content={'No user found'} // once we confirm this string with Nick, then we update it with all local(language) file
            style={styles.noUserFound}
            numberOfLines={1}
          />
        )}
      />
      <AlertModal
        isSheetVisible={alertModal}
        setSheetVisible={setAlertModal}
        alertFor={alertFor}
        blockUser={blockUser}
      />
    </CommonSafeAreaView>
  );
};

export default BlockedList;
