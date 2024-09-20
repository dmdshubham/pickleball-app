import { View, TouchableOpacity } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { Labels } from '../../../constants/labels';
import { FilterImg } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import Text from '../../../components/Text';
import {
  FontSizes,
  Fonts,
  MapRadius,
  Spacing,
} from '../../../constants/common';
import { styles } from './styles';
import Filters from '@components/Filters';
import { filterCourtsData } from './filterCourtsData';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useSelector } from 'react-redux';
import { useSetCourtData } from '@screens/ProfileFavCourts/hooks/useSetCourtdata';
import { useFetchLocation } from '@hooks/useFetchLocation';
import CourtsList from '@components/CourtsList';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import ToggleButton from '@components/Button/ToggleButton';
import CustomMap from '@components/CustomMap';

const Courts = () => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState(false);
  const handleClose = () => setIsVisibleGamesNear(false);

  const courts = useSelector(state => state?.reducer?.courts?.courts);

  const {
    favCourtData,
    getFavCourt,
  } = useFavCourtLocation();

  const [favCourtIds, setFavCourtIds] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    getFavCourt();
  }, []);

  useSetCourtData({ setFilteredData, setFavCourtIds, courts, favCourtData });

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

  return (
    <View style={styles.container}>
      <View style={styles.hrFlex}>
        <Text
          content={Labels.exploreScreen.CourtsNearBy}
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
            />
          </View>
        ) : (
          <View style={styles.mapView}>
            <CustomMap
              location={location}
              radius={MapRadius}
              courts={courts}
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
