import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  FontSizes,
  Fonts,
  Length,
  Spacing,
} from '../../constants/common';
import Text from '../Text';

export interface CheckBoxProp {
  title: string;
  color?: Color;
  size?: FontSizes;
  intialState: boolean;
  testID?: string;
  value: boolean;
  callBack: (title: string, state: boolean) => void;
}

const RNCheckBox = (checkBox: CheckBoxProp) => (
  <View style={styles.checkboxContainer}>
    <CheckBox
      value={checkBox?.value}
      boxType="square"
      onValueChange={(selected: boolean) => {
        checkBox.callBack(checkBox.title, selected);
      }}
      style={styles.checkbox}
      tintColors={{ true: Color.arcticLime, false: Color.lightGrey }}
      onCheckColor={Color.arcticLime}
      onTintColor={Color.arcticLime}
    />
    {checkBox?.title && (
      <View style={styles.label}>
        <Text
          content={checkBox?.title}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
        />
      </View>
    )}
  </View>
);

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: FlexDirection.row,
    alignContent: Alignment.center,
  },
  checkbox: {
    alignSelf: Alignment.center,
    width: Dimension.xxSmall3,
    height: Dimension.xxSmall3,
    marginRight: Spacing.small1,
    ...Platform.select({
      android: {
        transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }],
        marginRight: Spacing.small4,
      },
    }),
  },
  label: {
    marginLeft: Dimension.xxxSmall2,
    alignSelf: Alignment.center,
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontSmall2,
    color: Color.white,
  },
});

export default React.memo(RNCheckBox);
