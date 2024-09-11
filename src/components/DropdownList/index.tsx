import { DropDownListProps } from '@types/common';
import React, { useState, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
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
        toValue: Math.min(dataList.length * 40, 320),
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.dropdown} onPress={toggleDropdown}>
        <Text style={styles.selectedText}>{selectedItem}</Text>
      </View>
    </View>
  );
};

export default DropdownList;
