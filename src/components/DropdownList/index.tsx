import { DropDownListProps } from '@types/common';
import React, { useState, useRef, useEffect } from 'react';
import { View, Animated, TouchableOpacity, FlatList } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { ArrowDown, ArrowUp } from '@assets/images';
import RenderItemList from './RenderItemList';
import globalStyles from '@styles/globalStyles';
import { Spacing } from '@constants/common';

const DropdownList = ({
  dataList,
  firstItem,
  fromEditProfile,
  scrollEnabled,
  onSelect,
  objectKey,
  title,
  ratingsView,
}: DropDownListProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string>('');
  const animatedHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (firstItem) {
      setSelectedItem(firstItem);
    }
  }, [firstItem]);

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
    onSelect && onSelect(item);
    if (objectKey) {
      setSelectedItem(item[objectKey]);
    } else {
      setSelectedItem(item);
    }
    setIsOpen(false);
  };
  return (
    <View
      style={[
        styles.container,
        fromEditProfile ? (ratingsView ? null : styles.editProfileStyle) : null,
        isOpen ? { zIndex: 3000 } : { zIndex: 1 },
      ]}>
      <Text
        content={title}
        style={[globalStyles.header2, globalStyles.marginBottom8]}
      />
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => toggleDropdown()}
        style={styles.dropdown}>
        <Text content={selectedItem} style={styles.selectedText} />
        {isOpen ? <ArrowUp /> : <ArrowDown />}
      </TouchableOpacity>
      {fromEditProfile && isOpen ? (
        <View style={{ maxHeight: Spacing.spacing235 }}>
          <FlatList
            data={dataList}
            style={[fromEditProfile ? styles.editView : null]}
            keyExtractor={(_, index) => index?.toString()}
            renderItem={({ item }) =>
              RenderItemList({ item, handleSelect, objectKey })
            }
            scrollEnabled={scrollEnabled}
          />
        </View>
      ) : null}
    </View>
  );
};

export default DropdownList;
