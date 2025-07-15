import React, { useRef, useEffect } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { CountInt } from '@constants/common';
import Text from '@components/Text';

export interface CardItem {
  id: number;
  label: string;
  route: string;
}

export interface ChipsProps {
  data: CardItem[];
  activeTab: string | number;
  handleClick: (tab: CardItem) => void;
}

const ITEM_HEIGHT = CountInt.count100;

const Chips = ({ data, activeTab, handleClick }: ChipsProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const flatListRef = useRef<FlatList>(null);

  const activeIndex = data.findIndex(item => item.id === activeTab);

  useEffect(() => {
    if (activeIndex >= CountInt.count0 && flatListRef.current) {
      flatListRef.current.scrollToIndex({ index: activeIndex, animated: true });
    }
  }, [activeIndex]);

  const handleChipPress = (item: CardItem, index: number) => {
    handleClick && handleClick(item);
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({ index, animated: true });
    }
  };

  const renderItem = ({ item, index }: { item: CardItem; index: number }) => (
    <TouchableOpacity
      style={{
        ...styles.card,
        ...(activeTab === item?.id && styles.activeTab),
      }}
      onPress={() => handleChipPress(item, index)}>
      <Text style={styles.cardText} content={item.label}></Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderItem}
        horizontal
        keyExtractor={item => item.label}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        getItemLayout={(_data, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        initialScrollIndex={
          activeIndex > CountInt.count0 ? activeIndex : CountInt.count0
        }
      />
    </View>
  );
};

export default Chips;
