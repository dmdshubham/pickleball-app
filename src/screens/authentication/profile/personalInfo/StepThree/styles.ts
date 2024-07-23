import { StyleSheet } from 'react-native';
import { Alignment, Color, Dimension, FlexDirection, Fonts, FontSizes, Position, Spacing } from '../../../../../constants/common';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    backgroundColor: Color.black,
  },
  btnLogin: {
    position: Position.absolute,
    bottom: Spacing.large4,
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between',
    alignSelf: Alignment.center
  },
  spacing16: {
    marginRight: Spacing.medium4
  },
  ageNote: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    lineHeight: Spacing.large3,
  },
  ageContainer: {
    marginTop: Spacing.medium4,
    backgroundColor: Color.greyDark,
    padding: Spacing.medium4,
    borderRadius: Spacing.medium4,
    width: Dimension.xxxxLarge2,
    alignItems: Alignment.center
  }
});
