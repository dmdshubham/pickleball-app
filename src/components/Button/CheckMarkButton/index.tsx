import React, { useState, useRef } from 'react';
import { View, TouchableOpacity, Pressable } from 'react-native';
import { faQuestion } from '@fortawesome/pro-regular-svg-icons';
import Icon from '../../Icon';
import { Color, FontSizes, Fonts, IconSize } from '../../../constants/common';
import Text from '../../Text';
import { createStyles } from './styles';
import Tooltip from 'react-native-walkthrough-tooltip';
import { GameInfoType } from '@enums/ENUM';
import { Labels } from '@constants/labels';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  type?: string;
  setSinglesArray?: (singlesArray: Array) => void;
  singlesArray?: (singlesArray: Array) => void;
  setDoublesArray?: (doublesArray: Array) => void;
  doublesArray?: (doublesArray: Array) => void;
  setOtherArray?: (doublesArray: Array) => void;
  otherArray?: (doublesArray: Array) => void;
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
  type,
  setSinglesArray,
  singlesArray,
  setDoublesArray,
  doublesArray,
  setOtherArray,
  otherArray,
}: CheckMarkButtonProps) => {
  const [selected, setSelected] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const questionIconRef = useRef(null);

  const transformValY = 100; // Vertical adjustment
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const handlePress = () => {
    setSelected(!selected);
    if (onSelect) {
      onSelect(buttonName);
    }
    if (type === GameInfoType.SINGLES) {
      const updatedSelection = singlesArray.includes(buttonName)
        ? singlesArray.filter(item => item !== buttonName)
        : [...singlesArray, buttonName];
      setSinglesArray(updatedSelection);
    } else if (type === GameInfoType.DOUBLES) {
      const updatedSelection = doublesArray.includes(buttonName)
        ? doublesArray.filter(item => item !== buttonName)
        : [...doublesArray, buttonName];
      setDoublesArray(updatedSelection);
    } else if (type === GameInfoType.OTHER) {
      const updatedSelection = otherArray.includes(buttonName)
        ? otherArray.filter(item => item !== buttonName)
        : [...otherArray, buttonName];
      setOtherArray(updatedSelection);
    }
  };

  const handleQuestionIconPress = () => {
    if (onQuestionPress) {
      onQuestionPress(dialogContent);
    }
  };

  // Handle layout changes
  const handleQuestionIconLayout = event => {
    const { x, y, width } = event.nativeEvent.layout;
    setTooltipPosition({ top: y - transformValY, right: 0 });
  };

  const handleTooltipClose = () => {};
  let commonArray: string[] = [...doublesArray, ...otherArray];
  return (
    <Pressable
      style={[
        styles.button,
        style,
        ratingRange
          ? isSelect && styles.buttonSelected
          : (type === GameInfoType.SINGLES
              ? singlesArray.includes(buttonName)
              : type === GameInfoType.DOUBLES
                ? doublesArray.includes(buttonName)
                : otherArray.includes(buttonName)) && styles.buttonSelected,
      ]}
      onPress={handlePress}>
      <View style={[styles.textWithIcon]}>
        <Text
          content={buttonName}
          fontFamily={Fonts.workSansMedium}
          fontSize={ratingRange ? FontSizes.fontMedium3 : FontSizes.fontLarge2}
          color={
            !theme.dark
              ? commonArray?.includes(buttonName)
                ? Color.white
                : Color.black
              : Color.white
          }
        />
        {showInfo && (
          <Tooltip
            isVisible={activeTooltip}
            content={
              <Text
                content={dialogContent}
                fontFamily={Fonts.sfProMedium}
                fontSize={FontSizes.fontSmall4}
                color={theme.colors.text}
              />
            }
            placement={'Labels.onboarding.TOP'}
            contentStyle={styles.tooltipContent}
            arrowStyle={styles.tooltipArrow}
            onClose={handleTooltipClose}>
            <TouchableOpacity
              ref={questionIconRef}
              style={[
                styles.queIconContainer,
                commonArray?.includes(buttonName) &&
                  styles.queIconContainerSelected,
              ]}
              onPress={handleQuestionIconPress}
              onLayout={handleQuestionIconLayout}>
              <Icon
                iconName={faQuestion}
                size={IconSize.medium4}
                color={
                  !theme.dark
                    ? commonArray?.includes(buttonName)
                      ? Color.black
                      : Color.white
                    : Color.black
                }
              />
            </TouchableOpacity>
          </Tooltip>
        )}
        {ratingRange ? (
          <Text
            content={ratingRange}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
          />
        ) : null}
      </View>
    </Pressable>
  );
};

export default CheckMarkButton;
