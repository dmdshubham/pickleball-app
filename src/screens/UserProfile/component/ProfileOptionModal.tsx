import CustomBottomSheet from '@components/CustomBottomSheet';
import React from 'react';
import { FlatList, View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import {
  ownProfileMoreOptionData,
  profileMoreOptionData,
} from '../../../data/DummyDataList';
import { ProfileEnum } from '@constants/common';
import { ProfileOptionModalProps } from './types';
import { useTranslation } from 'react-i18next';
import { Labels } from '@constants/labels';

const ProfileOptionModal = ({
  isSheetVisible,
  setSheetVisible,
  onPressShare,
  onPressUnfollow,
  onPressBlock,
  onPressReport,
  is_followed,
  onPressBlockedAccount,
  isMyAccount,
  isBlocked,
}: ProfileOptionModalProps) => {
  const { t } = useTranslation();

  const handlePress = (key: string) => {
    switch (key) {
      case ProfileEnum.share:
        onPressShare();
        break;
      case ProfileEnum.unfollow:
        onPressUnfollow();
        break;
      case ProfileEnum.block:
        onPressBlock();
        break;
      case ProfileEnum.report:
        onPressReport();
        break;
      case ProfileEnum.blockList:
        onPressBlockedAccount();
        break;
      default:
    }
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.editPhotoView}
      onPress={() => handlePress(item.key)}>
      {item.icon}
      {item.label == Labels.contacts.unfollow ? (
        <Text
          content={
            is_followed
              ? t('Labels.contacts.following')
              : t('Labels.contacts.follow')
          }
          style={styles.editSubText}
        />
      ) : item.label === Labels.contacts.block ? (
        <Text
          content={
            isBlocked
              ? t('Labels.contacts.unBlock')
              : t('Labels.contacts.block')
          }
          style={styles.editSubText}
        />
      ) : (
        <Text content={item.label} style={styles.editSubText} />
      )}
    </TouchableOpacity>
  );

  return (
    <CustomBottomSheet
      visible={isSheetVisible}
      closeActionSheet={true}
      onClose={() => setSheetVisible(false)}>
      <View style={styles.bottomsheetView}>
        <FlatList
          data={isMyAccount ? ownProfileMoreOptionData : profileMoreOptionData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
      </View>
    </CustomBottomSheet>
  );
};

export default ProfileOptionModal;
