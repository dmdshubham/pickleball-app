import React, { useState, useRef } from 'react';
import { View, TouchableOpacity, Pressable } from 'react-native';
import { faQuestion } from '@fortawesome/pro-regular-svg-icons';
import Icon from '../../Icon';
import { Color, FontSizes, Fonts, IconSize } from '../../../constants/common';
import Text from '../../Text';
import { styles } from './styles';
import Tooltip from 'react-native-walkthrough-tooltip';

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
  isSelect,
}: CheckMarkButtonProps) => {
  const [selected, setSelected] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const questionIconRef = useRef(null);

  const tooltipWidth = 183; // Width of your tooltip
  const transformValY = 100; // Vertical adjustment
  const transformValX = 65; // Horizontal adjustment

  const handlePress = () => {
    setSelected(!selected);
    if (onSelect) {
      onSelect(buttonName);
    }
  };

  const handleQuestionIconPress = () => {
    if (onQuestionPress) {
      onQuestionPress(dialogContent);
    }
  };

  // Handle layout changes
  const handleQuestionIconLayout = (event) => {
    const { x, y, width } = event.nativeEvent.layout;
    setTooltipPosition({ top: y - transformValY, right: 0 });
  };

  return (
    <Pressable
      style={[
        styles.button,
        style,
        ratingRange
          ? isSelect && styles.buttonSelected
          : selected && styles.buttonSelected,
      ]}
      onPress={handlePress}
    >
      <View style={styles.textWithIcon}>
        <Text
          content={buttonName}
          fontFamily={Fonts.workSansMedium}
          fontSize={ratingRange ? FontSizes.fontMedium3 : FontSizes.fontLarge2}
        />
        {showInfo && (
          <Tooltip
            isVisible={activeTooltip}
            content={
              <Text
                content={dialogContent}
                fontFamily={Fonts.sfProMedium}
                fontSize={FontSizes.fontSmall4}
                style={{}}
              />
            }
            placement="top"
            contentStyle={styles.tooltipContent}
            arrowStyle={styles.tooltipArrow}
          >
            <TouchableOpacity
              ref={questionIconRef}
              style={[
                styles.queIconContainer,
                selected && styles.queIconContainerSelected,
              ]}
              onPress={handleQuestionIconPress}
              onLayout={handleQuestionIconLayout}
            >
              <Icon
                iconName={faQuestion}
                size={IconSize.medium4}
                color={Color.black}
              />
            </TouchableOpacity>
          </Tooltip>
        )}
      </View>
      {!ratingRange ? (
        <Text
          content={ratingRange}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
        />
      ) : null}
    </Pressable>
  );
};

export default CheckMarkButton;
