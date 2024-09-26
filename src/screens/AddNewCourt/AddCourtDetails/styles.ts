import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    paddingHorizontal: Spacing.medium4,
    paddingBottom: Spacing.xxxxLarge3
  },
  locView: {
    backgroundColor: Color.greyDark,
    padding: Spacing.medium2,
    borderRadius: BorderRadius.medium4,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center
  },
  locText: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    flex: Spacing.xSmall1,
    marginHorizontal: Spacing.medium1,
  },
  courtName: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    marginVertical: Spacing.small4
  },
  imageView: {
    alignItems: Alignment.flex_start,
  },
  courtAmenitiesView: {
    marginTop: Spacing.large3,
  },
  scrollStyle: {
    flex: Spacing.xSmall1,
    marginTop: Spacing.large2,
  },
  tabContainer: {
    height: Dimension.medium4, 
    marginVertical: Spacing.large3
  }
});
