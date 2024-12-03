import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FontSizes,
  Alignment,
  Fonts,
  Height,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flex: Spacing.xSmall1,
  },
  semiContainer: {
    paddingHorizontal: Spacing.large2,
    flex: Spacing.xSmall1,
  },
  skipButton: {
    height: Spacing.large3,
    width: Spacing.xxxxLarge1,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    alignSelf: Alignment.flex_end,
    marginTop: Spacing.small3,
  },
  titleText: {
    color: Color.white,
    fontSize: FontSizes.fontLarge2,
    fontFamily: Fonts.workSansMedium,
    textAlign: Alignment.center,
    alignSelf: Alignment.center,
    width: Height.height300,
    lineHeight: Spacing.xxLarge3,
    marginTop: Spacing.xxLarge3,
  },
  semiTitleText: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.sfProRegular,
    textAlign: Alignment.center,
    alignSelf: Alignment.center,
    lineHeight: Spacing.large3,
    marginVertical: Spacing.medium4,
    paddingHorizontal: Spacing.xLarge2,
  },
  columnWrapper: {
    justifyContent: Alignment.space_between,
    marginBottom: Spacing.medium1,
  },
  contactsGrid: {
    marginTop: Spacing.xxxLarge4,
    paddingBottom: Spacing.xxxLarge4,
  },
  buttonContainer: {
    marginBottom: Spacing.large2,
  },
});
