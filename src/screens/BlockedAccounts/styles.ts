import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
  windowWidth,
} from '@constants/common';
import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
    backgroundColor: theme.colors.background,
    flex: Flex.flex1,
  },
  innerContainer: {
    backgroundColor: theme.colors.background,
    flex: Flex.flex1,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: theme.colors.text,
  },
  headerContainer: {
    backgroundColor: theme.colors.background,
  },
  headerRightView: {
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    height: Height.height32,
    width: Height.height32,
    borderRadius: BorderRadius.medium4,
    backgroundColor:theme.colors.primary,
  },
  userprofileView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  contentContainer: {
    flex: Flex.flex1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },

  profileImageView: {
    height: Spacing.xxxLarge3,
    width: Spacing.xxxLarge3,
    borderRadius: BorderRadius.large4,
    borderWidth: BorderWidth.borderWidth2,
    borderColor: Color.white,
  },
  detailContainer: {
    marginLeft: Spacing.medium4,
    flex: Flex.flex1,
  },
  noUserFound: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    alignSelf: Alignment.center,
    marginBottom: Spacing.medium3,
    marginTop: Spacing.medium1,
  },
  noTopSpace: {
    marginTop: Spacing.xxSmall,
  },
  headerDesc: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    color: theme.colors.text,
    lineHeight: Height.height20,
    flex: Flex.flex1,
  },
  marginBottom: {
    marginBottom: Spacing.medium3,
  },
  followButton: {
    borderWidth: BorderWidth.small1,
    borderColor: theme.colors.primary,
    borderRadius: BorderRadius.large2,
    alignItems: Alignment.flex_end,
    justifyContent: Alignment.center,
    paddingHorizontal: Spacing.large3,
    paddingVertical: Spacing.small3,
  },
  buttonText: {
    fontFamily: Fonts.workSansMedium,
    color: theme.colors.text,
    fontSize: FontSizes.fontMedium1,
  },
  listContainer: {
    marginTop: Spacing.medium3,
    paddingHorizontal: Spacing.medium4,
  },
  seperator: {
    height: Height.height1,
    backgroundColor: theme.colors.deviderLine,
    marginLeft: Percentages.percent15,
    marginVertical: Spacing.medium3,
  },
  userNameFont: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: theme.colors.text,
  },
  followButtonText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.chineseBlack,
  },
  followButtonNew: {
    backgroundColor: Color.arcticLime,
    paddingVertical: Spacing.small3,
    borderRadius: BorderRadius.large2,
    alignItems: Alignment.center,
    borderWidth: BorderWidth.small1,
    width: windowWidth * 0.34,
  },
  smallWidth: { width: windowWidth * 0.2 },
  alertText: {
    color: theme.colors.text,
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
  },
  headText: {
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    color: theme.colors.text,
  },
  descText: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    color: theme.colors.text,
    lineHeight: Height.height24,
    marginTop: Spacing.medium1,
  },
  marginBtm: {
    marginBottom: Spacing.large2,
  },
  noHorizontalPadding: {
    paddingHorizontal: Spacing.xxSmall,
  },
  smallHorizontalPadding: {
    paddingHorizontal: Spacing.medium1,
    paddingVertical: Spacing.small2,
  },
  listItemContainer: {
    alignItems: Alignment.flex_start,
  },
});
