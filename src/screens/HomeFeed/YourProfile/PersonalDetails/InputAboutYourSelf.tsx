import Input from '@components/TextInput';
import { InputProps } from '../types';

const AboutYourSelfInput = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
}: InputProps) => {
  return (
    <Input
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      label={label}
      error={error}
    />
  );
};

export default AboutYourSelfInput;
