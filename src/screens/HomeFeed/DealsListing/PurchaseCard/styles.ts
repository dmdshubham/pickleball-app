import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  windowWidth,
  Alignment,
  Height,
  ResizeMode,
  Fonts,
  FontSizes,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    purchaseCardMainView: {
      borderRadius: BorderRadius.medium4,
      marginHorizontal: Spacing.large3,
      backgroundColor: theme.colors.background,
      overflow: Overflow.HIDDEN,
    },
    purchaseCardImgView: {
      backgroundColor: Color.white,
      width: windowWidth - Spacing.xxxLarge3,
      alignItems: Alignment.center,
    },
    dealImg: {
      width: windowWidth - Spacing.xxxLarge3,
      height: Height.height314,
      resizeMode: ResizeMode.contain,
    },
    purchaseCardTextView: {
      backgroundColor: theme.colors.background,
      flex: Spacing.xSmall1,
      borderBottomLeftRadius: BorderRadius.medium4,
      borderBottomRightRadius: BorderRadius.medium4,
      padding: Spacing.medium2,
      borderTopColor: theme.colors.deviderLine,
      borderTopWidth: Spacing.xSmall1,
    },
    discountView: {
      backgroundColor: Color.iris,
      borderRadius: BorderRadius.large2,
      paddingHorizontal: Spacing.medium2,
      paddingVertical: Spacing.small2,
      alignSelf: Alignment.flex_start,
      marginTop: Spacing.medium2,
    },
    discountText: {
      color: Color.white,
    },
    purchaseItemName: {
      marginTop: Spacing.medium2,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.chineseText,
    },
    purchaseItemTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.chineseText,
    },
  });
