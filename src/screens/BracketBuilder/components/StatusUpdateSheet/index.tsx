import { TouchableOpacity, View } from 'react-native';
import { startCase } from 'lodash';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import { ANIMATION_TYPE } from '@constants/enum';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import { CrossIcon } from '@assets/images';
import Button from '@components/Button';
import { createStatusUpdateStyles } from './styles';
import globalStyles from '@styles/globalStyles';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import { rw } from '@utils/commonUtils';

interface StatusUpdateSheetProps {
  onClose: () => void;
  visible: boolean;
  onPressClose: () => void;
  gameDayDate: string;
  currentStatus: string;
  statusButtonTitle: string;
  onPressCancelButton: () => void;
  onPressSaveButton: () => void;
  isLoading: boolean;
  statusSelected: boolean;
  onPressStatusButton: () => void;
}

export const StatusUpdateSheet = ({
  onClose,
  visible,
  onPressClose,
  gameDayDate,
  currentStatus,
  statusButtonTitle,
  onPressCancelButton,
  onPressSaveButton,
  isLoading,
  statusSelected,
  onPressStatusButton,
}: StatusUpdateSheetProps) => {
  const { theme } = useTheme();
  const styles = createStatusUpdateStyles(theme);
  return (
    <CustomBottomSheet
      animationType={ANIMATION_TYPE.SLIDE}
      closeActionSheet
      onClose={onClose}
      showBlurBackground
      containerStyle={styles.updateSheetContainer}
      visible={visible}>
      <>
        <View style={styles.updateSheetHeader}>
          <View style={globalStyles.flex1}>
            <Text
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansSemiBold}
              content="Labels.brackets.updateStatus"
              lineHeight={Spacing.large3}
            />
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.interRegular}
              content={gameDayDate}
              lineHeight={Spacing.large3}
            />
          </View>
          <TouchableOpacity
            onPress={onPressClose}
            activeOpacity={Opacity.opacity7}>
            <CrossIcon
              width={rw(IconSize.large4)}
              height={rw(IconSize.large4)}
              color={theme.colors.iconColor}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.sheetContentWrapper}>
          <Text
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content="Labels.brackets.currentStatus"
            additionalText={startCase(currentStatus)}
          />
          <Text
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content={t('Labels.brackets.selectStatusBelowAndClickSave', {
              status: startCase(t(statusButtonTitle)),
            })}
            style={styles.selectYourStatusText}
          />
          <Button
            onPress={onPressStatusButton}
            width={Percentages.percent48}
            role={
              statusSelected
                ? ButtonRole.primary
                : ButtonRole.transparentContainerYellow
            }
            title={startCase(t(statusButtonTitle))}
            style={styles.statusUpdateOption}
          />
          <View style={styles.sheetButtonRowContainer}>
            <Button
              width={Percentages.percent45}
              title="Buttons.CANCEL"
              role={ButtonRole.transparentContainerYellow}
              onPress={onPressCancelButton}
              activeOpacity={Opacity.opacity8}
            />
            <Button
              width={Percentages.percent45}
              title="Buttons.SAVE"
              role={!statusSelected ? ButtonRole.default : ButtonRole.primary}
              loading={isLoading}
              showLoadingIndicator
              onPress={onPressSaveButton}
              activeOpacity={Opacity.opacity8}
              disabled={!statusSelected}
            />
          </View>
        </View>
      </>
    </CustomBottomSheet>
  );
};
