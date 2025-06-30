import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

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

const Chips = ({ data, activeTab, handleClick }: ChipsProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const renderItem = ({ item }: { item: CardItem }) => (
    <TouchableOpacity
      style={{
        ...styles.card,
        ...(activeTab === item?.id && styles.activeTab),
      }}
      onPress={() => handleClick && handleClick(item)}>
      <Text style={styles.cardText}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        horizontal
        keyExtractor={item => item.label}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default Chips;
