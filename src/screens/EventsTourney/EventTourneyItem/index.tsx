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
import { CountInt, CountString } from '@constants/common';
import useLocationPermission from '@hooks/useLocationPermission';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { getCurrentPosition, handleGoToSetting } from '@utils/commonUtils';
import LocationDeniedView from '@components/LocationDeniedView';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import { DropdownItemProps } from '@components/CustomDropdown/Types';

export const EventTourneyList = ({
  selectedItem,
}: {
  selectedItem: DropdownItemProps;
}) => {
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

  const getLocationAccessTitle = () => {
    if (selectedItem?.id === CountString.count2) {
      return t('Labels.exploreScreen.NoLocationLeaguesNearText');
    } else if (selectedItem?.id === CountString.count3) {
      return t('Labels.exploreScreen.NoLocationTeamLeaguesNearText');
    } else {
      return t('Labels.exploreScreen.NoLocationEventsNearText');
    }
  };

  return (
    <View>
      {!location?.latitude && !isLocationFetching ? (
        <View style={EventTourneyStyles.accessLocationContainer}>
          <LocationDeniedView
            handleGoToSetting={handleGoToSetting}
            buttonLabel={t('Labels.exploreScreen.AllowAccess')}
            title={getLocationAccessTitle()}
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
