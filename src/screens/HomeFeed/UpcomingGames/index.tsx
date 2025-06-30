import React, { useState } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';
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
  const scrollX = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useAnimatedScrollHandler({
    onScroll: event => {
      scrollX.value = event.contentOffset.x;
    },
  });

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
      <Animated.FlatList
        data={pickupUpcomingGameData?.data ?? []}
        horizontal
        scrollEnabled={pickupUpcomingGameData?.data?.length > CountInt.count1}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        snapToInterval={CARD_WIDTH}
        snapToAlignment="start"
        decelerationRate="fast"
        contentContainerStyle={styles.contentContainer}
        ListEmptyComponent={
          loading ? null : (
            <NoGameComponent
              noDataText="Labels.homeFeed.NoScheduledGames"
              noDataIcon={<NoScheduledGame />}
            />
          )
        }
        onScroll={handleScroll}
        onMomentumScrollEnd={event => {
          const newIndex = Math.round(
            event.nativeEvent.contentOffset.x / CARD_WIDTH,
          );
          setActiveIndex(newIndex);
        }}
        renderItem={({ item, index }) => <GameItem {...item} />}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

export default GameList;
