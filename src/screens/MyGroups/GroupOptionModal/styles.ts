import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Position,
  Spacing,
  windowWidth,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    bottomsheetView: {
      marginVertical: Spacing.large1,
      backgroundColor: theme.colors.cardBackground,
      borderRadius: BorderRadius.small4,
      overflow: Overflow.HIDDEN,
      width: windowWidth / CountInt.count2,
      position: Position.absolute,
      top: Height.height100,
      right: Height.height16,
    },
    editSubText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      flex: Flex.flex1,
    },
    editPhotoView: {
      paddingVertical: Spacing.medium2,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
    },
    separatorView: {
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: Color.lightGray,
    },
    sheetStyle: {
      backgroundColor: Color.transparent,
      ...StyleSheet.absoluteFillObject,
    },
  });
