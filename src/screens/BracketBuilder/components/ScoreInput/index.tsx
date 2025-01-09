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
}: ScoreInpuTypeProps) => {
  const [scoreValue, setScoreValue] = useState<string>('');
  return (
    <View
      style={[
        editableScoreCardStyles.singleRoundInputWrapper,
        roundType === BracketBuilderEnum.MULTIPLE &&
          editableScoreCardStyles.multipleRoundInputWrapper,
      ]}>
      <TextInput
        style={[
          editableScoreCardStyles.singleRoundInputStyle,
          roundType === BracketBuilderEnum.MULTIPLE &&
            editableScoreCardStyles.multipleRoundInputStyle,
        ]}
        maxLength={Length.length2}
        onChangeText={setScoreValue}
        value={scoreValue}
        placeholder={String(CountInt.count0)}
        placeholderTextColor={
          roundType === BracketBuilderEnum.MULTIPLE ? Color.white : Color.black
        }
        keyboardType={KeyboardType.NUMBER_PAD}
      />
    </View>
  );
};

export default ScoreInput;
