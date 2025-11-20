import React from 'react';
import { FlatList, View } from 'react-native';
import GameItem from './GameItem/GameItem';
import globalStyles from '@styles/globalStyles';
import { CountInt, HOME_CARD_WIDTH } from '@constants/common';
import useUpcomingGame from '../NewsTab/hooks/useUpcomingGame';
import { styles } from './styles';
import { EMPTY_TWO } from '@assets/images';
import TitleWithShowAll from '../NearbyTab/components/TitleWithShowAll';
import { navigate } from '@utils/navUtils';
import * as screen from '@constants/screens';
import CreateNewGameView from './CreateNewGameView';

// 70% of window width for the GameItem, remaining is for padding and vertical line
export const SEPARATOR_WIDTH = 8;
export const CARD_WIDTH = HOME_CARD_WIDTH + SEPARATOR_WIDTH;

const GameList: React.FC = () => {
  const { pickupUpcomingGameData, loading } = useUpcomingGame();
  const onShowAllPress = () => {
    navigate(screen.SCHEDULE);
  };

  return (
    <View style={globalStyles.flex1}>
      <TitleWithShowAll
        title={'Labels.homeFeed.ThreeDaySchedule'}
        onShowAllPress={onShowAllPress}
        showButton={
          pickupUpcomingGameData?.data &&
          pickupUpcomingGameData?.data?.length > CountInt.count0
        }
      />
      { pickupUpcomingGameData?.data?.length > CountInt.count0 ? (
        <FlatList
          data={pickupUpcomingGameData?.data?.slice(0, 5)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          renderItem={({ item, index }) => <GameItem {...item} />}
          keyExtractor={(item, index) => index.toString()}
        />
      ) : (
        <CreateNewGameView 
          subtitle={'Labels.homeFeed.NoScheduledGames'}
          backgroundImage={EMPTY_TWO} 
        />
      )}
    </View>
  );
};

export default GameList;
