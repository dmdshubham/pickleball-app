import { Alignment, Color } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.transparentLightBlack,
  },
});
