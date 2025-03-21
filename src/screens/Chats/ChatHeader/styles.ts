import {
  Alignment,
  Dimension,
  FlexDirection,
  FontSizes,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const chatHeaderStyle = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginBottom: Dimension.xxxSmall2,
  },
  friendsButton: {
    justifyContent: Alignment.space_between,
    paddingHorizontal: Spacing.large2,
    marginRight: Spacing.medium2,
  },
  friendsTitle: {
    fontSize: FontSizes.fontMedium1,
    marginLeft: Spacing.medium2,
  },
  buttonsRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  header:{
    flexDirection:FlexDirection.row, 
    justifyContent:Alignment.space_around, 
    alignItems:Alignment.center
  },
  marginLeft12: {marginLeft: Spacing.medium2}
});
