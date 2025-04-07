import { TouchableOpacity, View } from 'react-native';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import { ANIMATION_TYPE } from '@constants/enum';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import { CrossIcon } from '@assets/images';
import Button from '@components/Button';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { useTranslation } from 'react-i18next';
import { updateStatusApiEnum } from '@enums/ENUM';

interface InviteAcceptedSheetProps {
  onClose: () => void;
  visible: boolean;
  onPressClose: () => void;
  onPressCancelButton: () => void;
  onPressSaveButton: () => void;
  isLoading: boolean;
  currentGameDay: any;
  nextGameDay: string;
  updateStatus: string;
  onPressNotPlaying: () => void;
  onPressPlaying: () => void;
}
export const InviteAcceptedSheet = ({
  onClose,
  visible,
  onPressClose,
  onPressCancelButton,
  onPressSaveButton,
  isLoading,
  currentGameDay,
  nextGameDay,
  updateStatus,
  onPressNotPlaying,
  onPressPlaying,
}: InviteAcceptedSheetProps) => {
  const { t } = useTranslation();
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
              content="Labels.brackets.inviteAccepted"
              lineHeight={Spacing.large3}
            />
          </View>
          <TouchableOpacity onPress={onPressClose}>
            <CrossIcon />
          </TouchableOpacity>
        </View>
        <View style={styles.sheetContentWrapper}>
          <Text
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content="Labels.brackets.thankyouForAccepting"
            color={Color.textLight}
          />
          <View style={styles.rowContainer}>
            <Text
              fontFamily={Fonts.sfProMedium}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={t('Labels.brackets.nextGameDay', {
                date: '',
              })}
              style={styles.nextGameDayText}
              additionalText=" "
            />
            <Text
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={nextGameDay}
              color={Color.textLight}
              style={styles.nextGameDayText}
            />
          </View>
          <Text
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content="Labels.brackets.pleaseSetYourStatus"
            color={Color.textLight}
          />
          {currentGameDay?.is_waiting && (
            <Text
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content="Labels.brackets.currentGameDayIsFull"
              color={Color.textLight}
              style={styles.currentGameDayFullText}
            />
          )}
          <View style={styles.statusButtonRowContainer}>
            <Button
              onPress={onPressNotPlaying}
              width={Percentages.percent48}
              color={Color.white}
              role={
                updateStatus === updateStatusApiEnum.not_paying
                  ? ButtonRole.primary
                  : ButtonRole.transparentContainerYellow
              }
              title={'Buttons.NOT_PLAYING'}
            />
            <Button
              onPress={onPressPlaying}
              width={Percentages.percent48}
              color={Color.white}
              role={
                updateStatus === updateStatusApiEnum.waitlisted ||
                updateStatus === updateStatusApiEnum.playing
                  ? ButtonRole.primary
                  : ButtonRole.transparentContainerYellow
              }
              title={
                currentGameDay?.is_waiting
                  ? 'Buttons.WAITING_LIST'
                  : 'Buttons.PLAYING'
              }
            />
          </View>
          <View style={styles.inviteAcceptButtonContainer}>
            <Button
              width={Percentages.percent45}
              color={Color.white}
              title="Buttons.CANCEL"
              role={ButtonRole.transparentContainerYellow}
              onPress={onPressCancelButton}
              activeOpacity={Opacity.opacity8}
            />
            <Button
              width={Percentages.percent45}
              color={Color.white}
              title="Buttons.SAVE"
              role={updateStatus ? ButtonRole.primary : ButtonRole.default}
              onPress={onPressSaveButton}
              activeOpacity={Opacity.opacity8}
              loading={isLoading}
              showLoadingIndicator
              disabled={!updateStatus}
            />
          </View>
        </View>
      </>
    </CustomBottomSheet>
  );
};
