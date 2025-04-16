import React, { forwardRef } from 'react';
import Input from '@components/TextInput';
import { IconsLibrary } from '@components/Icon/iconsLibrary';
import { TextInput, TextInputProps, ViewStyle } from 'react-native';

interface PasswordInputProps {
  onChangeText: (value: string) => void;
  handleOnPress: () => void; // Simplified to a void function
  toggleEye: boolean;
  value: string;
  label: string;
  placeholder: string;
  error?: string;
  inputStyle?: TextInputProps['style'];
  containerStyle?: ViewStyle;
  placeholderTextColor?: string;
  parentStyle?: ViewStyle | ViewStyle[];
}

// Ensure the ref is forwarded and typed properly
const PasswordInput = forwardRef<TextInput, PasswordInputProps>(
  (
    {
      onChangeText,
      handleOnPress,
      toggleEye,
      value,
      label,
      placeholder,
      error,
      inputStyle,
      containerStyle,
      placeholderTextColor,
      parentStyle,
    },
    ref,
  ) => {
    return (
      <Input
        ref={ref} // Forward the ref to the underlying TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        handleOnPress={handleOnPress} // Directly use the function
        iconName={toggleEye ? IconsLibrary.eyeOn : IconsLibrary.eyeOff}
        secureTextEntry={toggleEye}
        label={label}
        error={error}
        inputStyle={inputStyle}
        parentStyle={parentStyle}
        containerStyle={containerStyle}
        placeholderTextColor={placeholderTextColor}
      />
    );
  },
);

export default PasswordInput;
