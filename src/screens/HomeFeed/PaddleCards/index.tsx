import {
  CLUB_IMAGE,
  GAME_IMAGE,
  COURT_IMAGE,
  LOOKING_IMAGE,
  INVITE_IMAGE,
  EVENT_IMAGE,
} from '@assets/images';
import React from 'react';
import { View, ImageBackground, FlatList } from 'react-native';
import { styles } from './styles';
import { PaddleCards, SliderValues } from '@enums/ENUM';
import { paddlesCountData } from '../../../data/DummyDataList';
import { CardGridProps, CardItemProps, PaddleItem, StatsData } from './types';
import { Opacity } from '@constants/common';
import Text from '@components/Text';
import TouchableOpacity from '@components/Touchable';
import { useGameFilters } from '@redux/hooks/useGameFilters';
import { useCourtsFilters } from '@redux/hooks/useCourtsFilters';

const imageMap: Record<string, any> = {
  [PaddleCards.GAMES]: GAME_IMAGE,
  [PaddleCards.COURTS]: COURT_IMAGE,
  [PaddleCards.LOOKING]: LOOKING_IMAGE,
  [PaddleCards.GAME]: INVITE_IMAGE,
  [PaddleCards.EVENTS]: EVENT_IMAGE,
  [PaddleCards.CLUBS]: CLUB_IMAGE,
};

const getImageForHeading = (heading: string): any =>
  imageMap[heading] || CLUB_IMAGE;

const getCountForHeading = (
  heading: string,
  stats?: StatsData,
): number | string => {
  if (!stats) {
    return '';
  }
  switch (heading) {
    case PaddleCards.GAMES:
      return stats.games_count;
    case PaddleCards.COURTS:
      return stats.courts_count;
    case PaddleCards.LOOKING:
      return stats.looking_to_play_count;
    case PaddleCards.GAME:
      return stats.game_invites_count;
    case PaddleCards.CLUBS:
      return stats.clubs_count;
    default:
      return '';
  }
};

const getCountForSubHeading = (
  heading: string,
  subHeading: string,
  gameSliderValue: number,
  courtSliderValue: number,
): number | string => {
  switch (heading) {
    case PaddleCards.GAMES:
      return `${gameSliderValue ? Math.round(gameSliderValue) : SliderValues.DEFAULT} miles`;
    case PaddleCards.COURTS:
      return `${courtSliderValue ? Math.round(courtSliderValue) : SliderValues.DEFAULT} miles`;
    case PaddleCards.CLUBS:
      return `${courtSliderValue ? Math.round(courtSliderValue) : SliderValues.DEFAULT} miles`;
    default:
      return subHeading || '';
  }
};

const CardItem: React.FC<CardItemProps> = ({ item, handleOnPress }) => (
  <TouchableOpacity
    // style={styles.margin}
    onPress={() => handleOnPress(item)}
    activeOpacity={Opacity.opacity7}>
    <ImageBackground
      source={getImageForHeading(item.heading)}
      style={styles.card}
      imageStyle={styles.bgImage}>
      <View style={styles.textContainer}>
        <Text content={item?.count} style={styles.count}></Text>
        <Text content={item?.heading} style={styles.heading}></Text>
        <Text content={item?.subheading} style={styles.subheading}></Text>
      </View>
    </ImageBackground>
  </TouchableOpacity>
);

const CardGrid: React.FC<CardGridProps> = ({ handleOnPress, statsData }) => {
  const { sliderValue: gameSliderValue } = useGameFilters();
  const { sliderValue: courtSliderValue } = useCourtsFilters();
  const updatedPaddlesCountData: PaddleItem[] = paddlesCountData.map(item => ({
    ...item,
    count: getCountForHeading(item.heading, statsData),
    subheading: getCountForSubHeading(
      item.heading,
      item.subheading,
      Math.round(gameSliderValue),
      Math.round(courtSliderValue),
    ),
  }));

  return (
    <FlatList
      data={updatedPaddlesCountData}
      renderItem={({ item }) => (
        <CardItem item={item} handleOnPress={handleOnPress} />
      )}
      keyExtractor={item => item.id}
      numColumns={3}
      contentContainerStyle={styles.contentContainer}
      columnWrapperStyle={styles.columnWrapper}
    />
  );
};

export default CardGrid;
