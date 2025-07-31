import React, { useEffect, useRef, useState } from 'react';
import { View, TextInput } from 'react-native';

import { Color, CountInt, Length, Timeout } from '@constants/common';
import { createEditableScoreCardStyles } from '@screens/BracketBuilder/styles';
import { ScoreInputTypeProps } from '@screens/BracketBuilder/types';
import { BracketBuilderEnum, KeyboardType } from '@enums/ENUM';
import { t } from 'i18next';
import { regex } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';

const ScoreInput = ({
  roundType,
  value,
  onChangeValue,
  maxScore,
  maxLength = Length.length2,
  editable = true,
  onPressInput,
  isGameCancelled,
  selectTextOnFocus,
  isError,
  scoreAchieved,
  autoFocus,
}: ScoreInputTypeProps) => {
  const { theme } = useTheme();
  const editableScoreCardStyles = createEditableScoreCardStyles(theme);
  const inputRef = useRef<TextInput>(null);
  const [scoreValue, setScoreValue] = useState<string>('');
  const shouldShowError = !!scoreValue && isError;

  useEffect(() => {
    setScoreValue(value || ''); // Initialize based on value
  }, [value]);

  useEffect(() => {
    // Focus the input when the component mounts or when a specific condition is met
    if (inputRef.current && autoFocus) {
      setTimeout(() => inputRef.current?.focus(), Timeout.timeout300);
    }
  }, [autoFocus]);

  useEffect(() => {
    // Avoid resetting scoreValue to empty if not necessary
    if (maxScore !== undefined) {
      // Prevent unnecessary clearing
    }
  }, [maxScore]);

  useEffect(() => {
    onChangeValue(scoreValue);
  }, [scoreValue]);

  const handleFocus = () => {
    setTimeout(() => {
      if (inputRef?.current) {
        inputRef?.current?.setNativeProps({
          selection: { start: CountInt.count0, end: scoreValue.length },
        });
      }
    }, Timeout.timeout50);
  };
  const handlePress = () => {
    if (inputRef?.current) {
      inputRef?.current?.focus();
      handleFocus();
    }
  };
  return (
    <View
      style={[
        editableScoreCardStyles.singleRoundInputWrapper,
        shouldShowError && editableScoreCardStyles.inCorrectScore,
        roundType === BracketBuilderEnum.MULTIPLE &&
          editableScoreCardStyles.multipleRoundInputWrapper,
        isGameCancelled && editableScoreCardStyles.gameCancelledStyle,
      ]}>
      <TextInput
        ref={inputRef}
        allowFontScaling={false}
        onTouchStart={handlePress}
        onFocus={handlePress}
        selectTextOnFocus={selectTextOnFocus}
        style={[
          editableScoreCardStyles.singleRoundInputStyle,
          shouldShowError && editableScoreCardStyles.inCorrectInputScore,
          roundType === BracketBuilderEnum.MULTIPLE &&
            editableScoreCardStyles.multipleRoundInputStyle,
          roundType === BracketBuilderEnum.MULTIPLE &&
            shouldShowError &&
            editableScoreCardStyles.multipleScoreInputError,
          roundType === BracketBuilderEnum.MULTIPLE &&
            scoreAchieved &&
            editableScoreCardStyles.multipleScoreInputAchieved,
          roundType === BracketBuilderEnum.MULTIPLE &&
            scoreAchieved &&
            shouldShowError &&
            editableScoreCardStyles.multipleScoreInputAchieveError,
        ]}
        maxLength={maxLength}
        onChangeText={setScoreValue}
        value={
          isGameCancelled
            ? t('Labels.brackets.letterC')
            : scoreValue?.replace(regex.onlyNumber, '')
        }
        placeholder={''}
        placeholderTextColor={
          shouldShowError && roundType == BracketBuilderEnum.MULTIPLE
            ? Color.errorRed
            : shouldShowError && roundType === BracketBuilderEnum.SINGLE
              ? Color.white
              : roundType === BracketBuilderEnum.MULTIPLE
                ? Color.white
                : Color.black
        }
        keyboardType={KeyboardType.NUMBER_PAD}
        editable={editable}
        onPress={onPressInput}
      />
    </View>
  );
};

export default ScoreInput;
