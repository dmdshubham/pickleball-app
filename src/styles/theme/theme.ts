import { Color } from '@constants/common';
import {
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
} from '@react-navigation/native';

// TODO: need to set a color palette here, will do in upcoming PRs
export const LightTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    background: Color.white,
    text: Color.black,
    primary: Color.iris,
    linkColor: Color.iris,
    textActive: Color.white,
    defalutButtonBackground: Color.white,
  },
};

export const DarkTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    background: Color.black,
    text: Color.white,
    primary: Color.arcticLime,
    linkColor: Color.arcticLime,
    textActive: Color.black,
    defalutButtonBackground: Color.dimGray,
  },
};
