import React, { useEffect } from 'react';
import { EventTourneyStyles } from '../styles';
import { FlatList, Linking, View } from 'react-native';
import { EventLeagueItemProps } from '@components/EventLeagueCard/Types';
import EventLeagueCard from '@components/EventLeagueCard';
import NoEventsCard from '../EmptyList';
import { Labels } from '@constants/labels';
import { DropdownItemProps } from '@components/CustomDropdown/Types';
import useGetEventsTourney from '@redux/hooks/useGetEventsTourney';
import { CountInt, CountString } from '@constants/common';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Links } from '@constants/links';
import EventTourneyItem from '../EventTourneyItem';
import { dealHeader } from '@screens/HomeFeed/DealsListing';
import PickleballLeague from '@assets/images/pickleballLeague';
import PickleballTeamLeague from '@assets/images/pickleballTeamLeague';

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

  const searchLeagues = () => {
    Linking.openURL(Links.SEARCH_LEAGUE_URL);
  };

  const searchTeamLeagues = () => {
    Linking.openURL(Links.SEARCH_TEAM_LEAGUE_URL);
  };

  return (
    <FlatList
      style={EventTourneyStyles.container}
      data={leaguesList}
      renderItem={EventTourneyItem}
      ListHeaderComponent={() =>
        dealHeader({
          listData: [CountInt.count1],
          openCentral: () =>
            selectedItem?.id === CountString.count2
              ? Linking.openURL(Links.SEARCH_LEAGUE_URL)
              : Linking.openURL(Links.SEARCH_TEAM_LEAGUE_URL),
          icon:
            selectedItem?.id === CountString.count2 ? (
              <PickleballLeague />
            ) : (
              <PickleballTeamLeague />
            ),
          style:
            selectedItem?.id === CountString.count2
              ? {
                  ...EventTourneyStyles.bottomSpace,
                  ...EventTourneyStyles.redColorLogo,
                  ...EventTourneyStyles.noSpace,
                }
              : {
                  ...EventTourneyStyles.bottomSpace,
                  ...EventTourneyStyles.lightOrangeColorLogo,
                  ...EventTourneyStyles.noSpace,
                },
          titleStyle: EventTourneyStyles.bannerTitleStyle,
        })
      }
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
            onPress={searchLeagues}
          />
        ) : (
          <NoEventsCard
            title={Labels.eventsList.noTeamLeaguesNearMe}
            buttonText={Labels.eventsList.searchTeamLeagues}
            onPress={searchTeamLeagues}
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
  const searchLeagueItem = () => {
    Linking.openURL(item?.url ?? '');
  };
  return (
    <EventLeagueCard
      key={index}
      customStyle={EventTourneyStyles.listItemStyle}
      logoStyle={EventTourneyStyles.itemBannerStyle}
      imageViewStyle={EventTourneyStyles.imageViewStyle}
      onPress={searchLeagueItem}
      {...item}
    />
  );
};

export default EventLeagueItem;
