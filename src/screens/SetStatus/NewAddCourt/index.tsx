import React, { useEffect, useState, useRef, useCallback } from 'react';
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
  Length,
  PAYWALL_OFFERINGS,
  PointValue,
  Spacing,
  Timeout,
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
import { usePaywall } from '@hooks/usePaywall';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import * as screens from '@constants/screens';
const AddCourt = ({
  handleClose,
  onSaveCourts,
  singleSelectCourt,
  selectedLocation,
  searchPlaceholder,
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
  const [showView, setShowView] = useState(false);

  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });

  const userProps = useUserTrackingProps();
  const { userData } = useGetUserDetails();

  const { checkAlreadyCreatedCourt, isCourtCountChecking } = useFetchCourts();

  const hasUnlimitedAccess =
    !!userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS ||
    !!userData?.role_permissions?.GAME_MAKER_ADMIN;

  const { triggerPaywall, isSubscribed } = usePaywall();

  const handleNavigationToAddCourt = () => {
    navigate(ADD_COURT_NAVIGATOR, {
      screen: ADD_NEW_COURT,
    });
  };

  const openPaywall = useCallback(async () => {
    const didSubscribe = await triggerPaywall({
      offeringKey: PAYWALL_OFFERINGS.ADD_COURT,
      onAlreadySubscribed: () => {
        handleNavigationToAddCourt();
      },
      onClose: () => {
        // logicwhen the user closes the paywall
      },
    });

    if (didSubscribe) {
      handleNavigationToAddCourt();
    }
  }, [triggerPaywall, handleNavigationToAddCourt]);

  const onEndReachedCalledDuringMomentum = useRef(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowView(true);
    }, Timeout.timeout4Sec);

    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (
      !loading &&
      courtsData?.locations?.length > Length.length0 &&
      (filteredData?.length == Length.length0 ||
        listData?.length == Length.length0)
    ) {
      setHasLoadedOnce(true);
    } else {
      setHasLoadedOnce(false);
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

  const addCourtPress = async () => {
    if (isGuestLogin) {
      setShowSignupModal(true);
    } else {
      const courtCount = await checkAlreadyCreatedCourt();
      if (hasUnlimitedAccess || isSubscribed) {
        handleNavigationToAddCourt();
      } else if (
        courtCount?.owned_courts_count >= CountInt.count1 &&
        !isSubscribed
      ) {
        setTimeout(() => {
          openPaywall();
        }, Timeout.timeout100);
      } else {
        handleNavigationToAddCourt();
      }
      amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
        screenName: screens.SET_STATUS,
      });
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
            placeHolder={t(searchPlaceholder) ?? t('Placeholders.SEARCH_COURT')}
          />
          <View style={{ top: windowHeight / 2 }}>
            <ActivityIndicatorComponent
              visible={loading || isLocationFetching}
            />
          </View>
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
          {showView &&
            (hasLoadedOnce ||
              courtsData?.locations?.length === 0 ||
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
