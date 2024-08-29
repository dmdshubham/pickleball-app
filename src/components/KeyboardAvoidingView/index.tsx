import { isiOS } from '@constants/platform';
import React from 'react';
import { KeyboardAvoidingView } from 'react-native';

interface KeyboardAvoidProps {
  children?: React.ReactNode;
}

const KeyboardAvoidView = ({ children }: KeyboardAvoidProps) => {
  return (
    <KeyboardAvoidingView
      behavior={isiOS ? 'padding' : 'position'}
      keyboardVerticalOffset={isiOS ? 0 : 20}>
      {children}
    </KeyboardAvoidingView>
  );
};

export default KeyboardAvoidView;
