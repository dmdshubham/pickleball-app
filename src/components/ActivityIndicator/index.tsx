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
}

const ActivityIndicatorComponent = ({ size, color, style, visible }: Props) => {
  if (!visible) {
    return null;
  }

  return (
    <Modal transparent={true} animationType="none" visible={visible}>
      <View style={[styles.container, style]}>
        <ActivityIndicator
          size={size ?? LoaderSize.Large}
          color={color ?? Color.white}
        />
      </View>
    </Modal>
  );
};

export default ActivityIndicatorComponent;
