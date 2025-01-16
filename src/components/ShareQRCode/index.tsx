import React from 'react';
import { View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import Text from '@components/Text';
import ModalView from '@components/ModalView';
import Button from '@components/Button';
import { ButtonRole, Dimension, FontSizes } from '@constants/common';
import { rf, rw } from '@utils/commonUtils';
import { ANIMATION_TYPE } from '@constants/enum';
import { ShareQRCodeProps } from '../../types/common';
import { shareQRStyles } from './styles';

export const ShareQRCode = ({
  qrValue,
  onPressButton,
  isVisible,
  joinToDescription,
  qrTitle,
  buttonTitle,
  leftIconComponent,
  titleStyle
}: ShareQRCodeProps) => {
  return (
    <>
      <ModalView
        animationType={ANIMATION_TYPE.FADE}
        style={shareQRStyles.container}
        showBlurBackground
        transparent={true}
        visible={isVisible}>
        <View style={shareQRStyles.qrCodeContainer}>
          <Text
            style={[shareQRStyles.shareTitleStyle, titleStyle]}
            fontSize={rf(FontSizes.fontLarge6)}
            content={qrTitle}
          />
          {joinToDescription ? (
            <Text
              fontSize={rf(FontSizes.fontMedium1)}
              content={joinToDescription}
            />
          ) : null}
          <View style={shareQRStyles.qrCodeImageContainer}>
          { qrValue ? <QRCode size={rw(Dimension.dimension194)} value={qrValue} /> :null}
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
