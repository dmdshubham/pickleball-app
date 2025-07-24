import {
  Alignment,
  FlexDirection,
  FontSizes,
  Position,
  Spacing,
  windowHeight
} from '@constants/common';
import { LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingVertical: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
      gap: Spacing.small4,
    },
    btnContainer: {
      marginTop: Spacing.large3,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    inviteName: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    name: {
      marginTop: Spacing.xxSmall,
      marginLeft: Spacing.small4,
    },
    listContainer: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xLarge1,
      maxHeight: windowHeight * Spacing.spacingPoint4,
    },
    subContainer: {
      paddingHorizontal: Spacing.medium2,
      paddingVertical: Spacing.medium1,
    },
    buttonTitle: {
      fontSize: FontSizes.fontMedium1,
    },
    BottomAd: {
      position: Position.absolute,
      bottom: Spacing.xxLarge1,
      marginHorizontal: Spacing.medium4,
    },
  });
