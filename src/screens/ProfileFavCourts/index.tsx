import React, { useEffect, useState, useCallback, useRef } from 'react';
import { View, SafeAreaView, Animated, ScrollView } from 'react-native';
import { Color, Fonts, FontSizes, Steps } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Labels, Placeholders } from '@constants/labels';
import Text from '@components/Text';
import { useDispatch } from 'react-redux';
import { styles } from './styles';
import CustomMap from '@components/CustomMap';
import ToggleButton from '@components/Button/ToggleButton';
import { useNavigation } from '@react-navigation/native';
import NoCourtData from './NoCourtData';
import { PROFILE_AVAILABILITY } from '@constants/screens';
import ProgressView from '@components/ProgressView';
import { getHeaderHeight, getFontSize, getTextOpacity } from './utils';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import RenderCourtData from './RenderCourtData';
import { useHandleSearchCourt } from './hooks/useHandleSearchCourt';
import { useFetchLocation } from './hooks/useFetchLocation';
import AnimatedView from './AnimatedView';

const ProfileFavCourts = ({ route }) => {
  const { favCourtData, loading, toggleFavourite } = useFavCourtLocation();

  const [favCourtIds, setFavCourtIds] = useState([]);
  const dispatch = useDispatch();
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const navigation = useNavigation();
  const { radius } = route.params;

  // it will remove once implement court APIs
  // useEffect(() => {
  //   const fetchedCourts = CourtsData;
  //   dispatch(setCourts(fetchedCourts));
  // }, [dispatch]);

  useEffect(() => {
    setFilteredData(favCourtData.data);
  }, [favCourtData.data]);
  useFetchLocation({ setLocation });

  const handleNavigation = () => {
    toggleFavourite(favCourtIds);
    navigation.navigate(PROFILE_AVAILABILITY);
  };

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

  const handleSearch = useHandleSearchCourt({
    filteredData,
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
            <CustomMap
              location={location}
              radius={radius}
              courts={filteredData}
              showBottomSheet={true}
            />
          )}
        </View>
      </ScrollView>
      {filteredData.length > 1 ? <ToggleButton isListView={isListView} toggleView={toggleView} /> : null}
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
