import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Spacing } from '../../constants/common';

interface TextWrapperProps {
  children?: React.ReactNode,
  style?: object
}

const TextWrapper = ({ children, style } : TextWrapperProps) => {
  return (
    <View style={[styles.textStyle, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    marginBottom: Spacing.large3,
    marginTop: Spacing.small4,
  },
});

export default TextWrapper;
