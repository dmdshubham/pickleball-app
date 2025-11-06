import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  FlexDirection,
  Alignment,
  Percentages,
  Fonts,
  FontSizes,
  Flex,
  Height,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { isiOS } from '@constants/platform';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: Dimension.xxxxSmall2,
    },
    dropdownContainer:{
      height: isiOS ? Height.height150 : Height.height160
    },
    listView: {
      height: Percentages.hundred,
    },
    hrFlex: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginBottom: Spacing.small4,
    },
    flatlistStyle: {
      gap: Spacing.medium4,
    },
    marginLeft: { marginLeft: Spacing.medium2 },
    rnTextStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontLarge2,
    },
    accessLocationContainer: {
      flex: Dimension.xxxxSmall2,
      justifyContent: Alignment.flex_end,
      marginBottom: Spacing.xxLarge3,
    },
    marginTop24: {
      marginTop: Spacing.large3,
      marginBottom: Spacing.xxLarge3,
    },
    mapView: {
      flex: Dimension.xxxxSmall2,
      flexGrow: Dimension.xxxxSmall2,
    },
    alignSelfStart: { alignSelf: Alignment.flex_start },
    marginLeft16: { marginLeft: Spacing.medium4 },
    alignLinks:{
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      paddingHorizontal: Spacing.medium4,
    },
    btnTitleStyle: { alignSelf: Alignment.center },
    btnContainer: {
      alignSelf: Alignment.center,
      width: Percentages.hundred,
      marginTop: Spacing.large3,
      backgroundColor: theme.colors.background,
      borderWidth: Height.height1,
      borderColor: theme.colors.primary,
    },
  });
