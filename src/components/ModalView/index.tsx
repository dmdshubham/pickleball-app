import React from 'react';
import { Modal, TouchableWithoutFeedback, Keyboard, View } from 'react-native';
import { ANIMATION_TYPE } from '@constants/enum';
import { ModalViewProps } from '../../types/common';
import { GestureEvent, PanGestureHandler, PanGestureHandlerEventPayload } from 'react-native-gesture-handler';
import globalStyles from '@styles/globalStyles';

const ModalView = ({
  children,
  fromSignup = false,
  transparent = true,
  visible = true,
  onRequestClose,
  animationType
}: ModalViewProps) => {
  const handleGesture = (event:GestureEvent<PanGestureHandlerEventPayload>) => {
    if (event.nativeEvent.translationY > 100) {
      onRequestClose && onRequestClose();
    }
  };

  return (
    <Modal
      animationType={fromSignup ? ANIMATION_TYPE.NONE : animationType ? animationType : ANIMATION_TYPE.SLIDE}
      transparent={transparent}
      visible={visible}
      onRequestClose={onRequestClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <PanGestureHandler onGestureEvent={handleGesture}>
          <View style={globalStyles.flex1}>
            {/* <TouchableWithoutFeedback onPress={onRequestClose}>  // Commenting due to scroll issue   */}
              <View style={globalStyles.flex1}>{children}</View>
            {/* </TouchableWithoutFeedback> */}
          </View>
        </PanGestureHandler>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ModalView;
