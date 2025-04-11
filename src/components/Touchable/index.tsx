import React, { ReactNode } from 'react';
import {
  TouchableOpacity as RNTouchableOpacity,
  GestureResponderEvent,
  ViewStyle,
  StyleProp,
  Insets,
} from 'react-native';

interface TouchableProps {
  children: ReactNode;
  onPress?: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  activeOpacity?: number;
  hitSlop?: Insets;
}

const TouchableOpacity: React.FC<TouchableProps> = ({
  children,
  onPress,
  disabled = false,
  style = {},
  activeOpacity = 1,
  hitSlop = { top: 8, bottom: 8, left: 8, right: 8 },
  ...rest
}) => {
  return (
    <RNTouchableOpacity
      onPress={onPress}
      activeOpacity={activeOpacity}
      disabled={disabled}
      style={style}
      hitSlop={hitSlop}
      {...rest}>
      {children}
    </RNTouchableOpacity>
  );
};

export default TouchableOpacity;
