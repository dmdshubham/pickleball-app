import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { verticalScale } from '@utils/commonUtils';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Spacing.xSmall1,
      backgroundColor: theme.colors.background,
    },
    headerStyle: {
      alignItems: Alignment.center,
      borderBottomWidth: Spacing.xSmall1,
      borderBottomColor: theme.colors.deviderLine,
      paddingVertical: Spacing.medium4,
      paddingHorizontal: Spacing.small4,
    },
    scrollViewStyle: {
      backgroundColor: theme.colors.homeBackground,
    },
    homeContainer: {
      backgroundColor: theme.colors.homeBackground,
    },
    bottomView: {
      height: verticalScale(Height.height180)
    },
    stepCountView: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      paddingRight: Spacing.medium4,
    },
    innerStepView: {
      flexDirection: FlexDirection.row,
      marginTop: Spacing.small4,
    },
    textStep: {
      marginLeft: Spacing.small2,
      marginRight: Spacing.medium1,
      color: Color.arcticLime,
    },
    progressView: { width: Percentages.percent80 },
    rightArrow: {
      height: Spacing.xxLarge1,
      width: Spacing.xxLarge1,
      borderRadius: Spacing.large1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.linkColor,
    },
    cardView: {
      paddingHorizontal: Spacing.medium4,
      marginHorizontal: Spacing.medium1,
      marginTop: Spacing.large3,
    },
    padding24: {
      padding: Spacing.large3,
      marginBottom: Spacing.spacing88,
    },
    subView: {
      flexGrow: Spacing.xSmall1,
      padding: Spacing.large3,
      backgroundColor: Color.jetBlack,
    },
    saveStyle: {
      position: Position.absolute,
      bottom: Dimension.xxSmall3,
      width: Percentages.percent88,
      alignSelf: Alignment.center,
      backgroundColor: Color.black,
    },
  });
