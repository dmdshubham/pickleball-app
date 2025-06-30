import Input from '@components/TextInput';
import { InputProps } from '../types';
import {
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';

const InputBox = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  hasLink,
  subLabel,
  parentStyle,
  editable = true,
  keyboardType = 'default',
  maxLength = CountInt.count60,
}: InputProps) => {
  const { theme } = useTheme();
  return (
    <Input
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Color.dimGray}
      fromEditProfile={true}
      keyboardType={keyboardType}
      label={label}
      error={error}
      hasLink={hasLink}
      subLabel={subLabel}
      editable={editable}
      style={[
        {
          borderWidth: BorderWidth.extraSmall,
          color: theme.colors.text,
          width: Percentages.hundred,
          fontFamily: Fonts.interRegular,
          fontSize: FontSizes.fontMedium1,
        },
      ]}
      containerStyle={{
        marginTop: Spacing.small3,
        borderWidth: BorderWidth.small1,
        borderColor: theme.colors.borderShadow,
        paddingHorizontal: Spacing.large2,
        borderRadius: BorderRadius.medium2,
        height: Spacing.xxxLarge3,
      }}
      inputStyle={{
        borderBottomWidth: BorderWidth.extraSmall,
        fontSize: FontSizes.fontMedium1,
        fontFamily: Fonts.interRegular,
      }}
      hitSlop={{
        right: Spacing.large2,
        top: Spacing.large2,
        left: Spacing.large2,
        bottom: Spacing.large2,
      }}
      maxLength={maxLength}
    />
  );
};

export default InputBox;
