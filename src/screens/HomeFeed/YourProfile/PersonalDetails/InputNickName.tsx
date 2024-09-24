import Input from '@components/TextInput';
import { InputProps } from '../types';

const NickNameInput = ({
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

export default NickNameInput;
