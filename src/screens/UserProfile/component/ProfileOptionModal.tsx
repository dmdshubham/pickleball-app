import CustomBottomSheet from '@components/CustomBottomSheet';
import React from 'react';
import { FlatList, View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { profileMoreOptionData } from '../../../data/DummyDataList';
import { ProfileEnum } from '@constants/common';
import { ProfileOptionModalProps } from './types';

const ProfileOptionModal = ({
  isSheetVisible,
  setSheetVisible,
  onPressShare,
  onPressUnfollow,
  onPressBlock,
  onPressReport,
}: ProfileOptionModalProps) => {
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
      default:
    }
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.editPhotoView}
      onPress={() => handlePress(item.key)}>
      {item.icon}
      <Text content={item.label} style={styles.editSubText} />
    </TouchableOpacity>
  );

  return (
    <CustomBottomSheet
      visible={isSheetVisible}
      onClose={() => setSheetVisible(false)}>
      <View style={styles.bottomsheetView}>
        <FlatList
          data={profileMoreOptionData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
      </View>
    </CustomBottomSheet>
  );
};

export default ProfileOptionModal;
