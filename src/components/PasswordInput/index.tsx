import React from 'react';
import Input from '@components/TextInput';
import { IconsLibrary } from '@components/Icon/iconsLibrary';
import { TextInputProps, ViewStyle } from 'react-native';

interface PasswordInputProps {
  onChangeText: (value: string) => void;
  handleOnPress: (eye: boolean) => void;
  toggleEye: boolean;
  value: string;
  label: string;
  placeholder: string;
  error?: string;
  inputStyle?: TextInputProps['style'];
  containerStyle?:ViewStyle
}

const PasswordInput = ({
  onChangeText,
  handleOnPress,
  toggleEye,
  value,
  label,
  placeholder,
  error,
  inputStyle,
  containerStyle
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
      inputStyle={inputStyle}
      containerStyle={containerStyle}
    />
  );
};
export default PasswordInput;
