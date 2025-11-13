import CustomBottomSheet from '@components/CustomBottomSheet';
import React, { useEffect } from 'react';
import { FlatList, View, TouchableOpacity, Image } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { FriendOption } from '../../../data/DummyDataList';
import { ProfileEnum } from '@constants/common';
import { ProfileOptionModalProps } from './types';
import { useTranslation } from 'react-i18next';
import { CrossIcon, DefaultUserImg } from '@assets/images';
import Palette from '@screens/Chats/theme/Palette';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import { extractAddress } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';

const ProfileOptionModal = ({
  isSheetVisible,
  setSheetVisible,
  onPressShare,
  onPressUnFriend,
  onPressBlock,
  onPressManageNotifications,
  selectedItem,
  onPressViewProfile,
}: ProfileOptionModalProps) => {
  const { t } = useTranslation();
  const { getBlockList, blockUserList } = useBlockedAccounts();
  const { theme } = useTheme();
  const styles = createStyles(theme);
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
      case ProfileEnum.viewProfile:
        onPressViewProfile();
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
      showBlurBackground
      onClose={() => setSheetVisible(false)}>
      <TouchableOpacity
        style={styles.headingView}
        onPress={() => setSheetVisible(false)}>
        <CrossIcon color={theme.colors.textActive} />
      </TouchableOpacity>
      <View style={styles.mainView}>
        <TouchableOpacity
          onPress={() => {
            setSheetVisible(false);
            onPressViewProfile();
          }}
          style={styles.userItem}>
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
        </TouchableOpacity>
        <View style={styles.bottomsheetView}>
          <FlatList
            data={FriendOption}
            renderItem={renderItem}
            keyExtractor={item => item.id}
          />
        </View>
      </View>
    </CustomBottomSheet>
  );
};

export default ProfileOptionModal;
