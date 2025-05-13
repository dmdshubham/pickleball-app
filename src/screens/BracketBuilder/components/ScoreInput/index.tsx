import React, { useEffect, useState } from 'react';
import { View, TextInput } from 'react-native';

import { Color, CountInt, Length } from '@constants/common';
import { editableScoreCardStyles } from '@screens/BracketBuilder/styles';
import { ScoreInputTypeProps } from '@screens/BracketBuilder/types';
import { BracketBuilderEnum, KeyboardType } from '@enums/ENUM';
import { t } from 'i18next';
import { regex } from '@utils/commonUtils';

const ScoreInput = ({
  roundType,
  value,
  onChangeValue,
  maxScore,
  maxLength = Length.length2,
  editable = true,
  onPressInput,
  isGameCancelled,
  selectTextOnFocus
}: ScoreInputTypeProps) => {
  const [scoreValue, setScoreValue] = useState<string>('');

  useEffect(() => {
    setScoreValue(value || ''); // Initialize based on value
  }, [value]);

  useEffect(() => {
    // Avoid resetting scoreValue to empty if not necessary
    if (maxScore !== undefined) {
      // Prevent unnecessary clearing
    }
  }, [maxScore]);

  useEffect(() => {
    onChangeValue(scoreValue);
  }, [scoreValue]);

  const isError = Number(scoreValue) > Number(maxScore);
  const scoreAchieved = Number(scoreValue) === Number(maxScore);
  return (
    <View
      style={[
        editableScoreCardStyles.singleRoundInputWrapper,
        isError && editableScoreCardStyles.inCorrectScore,
        roundType === BracketBuilderEnum.MULTIPLE &&
          editableScoreCardStyles.multipleRoundInputWrapper,
        isGameCancelled && editableScoreCardStyles.gameCancelledStyle,
      ]}>
      <TextInput
        allowFontScaling={false}
        selectTextOnFocus={selectTextOnFocus}
        style={[
          editableScoreCardStyles.singleRoundInputStyle,
          isError && editableScoreCardStyles.inCorrectInputScore,
          roundType === BracketBuilderEnum.MULTIPLE &&
            editableScoreCardStyles.multipleRoundInputStyle,
          roundType === BracketBuilderEnum.MULTIPLE &&
            isError &&
            editableScoreCardStyles.multipleScoreInputError,
          roundType === BracketBuilderEnum.MULTIPLE &&
            scoreAchieved &&
            editableScoreCardStyles.multipleScoreInputAchieved,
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
          isError && roundType == BracketBuilderEnum.MULTIPLE
            ? Color.errorRed
            : isError && roundType === BracketBuilderEnum.SINGLE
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
