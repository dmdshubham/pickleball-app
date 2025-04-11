import { StyleSheet, TouchableOpacity } from 'react-native';
import Text from '@components/Text';
import { CellTextComponentTypes } from '@screens/BracketBuilder/types';
import { Dimension, Opacity } from '@constants/common';

export const CellTextComponent = ({
  title,
  style,
  titleStyle,
  color,
  fontFamily,
  fontSize,
  onLayout,
  onPressColumnTitle,
}: CellTextComponentTypes) => {
  return (
    <TouchableOpacity
      activeOpacity={Opacity.opacity8}
      onPress={onPressColumnTitle}
      onLayout={onLayout}
      style={[styles.textWrapper, style]}>
      <Text
        color={color}
        fontSize={fontSize}
        fontFamily={fontFamily}
        content={title}
        style={titleStyle}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  textWrapper: {
    minWidth: Dimension.medium3,
  },
});