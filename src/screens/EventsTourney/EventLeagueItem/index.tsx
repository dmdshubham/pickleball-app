import React from 'react';
import { EventTourneyStyles } from '../styles';
import { FlatList } from 'react-native';
import { DUMMY_EVENT_LEAGUE_DATA } from '../../../data/DummyDataList';
import { EventLeagueItemProps } from '@components/EventLeagueCard/Types';
import EventLeagueCard from '@components/EventLeagueCard';
import NoEventsCard from '../EmptyList';
import { Labels } from '@constants/labels';
import { DropdownItemProps } from '@components/CustomDropdown/Types';

export const EventLeagueList = ({
  selectedItem,
}: {
  selectedItem: DropdownItemProps;
}) => {
  return (
    <FlatList
      style={EventTourneyStyles.container}
      data={DUMMY_EVENT_LEAGUE_DATA}
      renderItem={EventLeagueItem}
      ListEmptyComponent={
        selectedItem?.id === '2' ? (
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
