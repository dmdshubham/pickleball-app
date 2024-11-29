import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, Animated } from 'react-native';
import { useDispatch } from 'react-redux';
import ToggleButton from '@components/Button/ToggleButton';
import { Steps } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import AnimatedView from './AnimatedView';
import CustomMap from '@components/CustomMap';
import NoCourtData from './NoCourtData';
import ProgressView from '@components/ProgressView';
import CourtsList from '../../components/CourtsList';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import {
  ADD_COURT_NAVIGATOR,
  ADD_NEW_COURT,
  APP,
  PROFILE_AVAILABILITY,
  PROFILE_FAV_COURTS,
  PROFILE_SET_LOCATION,
} from '@constants/screens';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useHandleSearchCourt } from './hooks/useHandleSearchCourt';
import { useSetCourtData } from './hooks/useSetCourtdata';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useFetchLocation } from '@hooks/useFetchLocation';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { navigate } from '@utils/navUtils';

const ProfileFavCourts = ({ route }) => {
  const { radius, courts } = route.params;
  const {
    favCourtData,
    loading,
    toggleFavourite,
    getFavCourtLocationData,
    getFavCourt,
  } = useFavCourtLocation();

  const [favCourtIds, setFavCourtIds] = useState([]);
  const dispatch = useDispatch();
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const navigation = useNavigation();
  const userProps = useUserTrackingProps();

  useEffect(() => {
    getFavCourt();
  }, []);

  useSetCourtData({ setFilteredData, setFavCourtIds, courts, favCourtData });

  useFetchLocation({ setLocation });

  const handleNavigation = () => {
    toggleFavourite(favCourtIds);
    navigation.navigate(PROFILE_AVAILABILITY);
    amplitudeTrackEvent(amplitudeEvents.NEXT_CLICK, userProps, {
      screenName: PROFILE_FAV_COURTS,
    });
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
    if (favCourtIds?.length) {
      // TODO : Fixed crash for now, but need to restore favCourtIds on goBack.
      if (favCourtIds.includes(id)) {
        setFavCourtIds(favCourtIds.filter(item => item !== id));
      } else {
        setFavCourtIds([...favCourtIds, id]);
      }
    } else {
      setFavCourtIds([id]);
    }
  };
  const addCourtPress = () => {
    navigate(APP, {
      screen: ADD_COURT_NAVIGATOR,
      params: {
        screen: ADD_NEW_COURT,
      },
    });
  };
  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.topViewContainer}>
          <ProgressView step={Steps.Step7} totalSteps={Steps.Step8} />
        </View>
        <AnimatedView
          scrollY={scrollY}
          searchText={searchText}
          handleSearch={handleSearch}
        />

        <ActivityIndicatorComponent visible={loading} />
        <View style={styles.flatListContainer}>
          {isListView ? (
            <View style={styles.viewPadding}>
              {filteredData.length === 0 && (
                <NoCourtData addCourtPress={addCourtPress} />
              )}
              <CourtsList
                filteredData={filteredData}
                handleToggleFavourite={handleToggleFavourite}
                favCourtIds={favCourtIds}
                scrollEnabled
              />
            </View>
          ) : (
            <View style={styles.mapStyles}>
              <CustomMap
                location={location}
                radius={radius}
                courts={courts}
                showBottomSheet={true}
                favCourtIds={favCourtIds}
              />
            </View>
          )}
        </View>
        {filteredData.length > 0 ? (
          <ToggleButton isListView={isListView} toggleView={toggleView} />
        ) : null}
        <View style={styles.footerContainer}>
          <OnboardingFooter
            onBackPress={() => {
              navigation.goBack();
              amplitudeTrackEvent(amplitudeEvents.BACK_CLICK, userProps, {
                screenName: PROFILE_FAV_COURTS,
              });
            }}
            onNextPress={handleNavigation}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default ProfileFavCourts;
