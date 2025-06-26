import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  POSITION,
  Position,
  Spacing,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { Overflow } from '@enums/ENUM';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      marginHorizontal: Spacing.medium4,
      justifyContent: Alignment.space_between,
      flexDirection: FlexDirection.row,
      paddingVertical: Spacing.medium4,
      borderBottomWidth: 1,
      borderColor: Color.dimGray,
    },
    subContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    marginLeft16: { marginLeft: Spacing.medium4 },
    button: {
      position: Position.absolute,
      bottom: isiOS ? Spacing.xxLarge3 : Spacing.large2,
      width: Percentages.percent90,
      alignSelf: Alignment.center,
    },
    viewContainer: { height: Percentages.hundred },
    subView: {
      flexGrow: Spacing.xSmall1,
      paddingVertical: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.background,
    },
    inputContainer: {
      borderWidth: Dimension.xxxxSmall2,
      borderColor: Color.shadowGray,
      borderRadius: BorderRadius.medium2,
      overflow: Overflow.HIDDEN,
      height: Height.height48,
      marginTop: Spacing.small3,
    },
    passwordInput: {
      flex: Flex.flex1,
      textAlign: POSITION.left,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      height: Height.height300,
      paddingLeft: Spacing.medium1,
    },
    parentConatiner: {},
    bottomLabel: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.text,
      lineHeight: Height.height20,
      marginBottom: Spacing.large1,
    },
    newPassStyle: {
      marginBottom: Spacing.small4,
    },
    headerStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
      marginBottom: Spacing.medium4,
    },
  });
