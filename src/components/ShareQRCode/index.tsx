import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import Text from '@components/Text';
import ModalView from '@components/ModalView';
import Button from '@components/Button';
import { ButtonRole, Dimension, Fonts, FontSizes, IconSize } from '@constants/common';
import { rf, rw } from '@utils/commonUtils';
import { ANIMATION_TYPE } from '@constants/enum';
import { ShareQRCodeProps } from '../../types/common';
import { shareQRStyles } from './styles';
import { CrossIcon } from '@assets/images';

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
  additionalDescription
}: ShareQRCodeProps) => {
  return (
    <>
      <ModalView
        animationType={ANIMATION_TYPE.FADE}
        style={shareQRStyles.container}
        showBlurBackground
        transparent={true}
        onRequestClose={onRequestClose}
        visible={isVisible}>
        <View style={shareQRStyles.qrCodeContainer}>
          {showCloseIcon ? (
          <TouchableOpacity
            onPress={onRequestClose}
            style={shareQRStyles.closeButton}>
            <CrossIcon
              height={rw(IconSize.large3)}
              width={rw(IconSize.large3)}
            />
          </TouchableOpacity>
          ) : null}
          <Text
            style={[shareQRStyles.shareTitleStyle, titleStyle]}
            fontSize={rf(FontSizes.fontLarge6)}
            content={qrTitle}
            fontFamily={Fonts.workSansMedium}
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
      </ModalView>
    </>
  );
};
