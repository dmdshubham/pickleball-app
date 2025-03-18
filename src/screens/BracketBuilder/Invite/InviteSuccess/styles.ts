import {
  Alignment,
  Color,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
  windowHeight,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: Percentages.percent85,
    backgroundColor: Color.black,
    position: Position.absolute,
    alignSelf: Alignment.center,
    bottom: isiOS ? Spacing.large4 : Spacing.spacing100,
    paddingVertical: Spacing.large3,
    paddingHorizontal: Spacing.medium4,
    borderRadius: Spacing.medium4,
  },
  btnContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  inviteName: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  name: {
    marginTop: Spacing.xxSmall,
    marginLeft: Spacing.small4,
  },
  listContainer: {
    marginTop: Spacing.medium4,
    marginBottom: Spacing.xLarge1,
    maxHeight: windowHeight * Spacing.spacingPoint4,
  },
});
