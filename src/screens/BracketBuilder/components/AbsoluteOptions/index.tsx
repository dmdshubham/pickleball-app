import React from 'react';
import { FlatList, View } from 'react-native';
import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import { Fonts, FontSizes, Opacity } from '@constants/common';
import { AbsoluteOptionsProps } from '../../types';
import { TouchableOpacity } from 'react-native-gesture-handler';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createAbsoluteOptionStyles } from './styles';

const AbsoluteOptions = ({
  isVisible,
  data,
  onClickMenuItem,
  style,
  listFooterComponent,
  showItemSeparator = true,
}: AbsoluteOptionsProps) => {
  const { theme } = useTheme();
  const styles = createAbsoluteOptionStyles(theme);
  return isVisible ? (
    <View style={[styles.absoluteOptionContainer, style]}>
      <FlatList
        data={data}
        keyExtractor={(_, index) => index?.toString()}
        ItemSeparatorComponent={() =>
          showItemSeparator ? <View style={styles.itemLineSeparator} /> : null
        }
        renderItem={({ item: val, index }) => (
          <TouchableOpacity
            style={styles.optionsButtonStyle}
            activeOpacity={Opacity.opacity7}
            onPress={() => onClickMenuItem(val?.value)}>
            <View style={globalStyles.flex1}>
              <Text
                numberOfLines={2}
                style={styles.absoluteOptionsTitle}
                fontSize={rf(FontSizes.fontMedium1)}
                fontFamily={Fonts.workSansMedium}
                content={val.title}
              />
            </View>
            <View style={styles.absoluteIconWrapper}>{val.icon}</View>
          </TouchableOpacity>
        )}
        ListFooterComponent={listFooterComponent}
      />
    </View>
  ) : null;
};

export default AbsoluteOptions;
