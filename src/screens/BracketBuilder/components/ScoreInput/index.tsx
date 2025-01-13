import React, { useState } from 'react';
import { View, TextInput } from 'react-native';

import { Color, CountInt, Length } from '@constants/common';
import { editableScoreCardStyles } from '@screens/BracketBuilder/styles';
import { ScoreInpuTypeProps } from '@screens/BracketBuilder/types';
import { BracketBuilderEnum, KeyboardType } from '@enums/ENUM';

const ScoreInput = ({
  roundType,
  totalRounds,
  value,
  onChangeValue,
  isError,
}: ScoreInpuTypeProps) => {
  const [scoreValue, setScoreValue] = useState<string>('');
  return (
    <View
      style={[
        editableScoreCardStyles.singleRoundInputWrapper,
        isError && editableScoreCardStyles.inCorrectScore,
        roundType === BracketBuilderEnum.MULTIPLE &&
          editableScoreCardStyles.multipleRoundInputWrapper,
      ]}>
      <TextInput
        style={[
          editableScoreCardStyles.singleRoundInputStyle,
          isError && editableScoreCardStyles.inCorrectInputScore,
          roundType === BracketBuilderEnum.MULTIPLE &&
            editableScoreCardStyles.multipleRoundInputStyle,
          roundType === BracketBuilderEnum.MULTIPLE &&
            isError &&
            editableScoreCardStyles.multipleScoreInputError,
        ]}
        maxLength={Length.length2}
        onChangeText={setScoreValue}
        value={scoreValue}
        placeholder={String(CountInt.count0)}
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
      />
    </View>
  );
};

export default ScoreInput;
