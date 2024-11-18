import React from 'react';
import {
  View,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  Modal,
} from 'react-native';
import { styles } from './styles';
import { Color, LoaderSize } from '@constants/common';

interface Props {
  size?: 'small' | 'large';
  color?: string;
  style?: StyleProp<ViewStyle>;
  visible: boolean;
  withModal?: boolean;
}

const ActivityIndicatorComponent = ({
  size,
  color,
  style,
  visible,
  withModal = true,
}: Props) => {
  if (!visible) {
    return null;
  }

  const renderModalContent = () => {
    return visible ? (
      <View style={[styles.container, style]}>
        <ActivityIndicator
          size={size ?? LoaderSize.Large}
          color={color ?? Color.white}
        />
      </View>
    ) : null;
  };

  return withModal ? (
    <Modal transparent={true} animationType="none" visible={visible}>
      {renderModalContent()}
    </Modal>
  ) : (
    renderModalContent()
  );
};

export default ActivityIndicatorComponent;
