import React, { useState } from 'react';
import { View, Text, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';
import { styles } from './styles';
import GameCard from '../GameCard';
import ProgressIndicator from '@components/ProgressIndicator';
import ComingSoonModal from '@components/ComingSoonModal';
import { schedulePickupGames } from '../../../../data/DummyDataList';
import { navigate } from '@utils/navUtils';
import * as screens from '../../../../constants/screens';
import TouchableOpacity from '@components/Touchable';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';

const { width } = Dimensions.get('window');

export const CARD_WIDTH = 272;
export const CARD_HEIGHT = 192;
export const CARD_MARGIN = 10;
const SNAP_INTERVAL = CARD_WIDTH + CARD_MARGIN * 2;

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
    // As per Jason feedback, user can select if he want to schedule or create now.
    navigate(screens.BRACKET_PICKUP_PICKLEBALL);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{Labels.homeFeed.CreateGameNow}</Text>

      {/* Progress Indicator */}
      <ProgressIndicator
        itemCount={schedulePickupGames.length}
        activeIndex={activeIndex}
      />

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
          const newIndex = Math.round(
            event.nativeEvent.contentOffset.x / SNAP_INTERVAL,
          );
          setActiveIndex(newIndex);
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => handleGamePress(item.title)}
            style={[globalStyles.cardBorder, styles.cardContainer, { marginHorizontal: CARD_MARGIN }]}>
              <GameCard
                icon={item.CardIcon}
                name={item.title}
                description={item.description}
              />
          </TouchableOpacity>
        )}
      />
      <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
    </View>
  );
};

export default GameCarousel;
