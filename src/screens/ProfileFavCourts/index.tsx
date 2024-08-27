import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  SafeAreaView,
  Animated,
  ScrollView,
} from 'react-native';
import { Color, Fonts, FontSizes, Steps } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Labels, Placeholders } from '@constants/labels';
import Text from '@components/Text';
import { useDispatch, useSelector } from 'react-redux';
import { setCourts } from '@redux/reducers/courtsSlice';
import { styles } from './styles';
import ListItem from './ListItem';
import SearchBar from './SearchBar';
import CustomMap from '@components/CustomMap';
import ToggleButton from '@components/Button/ToggleButton';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getCurrentPosition } from '@utils/commonUtils';
import NoCourtData from './NoCourtData';
import { PROFILE_AVAILABILITY } from '@constants/screens';
import CourtsData from '../../data/courtsData.json'; // TODO: once API ready will remove this and the file
import ProgressView from '@components/ProgressView';
import { getHeaderHeight, getFontSize, getTextOpacity } from './utils';

const ProfileFavCourts = () => {
  const dispatch = useDispatch();
  const courts = useSelector(state => state.courts.courts);
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState(CourtsData);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const navigation = useNavigation();
  const route = useRoute();

  const { radius } = route.params;

  useEffect(() => {
    const fetchedCourts = CourtsData;
    dispatch(setCourts(fetchedCourts));
  }, [dispatch]);

  useEffect(() => {
    setFilteredData(courts);
  }, [courts]);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const position = await getCurrentPosition();
        setLocation(position);
      } catch (error) {
        console.log(error);
      }
    };
    fetchLocation();
  }, []);

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

  const handleSearch = useCallback(
    text => {
      setSearchText(text);
      if (text === '') {
        setFilteredData(courts);
      } else {
        const filtered = courts.filter(
          court =>
            court.name.toLowerCase().includes(text.toLowerCase()) ||
            court.location.address.toLowerCase().includes(text.toLowerCase()),
        );
        setFilteredData(filtered);
      }
    },
    [courts],
  );

  const scrollY: Animated.Value = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <View style={styles.topViewContainer}>
        <ProgressView step={Steps.Step7} totalSteps={Steps.Step8} />
      </View>
      <Animated.View
        style={[{ height: getHeaderHeight(scrollY) }, styles.animatedView]}>
        <Animated.Text
          style={[styles.animatedHeading, { fontSize: getFontSize(scrollY) }]}>
          {Labels.onboarding.Step_Seven_Heading}
        </Animated.Text>
        <Animated.Text
          style={[
            styles.animatedSubHeading,
            { opacity: getTextOpacity(scrollY) },
          ]}>
          {Labels.onboarding.Step_Seven_Subeading}
        </Animated.Text>
        <SearchBar
          searchText={searchText}
          handleSearch={handleSearch}
          placeHolder={Placeholders.SEARCH_COURT}
        />
        <Text
          content={Labels.onboarding.Cant_Find_Court}
          links={[
            {
              text: Labels.onboarding.Add_Court,
              onPress: () => {},
              style: { color: Color.arcticLime },
            },
          ]}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontMedium1}
          style={styles.textBottomSpace}
        />
      </Animated.View>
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
              <FlatList
                data={filteredData}
                keyExtractor={item => item.court_id.toString()}
                renderItem={({ item }) => <ListItem item={item} />}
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
          onNextPress={() => {
            navigation.navigate(PROFILE_AVAILABILITY);
          }}
        />
      </View>
    </View>
  );
};

export default ProfileFavCourts;
