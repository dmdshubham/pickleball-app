import React from 'react';
import { Platform, StyleSheet, View, ViewStyle } from 'react-native';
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
import { useTheme } from '@styles/theme/ThemeProvider';

export interface CheckBoxProp {
  title?: string | JSX.Element;
  color?: Color;
  size?: FontSizes;
  intialState: boolean;
  testID?: string;
  value: boolean;
  callBack: (title: string, state: boolean) => void;
  checkboxStyle?: ViewStyle;
}

const RNCheckBox = (checkBox: CheckBoxProp) => {
  const { theme } = useTheme();
  return (
    <View style={styles.checkboxContainer}>
      <CheckBox
        value={checkBox?.value}
        boxType="square"
        onValueChange={(selected: boolean) => {
          if (typeof checkBox.title === 'string') {
            checkBox.callBack(checkBox.title, selected);
          } else {
            checkBox?.callBack && checkBox?.callBack('', selected);
          }
        }}
        style={[styles.checkbox, checkBox.checkboxStyle]}
        tintColors={{ true: theme.colors.primary, false: Color.lightGrey }}
        onCheckColor={Color.white}
        onTintColor={theme.colors.primary}
        onFillColor={theme.colors.primary}
      />
      {typeof checkBox?.title === 'string' ? (
        <View style={styles.label}>
          <Text
            content={checkBox?.title}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
          />
        </View>
      ) : (
        checkBox?.title
      )}
    </View>
  );
};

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
