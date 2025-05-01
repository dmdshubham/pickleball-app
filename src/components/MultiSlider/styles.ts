import {
    Alignment,
    BorderRadius,
    Color,
    Dimension,
    FlexDirection,
    Fonts,
    FontSizes,
    FontWeight,
    Height,
    Position,
    Spacing,
  } from '@constants/common';
  import { DarkTheme, LightTheme } from '@styles/theme/theme';
  import { StyleSheet } from 'react-native';
  
  export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
    StyleSheet.create({
      container: {
        height: Height.height30,
        justifyContent: Alignment.center,
        alignItems: Alignment.center,
      },
      valueContainer: {
        flexDirection: FlexDirection.row,
        justifyContent: Alignment.space_between,
        marginVertical: Spacing.medium2,
      },
      sectionBlockTitleText: {
        color: Color.white,
        fontSize: FontSizes.fontMedium1,
        fontFamily: Fonts.workSansMedium,
        lineHeight: Spacing.large3,
        marginTop: Spacing.large3
      },
      sectionBlockValueText: {
        color: Color.white,
        fontSize: FontSizes.fontMedium1,
        fontFamily: Fonts.interRegular,
        lineHeight: Spacing.large3,
      },
      activeTrack: {
        height: Dimension.xxxSmall2,
        backgroundColor: theme.colors.linkColor,
        borderRadius: BorderRadius.large4,
      },
      inActiveTrack: {
        height: Dimension.xxxSmall2,
        backgroundColor: Color.greyDark,
        position: Position.relative,
        borderRadius: BorderRadius.large4,
      },
      thumb: {
        width: Dimension.xxSmall4,
        height: Dimension.xxSmall4,
        borderRadius: BorderRadius.large2,
        backgroundColor: theme.colors.linkColor,
        top: Spacing.small5,
      },
    });
  