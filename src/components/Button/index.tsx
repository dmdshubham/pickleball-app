import React from 'react';
import { Pressable, Text } from 'react-native';
import {
  ButtonRole, FontWeight, Alignment,
  ButtonSubType, Color, FontSizes, Dimension, IconSize, Spacing, Fonts
} from '../../constants/common';
import { getContainerStyle } from './buttonStyles';
import { IconsLibrary } from '../Icon/iconsLibrary';
import Icon from '../Icon';

interface ButtonProps {
    bordered?: boolean;
    disabled?: boolean;
    fontSize?: number;
    fontWeight?: FontWeight;
    height?: number;
    iconColor?: string;
    iconName?: keyof typeof IconsLibrary;
    iconPosition?: Alignment;
    iconSize?: number;
    isSelected?: boolean;
    loading?: boolean;
    marginHorizontal?: number;
    marginVertical?: number;
    onPress: () => void;
    role?: ButtonRole;
    round?: boolean;
    subType?: ButtonSubType;
    title: string;
    color: string;
    fontFamily: string;
}

const Button: React.FC<ButtonProps> = ({
  bordered = false,
  disabled = false,
  fontSize = FontSizes.fontMedium3,
  fontWeight = FontWeight.medium,
  height = Dimension.medium2,
  iconColor = Color.white,
  iconName,
  iconPosition = Alignment.left,
  iconSize = IconSize.large2,
  loading = false,
  marginHorizontal = Spacing.large3,
  onPress,
  role = ButtonRole.default,
  round = true,
  subType = ButtonSubType.filled,
  title,
  color=  Color.white,
  fontFamily = Fonts.workSans
}) => {
  const onPressButton = (event: any) => onPress && onPress();
  return (
    <Pressable
      onPress={onPressButton}
      disabled={disabled || loading}
      style={role && getContainerStyle(role)}
    >
      {iconName && <Icon iconName={iconName} role={role} />}
      <Text
        style={{
          fontSize,
          fontWeight,
          color,
          fontFamily
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
};

export default Button;
