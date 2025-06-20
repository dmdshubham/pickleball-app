import React, { useState } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';
import ProgressIndicator from '@components/ProgressIndicator';
import FreeGameView from './CreateNewGameView';
import GameItem from './GameItem/GameItem';
import globalStyles from '@styles/globalStyles';
import { CountInt, Spacing, windowWidth } from '@constants/common';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { styles } from './styles';

// 70% of window width for the GameItem, remaining is for padding and vertical line
export const ITEM_WIDTH = windowWidth * 0.7;
export const SEPARATOR_WIDTH = 8;
export const CARD_WIDTH = ITEM_WIDTH + SEPARATOR_WIDTH;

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
      {pickupUpcomingGameData?.data?.length > CountInt.count1 && (
        <ProgressIndicator
          itemCount={pickupUpcomingGameData?.data?.length}
          scrollX={scrollX}
          snapInterval={CARD_WIDTH}
        />
      )}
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
        ListEmptyComponent={<FreeGameView />}
        onScroll={handleScroll}
        onMomentumScrollEnd={event => {
          const newIndex = Math.round(
            event.nativeEvent.contentOffset.x / CARD_WIDTH,
          );
          setActiveIndex(newIndex);
        }}
        renderItem={({ item, index }) => (
          <View style={styles.cardWrapper}>
            <GameItem
              {...item}
              isLastItem={
                index === pickupUpcomingGameData?.data?.length - CountInt.count1
              }
            />
            {index !== pickupUpcomingGameData?.data?.length - 1 && (
              <View style={styles.verticalLine} />
            )}
          </View>
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

export default GameList;
