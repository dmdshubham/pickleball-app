import Input from '@components/TextInput';
import { InputProps } from '@screens/HomeFeed/YourProfile/types';

const SupportInput = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  hasLink,
  multiline = false,
  style = {},
  inputStyle = {},
  placeholderTextColor,
}: InputProps) => {
  return (
    <Input
      value={value}
      style={[style]}
      inputStyle={[inputStyle]}
      onChangeText={onChangeText}
      placeholderTextColor={placeholderTextColor}
      placeholder={placeholder}
      label={label}
      error={error}
      hasLink={hasLink}
      multiline={multiline}
    />
  );
};

export default SupportInput;
