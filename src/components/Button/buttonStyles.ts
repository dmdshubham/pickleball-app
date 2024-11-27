import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { Alignment, BorderRadius, BorderWidth, ButtonRole, Color, Dimension, FlexDirection, FontSizes, Fonts, Spacing } from '../../constants/common';
import { rf } from '@utils/commonUtils';

const baseButtonContainer: ViewStyle = {
  height: Dimension.medium2,
  borderRadius: BorderRadius.large5,
  justifyContent: Alignment.center,
  alignItems: Alignment.center,
  flexDirection: FlexDirection.row
};

const smallButtonContainer: ViewStyle = {
  height: Dimension.xSmall4,
  borderRadius: BorderRadius.large5,
  justifyContent: Alignment.center,
  alignItems: Alignment.center,
  flexDirection: FlexDirection.row
};

const baseTextStyle: TextStyle = {
  fontSize: FontSizes.fontMedium3,
  fontFamily: Fonts.workSansMedium,
};

const smallTextStyle: TextStyle = {
  fontSize: FontSizes.fontMedium1,
  fontFamily: Fonts.workSansMedium,
};

const getContainerStyle = (role: ButtonRole) : object | undefined => {
  const containerStylesMap = new Map<ButtonRole, object>([
    [ButtonRole.primary, styles.primaryContainer],
    [ButtonRole.secondary, styles.secondaryContainer],
    [ButtonRole.default, styles.defaultContainer],
    [ButtonRole.transparentContainer, styles.transparentContainer],
    [ButtonRole.transparentContainerActive, styles.transparentContainerActive],
    [ButtonRole.transparentContainerYellow, styles.transparentContainerYellow],
    [ButtonRole.transparentContainerYellowWithRightIcon, styles.transparentContainerYellowWithRightIcon],
    [ButtonRole.duprConnectButton, styles.duprConnectButton],
    [ButtonRole.transparentContainerActiveGreen, styles.transparentContainerActiveGreen],
    [ButtonRole.primarySmallHeight, styles.primarySmallContainer],
    [ButtonRole.primarySelected, styles.primarySelectedContainer]
  ]);
  return containerStylesMap.get(role);
};

const getTextStyle = (role: ButtonRole) : object | undefined => {
  const containerStylesMap = new Map<ButtonRole, object>([
    [ButtonRole.primary, styles.primaryText],
    [ButtonRole.secondary, styles.secondaryText],
    [ButtonRole.default, styles.defaultText],
    [ButtonRole.transparentContainer, styles.transparentText],
    [ButtonRole.transparentContainerActive, styles.transparentText],
    [ButtonRole.transparentContainerYellow, styles.transparentText],
    [ButtonRole.transparentContainerYellowWithRightIcon, styles.transparentText],
    [ButtonRole.duprConnectButton, styles.duprConnectText],
    [ButtonRole.transparentContainerActiveGreen, styles.transparentText],
    [ButtonRole.primarySmallHeight, styles.primaryTextSmall],
    [ButtonRole.primarySelected, styles.primarySelectedText]
  ]);
  return containerStylesMap.get(role);
};

const styles = StyleSheet.create({
  primaryContainer: {
    ...baseButtonContainer,
    backgroundColor: Color.arcticLime,
    color: Color.chineseBlack,
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansMedium
  },
  secondaryContainer: {
    ...baseButtonContainer,
    backgroundColor: Color.black,
    borderColor: Color.arcticLime,
    borderWidth: 1,
    color: Color.white
  },
  defaultContainer: {
    ...baseButtonContainer,
    backgroundColor: Color.dimGray,
    color: Color.eerieBlack,
  },
  transparentContainer: {
    ...baseButtonContainer,
    borderColor: Color.dimGray,
    borderWidth: BorderWidth.small1,
  },
  transparentContainerActive: {
    ...baseButtonContainer,
    borderColor: Color.white,
    borderWidth: BorderWidth.small1,
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansRegular,
    paddingHorizontal: Spacing.small3
  },
  transparentContainerYellow: {
    ...baseButtonContainer,
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small1,
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansMedium,
  },
  transparentContainerYellowWithRightIcon: {
    ...baseButtonContainer,
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small1,
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansMedium,
    justifyContent: Alignment.space_between,
    paddingHorizontal: Spacing.large2
  },
  transparentText: {
    ...baseTextStyle,
  },
  primaryText: {
    ...baseTextStyle,
    color: Color.chineseBlack
  },
  primaryTextSmall: {
    ...smallTextStyle,
    color: Color.chineseBlack
  },
  secondaryText: {
    ...baseTextStyle,
    color: Color.white
  },
  defaultText: {
    ...baseTextStyle,
    color: Color.eerieBlack
  },
  duprConnectButton: {
    alignItems: Alignment.center,
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small1,
    paddingVertical: Spacing.small4,
    borderRadius: BorderRadius.large5
  },
  duprConnectText: {
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium, 
  },
  transparentContainerActiveGreen: {
    ...baseButtonContainer,
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small1,
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansMedium,
  },
  primarySmallContainer: {
    ...smallButtonContainer,
    backgroundColor: Color.arcticLime,
    color: Color.chineseBlack,
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansMedium
  },
  primarySelectedContainer:{
    ...baseButtonContainer,
    backgroundColor: Color.iris,
    color: Color.white,
    fontSize: rf(FontSizes.fontSmall4),
    fontFamily: Fonts.workSansMedium
  },
  primarySelectedText:{
    ...smallTextStyle,
    color: Color.white,
    fontSize:rf(FontSizes.fontSmall4),

  }
});

export { getContainerStyle, getTextStyle };
