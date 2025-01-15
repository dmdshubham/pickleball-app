import React, { useState } from 'react';
import {
  View,
  Modal,
  TouchableWithoutFeedback,
  Animated,
  ViewStyle,
  ModalProps,
} from 'react-native';
import { styles } from './styles';
import { BlurView } from '@react-native-community/blur';
import { BlurTypeEnum } from '@enums/ENUM';
import { Color, Radius } from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';

interface CustomBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: any;
  containerStyle?: ViewStyle;
  showBlurBackground?: boolean;
  animationType?: ModalProps['animationType'];
}

const CustomBottomSheet = ({
  visible,
  onClose,
  children,
  containerStyle,
  showBlurBackground = false,
  animationType = ANIMATION_TYPE.FADE,
}: CustomBottomSheetProps) => {
  const [animation] = useState(new Animated.Value(0));

  const closeModal = () => {
    Animated.timing(animation, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => onClose());
  };

  const openModal = () => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  if (visible) {
    openModal();
  }

  const translateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [300, 0],
  });

  return (
    <Modal
      transparent
      visible={visible}
      animationType={animationType}
      onRequestClose={closeModal}
    >
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.overlay}>
          {showBlurBackground ? (
            <BlurView
              style={styles.blurViewStyle}
              blurType={BlurTypeEnum.DARK}
              blurAmount={Radius.radius2}
              reducedTransparencyFallbackColor={Color.white}
            />
          ) : null}
          <TouchableWithoutFeedback>
            <Animated.View style={[styles.bottomSheet, { transform: [{ translateY }] }, containerStyle]}>
              {children}
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CustomBottomSheet;