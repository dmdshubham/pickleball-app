import {
    Alignment,
    BorderRadius,
    Color,
    Dimension,
    FlexDirection,
    Height,
    PaddleSize,
    Spacing,
  } from '@constants/common';
  import { StyleSheet } from 'react-native';
  
  export const styles = StyleSheet.create({
    subContainer: {
      marginHorizontal: Spacing.large3,
      paddingTop: Spacing.medium4,
    },
    listContainer: {
      gap: Spacing.medium2,
    },
    paddleContainer: {
      backgroundColor: Color.greyDark,
      marginTop: Spacing.large3,
      borderRadius: BorderRadius.medium4,
      justifyContent: Alignment.center
    },
    columnView: {
      justifyContent: Alignment.space_between,
    },
    paddleIcon: {
      height: PaddleSize,
      width: PaddleSize,
    },
    locationView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      marginVertical: Spacing.medium2,
    },
    address: {
      marginLeft: Spacing.small2,
      maxWidth: Dimension.xxxxLarge2,
    },
    bottomView: {
      height: Height.height80
    }
  });
  