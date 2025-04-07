import CustomBottomSheet from '@components/CustomBottomSheet';
import React, { useEffect } from 'react';
import { FlatList, View, TouchableOpacity, Image } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { FriendOption } from '../../../data/DummyDataList';
import { Alignment, Color, ProfileEnum } from '@constants/common';
import { ProfileOptionModalProps } from './types';
import { useTranslation } from 'react-i18next';
import { CrossIcon, DefaultUserImg } from '@assets/images';
import Palette from '@screens/Chats/theme/Palette';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';

const ProfileOptionModal = ({
  isSheetVisible,
  setSheetVisible,
  onPressShare,
  onPressUnFriend,
  onPressBlock,
  onPressManageNotifications,
  selectedItem,
}: ProfileOptionModalProps) => {
  const { t } = useTranslation();
  const { getBlockList, blockUserList } = useBlockedAccounts();
  console.log('blockUserList', blockUserList);

  useEffect(() => {
    isSheetVisible ? getBlockList() : null;
  }, [isSheetVisible]);
  const handlePress = (key: string) => {
    setSheetVisible(false);
    switch (key) {
      case ProfileEnum.share:
        onPressShare();
        break;
      case ProfileEnum.unfriend:
        onPressUnFriend();
        break;
      case ProfileEnum.block:
        onPressBlock();
        break;
      case ProfileEnum.manageNotifications:
        onPressManageNotifications();
        break;
      default:
    }
  };

  const renderItem = ({ item }: any) => {
    let isBlocked = false;
    blockUserList?.length > 0
      ? blockUserList.map(
          item => (isBlocked = item?.uuid === selectedItem?.uuid),
        )
      : null;

    return (
      <TouchableOpacity
        style={styles.editPhotoView}
        onPress={() => handlePress(item.key)}>
        <Text
          content={isBlocked ? 'unblock' : item.label}
          style={[
            styles.editSubText,
            item.id === '4' ? { color: Palette.error300 } : null,
          ]}
        />
      </TouchableOpacity>
    );
  };

  return (
    <CustomBottomSheet
      visible={isSheetVisible}
      containerStyle={styles.sheetStyle}
      onClose={() => setSheetVisible(false)}>
      <View
        style={[styles.userItem, { justifyContent: Alignment.space_between }]}>
        <View style={styles.userItem}>
          {selectedItem?.image ? (
            <Image source={selectedItem.image} style={styles.avatar} />
          ) : (
            <View style={[styles.imageWrapper, styles.defaultImage]}>
              <DefaultUserImg />
            </View>
          )}
          <View>
            <Text
              style={styles.name}
              content={`${selectedItem?.first_name} ${selectedItem?.last_name}`}
            />
          </View>
        </View>
        <TouchableOpacity onPress={() => setSheetVisible(false)}>
          <CrossIcon />
        </TouchableOpacity>
      </View>
      <View style={styles.bottomsheetView}>
        <FlatList
          data={FriendOption}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
      </View>
    </CustomBottomSheet>
  );
};

export default ProfileOptionModal;
