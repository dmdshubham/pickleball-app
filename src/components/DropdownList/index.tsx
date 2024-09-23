import { DropDownListProps } from '@types/common';
import React, { useState, useRef } from 'react';
import { View, Animated, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { FlatList } from 'react-native-gesture-handler';
import Text from '@components/Text';
import { ArrowDown, ArrowUp } from '@assets/images';
import { Percentages } from '@constants/common';

const DropdownList = ({
  dataList,
  firstItem,
  fromEditProfile,
}: DropDownListProps) => {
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
  const handleSelect = (item: string) => {
    setSelectedItem(item);
    setIsOpen(false);
  };
  return (
    <View
      style={[
        styles.container,
        fromEditProfile ? styles.editProfileStyle : null,
        isOpen ? { zIndex: 3000 } : { zIndex: 1 },
      ]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => toggleDropdown()}
        style={styles.dropdown}>
        <Text content={selectedItem} style={styles.selectedText} />
        {isOpen ? <ArrowUp /> : <ArrowDown />}
      </TouchableOpacity>
      {fromEditProfile && isOpen ? (
        <FlatList
          data={dataList}
          style={styles.dropdownList}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity onPress={() => handleSelect(item)}>
                <Text content={item} style={styles.dropdownItem} />
              </TouchableOpacity>
            );
          }}
        />
      ) : null}
    </View>
  );
};

export default DropdownList;
