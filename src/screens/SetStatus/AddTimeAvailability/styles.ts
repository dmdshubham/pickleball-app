import { StyleSheet } from 'react-native';
import {
    Alignment,
  Color,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  centeredView: {
    opacity: 0.95,
    flex: Spacing.xSmall1,
    justifyContent: Alignment.center,
    backgroundColor: 'rgba(103, 101, 109, 0.7)',
    paddingTop: Spacing.xxxLarge4
  },
  modalView: {
    borderRadius: Spacing.large2,
    flex: Spacing.xSmall1,
    borderColor: Color.black,
    borderWidth: Spacing.medium1
  },
});
