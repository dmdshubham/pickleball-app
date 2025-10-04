import { Alignment, Percentages, Position, windowHeight, windowWidth } from '@constants/common';
import { StyleSheet, Dimensions } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

const screenHeight = Dimensions.get('screen').height;
const screenWidth = Dimensions.get('screen').width;

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.popupBgColor,
    },
    fullScreenLoader: {
      flex: 1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.background,
      width: Percentages.hundred,
      height: Percentages.hundred,
    },
    fullScreenOverlay: {
      position: Position.absolute,
      left: 0, 
      right: 0,
      bottom: 0,
      height: screenHeight, 
      width: screenWidth,
      backgroundColor: theme.colors.transparentBlack80Percent,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      zIndex: 99999,
      elevation: 99999,
    },
  });
