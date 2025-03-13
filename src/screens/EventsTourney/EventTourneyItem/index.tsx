import React from 'react';
import { EventTourneyStyles } from '../styles';
import { EventTourneyItemProps } from '@components/EventTourneyCard/Types';
import EventTourneyCard from '@components/EventTourneyCard';
import { FlatList } from 'react-native';
import { DUMMY_EVENT_TOURNEY_DATA } from '../../../data/DummyDataList';
import NoEventsCard from '../EmptyList';

export const EventTourneyList = () => {
  return (
    <FlatList
      style={EventTourneyStyles.container}
      data={DUMMY_EVENT_TOURNEY_DATA}
      renderItem={EventTourneyItem}
      ListEmptyComponent={<NoEventsCard />}
      scrollEnabled={false}
    />
  );
};

const EventTourneyItem = ({
  item,
  index,
}: {
  item: EventTourneyItemProps;
  index: number;
}) => {
  return (
    <EventTourneyCard
      key={index}
      customStyle={EventTourneyStyles.listItemStyle}
      logoStyle={EventTourneyStyles.itemBannerStyle}
      imageViewStyle={EventTourneyStyles.imageViewStyle}
      {...item}
    />
  );
};

export default EventTourneyItem;
