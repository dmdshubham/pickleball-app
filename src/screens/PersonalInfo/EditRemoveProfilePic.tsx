import CustomBottomSheet from '@components/CustomBottomSheet';
import React from 'react';
import { FlatList, View, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { profilePicOPtions } from '../../data/DummyDataList';
import { useTranslation } from 'react-i18next';
import { Buttons } from '@constants/labels';
import { CrossIcon } from '@assets/images';
import { useTheme } from '@styles/theme/ThemeProvider';
import { EditRemoveProfilePicTypes } from './types';

const EditRemoveProfilePic = ({
  modalVisible,
  handleClose,
  handleOpenGallery,
  handleOpenCamera,
  removeProfile,
}: EditRemoveProfilePicTypes) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const handlePress = (key: string) => {
    switch (key) {
      case Buttons.PHOTO:
        handleOpenCamera();
        break;
      case Buttons.UPLOAD:
        handleOpenGallery();
        break;
      case Buttons.REMOVE:
        removeProfile();
        break;
      default:
    }
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.editPhotoView}
      onPress={() => handlePress(item.key)}>
      {item.icon}
      <Text
        content={item.label}
        style={
          item.key === Buttons.UPLOAD ? styles.optionUpload : styles.option
        }
      />
    </TouchableOpacity>
  );

  return (
    <CustomBottomSheet
      closeActionSheet
      showBlurBackground
      visible={modalVisible}
      onClose={handleClose}>
      <View style={styles.bottomsheetView}>
        <FlatList
          data={profilePicOPtions}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
        <TouchableOpacity style={styles.closeIcon} onPress={handleClose}>
          <CrossIcon />
        </TouchableOpacity>
      </View>
    </CustomBottomSheet>
  );
};

export default EditRemoveProfilePic;
