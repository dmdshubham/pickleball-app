import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import CircleProfile from '../CircleProfile';
import Text from '@components/Text';
import { SavedGameProps } from '../types';
import { Labels } from '@constants/labels';

const GameScore = ({ gameType, resultType }: SavedGameProps) => {
  return (
    <View style={styles.imgTextContent}>
      {gameType === 'singles' ? (
        <CircleProfile resultType={resultType} />
      ) : gameType === 'doubles' ? (
        <View style={styles.doublesContainer}>
          <CircleProfile resultType={resultType} />
          <View style={styles.partialProfile}>
            <CircleProfile resultType={resultType} />
          </View>
        </View>
      ) : null}
      <Text content="You" style={styles.nameText} />
      <Text
        content={resultType === 'winner' ? Labels.savedGames.winner : ''}
        style={styles.winnerText}
      />
    </View>
  );
};

export default GameScore;
