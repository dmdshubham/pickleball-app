import React from 'react';
import {
  Modal,
  TouchableWithoutFeedback,
  Keyboard,
  View,
  StyleSheet,
} from 'react-native';
import {
  PanGestureHandler,
  GestureHandlerRootView,
  State,
} from 'react-native-gesture-handler';
import { ANIMATION_TYPE } from '@constants/enum';
import globalStyles from '@styles/globalStyles';
import { BlurView } from '@react-native-community/blur';
import { BlurTypeEnum } from '@enums/ENUM';
import { Color, Radius } from '@constants/common';
import { ModalViewProps } from '../../types/common';

const ModalView = ({
  children,
  fromSignup = false,
  transparent = true,
  visible = true,
  onRequestClose,
  animationType,
  showBlurBackground = false,
  style,
  containerStyle,
  blurValue = Radius.radius5,
}: ModalViewProps) => {
  let translationY = 0;

  /**
   * Handles swipe down gesture to close the modal.
   */
  const handleGestureEvent = event => {
    translationY = event.nativeEvent.translationY;
  };

  const handleGestureStateChange = event => {
    if (
      event.nativeEvent.state === State.END &&
      translationY > 100 // Adjust threshold as needed
    ) {
      onRequestClose && onRequestClose();
    }
  };

  return (
    <Modal
      animationType={
        fromSignup ? ANIMATION_TYPE.NONE : animationType || ANIMATION_TYPE.SLIDE
      }
      transparent={transparent}
      visible={visible}
      onRequestClose={onRequestClose}>
      <GestureHandlerRootView style={globalStyles.flex1}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <PanGestureHandler
            onGestureEvent={handleGestureEvent}
            onHandlerStateChange={handleGestureStateChange}>
            <View style={[globalStyles.flexGrow1, containerStyle]}>
              {showBlurBackground && (
                <BlurView
                  style={globalStyles.blurViewStyle}
                  blurType={BlurTypeEnum.LIGHT}
                  blurAmount={blurValue}
                  reducedTransparencyFallbackColor={Color.white}
                />
              )}
              <View style={[globalStyles.flexGrow1, style]}>{children}</View>
            </View>
          </PanGestureHandler>
        </TouchableWithoutFeedback>
      </GestureHandlerRootView>
    </Modal>
  );
};

export default ModalView;
