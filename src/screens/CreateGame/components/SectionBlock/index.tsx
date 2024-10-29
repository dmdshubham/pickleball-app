import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color } from '@constants/common';
import { styles } from './styles';
import {
  SectionBlockItemProps,
  SelectedValueProps,
} from '@screens/CreateGroup/types';

const SectionBlock = ({
  slugIndex,
  title,
  content,
  dataSource,
  setDataSource,
  selectedValue,
  selectMultiple,
}: SectionBlockItemProps) => {
  const handleItemPress = (itemIndex: number, item: SelectedValueProps) => {
    const newItems = [...dataSource];
    if (selectMultiple) {
      newItems[slugIndex].content[itemIndex].isSelected =
        !newItems[slugIndex].content[itemIndex].isSelected;

      const selectedItems = newItems[slugIndex].content.filter(
        (contentItem: SelectedValueProps) => contentItem.isSelected,
      );
      selectedValue && selectedValue(selectedItems);
    } else {
      newItems[slugIndex].content.forEach((contentItem: SelectedValueProps) => {
        contentItem.isSelected = false;
      });
      newItems[slugIndex].content[itemIndex].isSelected = true;
      selectedValue &&
        selectedValue({
          title: item.title,
          id: item.id,
          isSelected: true,
        });
    }
    setDataSource(newItems);
  };

  return (
    <View key={slugIndex}>
      {title && (
        <View style={styles.sectionBlockTitle}>
          <Text content={title} style={styles.sectionBlockTitleText} />
          <View style={styles.sectionBlockContent}>
            {content &&
              content?.map((item: any, itemIndex: number) => (
                <TouchableOpacity
                  key={itemIndex}
                  onPress={() => handleItemPress(itemIndex)}
                  style={[
                    {
                      backgroundColor: item.isSelected
                        ? Color.iris
                        : Color.transparent,
                      borderColor: item.isSelected ? Color.iris : Color.white,
                    },
                    styles.optionWrapper,
                  ]}>
                  <Text content={item.title} style={styles.optionText} />
                </TouchableOpacity>
              ))}
          </View>
        </View>
      )}
      <View style={styles.sectionBlockContent}>
        {content.map((item: any, itemIndex: number) => (
          <TouchableOpacity
            key={itemIndex}
            onPress={() => handleItemPress(itemIndex, item)}
            style={[
              {
                backgroundColor: item.isSelected
                  ? Color.iris
                  : Color.transparent,
                borderColor: item.isSelected ? Color.iris : Color.white,
              },
              styles.optionWrapper,
            ]}>
            <Text content={item.title} style={styles.optionText} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
export default SectionBlock;
