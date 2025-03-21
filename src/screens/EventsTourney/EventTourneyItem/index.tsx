import React, { useEffect } from 'react';
import { EventTourneyStyles } from '../styles';
import { EventTourneyItemProps } from '@components/EventTourneyCard/Types';
import EventTourneyCard from '@components/EventTourneyCard';
import { FlatList, View } from 'react-native';
import NoEventsCard from '../EmptyList';
import useGetEventsTourney from '@redux/hooks/useGetEventsTourney';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

export const EventTourneyList = () => {
  const { tourneyList, loading, getEventsTourneyList, setEventsTourney } =
    useGetEventsTourney();

  useEffect(() => {
    getEventsTourneyList();
    return () => {
      setEventsTourney([]);
    };
  }, []);

  return (
    <FlatList
      style={EventTourneyStyles.container}
      data={tourneyList}
      renderItem={EventTourneyItem}
      ListEmptyComponent={
        loading ? (
          <View
            style={[
              EventTourneyStyles.container,
              EventTourneyStyles.loaderContainer,
            ]}>
            <ActivityIndicatorComponent visible withModal={false} />
          </View>
        ) : (
          <NoEventsCard />
        )
      }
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
