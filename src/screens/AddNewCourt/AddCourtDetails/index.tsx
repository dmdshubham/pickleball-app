/* eslint-disable indent */
/* eslint-disable complexity */
import {
  ChevronDown,
  ChevronUp,
  LimeGreenCrossIcon,
  Search,
} from '@assets/images';
import CountryCodePicker from '@components/CountryCodePicker';
import Text from '@components/Text';
import Input from '@components/TextInput';
import {
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Length,
  ONLY_NUMBER_REGEX,
  Opacity,
  PAYWALL_OFFERINGS,
  Spacing,
  Thickness,
  Timeout,
  Width,
} from '@constants/common';
import { useAuth } from '@redux/hooks/useAuth';
import { RootState } from '@redux/store';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  LayoutAnimation,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import {
  clubOrCourtData,
  countryPhoneLengthArr,
  courtAccessItems,
  courtPublicPrivateData,
} from '../../../data/DummyDataList';
import { createStyles } from './styles';
import UploadCourtImage from './UploadCourtImage';

import AccordionSection from '@components/AccordionSection';
import CommonAlertModal from '@components/CommonAlertModal';
import CustomeDropDown from '@components/CustomeDropDown';
import DynamicRadioButton from '@components/RadioButton';
import ToggleSwitch from '@components/ToggleSwitch';
import TouchableOpacity from '@components/Touchable';
import { Labels } from '@constants/labels';
import { ClearButtonMode, CourtDetailField, KeyboardType } from '@enums/ENUM';
import { usePaywall } from '@hooks/usePaywall';
import { useStateAndCountry } from '@redux/hooks/useStateAndCountry';
import Config from 'react-native-config';
import {
  GooglePlaceData,
  GooglePlaceDetail,
  GooglePlacesAutocomplete,
} from 'react-native-google-places-autocomplete';
import { findCountryByTitle } from '../utils';
import { AddCourtDetailsProps, CourtDetails } from './Types';
import { isiOS } from '@constants/platform';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';

