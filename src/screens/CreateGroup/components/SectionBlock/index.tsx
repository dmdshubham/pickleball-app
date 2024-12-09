import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color } from '@constants/common';
import { styles } from './styles';
import { SectionBlockItemProps, SelectedValueProps } from '../../types';
import { NewGroup } from '@enums/ENUM';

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

    if (item.title === NewGroup.ALL) {
      // Toggle "All" selection and select/deselect all other items
      const isSelectingAll = !newItems[slugIndex].content[itemIndex].isSelected;
      newItems[slugIndex].content.forEach((contentItem: SelectedValueProps) => {
        contentItem.isSelected =
          contentItem.title === NewGroup.ALL ? isSelectingAll : isSelectingAll;
      });
    } else {
      // Regular multiple-selection logic
      if (selectMultiple) {
        newItems[slugIndex].content[itemIndex].isSelected =
          !newItems[slugIndex].content[itemIndex].isSelected;

        // Update "All" based on other selections
        const areAllSelected = newItems[slugIndex].content.every(
          (contentItem: SelectedValueProps) =>
            contentItem.isSelected || contentItem.title === NewGroup.ALL,
        );
        newItems[slugIndex].content.forEach(
          (contentItem: SelectedValueProps) => {
            if (contentItem.title === NewGroup.ALL) {
              contentItem.isSelected = areAllSelected;
            }
          },
        );
      } else {
        // Single selection logic
        newItems[slugIndex].content.forEach(
          (contentItem: SelectedValueProps) => {
            contentItem.isSelected = false;
          },
        );
        newItems[slugIndex].content[itemIndex].isSelected = true;
      }
    }

    setDataSource(newItems);

    // Pass selected values back, excluding "All"
    if (selectMultiple) {
      const selectedItems = newItems[slugIndex].content.filter(
        (contentItem: SelectedValueProps) =>
          contentItem.isSelected && contentItem.title !== NewGroup.ALL, // Exclude "All"
      );
      selectedValue && selectedValue(selectedItems);
    } else {
      if (item.title !== NewGroup.ALL) {
        selectedValue &&
          selectedValue({
            title: item.title,
            id: item.id,
            isSelected: true,
          });
      }
    }
  };

  return (
    <View key={slugIndex}>
      {title && (
        <View style={styles.sectionBlockTitle}>
          <Text content={title} style={styles.sectionBlockTitleText} />
        </View>
      )}
      <View style={styles.sectionBlockContent}>
        {content &&
          content?.map((item: any, itemIndex: number) => (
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
