import React, { useEffect } from 'react';
import {
  Modal,
  TouchableWithoutFeedback,
  View,
  ViewProps,
  Image,
  TouchableOpacity,
} from 'react-native';

import {
  CHAT_USER_DEFAULT_PIC,
  CrossIcon,
  Location_marker,
} from '@assets/images';
import Button from '@components/Button';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  IconSize,
  Opacity,
  Percentages,
  Radius,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import { BlurTypeEnum } from '@enums/ENUM';
import { BlurView } from '@react-native-community/blur';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { t } from 'i18next';
import GrayCalendarIcon from '@assets/images/grayCalendarIcon';
import {
  convertUTCtoTimezone,
  getTimeWithCurrentTimeZone,
  rf,
} from '@utils/commonUtils';
import { useLookupTimezones } from '@screens/HomeFeed/YourProfile/hooks/useLookupTimezones';
import moment from 'moment';

interface CommonAlertModalProps {
  isVisible: boolean;
  showBlurBackground?: boolean;
  onPressAccept: () => void;
  onPressDecline: () => void;
  modalContainerStyle?: ViewProps['style'];
  disableOutsideClick?: boolean;
  onRequestClose: () => void;
  inviteGameLinkInfo: {
    gameDayId: string;
    gameId: string;
    inviteBy: string;
    inviterName: string;
  } | null;
  acceptLoading: boolean;
}

const InviteGameLinkModal = ({
  isVisible,
  showBlurBackground = false,
  onPressAccept,
  onPressDecline,
  modalContainerStyle,
  disableOutsideClick = false,
  onRequestClose,
  inviteGameLinkInfo,
  acceptLoading,
}: CommonAlertModalProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { pickupGameData } = useGetPickupGameDetails();
  const { lookupTimezone, getTimeZones } = useLookupTimezones();

  useEffect(() => {
    getTimeZones();
  }, []);

  const convertTimezone = (
    timezoneId: number | string | undefined,
    time: string,
  ) => {
    if (timezoneId == CountInt.count0) {
      const formatTime = getTimeWithCurrentTimeZone(time);
      return formatTime;
    }
    const timezone = Array.isArray(lookupTimezone)
      ? lookupTimezone?.find(tz => tz.id == timezoneId)
      : null;
    if (!timezone) {
      const formatTime = getTimeWithCurrentTimeZone(time);
      return formatTime;
    }
    const formatedTime = convertUTCtoTimezone(timezone, time);
    return formatedTime;
  };

  return (
    <Modal
      transparent
      visible={isVisible}
      animationType={ANIMATION_TYPE.FADE}
      onRequestClose={onRequestClose}>
      <TouchableWithoutFeedback
        onPress={() => {
          if (!disableOutsideClick) {
            onRequestClose();
          }
        }}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback
            onPress={() => {
              if (!disableOutsideClick) {
                onRequestClose();
              }
            }}>
            <View style={styles.blurContainer}>
              {showBlurBackground ? (
                <BlurView
                  style={styles.blurViewStyle}
                  blurType={BlurTypeEnum.LIGHT}
                  blurAmount={Radius.radius5}
                  reducedTransparencyFallbackColor={Color.white}
                />
              ) : null}
              <View style={[styles.bottomSheet, modalContainerStyle]}>
                <View style={styles.topRowContainer}>
                  <Text
                    content={t('Labels.brackets.youAreInvitedBy', {
                      inviteName: inviteGameLinkInfo?.inviterName,
                      gameName: pickupGameData?.pickup_game?.name,
                    })}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontMedium1}
                    lineHeight={Spacing.large3}
                    color={theme.colors.textActive}
                    style={styles.youAreInviteText}
                  />
                  <TouchableOpacity
                    activeOpacity={Opacity.opacity7}
                    onPress={onPressDecline}>
                    <CrossIcon
                      width={IconSize.iconSize30}
                      height={IconSize.iconSize30}
                      color={theme.colors.text}
                    />
                  </TouchableOpacity>
                </View>
                <View>
                  <View style={styles.inviterUserWrapper}>
                    <Image
                      resizeMode={ResizeMode.contain}
                      style={styles.inviterUserImage}
                      source={
                        pickupGameData?.organizer?.organizer_profile_image
                          ? {
                              uri: pickupGameData?.organizer
                                ?.organizer_profile_image,
                            }
                          : CHAT_USER_DEFAULT_PIC
                      }
                    />
                    <View>
                      <Text
                        fontSize={FontSizes.fontMedium1}
                        fontFamily={Fonts.interMedium}
                        content={
                          pickupGameData?.organizer?.organizer_first_name +
                          ' ' +
                          pickupGameData?.organizer?.organizer_last_name
                        }
                        lineHeight={Spacing.large3}
                      />
                      <Text
                        fontSize={FontSizes.fontSmall4}
                        fontFamily={Fonts.interRegular}
                        content={'Labels.brackets.organizer'}
                      />
                    </View>
                  </View>
                  <View style={styles.dateTextRowWrapper}>
                    <GrayCalendarIcon
                      height={IconSize.large2}
                      width={IconSize.large2}
                      color={theme.colors.textActive}
                    />
                    <Text
                      fontSize={rf(FontSizes.fontSmall4)}
                      fontFamily={Fonts.workSansRegular}
                      content={
                        pickupGameData?.pickup_game?.timezone_id
                          ? convertTimezone(
                              pickupGameData?.pickup_game?.timezone_id,
                              pickupGameData?.upcoming_game_days[
                                CountInt.count0
                              ]?.start_time,
                            )
                          : moment(
                              pickupGameData?.pickup_game?.date_time_start,
                            ).format(DateFormat.ddd_MMM_DD_h_MM_A)
                      }
                      style={{ marginLeft: Spacing.medium4 }}
                    />
                  </View>
                  {pickupGameData?.location_details?.court_name && (
                    <View style={styles.playersRowContainer}>
                      <Location_marker
                        height={IconSize.large2}
                        width={IconSize.large2}
                        color={theme.colors.textActive}
                      />
                      <Text
                        fontSize={rf(FontSizes.fontSmall4)}
                        fontFamily={Fonts.interRegular}
                        content={pickupGameData?.location_details?.court_name}
                        style={{ marginLeft: Spacing.medium4 }}
                      />
                    </View>
                  )}
                  <View style={styles.btnLogin}>
                    <Button
                      activeOpacity={Opacity.opacity7}
                      onPress={onPressDecline}
                      width={Percentages.percent45}
                      title={'Buttons.DECLINE'}
                      role={ButtonRole.transparentContainerYellow}
                      color={theme.colors.textActive}
                    />
                    <Button
                      activeOpacity={Opacity.opacity7}
                      onPress={onPressAccept}
                      width={Percentages.percent45}
                      color={Color.chineseBlack}
                      title={'Buttons.ACCEPT'}
                      role={ButtonRole.primary}
                      showLoadingIndicator
                      loading={acceptLoading}
                    />
                  </View>
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default InviteGameLinkModal;