const AddCourtDetails: React.FC<AddCourtDetailsProps> = ({
  onDetailsChange,
  courtDetails,
  selectedCountry,
  setSelectedCountry,
  isLocationSavedPopup,
  setIsLocationSavedPopup,
  isEdit,
  handleYes,
  handleNo,
}) => {
  const { amenities } = useSelector(
    (state: RootState) => state?.reducer?.amenities,
  );
  const { courtType, courtSurface } = useSelector(
    (state: RootState) => state?.reducer?.netlines,
  );

  const { checkAlreadyCreatedCourt } = useFetchCourts();

  const { t } = useTranslation();
  const { getAllCountries, getAllState } = useStateAndCountry();
  const scrollViewRef = useRef<ScrollView>(null);
  const [isFullView, setIsFullView] = useState<boolean>(false);
  const { country, state, loading } = useSelector(
    (state: RootState) => state?.reducer?.stateAndCountry,
  );
  const hasMounted = useRef(false);
  const [addressExpanded, setAddressExpanded] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const onDetailsChangeRef = useRef(onDetailsChange);
  const googlePlacesRef = useRef<any>(null);
  const [isFlatListVisible, setIsFlatListVisible] = useState<boolean>(false);

  useEffect(() => {
    onDetailsChangeRef.current = onDetailsChange;
  }, [onDetailsChange]);

  const toggleExpand = (): void => {
    setAddressExpanded(!addressExpanded);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  };

  const { isSubscribed, triggerPaywall, isPaywallReady } = usePaywall();

  const validateField = useCallback(
    (fieldName: string, value: any): boolean => {
      switch (fieldName) {
        case CourtDetailField.COURT_NAME:
          return value && value.trim().length > 0;
        case CourtDetailField.STREET_ADDRESS:
          return value && value.trim().length > 0;
        case CourtDetailField.CITY:
          return value && value.trim().length > 0;
        case CourtDetailField.COUNTRY:
          return value && value.trim().length > 0;
        case CourtDetailField.STATE:
          return value && value.trim().length > 0;
        case CourtDetailField.ZIPCODE:
          return value && value.trim().length > 0;
        case CourtDetailField.TYPE:
          return value && value.trim().length > 0;
        case CourtDetailField.IS_CLUB:
          return value !== null && value !== undefined;
        default:
          return true;
      }
    },
    [],
  );

  useEffect(() => {
    const newFieldErrors: Record<string, boolean> = {};
    newFieldErrors.court_name = !validateField(
      CourtDetailField.COURT_NAME,
      courtDetails.court_name,
    );
    newFieldErrors.street_address = !validateField(
      CourtDetailField.STREET_ADDRESS,
      courtDetails.street_address,
    );
    newFieldErrors.city = !validateField(
      CourtDetailField.CITY,
      courtDetails.city,
    );
    newFieldErrors.country = !validateField(
      CourtDetailField.COUNTRY,
      courtDetails.country,
    );
    newFieldErrors.state = !validateField(
      CourtDetailField.STATE,
      courtDetails.state,
    );
    newFieldErrors.zipcode = !validateField(
      CourtDetailField.ZIPCODE,
      courtDetails.zipcode,
    );
    newFieldErrors.type = !validateField(
      CourtDetailField.TYPE,
      courtDetails.type,
    );
    newFieldErrors.is_club = !validateField(
      CourtDetailField.IS_CLUB,
      courtDetails.is_club,
    );

    setFieldErrors(newFieldErrors);
  }, [courtDetails, validateField]);

  useEffect(() => {
    getAllCountries();
  }, []);

  useEffect(() => {
    if (isEdit) {
      setIsFullView(true);
      setAddressExpanded(true);
    }
  }, [isEdit]);

  useEffect(() => {
    if (courtDetails?.country) {
      getAllState({ country: courtDetails?.country });
    }
  }, [courtDetails?.country]);

  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const _handleToggleModal = () => {
    setShowCountryModal(false);
  };
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const getMaxNumberLength = useCallback(
    (code: string) => {
      const countryData = countryPhoneLengthArr.find(
        item => item.countryCode === code,
      );
      return countryData ? countryData.numberLength : Length.length15;
    },
    [countryPhoneLengthArr],
  );

  const maxNumberLength = getMaxNumberLength(
    selectedCountry?.international_country_calling_code,
  );

  useEffect(() => {
    fetchCountryCodeList();
  }, []);

  const handleCourtType = useCallback(
    async (item: Item) => {
      const courtCount = await checkAlreadyCreatedCourt();
      const courtTypeValue = t(item?.id || '');

      if (courtCount?.owned_courts_count === CountInt.count0 || isSubscribed) {
        onDetailsChangeRef.current({ type: courtTypeValue });
      } else {
        if (!isPaywallReady) {
          return;
        }
        const didSubscribe = await triggerPaywall({
          offeringKey: PAYWALL_OFFERINGS.ADD_COURT,
          onAlreadySubscribed: () => {
            onDetailsChangeRef.current({ type: courtTypeValue });
          },
          onClose: () => {
            onDetailsChangeRef.current({ type: t('Public') });
          },
        });

        if (didSubscribe) {
          onDetailsChangeRef.current({ type: courtTypeValue });
        } else {
          onDetailsChangeRef.current({ type: t('Public') });
        }
      }
    },
    [
      onDetailsChangeRef,
      t,
      isSubscribed,
      isPaywallReady,
      checkAlreadyCreatedCourt,
      triggerPaywall,
    ],
  );

  const handleIsCourtOrClub = useCallback(
    (item: Item) => {
      onDetailsChangeRef.current({ is_club: item?.isClub ?? false });
    },
    [onDetailsChangeRef],
  );

  const selectedAmenity = useCallback(
    (item: any) => {
      onDetailsChangeRef.current({ amenity_ids: item });
    },
    [onDetailsChangeRef],
  );

  const selectedCourtType = useCallback(
    (item: any) => {
      onDetailsChangeRef.current({ court_type_ids: item });
    },
    [onDetailsChangeRef],
  );

  const selectedSurface = useCallback(
    (item: any) => {
      onDetailsChangeRef.current({ surface_feature_ids: item });
    },
    [onDetailsChangeRef],
  );

  const selectedAccess = useCallback(
    (item: Item) => {
      onDetailsChangeRef.current({ badges: item?.toString?.() || '' });
    },
    [onDetailsChangeRef],
  );

  const handleAcceptReservation = (isEnabled: boolean) => {
    onDetailsChangeRef.current({ accepts_reservations: isEnabled });
  };

  useEffect(() => {
    if (CountryCodeList.length > Length.length0 && courtDetails?.country) {
      const result = findCountryByTitle(CountryCodeList, courtDetails.country);
      if (setSelectedCountry && result) {
        setSelectedCountry(result);
      }
    }
  }, [courtDetails?.country, CountryCodeList, setSelectedCountry]);

  const getContainerStyle = useCallback(
    (fieldName: string) => {
      const hasError = fieldErrors[fieldName];
      return {
        borderColor: hasError
          ? theme.colors.errorBorderColor
          : theme.colors.border,
        borderWidth: BorderWidth.small1,
      };
    },
    [fieldErrors, theme.colors],
  );

  const query = useMemo(
    () => ({
      key: `${Config.GOOOGLE_KEY}`,
      language: 'en',
    }),
    [],
  );

  const [inputValue, setInputValue] = useState(
    isEdit && courtDetails?.street_address ? courtDetails.street_address : '',
  );

  const collapsedAddress = useMemo(() => {
    const { street_address, city, state, country, zipcode } = courtDetails;
    return [street_address, city, state, country, zipcode]
      .filter(Boolean)
      .join(', ');
  }, [courtDetails]);

  useEffect(() => {
    hasMounted.current = true;
  }, []);

  const handleInputChange = (text: string) => {
    setInputValue(text);
  };

  const handleAddressSelect = useCallback(
    (data: GooglePlaceData, details: GooglePlaceDetail | null) => {
      if (details) {
        const addressComponents = details.address_components as any[];
        const streetNumber = details?.name || '';
        const route =
          addressComponents.find((c: any) => c.types.includes('route'))
            ?.long_name || '';
        const streetAddress = `${streetNumber} ${route}`.trim();
        const city =
          addressComponents.find((c: any) => c.types.includes('locality'))
            ?.long_name || '';
        const state =
          addressComponents.find((c: any) =>
            c.types.includes('administrative_area_level_1'),
          )?.long_name || '';
        const country =
          addressComponents.find((c: any) => c.types.includes('country'))
            ?.long_name || '';
        const zipCode =
          addressComponents.find((c: any) => c.types.includes('postal_code'))
            ?.long_name || '';
        setInputValue(streetAddress);
        const latitude = details?.geometry?.location?.lat;
        const longitude = details?.geometry?.location?.lng;
        setIsFlatListVisible(false);
        onDetailsChange({
          ...courtDetails,
          street_address: streetAddress,
          latitude: latitude,
          longitude: longitude,
          city,
          state,
          country,
          zipcode: zipCode,
        });
      }
    },
    [courtDetails, onDetailsChange],
  );

  const isShowError = useMemo(
    () =>
      !addressExpanded &&
      (fieldErrors.city ||
        fieldErrors.country ||
        fieldErrors.state ||
        fieldErrors.zipcode),
    [addressExpanded, fieldErrors],
  );

  useEffect(() => {
    setInputValue(collapsedAddress);
  }, [addressExpanded, courtDetails.street_address, collapsedAddress]);

  const handleClearAddress = () => {
    handleInputChange('');
    googlePlacesRef.current?.setAddressText('');
    googlePlacesRef.current?.clear?.();
    googlePlacesRef.current?.blur();
    setInputValue('');
  };
  const scrollRef = useRef<ScrollView>(null);

  return (
    <KeyboardAvoidingView
      style={styles.flex1}
      behavior={isiOS ? 'padding' : undefined}
      keyboardVerticalOffset={isiOS ? 10 : 0}>
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={{
            paddingBottom: isiOS ? Spacing.xxLarge3 : Height.height200,
          }}
          onContentSizeChange={() => {
            scrollRef?.current?.scrollToEnd({ animated: true });
          }}
          ref={scrollViewRef}
          style={styles.scrollStyle}
          showsVerticalScrollIndicator={false}>
          <Input
            value={courtDetails.court_name}
            onChangeText={value =>
              onDetailsChangeRef.current({ court_name: value })
            }
            placeholder={'Labels.exploreScreen.VanuePlaceholder'}
            label={'Labels.exploreScreen.VenueName'}
            containerStyle={[
              styles.innerInputStyle,
              getContainerStyle(CourtDetailField.COURT_NAME),
            ]}
            inputStyle={styles.inputStyle}
            parentStyle={styles.parentStyle}
          />

          <View>
            <Text
              content={t('Labels.addCourt.Address')}
              style={[styles.label, styles.marginTop10]}
            />
            <View style={styles.addressInputContainer}>
              <View>
                <Pressable
                  style={[
                    styles.addressInnerInputStyle,
                    getContainerStyle('street_address'),
                  ]}
                  onPress={() => {
                    googlePlacesRef.current?.focus();
                  }}>
                  <GooglePlacesAutocomplete
                    ref={googlePlacesRef}
                    placeholder={t('Labels.addCourt.AddressPlaceholder')}
                    onPress={handleAddressSelect}
                    // listViewDisplayed={false}
                    query={query}
                    autoFocus={false}
                    fetchDetails={true}
                    disableScroll={true}
                    allowFontScaling={false}
                    textInputProps={{
                      allowFontScaling: false,
                      value: inputValue,
                      onChangeText: handleInputChange,
                      clearButtonMode: ClearButtonMode.never,
                      style: styles.searchInputStyle,
                      placeholderTextColor: Color.dimGray,
                      onFocus: () => {
                        setIsFlatListVisible(true);
                      },
                    }}
                    renderRow={rowData => (
                      <Text
                        allowFontScaling={false}
                        style={styles.description}
                        content={rowData.description}
                      />
                    )}
                    renderRightButton={() =>
                      inputValue ? (
                        <Pressable
                          onPress={() => {
                            handleClearAddress();
                          }}>
                          <LimeGreenCrossIcon color={theme.colors.primary} />
                        </Pressable>
                      ) : (
                        <Search color={theme.colors.primary} />
                      )
                    }
                    styles={{
                      textInputContainer: styles.textInputContainer,
                      textInput: styles.textInput,
                      listView: styles.listView,
                      description: styles.description,
                      row: styles.row,
                      poweredContainer: styles.poweredContainer,
                    }}
                  />
                </Pressable>
              </View>

              <TouchableOpacity
                style={styles.toggleContainerStyle}
                onPress={() => toggleExpand()}>
                {addressExpanded ? (
                  <ChevronUp width={Width.width24} strokeWidth={Width.width4} />
                ) : (
                  <ChevronDown
                    width={Width.width24}
                    strokeWidth={Width.width4}
                  />
                )}
              </TouchableOpacity>
            </View>
            {addressExpanded && (
              <>
                <View style={styles.inputContainerStyle}>
                  <Input
                    value={courtDetails?.street_address}
                    onChangeText={value =>
                      onDetailsChangeRef.current({ street_address: value })
                    }
                    placeholder={'Labels.addCourt.address1Placeholder'}
                    label={'Labels.onboarding.address1'}
                    containerStyle={[
                      styles.innerInputStyle,
                      getContainerStyle(CourtDetailField.CITY),
                    ]}
                    inputStyle={styles.inputStyle}
                    parentStyle={styles.parentStyle}
                  />
                </View>
                <View style={styles.inputContainerStyle}>
                  <Input
                    value={courtDetails?.city}
                    onChangeText={value =>
                      onDetailsChangeRef.current({ city: value })
                    }
                    placeholder={'Labels.addCourt.CityPlaceholder'}
                    label={'Labels.addCourt.City'}
                    containerStyle={[
                      styles.innerInputStyle,
                      getContainerStyle(CourtDetailField.CITY),
                    ]}
                    inputStyle={styles.inputStyle}
                    parentStyle={styles.parentStyle}
                  />
                </View>
                <View style={styles.inputContainerStyle}>
                  <Text
                    content={t('Labels.addCourt.Country')}
                    style={styles.label}
                  />
                  <CustomeDropDown
                    data={country?.map(item => ({
                      label: item.title,
                      value: item.title,
                      id: item.id,
                    }))}
                    value={courtDetails?.country}
                    onChange={item => {
                      onDetailsChangeRef.current({
                        country: item.label,
                      });
                      onDetailsChangeRef.current({
                        state: '',
                      });
                    }}
                    placeholder={t('Labels.scramble.select')}
                    dropDownStyle={[
                      styles.dropDownStyle,
                      fieldErrors.country && styles.errorStyle,
                    ]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.placeholderStyle}
                    isSearchEnable={true}
                  />
                </View>
                <View style={styles.inputContainerStyle}>
                  <Text
                    content={t('Labels.addCourt.State')}
                    style={styles.label}
                  />
                  <CustomeDropDown
                    data={
                      state?.states?.length > Length.length0
                        ? state?.states?.map((item: any) => ({
                            label: item.title,
                            value: item.title,
                            id: item.id,
                          }))
                        : []
                    }
                    value={courtDetails?.state}
                    onChange={item =>
                      onDetailsChangeRef.current({ state: item.label })
                    }
                    placeholder={t('Labels.addCourt.StatePlaceholder')}
                    dropDownStyle={[
                      styles.dropDownStyle,
                      fieldErrors.state && styles.errorStyle,
                    ]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.placeholderStyle}
                    isSearchEnable={false}
                  />
                </View>
                <View style={styles.inputContainerStyle}>
                  <Input
                    value={courtDetails?.zipcode}
                    onChangeText={value =>
                      onDetailsChangeRef.current({ zipcode: value })
                    }
                    placeholder={'Labels.addCourt.ZipPlaceholder'}
                    label={'Labels.addCourt.Zip'}
                    containerStyle={[
                      styles.innerInputStyle,
                      getContainerStyle(CourtDetailField.ZIPCODE),
                    ]}
                    inputStyle={styles.inputStyle}
                    parentStyle={styles.parentStyle}
                  />
                </View>
              </>
            )}
          </View>
          <View style={styles.zIndexLow}>
            {isShowError && (
              <Text
                style={styles.errorText}
                content={t('Labels.addCourt.errorText')}
              />
            )}
          </View>

          <View style={styles.inputContainerStyle}>
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              content="Labels.onboarding.phoneNumber"
            />
          </View>
          <View style={styles.rowInputWrapper}>
            <TouchableOpacity
              onPress={() => setShowCountryModal(true)}
              activeOpacity={Opacity.opacity8}>
              <View style={styles.countryCodeWrapper}>
                <Text
                  content={
                    selectedCountry?.abbreviation_2_digit +
                    ' ' +
                    selectedCountry?.international_country_calling_code
                  }
                  fontFamily={Fonts.workSansRegular}
                  fontSize={FontSizes.fontMedium1}
                />
                {showCountryModal ? (
                  <ChevronUp
                    pathStroke={theme.colors.arrowColor}
                    strokeWidth={Thickness.small2}
                    height={Dimension.xSmall1}
                    width={Dimension.xSmall1}
                  />
                ) : (
                  <ChevronDown
                    pathStroke={theme.colors.arrowColor}
                    strokeWidth={Thickness.small2}
                    height={Dimension.xSmall1}
                    width={Dimension.xSmall1}
                  />
                )}
              </View>
            </TouchableOpacity>
            <View style={styles.inputWrapper}>
              <Input
                value={courtDetails.phone}
                onChangeText={value => {
                  const numericValue = value.replace(ONLY_NUMBER_REGEX, '');
                  onDetailsChangeRef.current({ phone: numericValue });
                }}
                keyboardType={KeyboardType.PHONE_PAD}
                placeholder={'Placeholders.PHONE_NUMBER'}
                containerStyle={styles.innerInputStyle}
                inputStyle={styles.inputStyle}
                parentStyle={styles.parentStyle}
                maxLength={maxNumberLength}
              />
            </View>
          </View>

          {isFullView && (
            <>
              <View style={styles.inputContainerStyle}>
                <Input
                  value={courtDetails.website}
                  onChangeText={value =>
                    onDetailsChangeRef.current({ website: value })
                  }
                  placeholder={'Labels.exploreScreen.Website'}
                  label={'Labels.exploreScreen.Website'}
                  containerStyle={styles.innerInputStyle}
                  inputStyle={styles.inputStyle}
                  parentStyle={styles.parentStyle}
                />
              </View>
              <View style={styles.inputContainerStyle}>
                <UploadCourtImage selected={courtDetails?.photos_videos?.[0]} />
              </View>
            </>
          )}
          <View style={styles.divider} />
          <View style={styles.zIndexLow}>
            <DynamicRadioButton
              isRow={false}
              data={courtPublicPrivateData}
              selected={{ type: courtDetails?.type }}
              onSelectionChange={handleCourtType}
              disabled={!isPaywallReady}
            />
          </View>
          <View style={styles.divider} />

          <DynamicRadioButton
            isRow={false}
            data={clubOrCourtData}
            selected={{ isClub: courtDetails?.is_club }}
            onSelectionChange={handleIsCourtOrClub}
          />
          <View style={styles.divider} />
          <View style={[styles.toggleContainer]}>
            <Text
              style={styles.normalText}
              content={'Labels.addCourt.AccessReservation'}
            />
            <ToggleSwitch
              isToggled={courtDetails?.accepts_reservations}
              onChangeToggle={handleAcceptReservation}
            />
          </View>

          <View style={styles.inputContainerStyle24}>
            <Input
              value={courtDetails?.number_of_indoor_courts?.toString() || ''}
              onChangeText={value => {
                const numValue = Number(value);
                if (
                  value === '' ||
                  (!isNaN(numValue) &&
                    numValue >= CountInt.count0 &&
                    numValue <= CountInt.count100)
                ) {
                  onDetailsChangeRef.current({
                    number_of_indoor_courts: value === '' ? null : numValue,
                  });
                }
              }}
              placeholder={'Labels.addCourt.numberPlaceholder'}
              label={'Labels.addCourt.NumberOfIndoreCourt'}
              containerStyle={styles.innerInputStyle}
              inputStyle={styles.inputStyle}
              parentStyle={styles.parentStyle}
            />
            <Text
              style={{ marginTop: Spacing.small4 }}
              content={'Labels.addCourt.numberSubTitle'}
            />
          </View>
          <View style={styles.inputContainerStyle24}>
            <Input
              value={courtDetails?.number_of_outdoor_courts?.toString() || ''}
              onChangeText={value => {
                const numValue = Number(value);
                if (
                  value === '' ||
                  (!isNaN(numValue) &&
                    numValue >= CountInt.count0 &&
                    numValue <= CountInt.count100)
                ) {
                  onDetailsChangeRef.current({
                    number_of_outdoor_courts: value === '' ? null : numValue,
                  });
                }
              }}
              placeholder={'Labels.addCourt.numberPlaceholder'}
              label={'Labels.addCourt.NumberOfOutdoorCourt'}
              containerStyle={styles.innerInputStyle}
              inputStyle={styles.inputStyle}
              parentStyle={styles.parentStyle}
            />
            <Text
              style={{ marginTop: Spacing.small4 }}
              content={'Labels.addCourt.numberSubTitle'}
            />
          </View>
          {isFullView && (
            <>
              <View style={styles.divider} />
              <AccordionSection
                title={Labels.addCourt.Access}
                items={courtAccessItems}
                initialCheckedItems={courtDetails.badges}
                selectedValues={selectedAccess}
                isMultiSelect={false}
              />
              <View style={styles.divider} />
              <AccordionSection
                title={Labels.addCourt.Court_Type}
                items={courtType?.data}
                initialCheckedItems={courtDetails.court_type_ids}
                selectedValues={selectedCourtType}
              />
              <View style={styles.divider} />
              <AccordionSection
                title={Labels.addCourt.Amenities}
                items={amenities?.data}
                initialCheckedItems={courtDetails.amenity_ids}
                selectedValues={selectedAmenity}
              />
              <View style={styles.divider} />

              <View>
                <AccordionSection
                  title={Labels.addCourt.Surface}
                  items={courtSurface?.data}
                  initialCheckedItems={courtDetails.surface_feature_ids}
                  selectedValues={selectedSurface}
                />
              </View>
            </>
          )}
        </ScrollView>
        {showCountryModal ? (
          <CountryCodePicker
            countryData={CountryCodeList}
            selectedCountryCode={val => {
              if (setSelectedCountry && val) {
                setSelectedCountry(val);
              }
            }}
            onDismiss={_handleToggleModal}
            onRequestClose={_handleToggleModal}
            isVisible={showCountryModal}
          />
        ) : null}
        <CommonAlertModal
          showBlurBackground
          isSheetVisible={isLocationSavedPopup}
          setSheetVisible={() => handleNo()}
          onPressFilledButton={() => {
            setTimeout(() => {
              handleYes();
            }, Timeout.timeout100);
          }}
          onPressTransparentButton={() => {
            setTimeout(() => {
              handleNo();
            }, Timeout.timeout100);
          }}
          filledButtonTitle="Buttons.YES"
          transparentButtonTitle={'Buttons.NO'}
          buttonDirection={FlexDirection.row}
          content="Alert.locationAlertTitle"
          contentStyle={styles.contentTextStyle}
          isCloseButton={true}
          modalContainerStyle={styles.alertBoxContainer}>
          <Text
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.interRegular}
            content="Alert.locationSavedp1"
            lineHeight={Spacing.large3}
          />
          <View style={styles.paraStyle}>
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.interRegular}
              content="Alert.locationSavedp2"
              lineHeight={Spacing.large3}
            />
          </View>
        </CommonAlertModal>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AddCourtDetails;
