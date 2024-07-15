import { StyleSheet } from 'react-native';
import { Alignment, Color, FlexDirection, 
    Percentages, Position, Spacing } from '../../../../../constants/common';

export const styles = StyleSheet.create({
    container: {
      flexGrow: Spacing.xSmall1,
      padding: Spacing.large3,
      backgroundColor: Color.black,
    },
    footer: {
      marginTop: Spacing.large3,
      alignItems: Alignment.center
    },
    spaceStyle: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xxSmall
    },
    btnLogin: {
      position: Position.absolute,
      bottom: Spacing.large4,
      flexDirection: FlexDirection.row,
      justifyContent: 'space-between',
      alignSelf: Alignment.center
    },
    spacing16: {
      marginRight: Spacing.medium4
    },
    spacingBtns: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xxSmall
    },
    width90: {
      width: Percentages.percent90,
    },
  });
