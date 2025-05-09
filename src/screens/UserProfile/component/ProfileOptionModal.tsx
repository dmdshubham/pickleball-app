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
import { timeAgoShort } from '@utils/commonUtils';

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

  const getAddress = () => {
    const getFormattedAddress = (
      city?: string,
      state?: string,
      country?: string,
    ) => {
      const parts = [];
      if (city) {
        parts.push(city);
      }
      if (state) {
        parts.push(state);
      }
      if (country) {
        parts.push(country);
      }
      const address = parts.join(', ');

      const time = selectedItem?.time_ago_hours
        ? timeAgoShort(selectedItem?.time_ago_hours)
        : 'now';

      return address ? `${address} • ${time}` : time;
    };
    return getFormattedAddress(
      selectedItem?.city ? selectedItem?.city : '',
      selectedItem?.state ? selectedItem?.state_abbreviation : '',
      selectedItem?.country ? selectedItem?.country_abbreviation : '',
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
            <Text content={getAddress()} />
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
