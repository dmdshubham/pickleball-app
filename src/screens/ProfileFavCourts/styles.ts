import {
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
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
  opensText: {
    marginTop: Spacing.medium2,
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
    marginLeft: Spacing.large3,
    marginBottom: Spacing.large2,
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
  smallAnimatedHeading: {
    fontSize: FontSizes.fontMedium5,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  mapStyles: {
    height: windowHeight,
  },
});
