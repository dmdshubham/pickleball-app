import React, { useState } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';
import FreeGameView from './CreateNewGameView';
import GameItem from './GameItem/GameItem';
import globalStyles from '@styles/globalStyles';
import { CountInt, HOME_CARD_WIDTH, Spacing, windowWidth } from '@constants/common';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

// 70% of window width for the GameItem, remaining is for padding and vertical line
export const SEPARATOR_WIDTH = 8;
export const CARD_WIDTH = HOME_CARD_WIDTH + SEPARATOR_WIDTH;

const GameList: React.FC = () => {
  const { pickupUpcomingGameData = [] } = useSelector(
    (state: RootState) => state?.reducer?.upcomingGameSlice,
  );
  const scrollX = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useAnimatedScrollHandler({
    onScroll: event => {
      scrollX.value = event.contentOffset.x;
    },
  });

  // if (!pickupUpcomingGameData?.data || !pickupUpcomingGameData?.data?.length) {
  //   return <FreeGameView />;
  // }

  return (
    <View style={globalStyles.flex1}>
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
        contentContainerStyle={{
          paddingLeft: Spacing.medium4,
          paddingRight: windowWidth - CARD_WIDTH, // Aligning last item correctly
        }}
        // ListEmptyComponent={<FreeGameView />}
        onScroll={handleScroll}
        onMomentumScrollEnd={event => {
          const newIndex = Math.round(
            event.nativeEvent.contentOffset.x / CARD_WIDTH,
          );
          setActiveIndex(newIndex);
        }}
        renderItem={({ item, index }) => (
            <GameItem {...item} />
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

export default GameList;
