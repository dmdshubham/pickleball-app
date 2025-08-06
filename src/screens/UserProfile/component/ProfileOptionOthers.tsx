import CustomBottomSheet from '@components/CustomBottomSheet';
import React from 'react';
import { FlatList, View, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { ChatEnum, ProfileEnum } from '@constants/common';
import { ProfileOptionModalProps } from './types';
import { useTranslation } from 'react-i18next';
import { Labels } from '@constants/labels';
import { BellIcon, CrossIcon } from '@assets/images';
import { useTheme } from '@styles/theme/ThemeProvider';
import ReportIcon from '@assets/images/reportIcon';
import BlockIcon from '@assets/images/blockIcon';
import ShareYellowIcon from '@assets/images/ShareYellowIcon';
import MuteBellIcon from '@assets/images/muteBellIcon';

const ProfileOptionOthers = ({
  isSheetVisible,
  setSheetVisible,
  onPressShare,
  onPressBlock,
  onPressReport,
  isBlocked,
  onPressMute,
  isMute
}: ProfileOptionModalProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const profileMoreOptionData = [
    {
      id: '1',
      icon: <ReportIcon color={theme.colors.primary} />,
      label: Labels.contacts.report,
      key: ProfileEnum.report,
    },
    {
      id: '2',
      icon: <BlockIcon color={theme.colors.primary} />,
      label: Labels.contacts.blockAccount,
      key: ProfileEnum.block,
    },
    {
      id: '3',
      icon: <ShareYellowIcon color={theme.colors.primary} />,
      label: Labels.contacts.share,
      key: ProfileEnum.share,
    },
    {
      id: '4',
      icon: isMute ? <BellIcon color={theme.colors.primary} /> : <MuteBellIcon color={theme.colors.primary} /> ,
      label: isMute ? Labels.chatFeed.unMute : Labels.chatFeed.Mute,
      key: ChatEnum.mute || ChatEnum.unmute,
    },
  ];

  const handlePress = (key: string) => {
    switch (key) {
      case ProfileEnum.share:
        onPressShare && onPressShare();
        break;
      case ProfileEnum.block:
        onPressBlock && onPressBlock();
        break;
      case ProfileEnum.report:
        onPressReport && onPressReport();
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
      onClose={() => setSheetVisible(false)}>
      <View style={styles.bottomsheetView}>
        <FlatList
          data={profileMoreOptionData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
        <TouchableOpacity
          style={styles.closeIcon}
          onPress={() => setSheetVisible(false)}>
          <CrossIcon color={theme.colors.text} />
        </TouchableOpacity>
      </View>
    </CustomBottomSheet>
  );
};

export default ProfileOptionOthers;
