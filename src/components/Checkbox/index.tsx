import React from 'react';
import {
  Platform,
  StyleSheet,
  View,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  FontSizes,
  Fonts,
  Length,
  Opacity,
  Spacing,
} from '../../constants/common';
import Text from '../Text';
import { useTheme } from '@styles/theme/ThemeProvider';
import { CheckboxIcon } from '@assets/images/checkbox';
import { UnCheckedIcon } from '@assets/images/unChecked';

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
  const handleToggle = () => {
    const newValue = !checkBox?.value;
    if (typeof checkBox.title === 'string') {
      checkBox.callBack(checkBox.title, newValue);
    } else {
      checkBox?.callBack && checkBox?.callBack('', newValue);
    }
  };

  return (
    <View style={styles.checkboxContainer}>
      <TouchableOpacity
        onPress={handleToggle}
        style={[styles.checkbox, checkBox.checkboxStyle]}
        activeOpacity={Opacity.opacity7}>
        {checkBox?.value ? (
          <CheckboxIcon
            width={Dimension.xxSmall3}
            height={Dimension.xxSmall3}
          />
        ) : (
          <UnCheckedIcon
            width={Dimension.xxSmall3}
            height={Dimension.xxSmall3}
          />
        )}
      </TouchableOpacity>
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
