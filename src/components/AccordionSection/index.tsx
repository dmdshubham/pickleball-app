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
import RNText from '@components/Text';
import { Pressable } from 'react-native-gesture-handler';

const CheckboxItem: React.FC<CheckboxItemProps> = ({
  item,
  onToggle,
  isChecked,
  isMultiSelect,
  activeIconColor = Color.iris,
  inactiveIconColor = Color.lightGrey,
}) => {
  return (
    <Pressable
      onPress={() => onToggle(item.id)}
      style={styles.checkboxContainer}>
      <View>
        <RNText content={item?.name} style={styles.checkboxLabel} />
      </View>
      {isMultiSelect ? (
        <RNCheckBox value={isChecked} />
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
    </Pressable>
  );
};

const AccordionSection: React.FC<AccordionSectionProps> = ({
  title,
  items,
  onToggleItem,
  initialExpanded = true,
  selectedValues,
  initialCheckedItems = [],
  isMultiSelect = true,
  isAlwaysExpanded = false,
}) => {
  const [expanded, setExpanded] = useState<boolean>(initialExpanded);

  const [checkedItems, setCheckedItems] = useState<CheckedItemsState>({});
  const [lastSelectedKeys, setLastSelectedKeys] = useState<(string | number)[]>(
    [],
  );

  useEffect(() => {
    const newCheckedItems = (items ?? []).reduce((acc, item) => {
      acc[item.id] = initialCheckedItems?.includes(item.id) ?? false;
      return acc;
    }, {} as CheckedItemsState);
    let hasChanged = false;
    const currentKeys = Object?.keys(checkedItems);
    const newKeys = Object?.keys(newCheckedItems);
    if (currentKeys?.length !== newKeys?.length) {
      hasChanged = true;
    } else {
      for (const key of newKeys) {
        if (checkedItems[key] !== newCheckedItems[key]) {
          hasChanged = true;
          break;
        }
      }
    }
    if (hasChanged) {
      setCheckedItems(newCheckedItems);
    }
  }, [initialCheckedItems, items]);

  useEffect(() => {
    const selectedKeys = Object.keys(checkedItems)
      .filter(key => checkedItems[key])
      .map(key => (isNaN(Number(key)) ? key : Number(key)));

    const keysChanged =
      lastSelectedKeys.length !== selectedKeys.length ||
      !lastSelectedKeys.every((key, i) => key === selectedKeys[i]);

    if (selectedValues && keysChanged) {
      selectedValues(selectedKeys);
      setLastSelectedKeys(selectedKeys);
    }
  }, [checkedItems, selectedValues, lastSelectedKeys]);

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

  return (
    <View>
      <TouchableOpacity
        style={styles.header}
        onPress={toggleExpand}
        disabled={isAlwaysExpanded}>
        <RNText content={title} style={styles.sectionBlockTitleText} />
        {!isAlwaysExpanded ? (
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
        ) : null}
      </TouchableOpacity>

      {expanded && (
        <View>
          {items?.map(item => (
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
