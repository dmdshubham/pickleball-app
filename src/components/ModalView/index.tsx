import React from 'react';
import { Modal, TouchableWithoutFeedback, Keyboard, View } from 'react-native';
import {
  GestureEvent,
  PanGestureHandler,
  PanGestureHandlerEventPayload,
} from 'react-native-gesture-handler';
import { ANIMATION_TYPE } from '@constants/enum';
import { ModalViewProps } from '../../types/common';
import globalStyles from '@styles/globalStyles';
import { BlurView } from '@react-native-community/blur';
import { BlurTypeEnum } from '@enums/ENUM';
import { Color, Radius } from '@constants/common';

const ModalView = ({
  children,
  fromSignup = false,
  transparent = true,
  visible = true,
  onRequestClose,
  animationType,
  showBlurBackground = false,
  style,
  containerStyle
}: ModalViewProps) => {
  /**
   * Handles swipe down gesture to close the modal.
   */
  const handleGesture = (
    event: GestureEvent<PanGestureHandlerEventPayload>,
  ) => {
    if (event.nativeEvent.translationY > 100) {
      onRequestClose && onRequestClose();
    }
  };

  return (
    <Modal
      animationType={
        fromSignup
          ? ANIMATION_TYPE.NONE
          : animationType
            ? animationType
            : ANIMATION_TYPE.SLIDE
      }
      transparent={transparent}
      visible={visible}
      onRequestClose={onRequestClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <PanGestureHandler onGestureEvent={handleGesture}>
          <View style={[globalStyles.flex1, containerStyle]}>
            {showBlurBackground ? (
              <BlurView
                style={globalStyles.blurViewStyle}
                blurType={BlurTypeEnum.DARK}
                blurAmount={Radius.radius5}
                reducedTransparencyFallbackColor={Color.white}
              />
            ) : null}
            {/* <TouchableWithoutFeedback onPress={onRequestClose}>  // Commenting due to scroll issue   */}
            <View style={[globalStyles.flex1, style]}>{children}</View>
            {/* </TouchableWithoutFeedback> */}
          </View>
        </PanGestureHandler>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ModalView;
