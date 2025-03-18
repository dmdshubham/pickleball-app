import React, { useState } from 'react';
import { FlatList, View} from 'react-native';
import ProgressIndicator from '@components/ProgressIndicator';
import FreeGameView from './FreeGameView';
import GameItem from './GameItem/GameItem';
import globalStyles from '@styles/globalStyles';
import { CountInt, windowWidth } from '@constants/common';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const itemWidth = windowWidth * 0.7;

const GameList: React.FC = () => {
  const { pickupUpcomingGameData } = useSelector(
    (state: RootState) => state?.reducer?.upcomingGameSlice,
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const handleMomentumScrollEnd = (e: any) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / itemWidth);
    setActiveIndex(index);
  };

  if (pickupUpcomingGameData?.data?.length === CountInt.count0) {
    return <FreeGameView />;
  }

  return (
    <View style={globalStyles.flex1}>
      <ProgressIndicator itemCount={pickupUpcomingGameData?.data?.length} activeIndex={activeIndex} />
      <FlatList
        data={pickupUpcomingGameData?.data}
        horizontal
        pagingEnabled
        onMomentumScrollEnd={handleMomentumScrollEnd}
        snapToInterval={itemWidth}
        snapToAlignment="start"
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <GameItem {...item} isLastItem={index === pickupUpcomingGameData?.data?.length - CountInt.count1} />
        )}
        keyExtractor={(item, index) => index.toString()}
        getItemLayout={(data, index) => (
          { length: itemWidth, offset: itemWidth * index, index }
        )}
        contentContainerStyle={{ paddingHorizontal: (windowWidth - itemWidth) / CountInt.count5}}
      />
    </View>
  );
};

export default GameList;
