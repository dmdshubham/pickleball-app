import React, { useEffect } from 'react';
import { EventTourneyStyles } from '../styles';
import { FlatList, View } from 'react-native';
import { DUMMY_EVENT_LEAGUE_DATA } from '../../../data/DummyDataList';
import { EventLeagueItemProps } from '@components/EventLeagueCard/Types';
import EventLeagueCard from '@components/EventLeagueCard';
import NoEventsCard from '../EmptyList';
import { Labels } from '@constants/labels';
import { DropdownItemProps } from '@components/CustomDropdown/Types';
import useGetEventsTourney from '@redux/hooks/useGetEventsTourney';
import { CountString } from '@constants/common';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

export const EventLeagueList = ({
  selectedItem,
}: {
  selectedItem: DropdownItemProps;
}) => {
  const {
    leaguesList,
    loading,
    getEventsTeamLeaguesList,
    getEventsLeaguesList,
    setEventsLeagues,
  } = useGetEventsTourney();

  useEffect(() => {
    if (selectedItem?.id === CountString.count2) {
      getEventsLeaguesList();
    } else {
      getEventsTeamLeaguesList();
    }

    return () => {
      setEventsLeagues([]);
    };
  }, []);
  return (
    <FlatList
      style={EventTourneyStyles.container}
      data={leaguesList}
      renderItem={EventLeagueItem}
      ListEmptyComponent={
        loading ? (
          <View
            style={[
              EventTourneyStyles.container,
              EventTourneyStyles.loaderContainer,
            ]}>
            <ActivityIndicatorComponent visible withModal={false} />
          </View>
        ) : selectedItem?.id === CountString.count2 ? (
          <NoEventsCard
            title={Labels.eventsList.noLeaguesNearMe}
            buttonText={Labels.eventsList.searchLeagues}
          />
        ) : (
          <NoEventsCard
            title={Labels.eventsList.noTeamLeaguesNearMe}
            buttonText={Labels.eventsList.searchTeamLeagues}
          />
        )
      }
      scrollEnabled={false}
    />
  );
};

const EventLeagueItem = ({
  item,
  index,
}: {
  item: EventLeagueItemProps;
  index: number;
}) => {
  return (
    <EventLeagueCard
      key={index}
      customStyle={EventTourneyStyles.listItemStyle}
      logoStyle={EventTourneyStyles.itemBannerStyle}
      imageViewStyle={EventTourneyStyles.imageViewStyle}
      {...item}
    />
  );
};

export default EventLeagueItem;
