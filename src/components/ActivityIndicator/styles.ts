import { Alignment } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});
