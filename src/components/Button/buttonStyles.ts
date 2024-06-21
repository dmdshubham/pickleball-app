import { StyleSheet, ViewStyle } from 'react-native';
import { Alignment, BorderRadius, ButtonRole, Color, Dimension, FlexDirection } from '../../constants';

const baseButtonContainer: ViewStyle = {
  marginHorizontal: Dimension.xSmall1,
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
    [ButtonRole.default, styles.defaultContainer]
  ]);
  return containerStylesMap.get(role);
};

const styles = StyleSheet.create({
  primaryContainer: {
    ...baseButtonContainer,
    backgroundColor: Color.arcticLime,
  },
  secondaryContainer: {
    ...baseButtonContainer,
    backgroundColor: Color.black,
    borderColor: Color.arcticLime,
    borderWidth: 1,
  },
  defaultContainer: {
    ...baseButtonContainer,
    backgroundColor: Color.dimGray
  },
});

export { getContainerStyle };
