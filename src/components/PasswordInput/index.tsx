import React from 'react';
import Input from '@components/TextInput';
import { IconsLibrary } from '@components/Icon/iconsLibrary';

interface PasswordInputProps {
  onChangeText: (value: string) => void;
  handleOnPress: (eye: boolean) => void;
  toggleEye: boolean;
  value: string;
  label: string;
  placeholder: string;
  error?: string;
}

const PasswordInput = ({
  onChangeText,
  handleOnPress,
  toggleEye,
  value,
  label,
  placeholder,
  error,
}: PasswordInputProps) => {
  return (
    <Input
      value={value}
      onChangeText={value => onChangeText(value)}
      placeholder={placeholder}
      handleOnPress={() => handleOnPress(!toggleEye)}
      iconName={toggleEye ? IconsLibrary.eyeOn : IconsLibrary.eyeOff}
      secureTextEntry={toggleEye}
      label={label}
      error={error}
    />
  );
};
export default PasswordInput;
