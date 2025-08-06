import React, { useEffect, useState, useRef } from 'react';
import { View, FlatList } from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import ListItem from './ListItem';
import { CourtListingProps } from './Types/types';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  PointValue,
  Spacing,
  windowHeight,
} from '@constants/common';
import { setShowSignupModal } from '@redux/reducers/bottomTabActionSlice';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens';
import { isGuestUser } from '@utils/authRoles';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useFetchCombinedCourts } from '@redux/hooks/useFetchCombinedCourts';
import PaginationFooter from '@components/PaginationFooter';
import { RootState } from '@redux/store';
import { Court } from '../SelectCourtsTimeView/Types/types';
import SearchBar from '@components/NewSearchBar';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { useFetchLocation } from '@hooks/useFetchLocation';
import LocationDeniedView from '@components/LocationDeniedView';
import { handleGoToSetting } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
const AddCourt = ({
  handleClose,
  onSaveCourts,
  singleSelectCourt,
  selectedLocation,
}: CourtListingProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const isGuestLogin = isGuestUser();
  const [selectedCourts, setSelectedCourts] = useState([]);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const { t } = useTranslation();
  const preferred_locations =
    useSelector(
      (state: RootState) =>
        state?.reducer?.userStatus?.status?.preferred_locations,
    ) ?? '';
  const { courtsData, loading, loadMoreCourts, loadingMore, hasMoreData } =
    useFetchCombinedCourts();
  const listData = courtsData?.locations;

  const [location, setLocation] = useState(null);

  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });

  const onEndReachedCalledDuringMomentum = useRef(false);
  useEffect(() => {
    if (
      !loading &&
      courtsData?.locations?.length > 0 &&
      (filteredData?.length > 0 || listData?.length > 0)
    ) {
      setHasLoadedOnce(true);
    }
  }, [loading, courtsData, filteredData, listData]);
  useEffect(() => {
    if (selectedLocation && selectedLocation?.length > 0) {
      setSelectedCourts(selectedLocation);
    }
  }, [selectedLocation, selectedCourts]);

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredData(listData);
    } else {
      const filtered = listData?.filter(court =>
        court?.court_name.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [searchText, listData]);

  useEffect(() => {
    const preSelectedCourts = listData?.filter(court =>
      (preferred_locations || []).some(
        preferred => preferred.location_id === court.location_id,
      ),
    );

    setSelectedCourts(
      preSelectedCourts?.map(court => ({
        court_id: court?.court_id,
        court_name: court?.court_name,
        location_id: court?.location_id,
      })),
    );
  }, [listData, preferred_locations]);

  const handleSearch = value => setSearchText(value);

  const handleSelectCourt = (court: Court) => {
    if (singleSelectCourt) {
      singleSelectCourt(court);
      setSelectedCourts([court]);
    } else {
      setSelectedCourts(prevSelected => {
        const exists = prevSelected.some(
          selectedCourt => selectedCourt?.location_id === court?.location_id,
        );
        if (exists) {
          return prevSelected?.filter(
            selectedCourt => selectedCourt?.location_id !== court?.location_id,
          );
        }
        return [
          ...prevSelected,
          {
            court_id: court?.court_id,
            court_name: court?.court_name,
            location_id: court?.location_id,
          },
        ];
      });
    }
  };

  useEffect(() => {
    onSaveCourts(selectedCourts);
  }, [selectedCourts, onSaveCourts]);

  const addCourtPress = () => {
    if (isGuestLogin) {
      setShowSignupModal(true);
    } else {
      handleClose ? handleClose() : null;
      navigate(ADD_COURT_NAVIGATOR, { screen: ADD_NEW_COURT });
    }
  };

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreCourts();
    }
  };

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  return (
    <View style={styles.centeredView}>
      <View style={styles.modalView}>
        <View style={styles.textView}>
          <Text
            content={t('Labels.setStatus.Select_Courts')}
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            color={theme.colors.text}
            lineHeight={Spacing.large3}
            style={{ marginBottom: 12 }}
          />
          <SearchBar
            searchText={searchText}
            handleSearch={handleSearch}
            placeHolder={t('Placeholders.SEARCH_COURT')}
          />
          {loading ? (
            <View style={{ top: windowHeight / 2 }}>
              <ActivityIndicatorComponent visible={isLocationFetching} />
            </View>
          ) : null}
          {!location?.latitude && !isLocationFetching && (
            <View style={styles.accessLocationContainer}>
              <LocationDeniedView
                customStyle={styles.margin0}
                handleGoToSetting={handleGoToSetting}
                buttonLabel={t('Labels.exploreScreen.AllowAccess')}
                title={t('Labels.exploreScreen.NoLocationCourtText')}
              />
            </View>
          )}
          {hasLoadedOnce &&
            (courtsData?.locations?.length === 0 ||
              (filteredData?.length === CountInt.count0 &&
                listData?.length > CountInt.count0)) && (
              <NoCourtData addCourtPress={addCourtPress} />
            )}

          <FlatList
            data={filteredData}
            contentContainerStyle={styles.courtListContainerStyle}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) =>
              item?.court_id?.toString() || index.toString()
            }
            renderItem={({ item }) => (
              <ListItem
                item={item}
                handleSelectCourt={() => handleSelectCourt(item)}
                selectedCourts={selectedCourts}
              />
            )}
            onEndReachedThreshold={PointValue.point5}
            onEndReached={handleLoadMore}
            onMomentumScrollBegin={resetMomentumFlag}
            ListFooterComponent={() =>
              loadingMore ? <PaginationFooter /> : null
            }
          />
        </View>
      </View>
    </View>
  );
};

export default AddCourt;
