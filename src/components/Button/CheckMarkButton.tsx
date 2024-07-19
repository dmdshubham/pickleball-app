import React, { useState, useRef } from 'react';
import { View, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import { faQuestion, faCheck } from '@fortawesome/pro-regular-svg-icons';
import Icon from '../Icon';
import { Alignment, BorderRadius, BorderWidth, Color, Dimension, FlexDirection, FontSizes, FontWeight, Fonts, IconSize, Position, Spacing } from '../../constants/common';
import Text from '../Text';
import Tooltip from '../Tooltip';

interface CheckMarkButtonProps {
  buttonName: string;
  dialogContent?: string;
  onQuestionPress?: (dialogContent: string) => void;
  onSelect?: (buttonName: string) => void;
  showInfo?: boolean;
  style?: object;
  activeTooltip?: boolean;
  ratingRange?: string;
  isSelect?: boolean;
}

const CheckMarkButton = ({ 
  buttonName, 
  dialogContent,
  onQuestionPress, 
  onSelect, 
  showInfo, 
  style, 
  activeTooltip, 
  ratingRange,
  isSelect
}: CheckMarkButtonProps) => {
  const [selected, setSelected] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const questionIconRef = useRef(null);

  const tooltipWidth = 183; // Width of your tooltip
  const transformValY = 100; // Vertical adjustment
  const transformValX = 65;  // Horizontal adjustment

  const handlePress = () => {
    setSelected(!selected);
    if (onSelect) {onSelect(buttonName);}
  };

  const handleQuestionIconPress = () => {
    if (onQuestionPress) {onQuestionPress(dialogContent);}
  };

  const handleQuestionIconLayout = (event) => {
    const { x, y, width } = event.nativeEvent.layout;
    setTooltipPosition({ top: y - transformValY, left: x - (tooltipWidth / 2 - width) });
  };

  return (
    <Pressable
      style={[styles.button, style, ratingRange ? isSelect && styles.buttonSelected : selected && styles.buttonSelected]}
      onPress={handlePress}
    >
      <View style={styles.textWithIcon}>
        <Text
          content={buttonName}
          fontFamily={Fonts.workSans}
          fontSize={ratingRange ? FontSizes.fontMedium3 : FontSizes.fontLarge2}
          fontWeight={FontWeight.medium}
        />
        {showInfo && <TouchableOpacity
          ref={questionIconRef}
          style={[styles.queIconContainer, selected && styles.queIconContainerSelected]}
          onPress={handleQuestionIconPress}
          onLayout={handleQuestionIconLayout}
        >
          <Icon iconName={faQuestion} size={IconSize.medium4} color={Color.black} />
         
        </TouchableOpacity>}
      </View>
      {!ratingRange ? <View style={[styles.checkContainer, selected && styles.checkContainerSelected]}>
        {selected && <Icon iconName={faCheck} size={IconSize.medium4} color={Color.arcticLime} />}
      </View> : 
        <Text
          content={ratingRange}
          fontFamily={Fonts.workSans}
          fontSize={FontSizes.fontLarge2}
          fontWeight={FontWeight.medium}
        /> }
      {activeTooltip && (
        <View style={[styles.tooltipWrapper, tooltipPosition]}>
          <Tooltip content={dialogContent || ''} />
        </View>
      )}

    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    backgroundColor: Color.black,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    borderRadius: BorderRadius.large4,
    height: Dimension.medium2,
    paddingHorizontal: Spacing.medium4
  },
  buttonSelected: {
    backgroundColor: Color.iris,
    borderColor: Color.iris,
  },
  textWithIcon: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  queIconContainer: {
    backgroundColor: Color.arcticLime,
    width: Dimension.xSmall1,
    height: Dimension.xSmall1,
    borderRadius: BorderRadius.medium4,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    marginLeft: Spacing.small4,
  },
  queIconContainerSelected: {
    backgroundColor: Color.white,
  },
  checkContainer: {
    width: Dimension.xSmall1,
    height: Dimension.xSmall1,
    borderRadius: BorderRadius.medium2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  checkContainerSelected: {
    backgroundColor: Color.black,
    borderWidth: BorderWidth.extraSmall,
  },
  tooltipWrapper: {
    position: Position.absolute,
  },
});

export default CheckMarkButton;
