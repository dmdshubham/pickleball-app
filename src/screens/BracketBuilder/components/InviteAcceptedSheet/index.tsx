import { TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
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
import globalStyles from '@styles/globalStyles';
import { createInviteAcceptSheetStyles } from './styles';
import { BracketBuilderEnum, updateStatusApiEnum } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import { rw } from '@utils/commonUtils';
import { startCase } from 'lodash';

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
  isRepeated?: boolean;
  gameDayInfo?: {
    gameDayStartDate?: string;
    gameId?: string;
    gameDayId?: string;
    userStatus?: string;
    isWaiting?: boolean;
  };
}
interface PublicInviteAcceptedSheetProps {
  onClose: () => void;
  visible: boolean;
  onPressClose: () => void;
  onPressCancelButton: () => void;
  onPressSaveButton: () => void;
  isLoading: boolean;
  currentGameDay: any;
  nextGameDay: string;
  updateStatus: string;
  onPressPlaying: () => void;
  isRepeated?: boolean;
  gameDayInfo?: {
    gameDayStartDate?: string;
    gameId?: string;
    gameDayId?: string;
    userStatus?: string;
    isWaiting?: boolean;
  };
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
  isRepeated,
  gameDayInfo,
}: InviteAcceptedSheetProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createInviteAcceptSheetStyles(theme);
  const gameDayText = isRepeated
    ? 'Labels.brackets.nextGameDay'
    : 'Labels.brackets.singleGameDay';
  const notRepeatedContent =
    !gameDayInfo?.isWaiting &&
    gameDayInfo?.userStatus === BracketBuilderEnum.PLAYING
      ? 'Labels.brackets.addedToPlayingList'
      : 'Labels.brackets.playingListIsFull';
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
            content="Labels.brackets.thankyouForAccepting"
          />
          <View style={styles.nextGameTextContainer}>
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={t(gameDayText, {
                date: '',
              })}
              additionalText=" "
            />
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={nextGameDay}
            />
          </View>
          {isRepeated && !gameDayInfo?.isWaiting && (
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content="Labels.brackets.pleaseSetYourStatus"
              style={styles.selectYourStatusText}
            />
          )}
          {isRepeated && gameDayInfo?.isWaiting && (
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content="Labels.brackets.currentGameDayIsFull"
              style={styles.currentGameDayFullText}
            />
          )}
          {!isRepeated && (
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={notRepeatedContent}
              style={styles.currentGameDayFullText}
            />
          )}
          {isRepeated && (
            <View style={styles.statusButtonRowContainer}>
              <Button
                onPress={onPressNotPlaying}
                width={Percentages.percent48}
                role={
                  updateStatus === updateStatusApiEnum.not_paying
                    ? ButtonRole.primary
                    : ButtonRole.transparentContainerYellow
                }
                title={startCase(t('Buttons.NOT_PLAYING'))}
              />
              <Button
                onPress={onPressPlaying}
                width={Percentages.percent48}
                role={
                  updateStatus === updateStatusApiEnum.waitlisted ||
                  updateStatus === updateStatusApiEnum.playing
                    ? ButtonRole.primary
                    : ButtonRole.transparentContainerYellow
                }
                title={
                  gameDayInfo?.isWaiting
                    ? startCase(t('Buttons.WAITING_LIST'))
                    : startCase(t('Buttons.PLAYING'))
                }
              />
            </View>
          )}
          <View style={styles.inviteAcceptButtonContainer}>
            <Button
              width={isRepeated ? Percentages.percent45 : Percentages.hundred}
              title={isRepeated ? 'Buttons.CANCEL' : 'Buttons.CLOSE'}
              role={ButtonRole.transparentContainerYellow}
              onPress={onPressCancelButton}
              activeOpacity={Opacity.opacity8}
            />
            {isRepeated && (
              <Button
                width={Percentages.percent45}
                title="Buttons.SAVE"
                role={updateStatus ? ButtonRole.primary : ButtonRole.default}
                onPress={onPressSaveButton}
                activeOpacity={Opacity.opacity8}
                loading={isLoading}
                showLoadingIndicator
                disabled={!updateStatus}
              />
            )}
          </View>
        </View>
      </>
    </CustomBottomSheet>
  );
};

export const PublicInviteAcceptedSheet = ({
  onClose,
  visible,
  onPressClose,
  onPressCancelButton,
  onPressSaveButton,
  isLoading,
  currentGameDay,
  nextGameDay,
  updateStatus,
  onPressPlaying,
  isRepeated,
  gameDayInfo,
}: PublicInviteAcceptedSheetProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const styles = createInviteAcceptSheetStyles(theme);
  const gameDayText = isRepeated
    ? 'Labels.brackets.nextGameDay'
    : 'Labels.brackets.singleGameDay';
  const notRepeatedContent =
    !gameDayInfo?.isWaiting &&
    gameDayInfo?.userStatus === BracketBuilderEnum.PLAYING
      ? 'Labels.brackets.addedToPlayingList'
      : 'Labels.brackets.playingListIsFull';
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
              content="Labels.brackets.publicPickupGame"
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
          <View>
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={t(gameDayText, {
                date: '',
              })}
              additionalText=" "
            />
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={nextGameDay}
            />
          </View>
          {isRepeated && !gameDayInfo?.isWaiting && (
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content="Labels.brackets.pleaseSetYourStatus"
              style={styles.currentGameDayFullText}
            />
          )}
          {isRepeated && gameDayInfo?.isWaiting && (
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content="Labels.brackets.currentGameDayIsFull"
              style={styles.currentGameDayFullText}
            />
          )}
          {!isRepeated && (
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={notRepeatedContent}
              style={styles.currentGameDayFullText}
            />
          )}
          {isRepeated && (
            <View style={styles.statusButtonRowContainer}>
              <Button
                onPress={onPressPlaying}
                width={Percentages.hundred}
                role={
                  updateStatus === updateStatusApiEnum.waitlisted ||
                  updateStatus === updateStatusApiEnum.playing
                    ? ButtonRole.primary
                    : ButtonRole.transparentContainerYellow
                }
                title={
                  gameDayInfo?.isWaiting
                    ? 'Buttons.GO_TO_WAITING_LIST'
                    : 'Buttons.I_WANT_TO_PLAY'
                }
              />
            </View>
          )}
          <View style={styles.inviteAcceptButtonContainer}>
            <Button
              width={isRepeated ? Percentages.percent45 : Percentages.hundred}
              title={isRepeated ? 'Buttons.CANCEL' : 'Buttons.CLOSE'}
              role={ButtonRole.transparentContainerYellow}
              onPress={onPressCancelButton}
              activeOpacity={Opacity.opacity8}
            />
            {isRepeated && (
              <Button
                width={Percentages.percent45}
                title="Buttons.SAVE"
                role={updateStatus ? ButtonRole.primary : ButtonRole.default}
                onPress={onPressSaveButton}
                activeOpacity={Opacity.opacity8}
                loading={isLoading}
                showLoadingIndicator
                disabled={!updateStatus}
              />
            )}
          </View>
        </View>
      </>
    </CustomBottomSheet>
  );
};
