import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStylesLocal = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    centeredView: {
      flex: Dimension.xxxxSmall2,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
    },
    modalView: {
      width: Percentages.hundred,
      borderTopStartRadius: Spacing.large3,
      borderTopEndRadius: Spacing.large3,
      paddingVertical: Spacing.large4,
      shadowColor: Color.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    btnLogin: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginVertical: Spacing.medium3,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
    uploadImages: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    width70: {
      width: Percentages.percent70,
    },
    paddingLeft50: {
      paddingLeft: Spacing.xxxLarge4,
    },
    heading:{
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium5,
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.semiBold,
      marginBottom:Spacing.large3
    }
  });
