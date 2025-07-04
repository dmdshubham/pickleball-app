import React, { useEffect, useState, useRef } from 'react';
import { View } from 'react-native';
import { createStyle } from './styles';
import Text from '@components/Text';
import ListItem from './ListItem';
import { CourtListingProps } from './Types/types';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { Color, PointValue } from '@constants/common';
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
import { FlatList } from 'react-native-gesture-handler';
import { useFetchLocation } from '@hooks/useFetchLocation';
import NoLocationCourt from '@assets/images/noLocationCourt';
import LocationDeniedView from '@components/LocationDeniedView';
import { handleGoToSetting } from '@utils/commonUtils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTheme } from '@styles/theme/ThemeProvider';

const AddCourt = ({
  handleClose,
  onSaveCourts,
  singleSelectCourt,
  selectedLocation,
}: CourtListingProps) => {
  const { theme } = useTheme();
  const styles = createStyle(theme);
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const isGuestLogin = isGuestUser();
  const [selectedCourts, setSelectedCourts] = useState([]);
  const { t } = useTranslation();
  const preferred_locations =
    useSelector(
      (state: RootState) =>
        state?.reducer?.userStatus?.status?.preferred_locations,
    ) ?? '';

  const { courtsData, loading, loadMoreCourts, loadingMore, hasMoreData } =
    useFetchCombinedCourts();
  const listData = courtsData?.locations;
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [location, setLocation] = useState<any>(null);
  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
    isRefreshing,
  });

  const onEndReachedCalledDuringMomentum = useRef(false);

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
    <>
      {loading ? (
        <ActivityIndicatorComponent withModal={false} visible={loading} />
      ) : (
        <>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View style={styles.textView}>
                <SearchBar
                  searchText={searchText}
                  handleSearch={handleSearch}
                  placeHolder={'Placeholders.SEARCH_COURT'}
                />
                <Text
                  content={t('Labels.onboarding.Cant_Find_Court')}
                  links={[
                    {
                      text: t('Labels.onboarding.Add_Court'),
                      onPress: addCourtPress,
                      style: { color: theme.colors.primary },
                    },
                  ]}
                  style={styles.textBottomSpace}
                />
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
              {!location?.latitude && !isLocationFetching && (
                <View style={styles.noLocationContainer}>
                  <NoLocationCourt />
                  <LocationDeniedView
                    handleGoToSetting={() => {
                      handleGoToSetting();
                      handleClose ? handleClose() : null;
                    }}
                    buttonLabel={t('Labels.exploreScreen.AllowAccess')}
                    title={t('Labels.exploreScreen.NoLocationCourtText')}
                  />
                </View>
              )}
            </View>
          </View>
        </>
      )}
    </>
  );
};

export default AddCourt;
