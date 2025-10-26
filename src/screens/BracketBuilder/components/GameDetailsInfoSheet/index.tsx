import { Linking, Platform, TouchableOpacity, View } from 'react-native';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import { ANIMATION_TYPE } from '@constants/enum';
import {
  ButtonRole,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  Percentages,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { CrossIcon } from '@assets/images';
import { createStyle } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { BracketBuilderEnum } from '@enums/ENUM';
import { t } from 'i18next';
import Button from '@components/Button';
import { Clipboard } from '@react-native-clipboard/clipboard/dist/Clipboard';
import { ShowGlobalToast } from '@utils/toastProvider';
import { rw } from '@utils/commonUtils';
import WeatherUpdate from '@screens/ExplorerFeed/Courts/CourtsInfo/WeatherUpdate';

interface WeatherUpdateDetailsProps {
  temperature?: number;
  condition?: string;
  icon?: string;
  humidity?: number;
  wind_speed?: number;
}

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
  locationLatitude?: number;
  locationLongitude?: number;
  weatherUpdateDetails?: WeatherUpdateDetailsProps;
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
  locationLatitude,
  locationLongitude,
  weatherUpdateDetails,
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

  const copyLink = (locationAddress: string) => {
    const copyString = locationAddress;
    Clipboard.setString(copyString);
    onClose();
    setTimeout(() => {
      ShowGlobalToast(
        'Alert.copiedToClipboard',
        ToastEnumType.success,
        Timeout.timeout0,
        ToastEnumType.modal,
      );
    }, Timeout.timeout150);
  };

  const getDirection = () => {
    if (!locationLatitude || !locationLongitude) return;

    const url = Platform.select({
      ios: `http://maps.apple.com/?daddr=${locationLatitude},${locationLongitude}`,
      android: `geo:${locationLatitude},${locationLongitude}?q=${locationLatitude},${locationLongitude}`,
    });

    if (url) {
      Linking.openURL(url).catch(err =>
        ShowGlobalToast(
          'Labels.brackets.errorLaunchingMaps',
          ToastEnumType.error,
        ),
      );
    }
  };

  return (
    <CustomBottomSheet
      animationType={ANIMATION_TYPE.SLIDE}
      onClose={onClose}
      showBlurBackground
      closeActionSheet
      containerStyle={styles.updateSheetContainer}
      visible={visible}>
      <>
        <View style={styles.updateSheetHeader}>
          <Text
            fontSize={FontSizes.fontMedium3}
            fontFamily={Fonts.workSansSemiBold}
            content={String(eventName)}
            lineHeight={Spacing.large3}
            style={styles.eventName}
          />
          <TouchableOpacity activeOpacity={Opacity.opacity7} onPress={onClose}>
            <CrossIcon
              width={rw(IconSize.large4)}
              height={rw(IconSize.large4)}
              color={theme.colors.iconColor}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.sheetContentWrapper}>
          <View style={styles.headingText}>
            <Text
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontMedium3}
              lineHeight={Spacing.large3}
              content={'Labels.brackets.organizer'}
            />
          </View>
          <Text
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content={organizerName}
            style={styles.marginTopSmall4}
          />
          {locationName || locationAddress ? (
            <View style={styles.headingText}>
              <Text
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium3}
                lineHeight={Spacing.large3}
                content={'Labels.brackets.location'}
              />
            </View>
          ) : null}

          {locationName ? (
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={locationName}
              style={styles.marginTopSmall4}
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
          {locationAddress ? (
            <View style={styles.buttonView}>
              <Button
                activeOpacity={Opacity.opacity7}
                width={Percentages.percent48}
                title={'Labels.addCourt.GetDirections'}
                role={ButtonRole.transparentContainerYellow}
                color={theme.colors.text}
                onPress={() => getDirection()}
                style={styles.buttonStyle}
                titleStyle={styles.buttonTitleStyle}
              />
              <Button
                activeOpacity={Opacity.opacity7}
                width={Percentages.percent48}
                title={'Labels.addCourt.CopyAddress'}
                role={ButtonRole.transparentContainerYellow}
                color={theme.colors.text}
                onPress={() => copyLink(locationAddress)}
                style={styles.buttonStyle}
                titleStyle={styles.buttonTitleStyle}
              />
            </View>
          ) : null}
          {weatherUpdateDetails ? (
            <WeatherUpdate courtDetails={{ weather: weatherUpdateDetails }} />
          ) : null}
          <View style={styles.headingText}>
            <Text
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontMedium3}
              lineHeight={Spacing.large3}
              content={
                isPrivate
                  ? 'Labels.brackets.privateGame'
                  : 'Labels.brackets.publicGame'
              }
            />
          </View>
          <Text
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content={
              isPrivate
                ? 'Labels.brackets.privetGameDesc'
                : 'Labels.brackets.publicGameDesc'
            }
            style={styles.marginTopSmall4}
          />
          <View style={styles.headingText}>
            <Text
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontMedium3}
              lineHeight={Spacing.large3}
              content={'Labels.brackets.recurringStatus'}
            />
          </View>
          <Text
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
            content={checkRepeatStatus()}
            style={styles.marginTopSmall4}
          />
        </View>
      </>
    </CustomBottomSheet>
  );
};
