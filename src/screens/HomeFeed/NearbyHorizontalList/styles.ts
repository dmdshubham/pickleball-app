import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  Thickness,
  FlexDirection,
  Alignment,
  windowWidth,
  Height,
} from '@constants/common';

export const styles = StyleSheet.create({
  listMainView: {
    width: windowWidth * 0.8,
    borderWidth: Thickness.small1,
    borderColor: Color.arcticLime,
    borderRadius: BorderRadius.small4,
    flexDirection: FlexDirection.row,
  },
  listImgView: {
    backgroundColor: Color.black,
    width: windowWidth * 0.3,
    borderTopLeftRadius: BorderRadius.small4,
    borderBottomLeftRadius: BorderRadius.small4,
  },
  tournamentLogo: {
    height: Height.height120,
  },
  listTextView: {
    backgroundColor: Color.greyDark,
    flex: Spacing.xSmall1,
    borderTopRightRadius: BorderRadius.small4,
    borderBottomRightRadius: BorderRadius.small4,
    padding: Spacing.large2,
  },
  listContainer: {
    marginTop: Spacing.medium1,
    marginBottom:Spacing.xxxLarge4
  },
  locationView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  flatlistStyle: {
    gap: Spacing.medium1,
  },
  address: {
    marginVertical: Spacing.medium1,
    marginLeft: Spacing.small3,
  },
  title: {
    marginTop: Spacing.small3,
  },
});
