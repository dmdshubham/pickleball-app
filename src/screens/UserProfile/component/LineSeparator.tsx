import React from 'react';
import { View, Text } from 'react-native';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

interface SeparatorProps {
  label?: string;
}

const LineSeparator = ({ label }: SeparatorProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.LineContainer}>
      <View style={styles.LineView} />
      <Text style={styles.LineText}>{label}</Text>
      <View style={styles.LineView} />
    </View>
  );
};

export default LineSeparator;
