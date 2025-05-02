import React, { useEffect } from 'react';
import { EventTourneyStyles } from '../styles';
import { EventTourneyItemProps } from '@components/EventTourneyCard/Types';
import EventTourneyCard from '@components/EventTourneyCard';
import { FlatList, Linking, View } from 'react-native';
import NoEventsCard from '../EmptyList';
import useGetEventsTourney from '@redux/hooks/useGetEventsTourney';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Links } from '@constants/links';
import { dealHeader } from '@screens/HomeFeed/DealsListing';
import PickleballTourney from '@assets/images/pickleballTourney';
import { CountInt } from '@constants/common';

export const EventTourneyList = () => {
  const { tourneyList, loading, getEventsTourneyList, setEventsTourney } =
    useGetEventsTourney();

  useEffect(() => {
    getEventsTourneyList();
    return () => {
      setEventsTourney([]);
    };
  }, []);

  const searchTournament = () => {
    Linking.openURL(Links.SEARCH_TOURNAMENT_URL);
  };

  return (
    <FlatList
      style={EventTourneyStyles.container}
      data={tourneyList}
      ListHeaderComponent={() =>
        dealHeader({
          listData: [CountInt.count1],
          icon: <PickleballTourney />,
          openCentral: () => Linking.openURL(Links.SEARCH_TOURNAMENT_URL),
          style: {
            ...EventTourneyStyles.bottomSpace,
            ...EventTourneyStyles.blueColorLogo,
            ...EventTourneyStyles.noSpace,
          },
          titleStyle: EventTourneyStyles.bannerTitleStyle,
        })
      }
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
          <NoEventsCard onPress={searchTournament} />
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
  const searchTourneyItem = () => {
    Linking.openURL(item?.url ?? '');
  };
  return (
    <EventTourneyCard
      key={index}
      customStyle={EventTourneyStyles.listItemStyle}
      logoStyle={EventTourneyStyles.itemBannerStyle}
      imageViewStyle={EventTourneyStyles.imageViewStyle}
      onPress={searchTourneyItem}
      {...item}
    />
  );
};

export default EventTourneyItem;
