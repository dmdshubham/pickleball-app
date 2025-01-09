import {
    Alignment,
    Color,
    Dimension,
    FlexDirection,
    Height,
    Percentages,
    Position,
    Spacing,
  } from '@constants/common';
  import { StyleSheet } from 'react-native';
  
  export const styles = StyleSheet.create({
    safeView: {
      backgroundColor: Color.chineseBlack,
      flex: Dimension.xxxxSmall2, 
    },
    container: {
      backgroundColor: Color.chineseBlack,
      paddingHorizontal: Spacing.large3,
      flex: Dimension.xxxxSmall2,
    },
    tabContainer: {
      alignItems: Alignment.center,
      marginBottom: Spacing.large3
    },
    inviteHeader: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.small4,
    },
    friendsContainer: {
      flex: Dimension.xxxxSmall2
    },
    searchHeader: {
      marginTop: Spacing.large3,
      marginBottom: Spacing.small4,
    },
    playerList: {
      gap: Spacing.medium4,
      marginBottom: Spacing.medium4,
    },
    listTitle: {
      marginVertical: Spacing.medium4
    },
    buttonContainer: {
      position: Position.absolute,
      bottom: Spacing.xxSmall,
      paddingBottom: Spacing.small4,
      paddingTop: Spacing.small4,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      backgroundColor: Color.chineseBlack,
      width: Percentages.hundred,
      alignSelf: Alignment.center,
    },
    footerView: {
      height: Height.height50
    },
  });
  