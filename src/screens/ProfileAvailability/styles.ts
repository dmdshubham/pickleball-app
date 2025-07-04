import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
  windowWidth,
} from '../../constants/common';
import { isiOS } from '@constants/platform';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Spacing.xSmall1,
      backgroundColor: theme.colors.buttonText,
    },
    absoluteModalContainer: {
      height: Percentages.hundred,
      width: Percentages.hundred,
      justifyContent: Alignment.center,
      position: Position.absolute,
      zIndex: Spacing.xSmall1,
    },
    bottomSpace: {
      height: Dimension.xxxLarge1,
      backgroundColor: theme.colors.background,
      position: Position.absolute,
      width: Percentages.hundred,
      bottom: Spacing.xxSmall,
    },
    crossIconStyle: {
      paddingRight: Spacing.medium4,
      paddingBottom: Spacing.medium4,
      alignItems: Alignment.flex_end,
    },
    dayTxt: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.textActive,
      lineHeight: Height.height24,
    },
    addTimeTxt: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.textActive,
      lineHeight: Height.height20,
    },
    selectTimeHeading: {
      marginTop: Spacing.large3,
      marginLeft: Spacing.large3,
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontLarge2,
      color: theme.colors.textActive,
      lineHeight: Height.height32,
    },
    selectTimeSubHeading: {
      marginLeft: Spacing.large3,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.textActive,
      lineHeight: Height.height24,
      marginBottom: Spacing.large3,
    },
    cardStyle: {
      marginHorizontal: Spacing.large3,
      paddingVertical: Spacing.medium2,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.background,
      borderWidth: BorderWidth.small1,
      borderColor: Color.raisinCharcoal,
    },
    cardView: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    divider: {
      height: Height.height1,
      backgroundColor: Color.dimGray,
      width: Percentages.hundred,
      marginTop: Spacing.medium2,
    },
    viewStyle: { width: Percentages.percent40, marginTop: Spacing.medium2 },
    trashStyle: { alignSelf: Alignment.center, top: Spacing.spacing15 },
  });
