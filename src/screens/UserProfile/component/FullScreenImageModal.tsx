import React from 'react';
import {
  Modal,
  View,
  Image,
  TouchableOpacity,
  Pressable,
  TouchableWithoutFeedback,
} from 'react-native';
import { CrossIcon } from '@assets/images';
import { createStyles } from './styles';
import { FullImageProps } from './types';
import { CountInt } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import ModalView from '@components/ModalView';

const FullScreenImageModal: React.FC<FullImageProps> = ({
  visible,
  onClose,
  imageUri,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <ModalView
      visible={visible}
      onRequestClose={onClose}
      showBlurBackground={true}
      animation="fade">
      <TouchableWithoutFeedback
        style={styles.popupImageContainer}
        onPress={onClose}>
        <View style={styles.popupImageContainer}>
          <TouchableOpacity
            style={styles.popupImageCloseIcon}
            onPress={onClose}
            hitSlop={CountInt.count10}>
            <CrossIcon />
          </TouchableOpacity>
          <View
            style={styles.popupImageWrapper}
            onStartShouldSetResponder={() => true}>
            <Image source={imageUri} style={styles.image} resizeMode="cover" />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </ModalView>
  );
};

export default FullScreenImageModal;
