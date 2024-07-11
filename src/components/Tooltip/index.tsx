import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Alignment, BorderRadius, BorderWidth, Color,
  FontSizes, FontWeight, Fonts, Spacing
} from '../../constants/common';
import Text from '../Text';

interface TooltipProps {
  content: string,
}

const tooltipContainerWidth = 182;

const Tooltip = ({ content }: TooltipProps) => (
  <View style={styles.container}>
    <View style={styles.tooltipContainer}>
      <Text
        content={content}
        fontFamily={Fonts.sfPro}
        fontSize={FontSizes.fontSmall4}
        fontWeight={FontWeight.normal}
      />
    </View>
    <View style={styles.tooltipPointer} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: Alignment.center,
  },
  tooltipContainer: {
    backgroundColor: Color.iris,
    paddingVertical: Spacing.medium2,
    paddingHorizontal: Spacing.medium4,
    borderRadius: BorderRadius.medium1,
    width: tooltipContainerWidth,
  },
  tooltipText: {
    color: Color.white,
  },
  tooltipPointer: {
    borderLeftWidth: BorderWidth.medium1,
    borderRightWidth: BorderWidth.medium1,
    borderTopWidth: BorderWidth.medium1,
    borderLeftColor: Color.transparent,
    borderRightColor: Color.transparent,
    borderTopColor: Color.iris,
  },
});

export default Tooltip;
