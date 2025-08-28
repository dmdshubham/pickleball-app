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
  CountInt,
  Flex,
  FontSizes,
  IconSize,
  Length,
  Timeout,
} from '@constants/common';
import { CrossIcon } from '@assets/images';
import { ANIMATION_TYPE } from '@constants/enum';
import { createStyles } from './styles';
import { CameraTypeEnum } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import { isAndroid } from '@constants/platform';

interface ScanQRCodeProps {
  isVisible: boolean;
  onRequestClose: () => void;
  scannedValue?: (val: string | undefined) => void;
  fromUserProfile?: boolean;
}

const ScanQRCodeComponent = ({
  isVisible,
  onRequestClose,
  scannedValue,
  fromUserProfile,
}: ScanQRCodeProps) => {
  const { hasPermission, requestPermission } = useCameraPermission();
  const [hasScanned, setHasScanned] = useState<boolean>(false);
  const [isPermissionRequested, setIsPermissionRequested] =
    useState<boolean>(false);
  const [canRenderCamera, setCanRenderCamera] = useState<boolean>(false);

  const device = useCameraDevice(CameraTypeEnum.back);

  const { theme } = useTheme();
  const scanQRStyles = createStyles(theme);

  useEffect(() => {
    if (isVisible && !hasPermission && !isPermissionRequested) {
      requestPermission().then(() => setIsPermissionRequested(true));
    }
  }, [isVisible, hasPermission, isPermissionRequested]);

  useEffect(() => {
    if (!isVisible && hasScanned) {
      const timer = setTimeout(() => {
        setHasScanned(false);
      }, Timeout.timeoutHalfSec);
      return () => clearTimeout(timer);
    }
  }, [isVisible, hasScanned]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (isVisible) {
      timeout = setTimeout(() => setCanRenderCamera(true), Timeout.timeout200);
    } else {
      setCanRenderCamera(false);
    }
    return () => clearTimeout(timeout);
  }, [isVisible]);

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13'],
    onCodeScanned: codes => {
      if (!hasScanned && codes.length > Length.length0) {
        setHasScanned(true);
        if (scannedValue) {
          scannedValue(codes[CountInt.count0]?.value);
        }
        onRequestClose();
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
            fontSize={rf(FontSizes.fontMedium3)}
            content={
              fromUserProfile
                ? 'Labels.myAccount.scanPlayerProfileQR'
                : 'Labels.brackets.scanPlayerQR'
            }
          />
          <TouchableOpacity
            onPress={onRequestClose}
            style={scanQRStyles.closeButtonStyle}>
            <CrossIcon
              height={rw(IconSize.large2)}
              width={rw(IconSize.large2)}
              color={theme.colors.VerticalDotsIconColor}
            />
          </TouchableOpacity>
        </View>
        {device === null || !hasPermission || !canRenderCamera ? null : (
          <View style={scanQRStyles.scannerContainer}>
            <View style={[scanQRStyles.scannerContainer, { flex: Flex.flex0 }]}>
              <View style={isAndroid ? scanQRStyles.cameraWrapperStyle : {}}>
                <Camera
                  style={scanQRStyles.scanCameraStyle}
                  codeScanner={codeScanner}
                  device={device ?? {}}
                  isActive={isVisible && !hasScanned}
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
              <Text
                style={scanQRStyles.alignTheCodeText}
                fontSize={rf(FontSizes.fontMedium1)}
                content="Labels.brackets.alignTheCodeToFrame"
              />
            </View>
          </View>
        )}
      </>
    </CustomBottomSheet>
  );
};

ScanQRCodeComponent.displayName = 'ScanQRCode';
export const ScanQRCode = ScanQRCodeComponent;
