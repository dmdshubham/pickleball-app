/* eslint-disable indent */
import {
    Alignment,
    BorderRadius,
    BorderWidth,
    Color,
    CountInt,
    Dimension,
    Flex,
    FlexDirection,
    Percentages,
    Position,
    ResizeMode,
    Spacing
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    mainContainer: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: Color.jetBlack,
    },
    
    subContainer: {
      marginHorizontal: Spacing.medium4,
      marginTop: Spacing.large3,
    },

    mainView: {
      marginHorizontal: Spacing.medium4,
    },
    cardContainer: {
      flexDirection: FlexDirection.row,
    },
    statusContainer:{
      height: Spacing.large2,
      width: Spacing.large2,
      backgroundColor: Color.arcticLime,
      borderRadius: BorderRadius.large1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    
    circle: {
      width: Dimension.medium3,
      height: Dimension.medium3,
      borderRadius: BorderRadius.large4,
      borderWidth: BorderWidth.extraSmall1,
      backgroundColor: Color.lightGrey,
      alignItems: Alignment.center,
    },
    ratingContainer: {
      position: Position.absolute,
      bottom: CountInt.count5,
      right: -CountInt.count5,
    },
    imageUser: {
      width: Percentages.hundred,
      height: Percentages.hundred,
      resizeMode: ResizeMode.cover,
      borderRadius: BorderRadius.large50,
    },
    rightContainer: {
      flex: Flex.flex1
    },
    topContainer: {
      flexDirection: FlexDirection.row,
      paddingLeft: Spacing.medium2,
      flex: Flex.flex1,
      alignItems: Alignment.center,
    },
    bottomContainer: {
      paddingLeft: Spacing.medium2,
      flex: Flex.flex1,
    },
    nameContainer: {
      flex: Flex.flex1
    },
    marginTop2: {
      marginTop: Spacing.small1
    },
    marginTop4: {
      marginTop: Spacing.small2
    },
  });
