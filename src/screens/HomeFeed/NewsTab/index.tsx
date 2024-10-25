import React, { useEffect, useState } from 'react';
import NewsList from '../NewsList';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color, Keys } from '@constants/common';
import { useGetZones } from '@redux/hooks/useGetZones';
import { RefreshControl, ScrollView } from 'react-native';
import LocationGrantedPopup from '@components/LocationGrantedPopup';
import LocationModal from '@components/LocationModal';
import { requestPermission, storeData } from '@utils/authUtils';
import { Affirmatives } from '@enums/ENUM';
import { styles } from 'navigators/TabNavigatorStyle';
import globalStyles from '@styles/globalStyles';

const NewsTab = () => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  const { zonesData, fetchZones } = useGetZones();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [askLocationPermission, setAskLocationPermission] = useState(false);
  const [showPermissionGranted, setShowPermissionGranted] = useState(false);
  
  useEffect(() => {
    fetchHomeFeedNews();
    setTimeout(() => {
      checkLocationPermission()
    }, 4000);
    // fetchZones() // Need to clear the functionality to fetch Ad acc to zone ID.
  }, []);

  const checkLocationPermission = async() => {
    const isLocationPermission = await requestPermission();
    if(isLocationPermission !== Affirmatives.YES)
      setAskLocationPermission(true)
  }

  const onRefresh = async() => {
    setIsRefreshing(true)
    fetchHomeFeedNews();
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1000);
  }

  const closeGrantedPopUp = () => { setShowPermissionGranted(false) }

  const closePermissionPopUp = () => { setAskLocationPermission(false) }

  const handleMayBeLater = () => { closePermissionPopUp() };

  const handleAllow = async () => {
    // Allow location permission logic
    storeData(Keys.LOCATION_PERMISSION, Affirmatives.YES);
    closePermissionPopUp()
    setShowPermissionGranted(true)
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
      {askLocationPermission ? 
        <LocationModal
          handleMayBeLater={handleMayBeLater}
          handleAllow={handleAllow}
        /> : null
      }
      {showPermissionGranted ? <LocationGrantedPopup handleContinue={closeGrantedPopUp} /> : null}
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
