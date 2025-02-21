import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
  windowHeight,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    mainContainer: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    courtContainer: {
      paddingHorizontal: Spacing.medium4,
      marginTop: Spacing.medium4,
      marginBottom: Spacing.large3,
    },
    image: {
      height: windowHeight * 0.3,
      justifyContent: Alignment.flex_start,
    },
    favoriteIcon: {
      position: Position.absolute,
      top: Spacing.medium1,
      right: Spacing.medium1,
    },
    titleContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    title: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontLarge6,
    },
    editIcon: {
      marginLeft: Spacing.medium1,
    },
    courtInfo: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    courtsCount: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
    },
    aboutCourt: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium5,
    },
    h3: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
      marginTop: Spacing.large3,
    },
    bottomSpace: {
      height: Dimension.xxxLarge1,
      backgroundColor: theme.colors.background,
    },
    pencilIcon: {
      marginBottom: Spacing.large2,
    },
    map: {
      height: 200,
      marginTop: Spacing.large3,
    },
    courtItemContainer: {
      marginTop: Spacing.small4,
      marginBottom: Spacing.small4,
    },
    showAvilibilitiesContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    marginTop32: {
      marginTop: Spacing.xLarge3,
    },
    marginBottom8: {
      marginBottom: Spacing.small4,
    },
    marginLeft8: {
      marginLeft: 8,
    },
    contactTitle: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
    },
    mapTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium5,
      marginTop: Spacing.medium1,
    },
    openTimeContainer: {
      marginBottom: Spacing.small4,
      marginRight: 10,
    },
    distanceContainer: {
      flexDirection: FlexDirection.row,
    },
    distanceTimeRow: {
      flexDirection: FlexDirection.row,
      marginVertical: Spacing.medium1,
    },
  });
