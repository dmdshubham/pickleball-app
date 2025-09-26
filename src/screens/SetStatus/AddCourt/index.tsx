import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  Keyboard,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { createStyle } from './styles';
import Text from '@components/Text';
import ListItem from './ListItem';
import { CombineCourtLocationProps, CourtListingProps } from './Types/types';
import {
  Color,
  CountInt,
  Durations,
  Fonts,
  FontSizes,
  MapRadius,
  Opacity,
  PAYWALL_OFFERINGS,
  PointValue,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { setShowSignupModal } from '@redux/reducers/bottomTabActionSlice';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens';
import { isGuestUser } from '@utils/authRoles';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import PaginationFooter from '@components/PaginationFooter';
import { AppDispatch, RootState } from '@redux/store';
import { Court } from '../SelectCourtsTimeView/Types/types';
import { FlatList } from 'react-native-gesture-handler';
import NoLocationCourt from '@assets/images/noLocationCourt';
import LocationDeniedView from '@components/LocationDeniedView';
import { handleGoToSetting } from '@utils/commonUtils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTheme } from '@styles/theme/ThemeProvider';
import { LimeGreenCrossIcon, PlusBlack, Search } from '@assets/images';
import {
  GooglePlacesAutocompleteRef,
  GooglePlacesAutocomplete,
} from 'react-native-google-places-autocomplete';
import { ShowGlobalToast } from '@utils/toastProvider';
import Config from 'react-native-config';
import { ClearButtonMode, Status } from '@enums/ENUM';
import { fetchCombineCourts } from '@redux/reducers/courtsSlice';
import { useLocation } from '@hooks/useLocation';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { validationDataLocations } from '../../../models/combinedCourtsModel';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import * as screens from '@constants/screens';
import { usePaywall } from '@hooks/usePaywall';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const AddCourt = ({
  handleClose,
  onSaveCourts,
  singleSelectCourt,
  selectedLocation,
  routeFromName,
}: CourtListingProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useTheme();
  const styles = createStyle(theme);
  const isGuestLogin = isGuestUser();
  const { t } = useTranslation();
  const { userData } = useGetUserDetails();
  const preferred_locations =
    useSelector(
      (state: RootState) =>
        state?.reducer?.userStatus?.status?.preferred_locations,
    ) ?? '';
  const { lat, long, loading: locationLoading } = useLocation();

  const [location, setLocation] = useState<{
    lat: number | null;
    long: number | null;
  }>({
    lat: lat,
    long: long,
  });
  const [showPlacesList, setShowPlacesList] = useState<boolean>(false);
  const [indicatorLoading, setIndicatorLoading] = useState<boolean>(false);
  const [selectedCourts, setSelectedCourts] = useState([]);
  const [searchText, setSearchText] = useState<string>('');
  const [filteredData, setFilteredData] = useState<CombineCourtLocationProps[]>(
    [],
  );
  const googlePlacesRef = useRef<GooglePlacesAutocompleteRef>(null);
  const [courtsData, setCourtsData] = useState<CombineCourtLocationProps[]>();
  const [isLocationSelected, setIsLocationSelected] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [hasMoreData, setHasMoreData] = useState<boolean>(true);
  const [isFocused, setIsFocused] = useState(false);
  const willing_to_travel_miles =
    userData?.willing_to_travel_miles ?? MapRadius;
  const hasFetched = useRef(false);

  const userProps = useUserTrackingProps();

  const { checkAlreadyCreatedCourt, isCourtCountChecking } = useFetchCourts();

  const hasUnlimitedAccess =
    !!userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS ||
    !!userData?.role_permissions?.GAME_MAKER_ADMIN;

  const { triggerPaywall, isSubscribed } = usePaywall();

  const handleNavigationToAddCourt = () => {
    handleClose ? handleClose() : null;
    navigate(ADD_COURT_NAVIGATOR, {
      screen: ADD_NEW_COURT,
      params: { routeFrom: routeFromName },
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

  useEffect(() => {
    setLocation({
      lat: lat,
      long: long,
    });
    const apiParams = {
      lat: lat,
      long: long,
      willing_to_travel_miles: willing_to_travel_miles,
    };
    if (!hasFetched.current && lat && long && willing_to_travel_miles) {
      _handleGetCombineCourts(apiParams, CountInt.count1, true);
      hasFetched.current = true;
    }
  }, [lat]);

  const _handleGetCombineCourts = useCallback(
    (
      params: {
        lat: number;
        long: number;
        willing_to_travel_miles: number;
      },
      page: number,
      isLoading: boolean,
    ) => {
      if (isLoading) {
        setIndicatorLoading(isLoading);
      } else {
        setLoadingMore(true);
      }
      dispatch(
        fetchCombineCourts({
          params: params,
          page: page,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            const validatedData = validationDataLocations(res.payload);
            const newCourts = validatedData?.locations || [];
            if (newCourts.length > CountInt.count0) {
              setCourtsData(prevData => [...(prevData || []), ...newCourts]);
              if (newCourts.length < CountInt.count25) {
                setHasMoreData(false);
              }
            } else {
              setHasMoreData(false);
            }
          }
        })
        .finally(() => {
          setIndicatorLoading(false);
          setLoadingMore(false);
        });
    },
    [dispatch],
  );

  const onEndReachedCalledDuringMomentum = useRef(false);

  useEffect(() => {
    if (selectedLocation && selectedLocation?.length > 0) {
      setSelectedCourts(selectedLocation);
    }
  }, [selectedLocation, selectedCourts]);

  useEffect(() => {
    if (searchText && courtsData && !isLocationSelected) {
      const filteredResults = courtsData.filter(court =>
        court?.court_name?.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredData(filteredResults);
    } else {
      setFilteredData(courtsData || []);
    }
  }, [searchText, courtsData, isLocationSelected]);

  useEffect(() => {
    const preSelectedCourts = courtsData?.filter(court =>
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
  }, [courtsData, preferred_locations]);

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
        screenName: screens.EXPLORE_FEED,
      });
    }
  };
  const handleLoadMore = () => {
    if (
      hasMoreData &&
      !loadingMore &&
      !onEndReachedCalledDuringMomentum.current
    ) {
      onEndReachedCalledDuringMomentum.current = true;
      const nextPage = page + CountInt.count1;
      setPage(nextPage);
      if (location.lat && location.long) {
        _handleGetCombineCourts(
          {
            lat: location.lat,
            long: location.long,
            willing_to_travel_miles: willing_to_travel_miles,
          },
          nextPage,
          false,
        );
      }
    }
  };

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  const handleClear = () => {
    setSearchText('');
    setIsLocationSelected(false);
    googlePlacesRef.current?.setAddressText('');
    setPage(CountInt.count1);
    setHasMoreData(true);
  };

  const handlePlaceSelect = (details: any) => {
    if (details?.geometry?.location) {
      const apiParams = {
        lat: details.geometry?.location.lat,
        long: details.geometry?.location.lng,
        willing_to_travel_miles,
      };
      setLocation({
        lat: details.geometry?.location.lat,
        long: details.geometry?.location.lng,
      });
      setIsLocationSelected(true);
      setSearchText(details.formatted_address || details.name || '');
      setPage(CountInt.count1); // Reset page to 1
      setHasMoreData(true); // Reset hasMoreData
      setCourtsData([]); // Clear previous data
      _handleGetCombineCourts(apiParams, 1, true);
    }
  };

  const itemSeparatorComponent = () => <View style={styles.itemSeparator} />;

  return (
    <>
      {locationLoading ? (
        <ActivityIndicatorComponent
          withModal={false}
          visible={locationLoading}
        />
      ) : (
        <>
          <View style={styles.centeredView}>
            <TouchableWithoutFeedback
              onPress={() => {
                Keyboard.dismiss();
                setShowPlacesList(false); // hide list on outside tap
              }}>
              <View style={styles.modalView}>
                <TouchableWithoutFeedback onPress={() => { }}>
                  <View style={styles.suggestionsContainer}>
                    <GooglePlacesAutocomplete
                      ref={googlePlacesRef}
                      listViewDisplayed={showPlacesList}
                      placeholder={t('Placeholders.SEARCH_PLACEHOLDER')}
                      keepResultsAfterBlur={false}
                      onPress={(data, details = null) => {
                        if (details) {
                          handlePlaceSelect(details);
                        }
                      }}
                      onFail={error => {
                        ShowGlobalToast(
                          error,
                          ToastEnumType.error,
                          Durations.Intermidiate,
                          ToastEnumType.modal,
                        );
                      }}
                      query={{
                        key: `${Config.GOOOGLE_KEY}`,
                        language: 'en',
                      }}
                      fetchDetails={true}
                      disableScroll={true}
                      textInputProps={{
                        placeholderTextColor: Color.dimGray,
                        value: searchText,
                        onChangeText: text => {
                          setSearchText(text);
                          if (text === '') {
                            setIsLocationSelected(false);
                          }
                        },
                        clearButtonMode: ClearButtonMode.never,
                        onFocus: () => setIsFocused(true),
                        onBlur: () => setIsFocused(false),
                      }}
                      renderRightButton={() =>
                        searchText ? (
                          <TouchableOpacity
                            activeOpacity={Opacity.opacity7}
                            onPress={handleClear}>
                            <LimeGreenCrossIcon color={theme.colors.primary} />
                          </TouchableOpacity>
                        ) : (
                          <Search color={theme.colors.primary} />
                        )
                      }
                      styles={{
                        textInputContainer: [
                          styles.textInputContainer,
                          isFocused && {
                            borderColor: theme.colors.focusBorderColor,
                          },
                        ],
                        textInput: styles.textInput,
                        listView: styles.listView,
                        description: styles.description,
                        row: styles.row,
                        poweredContainer: styles.poweredContainer,
                      }}
                    />
                  </View>
                </TouchableWithoutFeedback>
                <View
                  style={[
                    styles.textView,
                    indicatorLoading && styles.contentWhenLoading,
                  ]}>
                  <View style={styles.textRowContainer}>
                    <Text
                      fontFamily={Fonts.interRegular}
                      fontSize={FontSizes.fontSmall4}
                      lineHeight={Spacing.large2}
                      content={t('Labels.onboarding.Cant_Find_Court')}
                    />
                    <TouchableOpacity
                      onPress={addCourtPress}
                      activeOpacity={Opacity.opacity7}
                      style={styles.addLocationWrapper}>
                      <Text
                        fontFamily={Fonts.workSansRegular}
                        fontSize={FontSizes.fontSmall4}
                        lineHeight={Spacing.large2}
                        color={theme.colors.primary}
                        content={t('Labels.scramble.addLocation')}
                      />
                      <PlusBlack color={theme.colors.primary} />
                    </TouchableOpacity>
                  </View>
                  {indicatorLoading ? (
                    <ActivityIndicatorComponent
                      withModal={false}
                      visible={indicatorLoading}
                    />
                  ) : (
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
                      ItemSeparatorComponent={itemSeparatorComponent}
                    />
                  )}
                </View>
                {!lat && !locationLoading && (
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
            </TouchableWithoutFeedback>
          </View>
        </>
      )}
    </>
  );
};

export default AddCourt;
