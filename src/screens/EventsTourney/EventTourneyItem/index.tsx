import React, { useCallback, useEffect, useState } from 'react';
import { createStyles } from '../styles';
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
import useLocationPermission from '@hooks/useLocationPermission';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { getCurrentPosition } from '@utils/commonUtils';
import LocationDeniedView from '@components/LocationDeniedView';
import DeviceInfo from 'react-native-device-info';
import { isiOS } from '@constants/platform';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
import { openSettings } from 'react-native-permissions';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

export const EventTourneyList = () => {
  const { tourneyList, loading, getEventsTourneyList, setEventsTourney } =
    useGetEventsTourney();

  const [location, setLocation] = useState(null);
  const { hasPermission } = useLocationPermission();

  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });
  const { theme } = useTheme();
  const EventTourneyStyles = createStyles(theme);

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
  }, [hasPermission]);
  useEffect(() => {
    getEventsTourneyList();
    return () => {
      setEventsTourney([]);
    };
  }, [hasPermission]);

  const searchTournament = () => {
    Linking.openURL(Links.SEARCH_TOURNAMENT_URL);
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
                <ActivityIndicatorComponent
                  visible
                  withModal={false}
                  style={EventTourneyStyles.loaderStyle}
                  color={theme.colors.loaderColor}
                />
              </View>
            ) : (
              <NoEventsCard onPress={searchTournament} />
            )
          }
          scrollEnabled={false}
        />
      )}
    </View>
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
  return <EventTourneyCard key={index} onPress={searchTourneyItem} {...item} />;
};

export default EventTourneyItem;
