import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';
import ProgressIndicator from '@components/ProgressIndicator';
import FreeGameView from './FreeGameView';
import GameItem from './GameItem/GameItem';
import globalStyles from '@styles/globalStyles';
import { Alignment, CountInt, windowWidth } from '@constants/common';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { CARD_WIDTH } from '../CreateGameCorousal/GameCarousel';

const SNAP_INTERVAL = CARD_WIDTH; // Ensuring exact snap without gaps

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

  if (!pickupUpcomingGameData?.data || !pickupUpcomingGameData?.data?.length) {
    return <FreeGameView />;
  }

  return (
    <View style={globalStyles.flex1}>
      <ProgressIndicator
        itemCount={pickupUpcomingGameData?.data?.length}
        activeIndex={activeIndex}
      />
      <Animated.FlatList
        data={pickupUpcomingGameData?.data ?? []}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        snapToInterval={SNAP_INTERVAL}
        snapToAlignment="start"
        decelerationRate="fast"
        contentContainerStyle={{
          paddingRight: windowWidth - CARD_WIDTH, // Aligning last item correctly
        }}
        ListEmptyComponent={<FreeGameView />}
        onScroll={handleScroll}
        onMomentumScrollEnd={event => {
          const newIndex = Math.round(
            event.nativeEvent.contentOffset.x / SNAP_INTERVAL,
          );
          setActiveIndex(newIndex);
        }}
        renderItem={({ item, index }) => (
          <View style={styles.cardContainer}>
            <GameItem
              {...item}
              isLastItem={
                index === pickupUpcomingGameData?.data?.length - CountInt.count1
              }
            />
          </View>
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

export default GameList;

const styles = StyleSheet.create({
  cardContainer: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    width: CARD_WIDTH, // Ensuring proper width for snapping
  },
});
