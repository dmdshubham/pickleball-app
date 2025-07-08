import CustomBottomSheet from '@components/CustomBottomSheet';
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { GroupOptionModalProps } from './Types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Height } from '@constants/common';
import { isiOS } from '@constants/platform';
import { useTheme } from '@styles/theme/ThemeProvider';
import { DeleteTrashIcon, ProfileEdit } from '@assets/images';

const GroupOptionModal = ({
  isSheetVisible,
  setSheetVisible,
  onPressEdit = () => {},
  onPressDelete = () => {},
}: GroupOptionModalProps) => {
  const insest = useSafeAreaInsets();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const handlePressEdit = () => {
    setSheetVisible(false);
    onPressEdit();
  };

  const handlePressDelete = () => {
    setSheetVisible(false);
    onPressDelete();
  };

  return (
    <CustomBottomSheet
      visible={isSheetVisible}
      containerStyle={styles.sheetStyle}
      onClose={() => setSheetVisible(false)}>
      <TouchableOpacity
        style={styles.sheetStyle}
        onPress={() => setSheetVisible(false)}>
        <View
          style={[
            styles.bottomsheetView,
            {
              top: isiOS ? Height.height50 + insest.top : Height.height50,
            },
          ]}>
          <TouchableOpacity
            style={[styles.editPhotoView, styles.separatorView]}
            onPress={handlePressEdit}>
            <Text content={'Buttons.EDIT_GROUP'} style={[styles.editSubText]} />
            <ProfileEdit color={theme.colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.editPhotoView}
            onPress={handlePressDelete}>
            <Text
              content={'Buttons.DELETE_GROUP'}
              style={[styles.editSubText]}
            />
            <DeleteTrashIcon pathFill={theme.colors.primary} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </CustomBottomSheet>
  );
};

export default GroupOptionModal;
