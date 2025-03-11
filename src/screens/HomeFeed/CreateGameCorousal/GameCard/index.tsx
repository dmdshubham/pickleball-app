import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './styles';
import { IconSize } from '@constants/common';

interface GameCardProps {
  icon: string;
  name: string;
  description: string;
}

const GameCard: React.FC<GameCardProps> = ({ icon: Icon, name, description }) => {
  return (
    <View style={styles.card}>
      <Icon width={IconSize.iconSize40} height={IconSize.iconSize40} />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
};

export default GameCard;
