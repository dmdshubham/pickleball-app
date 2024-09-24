import {
    Alignment,
    BorderRadius,
    Color,
    FlexDirection,
    Spacing,
  } from '@constants/common';
  import { StyleSheet } from 'react-native';
  
  export const styles = StyleSheet.create({
    container: {
      backgroundColor: Color.greyDark,
      paddingHorizontal: Spacing.large2,
      paddingVertical: Spacing.medium4,
      flexDirection: FlexDirection.row,
      borderRadius: BorderRadius.medium4,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center
      
    },
    groupContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center
    },
    groupName: {
      marginLeft: Spacing.medium4,
    }
  });
  