import React from 'react';
import { StyleSheet, View } from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import { Alignment, Color, Dimension, FlexDirection, FontSizes, FontWeight, Fonts } from '../../constants/common';
import Text from '../Text';

export interface CheckBoxProp {
    title: string
    color?: Color
    size?: FontSizes
    intialState: boolean
    testID?: string
    callBack: (title: string, state: boolean) => void
}

const RNCheckBox = (checkBox: CheckBoxProp) => (
  <View
    style={styles.checkboxContainer}
  >
    <CheckBox
      value={checkBox.intialState}
      boxType='square'
      onValueChange={(selected: boolean) => {
        checkBox.callBack(checkBox.title, selected);
      }}
      style={styles.checkbox}
      tintColors={{ true: Color.arcticLime, false: Color.cadetGrey }}
      onCheckColor={Color.arcticLime}
      onTintColor={Color.arcticLime}
    />
    <View style={styles.label}>
      <Text
        content={checkBox.title}
        fontFamily={Fonts.sfPro}
        fontSize={FontSizes.fontSmall2}
        fontWeight={FontWeight.normal}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: FlexDirection.row,
    alignContent: Alignment.center,
    marginBottom: Dimension.xxSmall3,
  },
  checkbox: {
    alignSelf: Alignment.center,
    width: Dimension.xSmall1,
    height: Dimension.xSmall1,
  },
  label: {
    marginLeft: Dimension.xxxSmall2,
    alignSelf: Alignment.center,
    fontFamily: Fonts.sfPro,
    fontSize: FontSizes.fontSmall2,
    fontWeight: FontWeight.normal,
    color: Color.white,
  },
});

export default RNCheckBox;
