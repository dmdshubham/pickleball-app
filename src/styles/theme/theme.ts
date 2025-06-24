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
    text: Color.black,
    primary: Color.iris,
    linkColor: Color.iris,
    textActive: Color.black,
    defalutButtonBackground: Color.white,
    findContactBackground: Color.white,
    contactListText: Color.chineseBlack,
    searchInputBackground: ColorPalette.primaryL50,
    arrowColor: Color.dimGray,
    headerBackground: Color.lightGrayHeader,
    title: Color.black,
    subTitle: Color.greyDim,
    subHeading: Color.aquaMarine1,
    iconColor: Color.chineseBlack,
    advertiseColor: Color.lavenderBlue,
    advertiseColor2: Color.lightSalmonPink,
    advertiseColor3: Color.skyBlue,
    tabIconColor: Color.lightGray,
    deviderLine: Color.textLight,
    dimGray:Color.dimGray,
    transparentBlack80Percent:Color.transparentBlack80Percent,
    arcticLime:Color.arcticLime

  },
};

export const DarkTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    background: Color.chineseBlack,
    text: Color.white,
    primary: Color.arcticLime,
    linkColor: Color.arcticLime,
    textActive: Color.white,
    defalutButtonBackground: Color.dimGray,
    findContactBackground: Color.chineseBlack,
    contactListText: Color.lightSilver,
    searchInputBackground: Color.greyDark,
    arrowColor: Color.white,
    headerBackground: Color.chineseBlack,
    title: Color.white,
    subTitle: Color.lightWhite,
    subHeading: Color.white,
    iconColor: Color.white,
    advertiseColor: Color.chineseBlack,
    advertiseColor2: Color.iris,
    advertiseColor3: Color.white,
    tabIconColor: Color.white,
    deviderLine: Color.textLight,
    dimGray:Color.dimGray,
    transparentBlack80Percent:Color.transparentBlack80Percent,
    arcticLime:Color.arcticLime
  },
};
