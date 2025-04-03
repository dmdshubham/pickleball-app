import CustomBottomSheet from '@components/CustomBottomSheet';
import React from 'react';
import { FlatList, View, TouchableOpacity, Image } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import {
  ownProfileMoreOptionData,
  FriendOption,
} from '../../../data/DummyDataList';
import { Alignment, Color, ProfileEnum } from '@constants/common';
import { ProfileOptionModalProps } from './types';
import { useTranslation } from 'react-i18next';
import { Labels } from '@constants/labels';
import { CrossIcon, DefaultUserImg } from '@assets/images';
import Palette from '@screens/Chats/theme/Palette';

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

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.editPhotoView}
      onPress={() => handlePress(item.key)}>
      <Text
        content={item.label}
        style={[
          styles.editSubText,
          item.id === '4' ? { color: Palette.error300 } : null,
        ]}
      />
    </TouchableOpacity>
  );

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
