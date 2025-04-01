import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Position,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Dimension.xxxxSmall2,
  },
  searchBoxContainer: {
    position: Position.relative,
    zIndex: 10,
  },
  searchBox: {
    marginHorizontal: Spacing.medium4,
    marginVertical: Spacing.large1,
  },
  input: {
    flex: Dimension.xxxxSmall2,
    paddingVertical: Spacing.small4,
    fontSize: FontSizes.fontLarge2,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
  },
  suggestionsContainer: {
    position: Position.absolute,
    left: Dimension.xxxxSmall1,
    right: Dimension.xxxxSmall1,
    borderRadius: BorderRadius.medium2,
    zIndex: 1,
    marginHorizontal: Spacing.medium3,
    marginTop: Spacing.large2,
  },
  suggestionItem: {
    padding: Spacing.medium2,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.dimGray,
    color: Color.white,
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
  separator: {
    height: Dimension.xxxxSmall2,
    backgroundColor: Color.dimGray,
  },
  mapContainer: {
    marginTop: Dimension.xxxLarge2,
    flex: Dimension.xxxxSmall2,
  },
});

export const autosuggestStyle = StyleSheet.create({
  textInputContainer: {
    borderWidth:Height.height1,
    borderColor: Color.shadowGray,
    borderRadius:Spacing.medium2,
    paddingLeft:Spacing.medium1,
    backgroundColor: Color.transparent,
    height: Dimension.medium3,
    alignItems: Alignment.center,
    paddingRight: Spacing.small4
  },
  textInput: {
    flex: Dimension.xxxxSmall2,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    paddingLeft: Spacing.xxSmall,
    marginBottom:Spacing.xxSmall,
    backgroundColor: Color.transparent,
    color: Color.white,
  },
  listView: {
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium1,
    marginTop: Spacing.medium1,
    paddingHorizontal: Spacing.medium1,
  },
  description: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.sfProRegular,
  },
  row: {
    backgroundColor: Color.greyDark,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.greyDark,
  },
  poweredContainer: {
    display: 'none',
  },
});
