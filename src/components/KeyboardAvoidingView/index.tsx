import { CountInt } from '@constants/common';
import { isiOS } from '@constants/platform';
import React from 'react';
import { KeyboardAvoidingView } from 'react-native';

interface KeyboardAvoidProps {
  children?: React.ReactNode;
  keyboardVerticalOffset100?: Number;
  styles?: Object;
  iosSpacing?: number;
}

const KeyboardAvoidView = ({
  children,
  keyboardVerticalOffset100,
  styles,
  iosSpacing,
}: KeyboardAvoidProps) => {
  return (
    <KeyboardAvoidingView
      style={styles}
      behavior={isiOS ? 'padding' : 'padding'}
      keyboardVerticalOffset={
        isiOS
          ? (iosSpacing ?? CountInt.count0)
          : (keyboardVerticalOffset100 ?? CountInt.count20)
      }>
      {children}
    </KeyboardAvoidingView>
  );
};

export default KeyboardAvoidView;
