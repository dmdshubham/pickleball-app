import CustomBottomSheet from '@components/CustomBottomSheet';
import React, { useEffect } from 'react';
import { FlatList, View, TouchableOpacity, Image } from 'react-native';
import { createStyless } from './styles';
import Text from '@components/Text';
import { FriendOption } from '../../../data/DummyDataList';
import { Alignment, ProfileEnum } from '@constants/common';
import { ProfileOptionModalProps } from './types';
import { useTranslation } from 'react-i18next';
import { CrossIcon, DefaultUserImg } from '@assets/images';
import Palette from '@screens/Chats/theme/Palette';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import {
  extractAddress,
  getUserAddress,
  timeAgoShort,
} from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  const { theme } = useTheme();
  const styles = createStyless(theme);
  useEffect(() => {
    isSheetVisible ? getBlockList() : null;
  }, [isSheetVisible]);
  const handlePress = (key: string, isBlocked?: boolean) => {
    setSheetVisible(false);
    switch (key) {
      case ProfileEnum.share:
        onPressShare();
        break;
      case ProfileEnum.unfriend:
        onPressUnFriend();
        break;
      case ProfileEnum.block:
        onPressBlock(isBlocked);
        break;
      case ProfileEnum.manageNotifications:
        onPressManageNotifications();
        break;
      default:
    }
  };

  const renderItem = ({ item }: any) => {
    let isBlocked =
      blockUserList?.length > 0
        ? blockUserList.map(item => item?.uuid === selectedItem?.uuid)
        : null;

    return (
      <TouchableOpacity
        style={styles.editPhotoView}
        onPress={() =>
          isBlocked
            ? handlePress(item.key, isBlocked[0])
            : handlePress(item.key, null)
        }>
        <Text
          content={
            item.id === '4' && isBlocked && isBlocked[0]
              ? item?.labelUnBlock
              : item.label
          }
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
      closeActionSheet={true}
      onClose={() => setSheetVisible(false)}>
      <View
        style={[styles.userItem, { justifyContent: Alignment.space_between }]}>
        <View style={styles.userItem}>
          {selectedItem?.profile_image ? (
            <Image
              source={{ uri: selectedItem.profile_image }}
              style={[styles.avatar, styles.imageWrapper]}
            />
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
            <Text content={extractAddress(selectedItem)} />
          </View>
        </View>
        <TouchableOpacity onPress={() => setSheetVisible(false)}>
          <CrossIcon color={theme.colors.textActive} />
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
