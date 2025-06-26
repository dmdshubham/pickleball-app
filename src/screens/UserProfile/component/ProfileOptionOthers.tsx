import CustomBottomSheet from '@components/CustomBottomSheet';
import React from 'react';
import { FlatList, View, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import {
  ownProfileMoreOptionData,
  profileMoreOptionData,
} from '../../../data/DummyDataList';
import { ChatEnum, ProfileEnum } from '@constants/common';
import { ProfileOptionModalProps } from './types';
import { useTranslation } from 'react-i18next';
import { Labels } from '@constants/labels';
import { CrossIcon } from '@assets/images';
import { useTheme } from '@styles/theme/ThemeProvider';

const ProfileOptionOthers = ({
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
  onPressMute,
}: ProfileOptionModalProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const handlePress = (key: string) => {
    switch (key) {
      case ProfileEnum.share:
        onPressShare && onPressShare();
        break;
      case ProfileEnum.unfollow:
        onPressUnfollow && onPressUnfollow();
        break;
      case ProfileEnum.block:
        onPressBlock && onPressBlock();
        break;
      case ProfileEnum.report:
        onPressReport && onPressReport();
        break;
      case ProfileEnum.blockList:
        onPressBlockedAccount && onPressBlockedAccount();
        break;
      case ChatEnum.mute:
        onPressMute && onPressMute();
        break;
      default:
    }
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.editPhotoView}
      onPress={() => handlePress(item.key)}>
      {item.icon}
      {item.label === Labels.contacts.blockAccount ? (
        <Text
          content={
            isBlocked
              ? t('Labels.contacts.unblockAccount')
              : t('Labels.contacts.blockAccount')
          }
          style={styles.option}
        />
      ) : (
        <Text content={item.label} style={styles.option} />
      )}
    </TouchableOpacity>
  );

  return (
    <CustomBottomSheet
      closeActionSheet
      showBlurBackground
      visible={isSheetVisible}
      onClose={() => setSheetVisible(false)}
    >
      <View style={styles.bottomsheetView}>
        <FlatList
          data={isMyAccount ? ownProfileMoreOptionData : profileMoreOptionData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
        <TouchableOpacity
          style={styles.closeIcon}
          onPress={() => setSheetVisible(false)}>
          <CrossIcon />
        </TouchableOpacity>
      </View>
    </CustomBottomSheet>
  );
};

export default ProfileOptionOthers;
