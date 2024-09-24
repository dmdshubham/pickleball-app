import Input from '@components/TextInput';
import { InputProps } from '@screens/HomeFeed/YourProfile/types';

const SupportInput = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  hasLink,
}: InputProps) => {
  return (
    <Input
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      label={label}
      error={error}
      hasLink={hasLink}
    />
  );
};

export default SupportInput;
