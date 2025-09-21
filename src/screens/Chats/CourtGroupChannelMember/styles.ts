import {
    Alignment,
    BorderRadius,
    Color,
    FlexDirection,
    Fonts,
    FontSizes,
    Height,
    Percentages,
    Spacing,
    Thickness,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
    StyleSheet.create({
        title: {
            fontFamily: Fonts.workSansMedium,
            fontSize: FontSizes.fontMedium3,
            marginLeft: Spacing.large2,
        },
        borderStyle: {
            height: Spacing.xSmall1,
            backgroundColor: theme.colors.deviderLine,
            width: Percentages.percent75,
            marginLeft: Percentages.percent18,
        },
        userItemContainer: {
            flexDirection: FlexDirection.row,
            alignItems: Alignment.center,
            justifyContent: Alignment.space_between,
            paddingVertical: Spacing.medium2,
        },
        avatar: {
            width: Spacing.xxLarge3,
            height: Spacing.xxLarge3,
            borderRadius: BorderRadius.large2,
            marginRight: Spacing.medium4,
            marginLeft: Spacing.medium3,
            borderWidth: Thickness.small2,
            borderColor: theme.colors.primary
        },
        userInfoContainer: {
            flex: Spacing.xSmall1,
        },
        username: {
            fontSize: FontSizes.fontMedium1,
            fontFamily: Fonts.workSansMedium,
        },
        role: {
            fontSize: FontSizes.fontSmall4,
            fontFamily: Fonts.sfProRegular,
            marginRight: Spacing.xLarge2
        },
        userItem: {
            flexDirection: FlexDirection.row,
            alignItems: Alignment.center,
            paddingHorizontal: Spacing.medium4,
            backgroundColor: theme.colors.background,
            paddingVertical: Spacing.medium2,
        },
        name: {
            fontSize: Spacing.medium4,
            fontFamily: Fonts.workSansMedium,
            lineHeight: Spacing.large3,
        },
        searchContainer: {
            paddingHorizontal: Spacing.medium4,
            backgroundColor: theme.colors.background,
          },
          searchBox: {
            height: Height.height48,
          },
          searchTitle: {
            fontFamily: Fonts.interRegular,
            fontSize: FontSizes.fontMedium1,
            marginLeft: Spacing.large2,
          },
          details: {
            color: theme.colors.textActive,
            fontSize: FontSizes.fontSmall4,
            fontFamily: Fonts.interRegular,
            lineHeight: Height.height20,
          },
          ratings: {
            color: Color.aquaMarine1,
            fontSize: Spacing.medium3,
            fontFamily: Fonts.interRegular,
            lineHeight: Spacing.large3,
          },
    });
