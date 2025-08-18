import React from 'react';
import { FlatList, View } from 'react-native';
import GameItem from './GameItem/GameItem';
import globalStyles from '@styles/globalStyles';
import { CountInt, HOME_CARD_WIDTH } from '@constants/common';
import useUpcomingGame from '../NewsTab/hooks/useUpcomingGame';
import { styles } from './styles';
import NoGameComponent from '@components/NoGameComponent';
import { NoScheduledGame } from '@assets/images';
import TitleWithShowAll from '../NearbyTab/components/TitleWithShowAll';
import { navigate } from '@utils/navUtils';
import * as screen from '@constants/screens';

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
      <FlatList
        data={pickupUpcomingGameData?.data ?? []}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        ListEmptyComponent={
          loading ? null : (
            <NoGameComponent
              noDataText="Labels.homeFeed.NoScheduledGames"
              noDataIcon={<NoScheduledGame />}
            />
          )
        }
        renderItem={({ item, index }) => <GameItem {...item} />}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

export default GameList;
