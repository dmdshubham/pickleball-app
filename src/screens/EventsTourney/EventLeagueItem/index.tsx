import React, { useCallback, useEffect, useState } from 'react';
import { createStyles } from '../styles';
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
import useLocationPermission from '@hooks/useLocationPermission';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { getCurrentPosition } from '@utils/commonUtils';
import DeviceInfo from 'react-native-device-info';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
import { isiOS } from '@constants/platform';
import { openSettings } from 'react-native-permissions';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import LocationDeniedView from '@components/LocationDeniedView';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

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

  const [location, setLocation] = useState(null);
  const { hasPermission } = useLocationPermission();

  const { theme } = useTheme();
  const EventTourneyStyles = createStyles(theme);

  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });

  useEffect(() => {
    if (selectedItem?.id === CountString.count2) {
      getEventsLeaguesList();
    } else {
      getEventsTeamLeaguesList();
    }

    return () => {
      setEventsLeagues([]);
    };
  }, [hasPermission]);

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      setLocation(position);
    } catch (error) {}
  }, []);

  useEffect(() => {
    if (hasPermission) {
      fetchLocation();
    }

    return () => {};
  }, [hasPermission]);

  const searchLeagues = () => {
    Linking.openURL(Links.SEARCH_LEAGUE_URL);
  };

  const searchTeamLeagues = () => {
    Linking.openURL(Links.SEARCH_TEAM_LEAGUE_URL);
  };
  const handleGoToSetting = async () => {
    try {
      const enabled = await DeviceInfo.isLocationEnabled();
      if (isiOS) {
        if (enabled) {
          Linking.openURL(OPEN_APP_SETTINGS);
        } else {
          Linking.openURL(OPEN_LOCATION_SETTINGS);
        }
      } else {
        if (enabled) {
          openSettings();
        } else {
          Linking.openSettings().catch(() => {});
        }
      }
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GPS_ON_OFF);
    }
  };

  return (
    <View>
      {!location?.latitude && !isLocationFetching ? (
        <View style={EventTourneyStyles.accessLocationContainer}>
          <LocationDeniedView
            handleGoToSetting={handleGoToSetting}
            buttonLabel={t('Labels.exploreScreen.AllowAccess')}
            title={t('Labels.exploreScreen.NoLocationGameText')}
          />
        </View>
      ) : (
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
                <ActivityIndicatorComponent
                  visible
                  withModal={false}
                  style={EventTourneyStyles.loaderStyle}
                  color={theme.colors.loaderColor}
                />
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
      )}
    </View>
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
  return <EventLeagueCard key={index} onPress={searchLeagueItem} {...item} />;
};

export default EventLeagueItem;
