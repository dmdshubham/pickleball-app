import React, { useEffect, useState, useCallback, useRef } from 'react';
import { View, FlatList } from 'react-native';
import { Color, Fonts, FontSizes, FontWeight, Steps } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Labels } from '@constants/labels';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProgressView from '../../components/ProgressView';
import StepHeader from '../../components/StepHeader';
import CourtsData from '../StepSix/courtsData.json'; // TODO: once API ready will remove this and the file
import Text from '@components/Text';
import { useDispatch, useSelector } from 'react-redux';
import { setCourts } from '@redux/reducers/courtsSlice';
import { styles } from './styles';
import ListItem from './ListItem';
import SearchBar from './SearchBar';

const StepSeven = () => {
  const dispatch = useDispatch();
  const courts = useSelector((state) => state.courts.courts);
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState(CourtsData);

  useEffect(() => {
    const fetchedCourts = CourtsData;
    dispatch(setCourts(fetchedCourts));
  }, [dispatch]);

  const handleSearch = useCallback((text) => {
    setSearchText(text);
    const filtered = courts.filter((court) =>
      court.name.toLowerCase().includes(text.toLowerCase()) ||
      court.location.address.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredData(filtered);
  }, [courts]);

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <View style={styles.topViewContainer}>
        <ProgressView step={Steps.Step7} totalSteps={Steps.Step8} />
        <StepHeader heading={Labels.onboarding.Step_Seven_Heading} subHeading={Labels.onboarding.Step_Seven_Subeading} />
      </View>
      <View style={styles.flatListContainer}>
        <View style={styles.viewPadding}>
          <SearchBar searchText={searchText} handleSearch={handleSearch} />
          <Text
            content={Labels.onboarding.Cant_Find_Court}
            links={[
              {
                text: Labels.onboarding.Add_Court,
                onPress: () => { },
                style: { color: Color.arcticLime },
              },
            ]}
            fontFamily={Fonts.sfPro}
            fontSize={FontSizes.fontMedium1}
            fontWeight={FontWeight.normal}
            style={{ marginBottom: 24 }}
          />
          <FlatList
            data={filteredData}
            keyExtractor={(item) => item.court_id.toString()}
            renderItem={({ item }) => <ListItem item={item} />}
          />
        </View>
      </View>
      <View style={styles.footerContainer}>
        <OnboardingFooter
          onBackPress={() => { }}
          onNextPress={() => { }}
        />
      </View>
    </View>
  );
};

export default StepSeven;
