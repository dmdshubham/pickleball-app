import React from 'react';
import { View, FlatList, Image } from 'react-native';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { gamesResults } from '../../../data/DummyDataList';
import Text from '@components/Text';

const GameCard = ({ item, index }) => {
  return (
    <View style={[globalStyles.flex1, styles.container]}>
      <View style={styles.card}>
        <Text content={item.date} style={styles.date} />
        <Text content={item.time} style={styles.time} />
        <Text content={item.location} style={styles.location} />
        <View style={styles.devider} />
        <View style={styles.matchDetails}>
          <View>
            {item.team1.map(i => {
              return (
                <View style={styles.team}>
                  <Image
                    style={styles.userIconStyle}
                    source={CHAT_USER_DEFAULT_PIC}
                  />
                  <Text content={i.player} style={styles.playerName} />
                </View>
              );
            })}
          </View>

          <View style={styles.scoreContainer}>
            <View style={styles.scoreView}>
              <Text content={item.score.team1} style={styles.score} />
            </View>
            <Text content={'-'} style={styles.scoreDivider} />
            <View style={styles.scoreView}>
              <Text content={item.score.team2} style={styles.score} />
            </View>
          </View>
          <View>
            {item.team2.map(i => {
              return (
                <View style={styles.team}>
                  <Image
                    style={styles.userIconStyle}
                    source={CHAT_USER_DEFAULT_PIC}
                  />
                  <Text content={i?.player} style={styles.playerName} />
                </View>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
};

const GamesListScreen = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={gamesResults}
        extraData={gamesResults}
        renderItem={({ item }) => <GameCard item={item} />}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

export default GamesListScreen;
