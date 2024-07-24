import { ArrowDown, ArrowUp } from '@assets/images';
import { DropDownListProps, ItemDataProps, ItemProps } from '@types/common';
import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, FlatList, Animated } from 'react-native';
import { styles } from './styles';

const DropdownList = ({ dataList, firstItem }: DropDownListProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(firstItem);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const toggleDropdown = () => {
    if (isOpen) {
      Animated.timing(animatedHeight, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start(() => setIsOpen(false));
    } else {
      setIsOpen(true);
      Animated.timing(animatedHeight, {
        toValue: Math.min(dataList.length * 40, 320), // Adjust the height based on the number of items
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  const selectItem = (item: ItemDataProps) => {
    setSelectedItem(item?.label);
    Animated.timing(animatedHeight, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setIsOpen(false));
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.dropdown} onPress={toggleDropdown}>
        <Text style={styles.selectedText}>{selectedItem}</Text>
        {!isOpen ? <ArrowDown/> : <ArrowUp/>}
      </TouchableOpacity>
      {isOpen && (
        <Animated.View style={[styles.dropdownList, { height: animatedHeight }]}>
          <FlatList
            data={dataList}
            renderItem={({ item }: ItemProps) => (
              <TouchableOpacity style={styles.dropdownItem} onPress={() => selectItem(item)}>
                <Text style={styles.selectedText}>{item.label}</Text>
              </TouchableOpacity>
            )}
            keyExtractor={(item, index) => index.toString()}
          />
        </Animated.View>
      )}
    </View>
  );
};

export default DropdownList;
