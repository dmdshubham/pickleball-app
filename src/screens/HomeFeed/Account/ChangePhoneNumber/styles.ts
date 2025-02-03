import {
  Alignment,
  Color,
  FlexDirection,
  Height,
  Percentages,
  Position,
  Spacing,
  Thickness,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: Percentages.hundred,
  },
  subContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    alignContent: Alignment.center,
  },
  txtStyle: { paddingBottom: Spacing.medium1, marginLeft: Spacing.small4 },
  dividerLine: {
    height: Height.height1,
    backgroundColor: Color.tabUnselected,
    width: Percentages.hundred,
    marginVertical: Spacing.large3,
  },
  btnStyle: {
    position: Position.absolute,
    bottom: Spacing.large2,
    width: Percentages.percent90,
    alignSelf: Alignment.center,
  },
  countryCodeWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    borderBottomWidth: Thickness.small1,
    borderColor: Color.dimGray,
    paddingVertical:Spacing.small2
  },
  countryCodeText: {
    marginRight: Spacing.small2,
  },
  phoneInputParent: {
    marginBottom: Spacing.xxSmall,
  },
  phoneInputWrapper: {
    flex: Spacing.xSmall1,
    marginLeft: Spacing.small3,
    borderBottomWidth: Thickness.small1,
    borderColor: Color.dimGray,
    height: Percentages.hundred,
    paddingVertical:Spacing.small2
  },
  errorViewStyle: {
    flexDirection: FlexDirection.row,
    marginVertical: Spacing.small2,
  },
  errorText: {
    marginLeft: Spacing.small3,
  },
  rowInputWrapper: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small3,
  },

  phoneNumber: {
    paddingBottom: Spacing.xxSmall,
    borderBottomWidth: Spacing.xxSmall,
  },
  otpView: {
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large3,
    paddingTop: Spacing.xLarge3,
  },
  keyboardAware: {
    height: Percentages.hundred,
  },
});
