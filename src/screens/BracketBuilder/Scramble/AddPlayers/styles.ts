import { StyleSheet } from 'react-native';
import { Color, Spacing } from '@constants/common';
import { rh, rw } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  safeAreaContainer: {
    backgroundColor: Color.black,
  },
  container: {
    flex: Spacing.xSmall1,
    paddingHorizontal: rw(Spacing.large3),
    marginTop: rh(Spacing.small2),
  },
  setLoc: {
    marginBottom: Spacing.small4,
  },
  setDesc: {
    marginVertical: Spacing.medium2,
  },
  footerBg: {
    height: Spacing.xxxxLarge3,
  },
  footerStyle: {
    backgroundColor: Color.transparent,
  },
});
