import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import Text from '@components/Text';
import ModalView from '@components/ModalView';
import Button from '@components/Button';
import {
  ButtonRole,
  Dimension,
  Fonts,
  FontSizes,
  IconSize,
} from '@constants/common';
import { rf, rw } from '@utils/commonUtils';
import { ANIMATION_TYPE } from '@constants/enum';
import { ShareQRCodeProps } from '../../types/common';
import { shareQRStyles } from './styles';
import { CrossIcon } from '@assets/images';
import CustomBottomSheet from '@components/CustomBottomSheet';
import { scanQRStyles } from '@components/ScanQRCode/styles';

export const ShareQRCode = ({
  qrValue,
  onPressButton,
  isVisible,
  joinToDescription,
  qrTitle,
  buttonTitle,
  leftIconComponent,
  titleStyle,
  onRequestClose,
  showCloseIcon = true,
  additionalDescription,
}: ShareQRCodeProps) => {
  return (
    <>
      <CustomBottomSheet
        onClose={onRequestClose}
        animationType={ANIMATION_TYPE.SLIDE}
        visible={isVisible}
        containerStyle={scanQRStyles.bottomSheetContainer}
        showBlurBackground>
        <View style={scanQRStyles.headerContainer}>
          <View />
          <TouchableOpacity
            onPress={onRequestClose}
            style={scanQRStyles.closeButtonStyle}>
            <CrossIcon
              height={rw(IconSize.large2)}
              width={rw(IconSize.large2)}
            />
          </TouchableOpacity>
        </View>
        <View style={shareQRStyles.qrCodeContainer}>
          <Text
            style={[shareQRStyles.shareTitleStyle, titleStyle]}
            fontSize={rf(FontSizes.fontLarge2)}
            content={qrTitle}
            fontFamily={Fonts.workSansSemiBold}
          />
          {joinToDescription ? (
            <Text
              fontSize={rf(FontSizes.fontMedium1)}
              content={joinToDescription}
              fontFamily={Fonts.sfProRegular}
              additionalText={additionalDescription}
            />
          ) : null}
          <View style={shareQRStyles.qrCodeImageContainer}>
            {qrValue ? (
              <QRCode size={rw(Dimension.dimension194)} value={qrValue} />
            ) : null}
          </View>
          <Button
            sideImageComponent={leftIconComponent}
            onPress={onPressButton}
            title={buttonTitle}
            role={ButtonRole.primary}
          />
        </View>
      </CustomBottomSheet>
    </>
  );
};
