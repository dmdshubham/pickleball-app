import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, SafeAreaView, Animated, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import ToggleButton from '@components/Button/ToggleButton';
import { Color, Steps, windowHeight } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import AnimatedView from './AnimatedView';
import CustomMap from '@components/CustomMap';
import NoCourtData from './NoCourtData';
import ProgressView from '@components/ProgressView';
import RenderCourtData from './RenderCourtData';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { PROFILE_AVAILABILITY } from '@constants/screens';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useHandleSearchCourt } from './hooks/useHandleSearchCourt';
import { useSetCourtData } from './hooks/useSetCourtdata';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useFetchLocation } from '@hooks/useFetchLocation';

const ProfileFavCourts = ({ route }) => {
  const {
    favCourtData,
    loading,
    toggleFavourite,
    getFavCourtLocationData,
    courts,
    getFavCourt,
  } = useFavCourtLocation();

  const [favCourtIds, setFavCourtIds] = useState([]);
  const dispatch = useDispatch();
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const navigation = useNavigation();
  const { radius } = route.params;

  useEffect(() => {
    const params =
      '?q=texas&centre_at_lat=33.019844&centre_at_long=-96.698883&radius_in_meters=10000&fiter_by=city'; //Tempprary fixes will update in next PR
    getFavCourtLocationData(params);
    getFavCourt();
  }, []);
  useSetCourtData({ setFilteredData, setFavCourtIds, courts, favCourtData });

  useFetchLocation({ setLocation });

  const handleNavigation = () => {
    toggleFavourite(favCourtIds);
    navigation.navigate(PROFILE_AVAILABILITY);
  };

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

  const handleSearch = useHandleSearchCourt({
    courts,
    setSearchText,
    setFilteredData,
  });

  const scrollY: Animated.Value = useRef(new Animated.Value(0)).current;

  const handleToggleFavourite = (id: string) => {
    if (favCourtIds.includes(id)) {
      setFavCourtIds(favCourtIds.filter(item => item !== id));
    } else {
      setFavCourtIds([...favCourtIds, id]);
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />

      <View style={styles.topViewContainer}>
        <ProgressView step={Steps.Step7} totalSteps={Steps.Step8} />
      </View>
      <AnimatedView
        scrollY={scrollY}
        searchText={searchText}
        handleSearch={handleSearch}
      />
      <ScrollView
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false },
        )}>
        <ActivityIndicatorComponent
          size="large"
          color={Color.white}
          visible={loading}
        />
        <View style={styles.flatListContainer}>
          {isListView ? (
            <View style={styles.viewPadding}>
              {filteredData.length === 0 && <NoCourtData />}
              <RenderCourtData
                filteredData={filteredData}
                handleToggleFavourite={handleToggleFavourite}
                favCourtIds={favCourtIds}
              />
            </View>
          ) : (
            <View style={styles.mapView}>
              <CustomMap
                location={location}
                radius={radius}
                courts={courts}
                showBottomSheet={true}
              />
            </View>
          )}
        </View>
      </ScrollView>
      {filteredData.length > 1 ? (
        <ToggleButton isListView={isListView} toggleView={toggleView} />
      ) : null}
      <View style={styles.footerContainer}>
        <OnboardingFooter
          onBackPress={() => {
            navigation.goBack();
          }}
          onNextPress={handleNavigation}
        />
      </View>
    </View>
  );
};

export default ProfileFavCourts;
