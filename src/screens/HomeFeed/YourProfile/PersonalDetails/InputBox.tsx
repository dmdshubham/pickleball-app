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
  return (
    <Input
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Color.dimGray}
      fromEditProfile={true}
      keyboardType={keyboardType}
      inputStyle={[
        {
          color: Color.white,
          fontFamily: Fonts.interRegular,
          fontSize: FontSizes.fontMedium1,
        },
      ]}
      label={label}
      error={error}
      hasLink={hasLink}
      subLabel={subLabel}
      editable={editable}
      style={[
        {
          borderWidth: BorderWidth.extraSmall,
          color: Color.white,
          width: Percentages.hundred,
          fontFamily: Fonts.interRegular,
          fontSize: FontSizes.fontMedium1,
        },
      ]}
      containerStyle={{
        borderWidth: BorderWidth.small1,
        borderColor: Color.shadowGray,
        borderRadius: BorderRadius.medium2,
        paddingHorizontal: Spacing.medium2,
        height: Spacing.xxLarge3,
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
