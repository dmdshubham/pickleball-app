import React, { useEffect, useState } from 'react';
import NewsList from '../NewsList';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color } from '@constants/common';
import { useGetZones } from '@redux/hooks/useGetZones';
import { RefreshControl, ScrollView } from 'react-native';
import LocationGrantedPopup from '@components/LocationGrantedPopup';
import LocationModal from '@components/LocationModal';

const NewsTab = () => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  const { zonesData, fetchZones } = useGetZones();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [askLocationPermission, setAskLocationPermission] = useState(false);
  const [showPermissionGranted, setShowPermissionGranted] = useState(false);
  useEffect(() => {
    fetchHomeFeedNews();
    setTimeout(() => {
      setAskLocationPermission(true)
    }, 4000);
    // fetchZones() // Need to clear the functionality to fetch Ad acc to zone ID.
  }, []);

  const onRefresh = async() => {
    setIsRefreshing(true)
    await fetchHomeFeedNews();
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1000);
  }

  const closeGrantedPopUp = () => {
    setShowPermissionGranted(false)
  }

  const closePermissionPopUp = () => {
    setAskLocationPermission(false)
  }

  const handleMayBeLater = () => {
    closePermissionPopUp()
  };

  const handleAllow = async () => {
    // Allow location permission logic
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
      {askLocationPermission && 
        <LocationModal
          handleMayBeLater={handleMayBeLater}
          handleAllow={handleAllow}
        />
      }
      {showPermissionGranted && <LocationGrantedPopup handleContinue={closeGrantedPopUp} />}
      {loading && !isRefreshing ? (
        <ActivityIndicatorComponent
          size="large"
          color={Color.white}
          visible={true}
        />
      ) : (
        <NewsList newsData={newsData?.location?.data ?? []} />
      )}
    </ScrollView>
  );
};
export default NewsTab;
