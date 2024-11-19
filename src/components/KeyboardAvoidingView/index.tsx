import { isiOS } from '@constants/platform';
import React from 'react';
import { KeyboardAvoidingView } from 'react-native';

interface KeyboardAvoidProps {
  children?: React.ReactNode;
  keyboardVerticalOffset100?: Number;
}

const KeyboardAvoidView = ({
  children,
  keyboardVerticalOffset100,
}: KeyboardAvoidProps) => {
  return (
    <KeyboardAvoidingView
      behavior={isiOS ? 'padding' : 'position'}
      keyboardVerticalOffset={isiOS ? 0 : (keyboardVerticalOffset100 ?? 20)}>
      {children}
    </KeyboardAvoidingView>
  );
};

export default KeyboardAvoidView;
