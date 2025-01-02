import React, { ReactNode } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  PressableProps,
  Text,
  TextProps,
  TouchableHighlightProps,
} from 'react-native';
import {
  ButtonRole,
  Alignment,
  ButtonSubType,
  Color,
  FontSizes,
  Dimension,
  IconSize,
  Spacing,
  Fonts,
} from '../../constants/common';
import { getContainerStyle, getTextStyle } from './buttonStyles';
import { IconsLibrary } from '../Icon/iconsLibrary';
import Icon from '../Icon';
import globalStyles from '../../styles/globalStyles';
import { useTranslation } from 'react-i18next';

interface ButtonProps {
  bordered?: boolean;
  disabled?: boolean;
  fontSize?: number;
  fontFamily?: string;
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
  color?: string;
  width?: string;
  image?: string;
  sideImageComponent?: ReactNode;
  rightImageComponent?: ReactNode;
  style?: PressableProps['style'];
  titleStyle?: TextProps['style'];
  showLoadingIndicator?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  bordered = false,
  disabled = false,
  fontSize = FontSizes.fontMedium3,
  fontFamily = Fonts.workSansMedium,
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
  rightImageComponent,
  style,
  titleStyle,
  showLoadingIndicator = false,
}) => {
  const { t } = useTranslation();

  const onPressButton = (event: any) => onPress && onPress();
  return (
    <Pressable
      onPress={onPressButton}
      disabled={disabled || loading}
      style={[{ width: width }, role && getContainerStyle(role), style]}>
      {sideImageComponent ? sideImageComponent : null}
      {iconName ? (
        <Icon iconName={iconName} color={Color.white} role={role} />
      ) : null}
      {image ? (
        <Image source={image} style={globalStyles.marginRight12} />
      ) : null}
      {showLoadingIndicator && loading ? (
        <ActivityIndicator color={Color.black} />
      ) : (
        <Text
          style={[{ color: color }, role && getTextStyle(role), titleStyle]}>
          {t(title)}
        </Text>
      )}
      {rightImageComponent ? rightImageComponent : null}
    </Pressable>
  );
};

export default Button;
