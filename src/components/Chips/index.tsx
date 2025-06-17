import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { styles } from './styles';
import { navigate } from '@utils/navUtils';

interface CardItem {
  label: string;
  route: string;
}

interface ChipsProps {
  data: CardItem[];
}

const Chips = ({ data }: ChipsProps) => {

  const renderItem = ({ item }: { item: CardItem }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigate(item.route)}
    >
      <Text style={styles.cardText}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        horizontal
        keyExtractor={(item) => item.label}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default Chips;
