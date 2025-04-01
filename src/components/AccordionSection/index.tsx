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
  isMultiSelect,
  activeIconColor = Color.arcticLime,
  inactiveIconColor = Color.lightGrey,
}) => {
  return (
    <View style={styles.checkboxContainer}>
      <TouchableOpacity onPress={() => onToggle(item.id)}>
        <Text style={styles.checkboxLabel}>{item?.name}</Text>
      </TouchableOpacity>
      {isMultiSelect ? (
        <RNCheckBox callBack={() => onToggle(item.id)} value={isChecked} />
      ) : (
        <TouchableOpacity
          onPress={() => onToggle(item.id)}
          style={[
            styles.radioButton,
            {
              borderColor: isChecked ? activeIconColor : inactiveIconColor,
            },
          ]}>
          {isChecked && (
            <View
              style={[
                styles.radioButtonInner,
                {
                  backgroundColor: activeIconColor,
                  borderColor: activeIconColor,
                },
              ]}
            />
          )}
        </TouchableOpacity>
      )}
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
  isMultiSelect = true,
}) => {
  const [expanded, setExpanded] = useState<boolean>(initialExpanded);
  const [checkedItems, setCheckedItems] =
    useState<CheckedItemsState>(initialCheckedItems);

  const toggleExpand = (): void => {
    setExpanded(!expanded);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  };

  const handleToggleItem = (itemId: string): void => {
    if (isMultiSelect) {
      const updatedCheckedItems: CheckedItemsState = {
        ...checkedItems,
        [itemId]: !checkedItems[itemId],
      };
      setCheckedItems(updatedCheckedItems);
      if (onToggleItem) {
        onToggleItem(itemId, updatedCheckedItems[itemId]);
      }
    } else {
      const updatedCheckedItems: CheckedItemsState = items.reduce(
        (acc, item) => {
          acc[item.id] = item.id === itemId;
          return acc;
        },
        {} as CheckedItemsState,
      );
      setCheckedItems(updatedCheckedItems);
      if (onToggleItem) {
        onToggleItem(itemId, true);
      }
    }
  };

  useEffect(() => {
    const selectedKeys = Object.keys(checkedItems)
      .filter(key => checkedItems[key])
      .map(key => (isNaN(Number(key)) ? key : Number(key)));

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
              isMultiSelect={isMultiSelect}
            />
          ))}
        </View>
      )}
    </View>
  );
};

export default AccordionSection;
