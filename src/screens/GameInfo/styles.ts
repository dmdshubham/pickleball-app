import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FontSizes,
  FlexDirection,
  Alignment,
  Dimension,
  Position,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
    backgroundColor: Color.greyDark,
  },
  gameDetailView: {
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium4
  },
  addPlayerView: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginTop: Spacing.xLarge3,
    marginBottom: Spacing.medium4,
  },
  plusIconView: {
    height: Dimension.xSmall3,
    width: Dimension.xSmall3,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.medium4,
    justifyContent: Alignment.center,
    alignItems: Alignment.center
  },
  flexRow: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small4, 
  },
  playerCount: {
    marginLeft: Spacing.small4,
    fontSize: FontSizes.fontMedium1,
  },
  playerList: {
    gap: Spacing.medium4,
    marginBottom: Spacing.medium4,
  },
  buttonContainer: {
    position: Position.absolute,
    bottom: Spacing.large4,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignSelf: Alignment.center,
  },
});
