import React, { ReactNode } from 'react';
import { Image, Pressable, Text } from 'react-native';
import {
  ButtonRole, FontWeight, Alignment,
  ButtonSubType, Color, FontSizes, Dimension, IconSize, Spacing,
  Fonts
} from '../../constants/common';
import { getContainerStyle, getTextStyle } from './buttonStyles';
import { IconsLibrary } from '../Icon/iconsLibrary';
import Icon from '../Icon';
import globalStyles from '../../styles/globalStyles';

interface ButtonProps {
    bordered?: boolean;
    disabled?: boolean;
    fontSize?: number;
    fontWeight?: FontWeight;
    fontFamily?: string,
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
    width?: string;
    image?: string;
    sideImageComponent?: ReactNode;
    rightImageComponent?: ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  bordered = false,
  disabled = false,
  fontSize = FontSizes.fontMedium3,
  fontWeight = FontWeight.medium,
  fontFamily = Fonts.workSans,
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
  color,
  width,
  image,
  sideImageComponent,
  rightImageComponent
}) => {
  const onPressButton = (event: any) => onPress && onPress();
  return (
    <Pressable
      onPress={onPressButton}
      disabled={disabled || loading}
      style={[{width: width},role && getContainerStyle(role)]}
      
    >
      {sideImageComponent ? sideImageComponent : null}
      {iconName ? <Icon iconName={iconName} color='white'  role={role} /> : null}
      {image ? <Image source={image} style={globalStyles.marginRight12} /> : null}
      <Text style={[{color: color, }, role && getTextStyle(role)]}>
        {title}
      </Text>
      {rightImageComponent ? rightImageComponent : null}
    </Pressable>
  );
};

export default Button;
