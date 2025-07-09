import { Alignment, BorderRadius, Color, Dimension, FlexDirection, FontSizes, Height, Percentages, Spacing } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

const HeightWidth = {
  height: 150,
  width:235,
  editIcon: 40
};

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    centeredView: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.background,
    },
    modalView: {
      width: Percentages.hundred,
      backgroundColor: theme.colors.background,
      borderTopStartRadius: Spacing.large3,
      borderTopEndRadius: Spacing.large3,
      padding: Spacing.large3,
      shadowColor: Color.black,
      shadowOffset: {
        width: 0,
        height: Height.height2,
      },
      shadowOpacity: 0.25,
      shadowRadius: Spacing.small2,
      elevation: Height.height5,
      alignItems: Alignment.center
    },
    uploadImages: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginBottom: Spacing.large3
    },
    imageStyle: {
      height: HeightWidth.height,
      width: HeightWidth.width,
      borderRadius:BorderRadius.medium4,
      marginBottom: Spacing.xxxxLarge2
    },
    headingTxt: { 
      color:theme.colors.text,
      fontSize:FontSizes.fontMedium5, 
      textAlign: Alignment.center 
    },
  });
