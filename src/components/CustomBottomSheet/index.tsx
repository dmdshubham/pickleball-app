import React, { useState } from 'react';
import {
  View, Modal, TouchableWithoutFeedback,
  Animated,
  ViewStyle
} from 'react-native';
import { styles } from './styles'

interface CustomBottomSheetProps {
  visible: boolean,
  onClose: () => void,
  children: any
  containerStyle?: ViewStyle
}

const CustomBottomSheet = ({ visible, onClose, children, containerStyle }: CustomBottomSheetProps) => {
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
      animationType="fade"
      onRequestClose={closeModal}
    >
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.overlay}>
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