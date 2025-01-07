import React, { useCallback, useState } from 'react';
import { Keyboard, View, TouchableWithoutFeedback } from 'react-native';
import Modal from 'react-native-modal';
import { ModalViewProps } from '../../types/common';
import globalStyles from '@styles/globalStyles';
import { useFocusEffect } from '@react-navigation/native';
import { ANIMATION_TYPE, MODAL_ANIMATION_TYPE } from '@constants/enum';

const ModalView = ({
  children,
  fromSignup = false,
  transparent = true,
  visible = true,
  onRequestClose,
  animationType,
  isSwipable = true,
}: ModalViewProps) => {
  const [typeIn, setTypeIn] = useState(MODAL_ANIMATION_TYPE.SLIDE_IN_UP);
  const [typeOut, setTypeOut] = useState(MODAL_ANIMATION_TYPE.SLIDE_OUT_DOWN);

  useFocusEffect(
    useCallback(() => {
      if (animationType === ANIMATION_TYPE.FADE) {
        setTypeIn(MODAL_ANIMATION_TYPE.FADE_IN);
        setTypeOut(MODAL_ANIMATION_TYPE.FADE_OUT);
      } else if (animationType === ANIMATION_TYPE.SLIDE) {
        setTypeIn(MODAL_ANIMATION_TYPE.SLIDE_IN_UP);
        setTypeOut(MODAL_ANIMATION_TYPE.SLIDE_OUT_DOWN);
      }
    }, [animationType]),
  );
  return (
    <Modal
      isVisible={visible}
      onBackdropPress={onRequestClose}
      onSwipeComplete={isSwipable ? onRequestClose : null}
      swipeDirection={
        isSwipable ? MODAL_ANIMATION_TYPE.SWIPE_DIRECTION_DOWN : null
      }
      animationIn={
        fromSignup
          ? ANIMATION_TYPE.NONE
          : typeIn || MODAL_ANIMATION_TYPE.SLIDE_IN_UP
      }
      animationOut={typeOut || MODAL_ANIMATION_TYPE.SLIDE_OUT_DOWN}
      animationInTiming={500}
      animationOutTiming={500}
      style={globalStyles.modalStyle}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={globalStyles.flex1}>{children}</View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ModalView;
