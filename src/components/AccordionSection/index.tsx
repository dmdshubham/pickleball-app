import { ChevronDown, ChevronUp } from '@assets/images';
import RNCheckBox from '@components/Checkbox';
import { Color, Dimension, Thickness } from '@constants/common';
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, LayoutAnimation } from 'react-native';
import { styles } from './styles';
import {
  AccordionSectionProps,
  CheckboxItemProps,
  CheckedItemsState,
} from './type';

const CheckboxItem: React.FC<CheckboxItemProps> = ({
  item,
  onToggle,
  isChecked,
}) => {
  return (
    <View style={styles.checkboxContainer}>
      <TouchableOpacity onPress={() => onToggle(item.id)}>
        <Text style={styles.checkboxLabel}>{item?.name}</Text>
      </TouchableOpacity>
      <RNCheckBox callBack={() => () => onToggle(item.id)} value={isChecked} />
    </View>
  );
};

const AccordionSection: React.FC<AccordionSectionProps> = ({
  title,
  items,
  onToggleItem,
  initialExpanded = true,
  selectedValues,
  initialCheckedItems = {},
}) => {
  const [expanded, setExpanded] = useState<boolean>(initialExpanded);
  const [checkedItems, setCheckedItems] =
    useState<CheckedItemsState>(initialCheckedItems);

  const toggleExpand = (): void => {
    setExpanded(!expanded);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  };

  const handleToggleItem = (itemId: string): void => {
    const updatedCheckedItems: CheckedItemsState = {
      ...checkedItems,
      [itemId]: !checkedItems[itemId],
    };

    setCheckedItems(updatedCheckedItems);

    if (onToggleItem) {
      onToggleItem(itemId, updatedCheckedItems[itemId]);
    }
  };

  useEffect(() => {
    const selectedKeys = Object.keys(checkedItems).filter(
      key => checkedItems[key],
    );

    if (selectedValues) {
      selectedValues(selectedKeys);
    }
  }, [checkedItems]);

  return (
    <View>
      <TouchableOpacity style={styles.header} onPress={toggleExpand}>
        <Text style={styles.headerText}>{title}</Text>

        <Text style={styles.headerText}>
          {expanded ? (
            <ChevronUp
              pathStroke={Color.textLight}
              strokeWidth={Thickness.medium1}
              height={Dimension.xSmall1}
              width={Dimension.xSmall1}
            />
          ) : (
            <ChevronDown
              pathStroke={Color.textLight}
              strokeWidth={Thickness.medium1}
              height={Dimension.xSmall1}
              width={Dimension.xSmall1}
            />
          )}
        </Text>
      </TouchableOpacity>

      {expanded && (
        <View>
          {items.map(item => (
            <CheckboxItem
              key={item.id}
              item={item}
              isChecked={!!checkedItems[item.id]}
              onToggle={handleToggleItem}
            />
          ))}
        </View>
      )}
    </View>
  );
};

export default AccordionSection;
