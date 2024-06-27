import { StyleSheet, ViewStyle } from 'react-native';
import { Alignment, BorderRadius, ButtonRole, Color, Dimension, FlexDirection } from '../../constants/common';

const baseButtonContainer: ViewStyle = {
  height: Dimension.medium2,
  borderRadius: BorderRadius.large5,
  justifyContent: Alignment.center,
  alignItems: Alignment.center,
  flexDirection: FlexDirection.row
};

const getContainerStyle = (role: ButtonRole) : object | undefined => {
  const containerStylesMap = new Map<ButtonRole, object>([
    [ButtonRole.primary, styles.primaryContainer],
    [ButtonRole.secondary, styles.secondaryContainer],
    [ButtonRole.default, styles.defaultContainer],
    [ButtonRole.transparentContainer, styles.transparentContainer]
  ]);
  return containerStylesMap.get(role);
};

const styles = StyleSheet.create({
  primaryContainer: {
    ...baseButtonContainer,
    backgroundColor: Color.arcticLime,
    color: Color.chineseBlack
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
    color: Color.eerieBlack
  },
  transparentContainer: {
    color: Color.dimGray,
    ...baseButtonContainer,
    borderColor: Color.dimGray,
    borderWidth:1,
  }
});

export { getContainerStyle };
