import React, { useState } from 'react';
import { View, Text, Dimensions, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';
import { styles } from './styles';
import GameCard from '../GameCard';
import ProgressIndicator from '@components/ProgressIndicator';
import ComingSoonModal from '@components/ComingSoonModal';
import { schedulePickupGames } from '../../../../data/DummyDataList';
import { BRACKET_PICKUP_PICKLEBALL } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { BracketFormatEnum } from '@enums/ENUM';

const { width } = Dimensions.get('window');

export const CARD_WIDTH = 350;
export const CARD_HEIGHT = 210;
export const CARD_MARGIN = 10;
const SNAP_INTERVAL = CARD_WIDTH + CARD_MARGIN * 2;

const ALLOWED_GAMES = [BracketFormatEnum.SCRAMBLE, BracketFormatEnum.ROUND_ROBIN];

const GameCarousel = () => {
  const scrollX = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isComingSoonVisible, setIsComingSoonVisible] = useState(false);

  const handleScroll = useAnimatedScrollHandler({
    onScroll: event => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleGamePress = (title: string) => {
    if (ALLOWED_GAMES.includes(title)) {
      navigate(BRACKET_PICKUP_PICKLEBALL);
    } else {
      setIsComingSoonVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create a Game Now</Text>

      {/* Progress Indicator */}
      <ProgressIndicator itemCount={schedulePickupGames.length} activeIndex={activeIndex} />

      {/* Carousel */}
      <Animated.FlatList
        data={schedulePickupGames}
        keyExtractor={item => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        snapToInterval={SNAP_INTERVAL}
        snapToAlignment="start"
        decelerationRate="fast"
        contentContainerStyle={{
          paddingHorizontal: CARD_MARGIN,
          paddingRight: width - CARD_WIDTH - CARD_MARGIN,
        }}
        contentInset={{ right: CARD_MARGIN }}
        onScroll={handleScroll}
        onMomentumScrollEnd={event => {
          const newIndex = Math.round(event.nativeEvent.contentOffset.x / SNAP_INTERVAL);
          setActiveIndex(newIndex);
        }}
        renderItem={({ item }) => (
          <View style={[styles.cardContainer, { marginHorizontal: CARD_MARGIN }]}>
            <TouchableOpacity onPress={() => handleGamePress(item.title)}>
              <GameCard icon={item.CardIcon} name={item.title} description={item.description} />
            </TouchableOpacity>
          </View>
        )}
      />
      <ComingSoonModal visible={isComingSoonVisible} onRequestClose={() => setIsComingSoonVisible(false)} />
    </View>
  );
};

export default GameCarousel;
