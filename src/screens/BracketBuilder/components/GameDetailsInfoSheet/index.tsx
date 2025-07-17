import { View } from 'react-native';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import { ANIMATION_TYPE } from '@constants/enum';
import { Fonts, FontSizes, Spacing } from '@constants/common';
import { CrossIcon } from '@assets/images';
import { createStyle } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { BracketBuilderEnum } from '@enums/ENUM';
import { t } from 'i18next';

interface GameDetailsInfoSheetProps {
  onClose: () => void;
  visible: boolean;
  eventName?: string;
  organizerName: string;
  locationName?: string;
  locationAddress?: string;
  isPrivate?: boolean;
  repeated?: string;
  startTime?: string;
}

export const GameDetailsInfoSheet = ({
  onClose,
  visible,
  eventName,
  organizerName,
  locationName,
  locationAddress,
  isPrivate,
  repeated,
  startTime,
}: GameDetailsInfoSheetProps) => {
  const { theme } = useTheme();
  const styles = createStyle(theme);

  const checkRepeatStatus = () => {
    if (repeated == BracketBuilderEnum.REPEAT_NEVER) {
      return `${t('Labels.brackets.gameNeverRepeat')}`;
    } else if (repeated == BracketBuilderEnum.REPEAT_EVERY_WEEK) {
      return `${t('Labels.brackets.repeatEveryWeek')} ${startTime}`;
    } else if (repeated == BracketBuilderEnum.REPEAT_EVERY_TWO_WEEK) {
      return `${t('Labels.brackets.repeatEveryTwoWeek')} ${startTime}`;
    } else if (repeated == BracketBuilderEnum.REPEAT_EVERYDAY) {
      return `${t('Labels.brackets.repeatEveryday')} ${startTime}`;
    }
    return '';
  };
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
          <Text
            fontSize={FontSizes.fontMedium3}
            fontFamily={Fonts.workSansSemiBold}
            content={eventName}
            lineHeight={Spacing.large3}
            style={styles.eventName}
          />
          <CrossIcon color={theme.colors.text} />
        </View>
        <View style={styles.sheetContentWrapper}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content={'Labels.brackets.organizer'}
          />
          <Text
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content={organizerName}
          />
          {locationName ? (
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={locationName}
              style={styles.marginTopMedium3}
            />
          ) : null}
          {locationAddress ? (
            <Text
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={locationAddress}
            />
          ) : null}
          {isPrivate ? (
            <>
              <Text
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
                lineHeight={Spacing.large3}
                content={'Labels.brackets.privateGame'}
                style={styles.marginTopMedium3}
              />
              <Text
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontMedium1}
                lineHeight={Spacing.large3}
                content={'Labels.brackets.privetGameDesc'}
              />
            </>
          ) : (
            <>
              <Text
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
                lineHeight={Spacing.large3}
                content={'Labels.brackets.publicGame'}
                style={styles.marginTopMedium3}
              />
              <Text
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontMedium1}
                lineHeight={Spacing.large3}
                content={'Labels.brackets.publicGameDesc'}
              />
            </>
          )}
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content={'Labels.brackets.recurringStatus'}
            style={styles.marginTopMedium3}
          />
          <Text
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content={checkRepeatStatus()}
          />
        </View>
      </>
    </CustomBottomSheet>
  );
};
