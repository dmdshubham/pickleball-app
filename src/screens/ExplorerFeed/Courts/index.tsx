import { View, TouchableOpacity } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { Labels } from '../../../constants/labels';
import { FilterImg } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import {
  Color,
  FontSizes,
  Fonts,
  MapRadius,
  Spacing,
} from '../../../constants/common';
import { styles } from './styles';
import Filters from '@components/Filters';
import { filterCourtsData } from './filterCourtsData';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useDispatch } from 'react-redux';
import { useFetchLocation } from '@hooks/useFetchLocation';
import CourtsList from '@components/CourtsList';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import ToggleButton from '@components/Button/ToggleButton';
import CustomMap from '@components/CustomMap';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { setCourts } from '@redux/reducers/courtsSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { CourtsProps } from './types';

const Courts = ({searchText}: CourtsProps) => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState(false);
  const handleClose = () => setIsVisibleGamesNear(false);

  const {
    favCourtData,
    getFavCourt,
  } = useFavCourtLocation();

  const [favCourtIds, setFavCourtIds] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    getFavCourt();
  }, []);

  const { courtsData, loading, error } = useFetchCourts(MapRadius);

  useFetchLocation({ setLocation });

  const handleToggleFavourite = (id: string) => {
    if (favCourtIds.includes(id)) {
      setFavCourtIds(favCourtIds.filter(item => item !== id));
    } else {
      setFavCourtIds([...favCourtIds, id]);
    }
  };

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

  useEffect(() => {
    if (courtsData && courtsData.length > 0) {
      setFilteredData(courtsData);
      dispatch(setCourts(courtsData));
    }
  }, [courtsData, dispatch]);

  useEffect(() => {
    const courtsFilteredData = courtsData.filter(
      court => court?.court_name?.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredData(courtsFilteredData);
  }, [searchText, courtsData]);

  return (
    <View style={styles.container}>
      <ActivityIndicatorComponent
        size="large"
        color={Color.white}
        visible={loading}
      />
      <View style={styles.hrFlex}>
        <Text
          content={`${courtsData.length} ${Labels.exploreScreen.CourtsNearBy}`}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          style={[globalStyles.header2, styles.flexGrow]}
        />
        <TouchableOpacity onPress={() => setIsVisibleGamesNear(true)}>
          <FilterImg />
        </TouchableOpacity>
      </View>
      <View
        style={styles.subContainer}>
        {filteredData.length === 0 && <NoCourtData />}
        {isListView ? (
          <View
            style={styles.listView}>
            <CourtsList
              filteredData={filteredData}
              handleToggleFavourite={handleToggleFavourite}
              favCourtIds={favCourtIds}
              onPressCall={true}
            />
          </View>
        ) : (
          <View style={styles.mapView}>
            <CustomMap
              location={location}
              radius={MapRadius}
              courts={filteredData}
              showBottomSheet={true}
              favCourtIds={favCourtIds}
            />
          </View>
        )}
      </View>
      {filteredData.length > 0 ? (
        <ToggleButton
          isListView={isListView}
          toggleView={toggleView}
          bottomPosition={Spacing.large2}
        />
      ) : null}
      {isVisibleGamesNear ? (
        <Filters filterData={filterCourtsData} handleClose={handleClose} />
      ) : null}
    </View>
  );
};

export default Courts;
