import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FlexDirection,
  Alignment,
  Position,
} from '@constants/common';

export const styles = StyleSheet.create({
  acceptButtonContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginTop:Spacing.medium4,
    position: Position.absolute,
    bottom: Spacing.large4,
    alignSelf: Alignment.center,
    backgroundColor: Color.chineseBlack,
    paddingTop: Spacing.small4,
  },
});
