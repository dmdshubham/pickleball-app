import { StyleSheet } from 'react-native';
import { BorderWidth, Color, Spacing } from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.large2,
    borderWidth: BorderWidth.small1,
    padding: Spacing.medium2,
    borderRadius: Spacing.medium2,
    borderColor: Color.textLight,
  },
});
