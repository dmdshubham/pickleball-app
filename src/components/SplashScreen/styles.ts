import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Fonts,
  FontSizes,
  Height,
  Position,
  textDecorationLine,
  windowHeight,
  windowWidth,
} from '@constants/common';

export default StyleSheet.create({
  container: {
    width: windowWidth,
    height: windowHeight,
    backgroundColor: Color.white,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  animatedViewStyle: {
    width: windowWidth,
    height: windowWidth,
    backgroundColor: Color.white,
  },
  footerContainer: {
    alignItems: Alignment.center,
    bottom: Height.height50,
    position: Position.absolute,
  },
  text: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
    color: Color.purpleLogo,
    textAlign: Alignment.center,
  },
  pickleballText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
    color: Color.purpleLogo,
    textDecorationLine: textDecorationLine.underline,
    textDecorationStyle: textDecorationLine.solid,
    textDecorationColor: Color.purpleLogo,
    textAlign: Alignment.center,
  },
});
