import React from 'react';
import { FlatList, View } from 'react-native';
import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import { Fonts, FontSizes, Opacity } from '@constants/common';
import { bracketBuilderStyles } from '../../styles';
import { AbsoluteOptionsProps } from '../../types';
import { TouchableOpacity } from 'react-native-gesture-handler';
import globalStyles from '@styles/globalStyles';

const AbsoluteOptions = ({
  isVisible,
  data,
  onClickMenuItem,
  style,
  listFooterComponent,
  showItemSeparator = true,
}: AbsoluteOptionsProps) => {
  return isVisible ? (
    <View style={[bracketBuilderStyles.absoluteOptionContainer, style]}>
      <FlatList
        data={data}
        keyExtractor={(_, index) => index?.toString()}
        ItemSeparatorComponent={() =>
          showItemSeparator ? (
          <View style={bracketBuilderStyles.itemLineSeparator} />
          ) : null
        }
        renderItem={({ item: val, index }) => (
          <TouchableOpacity
            style={bracketBuilderStyles.optionsButtonStyle}
            activeOpacity={Opacity.opacity7}
            onPress={() => onClickMenuItem(val?.value)}>
            <View style={globalStyles.flex1}>
            <Text
                numberOfLines={2}
              style={bracketBuilderStyles.absoluteOptionsTitle}
              fontSize={rf(FontSizes.fontMedium1)}
                fontFamily={Fonts.workSansMedium}
              content={val.title}
            />
            </View>
            <View style={bracketBuilderStyles.absoluteIconWrapper}>
            {val.icon}
            </View>
          </TouchableOpacity>
        )}
        ListFooterComponent={listFooterComponent}
      />
    </View>
  ) : null;
};

export default AbsoluteOptions;
