import React, { ReactNode } from 'react';
import {
  ActivityIndicator,
  Image,
  PressableProps,
  TextProps,
  TouchableOpacity,
  TouchableOpacityProps,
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
  Opacity,
} from '../../constants/common';
import { getContainerStyle, getTextStyle } from './buttonStyles';
import { IconsLibrary } from '../Icon/iconsLibrary';
import Icon from '../Icon';
import globalStyles from '../../styles/globalStyles';
import { useTranslation } from 'react-i18next';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  activeOpacity?: TouchableOpacityProps['activeOpacity'];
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
  activeOpacity = Opacity.opacity10,
}) => {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const onPressButton = (event: any) => onPress && onPress();
  const getIndicatorColor =
    role === ButtonRole.primary
      ? theme?.colors.textInActive
      : theme.colors.text;
  return (
    <TouchableOpacity
      activeOpacity={activeOpacity}
      onPress={onPressButton}
      disabled={disabled || loading}
      style={[{ width: width }, role && getContainerStyle(role), style]}>
      {sideImageComponent ? sideImageComponent : null}
      {iconName ? (
        <Icon iconName={iconName} color={iconColor} role={role} />
      ) : null}
      {image ? (
        <Image source={image} style={globalStyles.marginRight12} />
      ) : null}
      {showLoadingIndicator && loading ? (
        <ActivityIndicator color={getIndicatorColor} />
      ) : (
        <Text
          content={t(title)}
          allowFontScaling={false}
          style={[
            { color: color ? color : theme.colors.text },
            role && getTextStyle(role),
            titleStyle,
          ]}
        />
      )}
      {rightImageComponent && !showLoadingIndicator && !loading
        ? rightImageComponent
        : null}
    </TouchableOpacity>
  );
};

export default Button;
