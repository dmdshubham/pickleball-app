import { Color } from '@constants/common';
import {
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
} from '@react-navigation/native';
import ColorPalette from './Palette';

// TODO: need to set a color palette here, will do in upcoming PRs
export const LightTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    background: Color.white,
    homeBackground: Color.homeBackground,
    text: Color.black,
    primary: Color.iris,
    linkColor: Color.iris,
    textActive: Color.black,
    textInActive: Color.white,
    defalutButtonBackground: Color.white,
    findContactBackground: Color.white,
    contactListText: Color.chineseBlack,
    searchInputBackground: ColorPalette.primaryL50,
    arrowColor: Color.dimGray,
    headerBackground: Color.white,
    title: Color.black,
    subTitle: Color.greyDim,
    safeAreaViewBackground: Color.white,
    userProfileLocationTxt: Color.greyDim,
    duprRatingBackground: Color.lotion,
    locationBorderColor: Color.lightThemeDivider,
    subHeading: Color.aquaMarine1,
    iconColor: Color.chineseBlack,
    advertiseColor: Color.lavenderBlue,
    advertiseColor2: Color.lightSalmonPink,
    advertiseColor3: Color.skyBlue,
    tabIconColor: Color.lightGray,
    deviderLine: Color.textLight,
    chineseText: Color.lightBlack,
    cardBackground: Color.lotion,
    buttonText: Color.white
  },
};

export const DarkTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    background: Color.chineseBlack,
    homeBackground: Color.chineseBlack,
    text: Color.white,
    primary: Color.arcticLime,
    linkColor: Color.arcticLime,
    textActive: Color.white,
    textInActive: Color.chineseBlack,
    defalutButtonBackground: Color.dimGray,
    findContactBackground: Color.chineseBlack,
    contactListText: Color.lightSilver,
    searchInputBackground: Color.greyDark,
    arrowColor: Color.white,
    headerBackground: Color.chineseBlack,
    title: Color.white,
    subTitle: Color.lightWhite,
    safeAreaViewBackground: Color.jetBlack,
    userProfileLocationTxt: Color.lightGrey,
    duprRatingBackground: Color.shadedGray,
    locationBorderColor: Color.dimGray,
    subHeading: Color.white,
    iconColor: Color.white,
    advertiseColor: Color.chineseBlack,
    advertiseColor2: Color.americanOrange,
    advertiseColor3: Color.white,
    tabIconColor: Color.white,
    deviderLine: Color.textLight,
    chineseText: Color.white,
    cardBackground: Color.greyDark,
    buttonText: Color.black
  },
};
