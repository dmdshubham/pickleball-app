import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { IconSize } from '@constants/common';
import Text from '@components/Text';

interface GameCardProps {
  icon: string;
  name: string;
  description: string;
}

const GameCard: React.FC<GameCardProps> = ({ icon: Icon, name, description }) => {
  return (
    <View style={styles.card}>
      <Icon width={IconSize.iconSize40} height={IconSize.iconSize40} />
      <Text content={name} style={styles.name} />
      <Text content={description}style={styles.description}/>
    </View>
  );
};

export default GameCard;
