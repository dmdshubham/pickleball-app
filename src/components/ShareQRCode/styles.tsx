import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Color,
  FontWeight,
  Percentages,
  Spacing,
} from '@constants/common';
import { rw } from '@utils/commonUtils';

export const shareQRStyles = StyleSheet.create({
  container: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  qrCodeContainer: {
    borderRadius: BorderRadius.medium4,
    backgroundColor: Color.black,
    padding: rw(Spacing.large3),
    width: Percentages.percent95,
    marginTop: Spacing.xxLarge4,
  },
  shareTitleStyle: {
    marginBottom: rw(Spacing.small4),
  },
  qrCodeImageContainer: {
    marginVertical: rw(Spacing.xxLarge1),
    alignSelf: Alignment.center,
    backgroundColor: Color.white,
    padding: rw(Spacing.small3),
  },
  closeButton: {
    alignSelf: Alignment.flex_end,
    padding: rw(Spacing.small2),
  },
});
