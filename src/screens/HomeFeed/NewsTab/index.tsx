import React, { useCallback, useEffect, useMemo, useState } from 'react';
import NewsList from '../NewsList';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color, Keys } from '@constants/common';
import { useGetZones } from '@redux/hooks/useGetZones';
import { Linking, RefreshControl, ScrollView } from 'react-native';
import LocationGrantedPopup from '@components/LocationGrantedPopup';
import LocationModal from '@components/LocationModal';
import { requestPermission, storeData } from '@utils/authUtils';
import { Affirmatives } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import { isiOS } from '@constants/platform';
import { OPEN_APP_SETTINGS } from '@constants/settingConstants';
import { openSettings } from 'react-native-permissions';
import useLocationPermission from '@hooks/useLocationPermission';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useFocusEffect } from '@react-navigation/native';

const NewsTab = () => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  const { zonesData, fetchZones } = useGetZones();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [askLocationPermission, setAskLocationPermission] = useState(false);
  const [showPermissionGranted, setShowPermissionGranted] = useState(false);
  const [isLocationAccessPopupOpened, setIsLocationAccessPopupOpened] =
    useState(false);

  const hasPermission = useLocationPermission();

  const isHasPermissionCanBeCheck = useMemo(() => {
    return typeof hasPermission === 'boolean';
  }, [hasPermission]);

  useEffect(() => {
    fetchHomeFeedNews();
    setTimeout(() => {
      checkLocationPermission();
    }, 4000);
    // fetchZones() // Need to clear the functionality to fetch Ad acc to zone ID.
  }, [hasPermission]);

  const checkLocationPermission = async () => {
    const isLocationPermission = await requestPermission();
    if (
      isHasPermissionCanBeCheck &&
      !hasPermission &&
      isLocationPermission !== Affirmatives.YES
    ) {
      setIsLocationAccessPopupOpened(true);
      setAskLocationPermission(true);
    }
  };

  const checkGrantLocationPermission = async () => {
    const isLocationPermission = await requestPermission();
    if (
      hasPermission &&
      isLocationPermission !== Affirmatives.YES &&
      isLocationAccessPopupOpened
    ) {
      setTimeout(() => {
        setShowPermissionGranted(true);
      }, 1000);
    }
  };

  useEffect(() => {
    if (hasPermission) {
      checkGrantLocationPermission();
    }
  }, [hasPermission]);

  const onRefresh = async () => {
    setIsRefreshing(true);
    fetchHomeFeedNews();
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  const closeGrantedPopUp = async () => {
    storeData(Keys.LOCATION_PERMISSION, Affirmatives.YES);
    setShowPermissionGranted(false);
  };

  const closePermissionPopUp = () => {
    setAskLocationPermission(false);
  };

  const handleMayBeLater = async () => {
    storeData(Keys.LOCATION_PERMISSION, Affirmatives.YES);
    closePermissionPopUp();
  };

  const handleAllow = async () => {
    try {
      if (isiOS) {
        Linking.openURL(OPEN_APP_SETTINGS);
      } else {
        openSettings();
      }
    } catch (error) {
    } finally {
      closePermissionPopUp();
    }
  };

  return (
    <ScrollView
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          tintColor={Color.white}
          colors={[Color.white]}
        />
      }>
      {askLocationPermission && (
        <LocationModal
          handleMayBeLater={handleMayBeLater}
          handleAllow={handleAllow}
        />
      )}

      {showPermissionGranted && (
        <LocationGrantedPopup handleContinue={closeGrantedPopUp} />
      )}

      {loading && !isRefreshing ? (
        <ActivityIndicatorComponent
          visible={true}
          style={globalStyles.indicatorOverlay}
        />
      ) : (
        <NewsList newsData={newsData?.location?.data ?? []} />
      )}
    </ScrollView>
  );
};
export default NewsTab;
