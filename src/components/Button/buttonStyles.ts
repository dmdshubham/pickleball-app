import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { Alignment, BorderRadius, BorderWidth, ButtonRole, Color, Dimension, FlexDirection, FontSizes, FontWeight, Fonts, Spacing } from '../../constants/common';

const baseButtonContainer: ViewStyle = {
  height: Dimension.medium2,
  borderRadius: BorderRadius.large5,
  justifyContent: Alignment.center,
  alignItems: Alignment.center,
  flexDirection: FlexDirection.row
};

const baseTextStyle: TextStyle = {
  fontSize: FontSizes.fontMedium3,
  fontWeight: FontWeight.medium,
  fontFamily: Fonts.workSans,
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
  ]);
  return containerStylesMap.get(role);
};

const styles = StyleSheet.create({
  primaryContainer: {
    ...baseButtonContainer,
    backgroundColor: Color.arcticLime,
    color: Color.chineseBlack,
    fontSize: FontSizes.fontMedium3,
    fontWeight: FontWeight.medium,
    fontFamily: Fonts.workSans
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
    fontSize: FontSizes.fontMedium2,
    fontWeight: FontWeight.medium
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
    fontWeight: FontWeight.medium,
    fontFamily: Fonts.workSans,
    // width: '47%'
  },
  transparentContainerYellow: {
    ...baseButtonContainer,
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small1,
    fontSize: FontSizes.fontMedium3,
    fontWeight: FontWeight.medium,
    fontFamily: Fonts.workSans,
  },
  transparentContainerYellowWithRightIcon: {
    ...baseButtonContainer,
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small1,
    fontSize: FontSizes.fontMedium3,
    fontWeight: FontWeight.medium,
    fontFamily: Fonts.workSans,
    justifyContent: Alignment.space_between,
    paddingHorizontal: Spacing.large2
  },
  transparentText: {
    ...baseTextStyle,
    fontSize: FontSizes.fontMedium3,
    fontWeight: FontWeight.medium,
    fontFamily: Fonts.workSans
  },
  primaryText: {
    ...baseTextStyle,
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
    fontWeight: FontWeight.medium,
    fontFamily: Fonts.workSans, 
   }
});

export { getContainerStyle, getTextStyle };
