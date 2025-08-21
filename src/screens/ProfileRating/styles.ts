import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '../../constants/common';
import { Overflow } from '@enums/ENUM';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexGrow: Spacing.xSmall1,
      backgroundColor: theme.colors.background,
    },
    rateYourSelfHeader: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium5,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
    },
    marginVertical12: {
      marginVertical: Spacing.medium2,
      width: Percentages.percent70,
    },
    ratingsView: {
      flexBasis: Percentages.percent20,
      fontSize: FontSizes.fontLarge2,
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.text,
      lineHeight: Spacing.xLarge3,
      borderBottomWidth: Spacing.xSmall1,
      borderColor: theme.colors.dimGray,
      textAlign: Alignment.center,
      paddingBottom: Spacing.small2,
    },
    marginBottom8: {
      marginBottom: Spacing.small4,
    },
    marginBottom12: {
      marginBottom: Spacing.medium2,
    },
    marginTop6: {
      marginTop: Spacing.small3,
      width: Percentages.percent95,
    },
    flexStyle: {
      flexDirection: FlexDirection.row,
    },
    scrollViewContent: {
      flex: Spacing.xSmall1,
      padding: Spacing.large3,
    },
    scrollViewInnerContent: {
      bottom: Spacing.xxLarge3,
      marginTop: Spacing.large3,
    },
    bottomSpace: {
      bottom: Spacing.xxSmall,
      width: Percentages.hundred,
      backgroundColor: theme.colors.background,
    },
    duprView: {
      padding: Spacing.medium4,
      backgroundColor: theme.colors.dimGray,
      borderRadius: Spacing.medium4,
      flexDirection: FlexDirection.row,
      marginBottom: Spacing.xLarge3,
      marginTop: Spacing.large3,
    },
    duprSubView: {
      marginLeft: Spacing.large4,
      flex: 1,
    },
    noRatingTxt: {
      color: theme.colors.subHeading,
      marginBottom: Spacing.small4,
    },
    padding24: {
      paddingHorizontal: Spacing.large3,
    },
    duprWebviewContainer: {
      flex: Dimension.xxxxSmall2,
      margin: Spacing.large1,
      borderRadius: BorderRadius.medium4,
      overflow: Overflow.HIDDEN,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
    },
    headerRightText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.primary,
    },
    headerContainer: {
      backgroundColor: theme.colors.background,
    },
  });
