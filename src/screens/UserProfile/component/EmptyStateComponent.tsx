import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import EmptyUserPaddle from '@assets/images/emptyUserPaddle';

const EmptyStateComponent = ({ text }: { text: string }) => {
  return (
    <View>
      <Text content={text} style={styles.emptyStateText}></Text>
      <View style={styles.emptyStateIcon}>
        <EmptyUserPaddle />
      </View>
    </View>
  );
};

export default EmptyStateComponent;
