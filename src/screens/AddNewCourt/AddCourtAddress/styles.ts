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
import { LightTheme } from '@styles/theme/light';
import { DarkTheme } from '@styles/theme/dark';
import { getDropdownHeight } from '@apis/Utils/utils';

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

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) => StyleSheet.create({
  textInputContainer: {
    borderWidth:Height.height1,
    borderColor: theme.colors.borderLine,
    borderRadius:Spacing.medium2,
    paddingLeft:Spacing.medium1,
    backgroundColor: Color.transparent,
    height: Dimension.medium3,
    alignItems: Alignment.center,
    paddingRight: Spacing.small4,
    color: theme.colors.text,
  },
  textInput: {
    flex: Dimension.xxxxSmall2,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    paddingLeft: Spacing.xxSmall,
    marginBottom:Spacing.xxSmall,
    backgroundColor: Color.transparent,
    color: theme.colors.text,
    allowFontScaling: false,
  },
  listView: {
    backgroundColor: theme.colors.background,
    borderRadius: BorderRadius.medium1,
    marginTop: Spacing.medium1,
    paddingHorizontal: Spacing.medium1,
    borderWidth: BorderWidth.small1,
    borderColor: theme.colors.border,
    color: theme.colors.text,
    overflow: 'hidden',
    maxHeight: getDropdownHeight(),
  },
  description: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.sfProRegular,
    color: theme.colors.text,
  },
  row: {
    backgroundColor: theme.colors.background,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: theme.colors.border,
    color: theme.colors.text,
  },
  poweredContainer: {
    display: 'none',
  },
});
