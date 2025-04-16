import { InputProps } from '../types';
import InputBox from './InputBox';

const AboutYourSelfInput = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
}: InputProps) => {
  return (
    <InputBox
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      label={label}
      error={error}
    />
  );
};

export default AboutYourSelfInput;
