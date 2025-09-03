/* eslint-disable complexity */
import { getLocationByID } from '@apis/Services/courtsApiService';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import OnboardingFooter from '@components/Footer/Onboarding';
import StepHeader from '@components/StepHeader';
import {
  ButtonRole,
  Durations,
  FontWeight,
  Spacing,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import * as screens from '@constants/screens';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import {
  NavigationProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import useAddCourtDetails from '@redux/hooks/useAddCourtDetails';
import { useAmenities } from '@redux/hooks/useAmenities';
import { useNetlinesAndSurfaces } from '@redux/hooks/useNetlines';
import globalStyles from '@styles/globalStyles';
import { isValidUrl } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import { t } from 'i18next';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { FontSizes } from '../../constants/common';
import {
  CountryCodeListProps,
  MapLocationEventProps,
} from '../../types/common';
import AddCourtAddress from './AddCourtAddress';
import AddCourtDetails from './AddCourtDetails';
import { CourtDetails } from './AddCourtDetails/Types';
import { createStyles } from './styles';
import { getCountryStateZip } from './utils';
import { resetCourtImageData } from '@redux/reducers/courtImageSlice';
import { defaultCountryObj } from '../../data/DummyDataList';
import { useTheme } from '@styles/theme/ThemeProvider';

const initialCourtDetails: CourtDetails = {
  location_availabilities: [
    { day: '', start_time: '', end_time: '', description: '', play_type: '' },
  ],
  amenity_ids: [],
  netline_ids: [],
  surface_feature_ids: [],
  number_of_outdoor_courts: null,
  number_of_indoor_courts: null,
  total_courts: 0,
  longitude: 0,
  latitude: 0,
  description: '',
  location_owner: '',
  type: 'Public',
  website: '',
  phone: '',
  country: '',
  zipcode: '',
  state: '',
  city: '',
  street_address: '',
  full_address: '',
  court_name: '',
  photos_videos: [
    {
      photo_link: '',
      video_link: '',
      isPhotoUploaded: false,
      isVideoUploaded: false,
    },
  ],
  badges: '',
  is_club: true,
  court_type_ids: [],
  accepts_reservations: false,
  state_id: '',
  country_id: '',
};

// eslint-disable-next-line complexity
const AddNewCourt: React.FC = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  const route = useRoute();
  const { isEdit = false, courtId = null, routeFrom } = route.params || {};
  const [showMap, setShowMap] = useState(isEdit ? false : true);
  const [autoSuggestLocation, setAutoSuggestLocation] = useState<any | null>(
    null,
  );

  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const dispatch = useDispatch();
  const { getAmenitiesData } = useAmenities();
  const { getNetlinesAndSurfaceData, getCourtType, getCourtSurface } =
    useNetlinesAndSurfaces();
  const { loading, sendCourtDetails, data, updateCourtDetails } =
    useAddCourtDetails();
  const userData = useSelector(
    (state: any) => state.reducer.getUserDetails.userData,
  );
  const { courtPicData } = useSelector(state => state?.reducer?.courtImage);
  const [buttonRole, setButtonRole] = useState<ButtonRole>(ButtonRole.default);
  const [isLocationValid, setIsLocationValid] = useState<boolean>(false);
  const [isFieldsValid, setIsFieldsValid] = useState<boolean>(false);
  const userProps = useUserTrackingProps();
  const [mapLocation, setMapLocation] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [isLocationSavedPopup, setIsLocationSavedPopup] =
    useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps>(defaultCountryObj);

  const [courtDetails, setCourtDetails] =
    useState<CourtDetails>(initialCourtDetails);
  const [locationId, setLocationId] = useState(0);

  useEffect(() => {
    const fetchLocationDetails = async () => {
      try {
        const data = await getLocationByID(courtId);
        const locationData = data?.location?.[0];

        const rawPhone = locationData?.phone || '';
        const cleanedPhone = rawPhone.includes(' ')
          ? rawPhone.split(' ')[1]
          : rawPhone;

        setCourtDetails({
          ...locationData,
          surface_feature_ids:
            locationData?.surface_features?.map(surface => surface.ID) || [],
          amenity_ids:
            locationData?.amenities?.map(amenity => amenity.ID) || [],
          court_type_ids:
            locationData?.court_types?.map(courtType => courtType.id) || [],
          phone: cleanedPhone,
        });
      } catch {
      } finally {
        setIsLoading(false);
      }
    };
    if (courtId && isEdit) {
      setIsLoading(true);
      fetchLocationDetails();
    }
  }, [courtId, isEdit]);

  useEffect(() => {
    if (courtPicData?.url) {
      setCourtDetails(prevDetails => ({
        ...prevDetails,
        photos_videos: [
          {
            ...prevDetails?.photos_videos?.[0],
            photo_link: courtPicData.url,
            isPhotoUploaded: true,
          },
        ],
      }));
    }
  }, [courtPicData]);

  const handleCourtDetailsChange = useCallback(
    (newDetails: Partial<CourtDetails>) => {
      setCourtDetails(prevDetails => ({
        ...prevDetails,
        ...newDetails,
        location_owner: userData?.first_name || '',
      }));
    },
    [autoSuggestLocation, userData],
  );

  const handleNext = useCallback(async () => {
    if (isEdit) {
      if (courtDetails?.website) {
        if (!isValidUrl(courtDetails.website)) {
          ShowGlobalToast(
            t('Labels.addCourt.websiteError'),
            ToastEnumType.warning,
            Durations.High,
          );
          return;
        }
      }
      let modifiedObj = courtDetails;
      if (courtDetails?.phone) {
        modifiedObj = {
          ...courtDetails,
          phone: courtDetails.phone,
          country_code: selectedCountry?.international_country_calling_code,
        };
      }
      const resp = await updateCourtDetails(modifiedObj);
      if (resp) {
        const newLocationId = resp?.location_id;
        setLocationId(newLocationId);
        dispatch(resetCourtImageData());
        navigate(screens.COURT_INFO, {
          courtId: newLocationId,
          routeFrom: routeFrom,
        });
      }
    } else {
      if (showMap) {
        setShowMap(false);
      } else {
        if (courtDetails?.website) {
          if (!isValidUrl(courtDetails.website)) {
            ShowGlobalToast(
              t('Labels.addCourt.websiteError'),
              ToastEnumType.warning,
              Durations.High,
            );
            return;
          }
        }
        let modifiedObj = { ...courtDetails };

        if (courtDetails?.phone) {
          modifiedObj = {
            ...courtDetails,
            phone: courtDetails.phone,
            country_code: selectedCountry?.international_country_calling_code,
          };
        }
        if (!courtDetails?.state_id) {
          delete modifiedObj.state_id;
        }
        if (!courtDetails?.country_id) {
          delete modifiedObj.country_id;
        }
        const resp = await sendCourtDetails(modifiedObj);
        if (resp) {
          const newLocationId = resp?.data?.location_id;
          setLocationId(newLocationId);
          dispatch(resetCourtImageData());
          setIsLocationSavedPopup(true);
        }
      }
    }
  }, [courtDetails, navigation, sendCourtDetails, showMap]);
  const handleBackPress = useCallback(() => {
    setCourtDetails(initialCourtDetails);
    setShowMap(true);
    navigation.goBack();
  }, [navigation]);

  useEffect(() => {
    getAmenitiesData();
    (getCourtType(), getCourtSurface());
  }, []);

  useEffect(() => {
    const isValid = !!autoSuggestLocation || !!mapLocation;
    setIsLocationValid(isValid);
  }, [autoSuggestLocation, mapLocation]);

  const validateFields = useCallback(() => {
    const {
      country,
      zipcode,
      state,
      city,
      street_address,
      type,
      court_name,
      is_club,
    } = courtDetails;

    const isValid = !!(
      country.trim() &&
      zipcode.trim() &&
      state.trim() &&
      city.trim() &&
      street_address.trim() &&
      type.trim() &&
      court_name.trim() &&
      is_club != null
    );
    setIsFieldsValid(isValid);
    if (isValid) {
      setButtonRole(ButtonRole.primary);
    } else {
      setButtonRole(ButtonRole.default);
    }
    return isValid;
  }, [courtDetails, autoSuggestLocation]);

  useEffect(() => {
    validateFields();
  }, [courtDetails, autoSuggestLocation, validateFields]);

  const handleAutoSuggestLocation = useCallback((details: any) => {
    setAutoSuggestLocation(details);
    const { country, state, zipcode } = getCountryStateZip(
      details?.address_components,
    );
    handleCourtDetailsChange({
      longitude: details?.geometry?.location?.lng ?? 0,
      latitude: details?.geometry?.location?.lat ?? 0,
      full_address: details?.formatted_address || '',
      city: details?.address_components?.[0]?.short_name,
      street_address: details?.formatted_address || '',
      country: country ?? '',
      state: state ?? '',
      zipcode: zipcode ?? '',
    });
  }, []);

  const handleMapLocation = useCallback(
    (event: MapLocationEventProps) => {
      setMapLocation(event?.addressDetails);
      handleCourtDetailsChange({
        longitude: event?.geometry?.longitude ?? 0,
        latitude: event?.geometry?.latitude ?? 0,
        full_address: event?.addressDetails?.address || '',
        zipcode: event?.addressDetails?.zip ?? '',
        city: event?.addressDetails?.city ?? '',
        street_address: event?.addressDetails?.address ?? '',
        country: event?.addressDetails?.country ?? '',
        state: event?.addressDetails?.state ?? '',
      });
    },
    [handleCourtDetailsChange],
  );

  const handlePlusRedirect = () => {
    if (showMap) {
      setShowMap(false);
    }
  };

  useEffect(() => {
    if (isEdit) {
      setShowMap(false);
    }
  }, [isEdit]);

  const handleYes = () => {
    setIsLocationSavedPopup(false);
    setTimeout(() => {
      navigate(screens.ADD_COURT_NAVIGATOR, {
        screen: screens.ADD_NEW_COURT,
        params: { isEdit: true, courtId: locationId, routeFrom: routeFrom },
      });
    }, Timeout.timeout100);
  };
  const handleNo = () => {
    setIsLocationSavedPopup(false);
    setTimeout(() => {
      if (
        routeFrom === screens.RECORD_GAME_SCREEN ||
        routeFrom === screens.SCRAMBLE_BASIC_INFO
      ) {
        navigation.goBack();
      } else {
        navigate(screens.COURT_INFO, {
          courtId: locationId,
          routeFrom: routeFrom,
        });
      }
    }, Timeout.timeout200);
  };

  return (
    <CommonSafeAreaView>
      {loading || isLoading ? (
        <ActivityIndicatorComponent visible={loading || isLoading} />
      ) : (
        <View style={styles.container}>
          <View style={styles.subContainer}>
            <StepHeader
              heading={
                isEdit
                  ? 'Labels.addCourt.UpdateCourt'
                  : 'Labels.addCourt.Add_New_Court'
              }
              subHeading={
                isEdit
                  ? ''
                  : showMap
                    ? 'Labels.addCourt.Default_View_Subheading'
                    : 'Labels.addCourt.Fill_Court_Details'
              }
              styles={{
                ...globalStyles.width80,
                fontSize: FontSizes.fontLarge2,
                fontWeight: FontWeight.semiBold,
              }}
              subHeadingStyle={{ marginTop: Spacing.small2 }}
            />
          </View>
          {showMap ? (
            <AddCourtAddress
              onSelectLocation={handleAutoSuggestLocation}
              onMapLongPress={handleMapLocation}
              handlePlusRedirect={handlePlusRedirect}
            />
          ) : (
            <AddCourtDetails
              autoSuggestLocation={autoSuggestLocation || mapLocation}
              onDetailsChange={handleCourtDetailsChange}
              changeLocation={() => setShowMap(true)}
              courtDetails={courtDetails}
              selectedCountry={selectedCountry}
              setSelectedCountry={setSelectedCountry}
              isLocationSavedPopup={isLocationSavedPopup}
              setIsLocationSavedPopup={setIsLocationSavedPopup}
              isEdit={isEdit}
              handleYes={handleYes}
              handleNo={handleNo}
            />
          )}
          <OnboardingFooter
            backTitle={'Buttons.CANCEL'}
            nextTitle={
              isEdit
                ? 'Buttons.UPDATE'
                : showMap
                  ? 'Buttons.NEXT'
                  : 'Buttons.SAVE'
            }
            role={
              showMap
                ? ButtonRole.primary
                : isFieldsValid
                  ? ButtonRole.primary
                  : buttonRole
            }
            onBackPress={handleBackPress}
            onNextPress={handleNext}
            isNextDisable={showMap ? false : !isFieldsValid ? true : false}
          />
        </View>
      )}
    </CommonSafeAreaView>
  );
};

export default AddNewCourt;
