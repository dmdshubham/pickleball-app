import React, { useEffect, useState, useCallback } from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { styles } from './styles';
import { Buttons, Labels } from '@constants/labels';
import { ADD_COURT_SUCCESS, ADD_NEW_COURT } from '@constants/screens';
import OnboardingFooter from '@components/Footer/Onboarding';
import AddCourtAddress from './AddCourtAddress';
import AddCourtDetails from './AddCourtDetails';
import StepHeader from '@components/StepHeader';
import globalStyles from '@styles/globalStyles';
import { useAmenities } from '@redux/hooks/useAmenities';
import { useNetlinesAndSurfaces } from '@redux/hooks/useNetlines';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import useAddCourtDetails from '@redux/hooks/useAddCourtDetails';
import { CourtDetails } from './AddCourtDetails/Types';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { ButtonRole, FontWeight, Spacing } from '@constants/common';
import { replace } from '@utils/navUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { MapLocationEventProps } from '../../types/common';
import { FontSizes } from '../../constants/common';

const initialCourtDetails: CourtDetails = {
  locationName: '',
  availabilities: [
    { day: '', start_time: '', end_time: '', description: '', play_type: '' },
  ],
  amenity_ids: [],
  netline_ids: [],
  surface_feature_ids: [],
  number_of_outdoor_courts: 0,
  number_of_indoor_courts: 0,
  total_courts: 0,
  longitude: 0,
  latitude: 0,
  description: '',
  location_owner: '',
  type: '',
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
};

// eslint-disable-next-line complexity
const AddNewCourt: React.FC = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  const [showMap, setShowMap] = useState(true);
  const [autoSuggestLocation, setAutoSuggestLocation] = useState<any | null>(
    null,
  );

  const { getAmenitiesData } = useAmenities();
  const { getNetlinesAndSurfaceData } = useNetlinesAndSurfaces();
  const { loading, sendCourtDetails, data } = useAddCourtDetails();
  const userData = useSelector(
    (state: any) => state.reducer.getUserDetails.userData,
  );
  const { courtPicData } = useSelector(state => state?.reducer?.courtImage);
  const [buttonRole, setButtonRole] = useState<ButtonRole>(ButtonRole.default);
  const [isLocationValid, setIsLocationValid] = useState<boolean>(false);
  const userProps = useUserTrackingProps();
  const [mapLocation, setMapLocation] = useState<any | null>(null);

  const [courtDetails, setCourtDetails] =
    useState<CourtDetails>(initialCourtDetails);
  const [locationId, setLocationId] = useState(0);

  useEffect(() => {
    if (courtPicData?.url) {
      setCourtDetails(prevDetails => ({
        ...prevDetails,
        photos_videos: [
          {
            ...prevDetails.photos_videos[0],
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
    if (showMap) {
      setShowMap(false);
    } else {
      const resp = await sendCourtDetails(courtDetails);
      const newLocationId = resp?.data?.location_id;
      setLocationId(newLocationId);
      setTimeout(() => {
        replace(ADD_COURT_SUCCESS, { location_id: newLocationId });
        amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
          screenName: ADD_NEW_COURT,
          locationId: newLocationId,
        });
      }, 500);
    }
  }, [courtDetails, navigation, sendCourtDetails, showMap]);

  const handleBackPress = useCallback(() => {
    setShowMap(true);
    setCourtDetails(initialCourtDetails);
  }, [navigation]);

  useEffect(() => {
    getAmenitiesData();
    getNetlinesAndSurfaceData();
  }, []);

  useEffect(() => {
    const isValid = !!autoSuggestLocation || !!mapLocation;
    setIsLocationValid(isValid);
  }, [autoSuggestLocation, mapLocation]);

  const validateFields = useCallback(() => {
    const {
      locationName,
      amenity_ids,
      netline_ids,
      total_courts,
      type,
      court_name,
    } = courtDetails;

    if (
      locationName.trim() &&
      amenity_ids.length &&
      netline_ids.length &&
      total_courts > 0 &&
      type.trim() &&
      court_name.trim() &&
      isLocationValid
    ) {
      setButtonRole(ButtonRole.primary);
    } else {
      setButtonRole(ButtonRole.default);
    }
  }, [courtDetails, autoSuggestLocation]);

  useEffect(() => {
    validateFields();
  }, [courtDetails, autoSuggestLocation, validateFields]);

  const handleAutoSuggestLocation = useCallback((details: any) => {
    setAutoSuggestLocation(details);
    handleCourtDetailsChange({
      longitude: details?.geometry?.location?.lng ?? 0,
      latitude: details?.geometry?.location?.lat ?? 0,
      full_address: details?.formatted_address || '',
      city: details?.address_components?.[0]?.short_name,
      street_address: details?.formatted_address || '',
      country: details?.address_components?.[3]?.short_name ?? '',
      state: details?.address_components?.[2]?.short_name ?? '',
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
      });
    },
    [handleCourtDetailsChange],
  );

  const handlePlusRedirect = () => {
    if (showMap) {
      setShowMap(false);
    }
  };
  return (
    <CommonSafeAreaView>
      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : (
        <View style={styles.container}>
          <View style={styles.subContainer}>
            <StepHeader
              heading={'Labels.addCourt.Add_New_Court'}
              subHeading={
                showMap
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
            />
          )}
          <OnboardingFooter
            backTitle={'Buttons.CANCEL'}
            nextTitle={showMap ? 'Buttons.NEXT' : 'Buttons.SAVE'}
            role={showMap && isLocationValid ? ButtonRole.primary : buttonRole}
            onBackPress={handleBackPress}
            onNextPress={handleNext}
            isNextDisable={
              showMap && isLocationValid
                ? false
                : buttonRole == ButtonRole.default
                  ? true
                  : false
            }
          />
        </View>
      )}
    </CommonSafeAreaView>
  );
};

export default AddNewCourt;
