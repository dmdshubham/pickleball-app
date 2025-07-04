import ModalView from '@components/ModalView';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useState } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';
import { createStylesLocal } from './style';
import Text from '@components/Text';
import {
  ButtonRole,
  ChatEnum,
  DateFormat,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Opacity,
  Percentages,
  Thickness,
} from '@constants/common';
import { CrossIcon, QrScanIcon } from '@assets/images';
import { ShareQRCode } from '@components/ShareQRCode';
import { ScanQRCode } from '@components/ScanQRCode';
import CommonAlertModal from '@components/CommonAlertModal';
import { rf } from '@utils/commonUtils';
import { t } from 'i18next';
import { createStyles } from '../Players/styles';
import InviteLink from '@components/InviteLink';
import Button from '@components/Button';
import { PickupGameLink } from '../../../../data/DummyDataList';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

export interface ImagePickerProps {
  modalVisible: boolean;
  handleClose: () => void;
  gameId: string;
  gameDayId?: string;
  onScanQRCode?: (val: string) => void;
  shareUrl?: string;
  shareMessage?: string;
}

const QrCodeModal = ({
  modalVisible,
  handleClose,
  gameId,
  gameDayId,
  onScanQRCode,
  shareUrl,
  shareMessage,
}: ImagePickerProps) => {
  const { theme } = useTheme();
  const styles = createStylesLocal(theme);
  const friendListStyles = createStyles(theme);

  const { getPickupGameData, pickupGameData } = useGetPickupGameDetails();
  const [showQrCode, setShowQRCode] = useState<boolean>(false);
  const [scanQrCode, setScanQRCode] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);

  const gameStartDate = moment(
    pickupGameData?.pickup_game.date_time_start,
  ).format(DateFormat.MMM_DD_YYYY);

  return (
    <ModalView
      transparent={true}
      animationType="slide"
      visible={modalVisible}
      showBlurBackground
      blurValue={Height.height20}>
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.uploadImages}></View>
            <View style={friendListStyles.bottomShareContainer}>
              <InviteLink
                handleClose={handleClose}
                link={shareUrl ?? ''}
                shareMessage={shareMessage}
              />
              <View style={friendListStyles.qrButtonRowContainer}>
                <Button
                  width={Percentages.percent48}
                  activeOpacity={Opacity.opacity7}
                  sideImageComponent={
                    <QrScanIcon
                      strokeWidth={Thickness.small2}
                      strokeLinecap={ChatEnum.round}
                      strokeLinejoin={ChatEnum.round}
                    />
                  }
                  onPress={() => setScanQRCode(true)}
                  style={friendListStyles.scanQRButton}
                  role={ButtonRole.primary}
                  title={'Labels.brackets.scanQr'}
                  titleStyle={friendListStyles.buttonTitle}
                />
                <Button
                  width={Percentages.percent48}
                  activeOpacity={Opacity.opacity7}
                  sideImageComponent={
                    <QrScanIcon
                      strokeWidth={Thickness.small2}
                      strokeLinecap={ChatEnum.round}
                      strokeLinejoin={ChatEnum.round}
                    />
                  }
                  onPress={() => setShowQRCode(true)}
                  style={friendListStyles.scanQRButton}
                  role={ButtonRole.primary}
                  title={'Labels.brackets.shareQR'}
                  titleStyle={friendListStyles.buttonTitle}
                />
              </View>
            </View>

            <ShareQRCode
              qrTitle="Labels.brackets.shareQRCode"
              joinToDescription="Labels.brackets.shareQRDescription"
              additionalDescription={
                gameStartDate + ' ' + pickupGameData?.pickup_game.name
              }
              qrValue={`${PickupGameLink}${gameId}&gameDayId=${gameDayId}&invited_by=${userData?.uuid}`}
              onPressButton={() => setShowQRCode(false)}
              isVisible={showQrCode}
              buttonTitle="Buttons.DONE"
              onRequestClose={() => setShowQRCode(false)}
            />
            <ScanQRCode
              isVisible={scanQrCode}
              onRequestClose={() => setScanQRCode(false)}
              scannedValue={val => {
                if (val) {
                  onScanQRCode && onScanQRCode(val);
                }
              }}
            />
            <CommonAlertModal
              setSheetVisible={val => setShowSuccessModal(val)}
              buttonDirection={FlexDirection.column}
              hideTransparentButton
              showBlurBackground
              isSheetVisible={showSuccessModal}
              onPressFilledButton={() => setShowSuccessModal(false)}
              content={t('Labels.brackets.addedUserToGame', {
                userName: 'John Doe',
              })}>
              <Text
                fontFamily={Fonts.sfProRegular}
                fontSize={rf(FontSizes.fontMedium1)}
                style={friendListStyles.joinedGameNameText}
                content={
                  gameStartDate + ' ' + pickupGameData?.pickup_game?.name
                }
              />
            </CommonAlertModal>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </ModalView>
  );
};

export default QrCodeModal;
