import React, { useState, useEffect } from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useCodeScanner,
} from 'react-native-vision-camera';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import { rf, rw } from '@utils/commonUtils';
import {
  ChatEnum,
  Color,
  CountInt,
  FontSizes,
  IconSize,
  Thickness,
} from '@constants/common';
import { CrossIcon, QrScanIcon } from '@assets/images';
import { ANIMATION_TYPE } from '@constants/enum';
import { scanQRStyles } from './styles';
import { CameraTypeEnum } from '@enums/ENUM';

interface ScanQRCodeProps {
  isVisible: boolean;
  onRequestClose: () => void;
  scannedValue?: (val: string | undefined) => void;
}

export const ScanQRCode = ({
  isVisible,
  onRequestClose,
  scannedValue,
}: ScanQRCodeProps) => {
  const { hasPermission, requestPermission } = useCameraPermission();
  const [hasScanned, setHasScanned] = useState<boolean>(false);
  const [isPermissionRequested, setIsPermissionRequested] = useState<boolean>(false);

  const device = useCameraDevice(CameraTypeEnum.back);

  useEffect(() => {
    if (isVisible && !hasPermission && !isPermissionRequested) {
      requestPermission().then(() => setIsPermissionRequested(true));
    }
  }, [isVisible, hasPermission, isPermissionRequested]);

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13'],
    onCodeScanned: codes => {
      if (!hasScanned) {
        setHasScanned(true);
        scannedValue && scannedValue(codes[CountInt.count0]?.value);
        onRequestClose();
        setHasScanned(false);
      }
    },
  });

  return (
    <CustomBottomSheet
      onClose={onRequestClose}
      animationType={ANIMATION_TYPE.SLIDE}
      visible={isVisible}
      containerStyle={scanQRStyles.bottomSheetContainer}
      showBlurBackground>
      <>
        <View style={scanQRStyles.headerContainer}>
          <Text
            style={scanQRStyles.titleTextStyle}
            fontSize={rf(FontSizes.fontLarge2)}
            content="Labels.brackets.scanPlayerQR"
          />
          <TouchableOpacity
            onPress={onRequestClose}
            style={scanQRStyles.closeButtonStyle}>
            <CrossIcon
              height={rw(IconSize.large2)}
              width={rw(IconSize.large2)}
            />
          </TouchableOpacity>
        </View>
        {device == null ? null : (
          <>
            <View style={scanQRStyles.scannerContainer}>
              <View>
                <Camera
                  style={scanQRStyles.scanCameraStyle}
                  codeScanner={codeScanner}
                  device={device}
                  isActive={true}
                />
              </View>
              <View style={scanQRStyles.overlayContainer}>
                <View style={[scanQRStyles.corner, scanQRStyles.topLeft]} />
                <View style={[scanQRStyles.corner, scanQRStyles.topRight]} />
                <View style={[scanQRStyles.corner, scanQRStyles.bottomLeft]} />
                <View style={[scanQRStyles.corner, scanQRStyles.bottomRight]} />
              </View>
            </View>
            <View style={scanQRStyles.bottomDescriptionText}>
              <QrScanIcon
                pathColor={Color.white}
                strokeWidth={Thickness.small2}
                strokeLinecap={ChatEnum.round}
                strokeLinejoin={ChatEnum.round}
              />
              <Text
                style={scanQRStyles.alignTheCodeText}
                fontSize={rf(FontSizes.fontMedium1)}
                content="Labels.brackets.alignTheCodeToFrame"
              />
            </View>
          </>
        )}
      </>
    </CustomBottomSheet>
  );
};
