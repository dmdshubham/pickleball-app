import React from 'react';
import { FlatList, View } from 'react-native';
import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import { FontSizes, Opacity } from '@constants/common';
import { bracketBuilderStyles } from '../../styles';
import { AbsoluteOptionsProps } from '../../types';
import { TouchableOpacity } from 'react-native-gesture-handler';

const AbsoluteOptions = ({
  isVisible,
  data,
  onClickMenuItem,
  style,
}: AbsoluteOptionsProps) => {
  return isVisible ? (
    <View style={[bracketBuilderStyles.absoluteOptionContainer, style]}>
      <FlatList
        data={data}
        keyExtractor={(_, index) => index?.toString()}
        ItemSeparatorComponent={() => (
          <View style={bracketBuilderStyles.itemLineSeparator} />
        )}
        renderItem={({ item: val, index }) => (
          <TouchableOpacity
            style={bracketBuilderStyles.optionsButtonStyle}
            activeOpacity={Opacity.opacity7}
            onPress={() => onClickMenuItem(val?.value)}>
            <Text
              style={bracketBuilderStyles.absoluteOptionsTitle}
              fontSize={rf(FontSizes.fontMedium1)}
              content={val.title}
            />
            {val.icon}
          </TouchableOpacity>
        )}
      />
    </View>
  ) : null;
};

export default AbsoluteOptions;
