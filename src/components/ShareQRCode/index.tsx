import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import Text from '@components/Text';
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
import { createStyles as createStylesShare } from './styles';
import { CrossIcon } from '@assets/images';
import CustomBottomSheet from '@components/CustomBottomSheet';
import { createStyles } from '@components/ScanQRCode/styles';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  joinToDescriptionStyle = {},
}: ShareQRCodeProps) => {
  const { theme } = useTheme();
  const scanQRStyles = createStyles(theme);
  const shareQRStyles = createStylesShare(theme);
  return (
    <>
      <CustomBottomSheet
        onClose={onRequestClose}
        animationType={ANIMATION_TYPE.SLIDE}
        visible={isVisible}
        containerStyle={scanQRStyles.bottomSheetContainer}
        showBlurBackground>
        <View style={scanQRStyles.headerContainer}>
          <Text
            style={scanQRStyles.titleTextStyle}
            fontSize={rf(FontSizes.fontMedium3)}
            content={qrTitle}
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
        <View style={shareQRStyles.qrCodeContainer}>
          {joinToDescription ? (
            <Text
              fontSize={rf(FontSizes.fontMedium1)}
              content={joinToDescription}
              fontFamily={Fonts.sfProRegular}
              additionalText={additionalDescription}
              style={joinToDescriptionStyle}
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
