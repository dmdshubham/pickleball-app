import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  FontSizes,
  Percentages,
  Spacing,
  windowHeight,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.black,
  },
  topViewContainer: {
    paddingHorizontal: Spacing.large3,
  },
  flatListContainer: {
    marginTop: Spacing.medium1,
    flex: Dimension.xxxxSmall2,
  },
  viewPadding: {
    paddingHorizontal: Spacing.large3,
    paddingBottom: Dimension.xxSmall1,
  },
  footerContainer: {
    backgroundColor: Color.black,
    padding: Spacing.xLarge2,
    height: Dimension.xxxxLarge2,
  },
  cardTextItem: {
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between',
  },
  openUntilContainer:{
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  opensText: {
    marginTop: Spacing.medium2,
    paddingBottom: Dimension.xxxSmall2,
    paddingRight :Dimension.xxxSmall2,
  },
  courtNameText: {
    width: Percentages.percent80,
  },
  mapView: {
    flex: Dimension.xxxxSmall2,
  },
  textBottomSpace: {
    marginBottom: Spacing.large3,
  },
  animatedView: {
    marginHorizontal: Spacing.large3,
  },
  animatedHeading: {
    fontSize: FontSizes.fontLarge6,
    color: Color.white,
  },
  animatedSubHeading: {
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginVertical: Spacing.medium1,
  },
  favItemBorder: {
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small1,
  },
  defaultBorder: {
    borderColor: Color.greyDark,
    borderWidth: BorderWidth.small1,
  },
  mapStyles: {
    height: Percentages.hundred,
  },
});
