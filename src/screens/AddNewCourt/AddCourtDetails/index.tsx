import { ChevronDown, ChevronUp } from '@assets/images';
import CountryCodePicker from '@components/CountryCodePicker';
import Text from '@components/Text';
import Input from '@components/TextInput';
import {
  CountInt,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Length,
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
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  LayoutAnimation,
  ScrollView,
  TouchableOpacity,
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
import CustomeDropDown from '@components/CustomeDropDown';
import DynamicRadioButton from '@components/RadioButton';
import ToggleSwitch from '@components/ToggleSwitch';
import { Labels } from '@constants/labels';
import { KeyboardType } from '@enums/ENUM';
import { usePaywall } from '@hooks/usePaywall';
import { useStateAndCountry } from '@redux/hooks/useStateAndCountry';
import { findCountryByTitle } from '../utils';
import { CourtDetails } from './Types';
import CommonAlertModal from '@components/CommonAlertModal';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';

interface Item {
  id?: string;
  isClub?: boolean;
  toString?: () => string;
}

interface AddCourtDetailsProps {
  onDetailsChange: (details: Partial<CourtDetails>) => void;
  courtDetails: CourtDetails;
  selectedCountry: string;
  setSelectedCountry?: React.Dispatch<React.SetStateAction<string>>;
}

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

  const { t } = useTranslation();
  const { getAllCountries, getAllState } = useStateAndCountry();
  const scrollViewRef = useRef<ScrollView>(null);
  const [isFullView, setIsFullView] = useState<boolean>(false);
  const { country, state, loading } = useSelector(
    (state: RootState) => state?.reducer?.stateAndCountry,
  );

  const [addressExpanded, setAddressExpanded] = useState(false);

  const toggleExpand = (): void => {
    setAddressExpanded(!addressExpanded);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  };

  const { isSubscribed, triggerPaywall, isPaywallReady } = usePaywall();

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
      if (isSubscribed) {
        onDetailsChange({ type: t(item?.id || '') });
      } else {
        if (!isPaywallReady) {
          return;
        }
        const result = await triggerPaywall({
          offeringKey: PAYWALL_OFFERINGS.ADD_COURT,
          onClose: () => {
            onDetailsChange({ type: t('Public') });
          },
        });

        if (!result) {
          onDetailsChange({ type: t('Public') });
        }
      }
    },
    [onDetailsChange, t, isSubscribed, isPaywallReady],
  );

  const handleIsCourtOrClub = useCallback(
    (item: Item) => {
      onDetailsChange({ is_club: item?.isClub ?? false });
    },
    [onDetailsChange],
  );

  const selectedAmenity = useCallback(
    (item: any) => {
      onDetailsChange({ amenity_ids: item });
    },
    [onDetailsChange],
  );

  const selectedCourtType = useCallback(
    (item: any) => {
      onDetailsChange({ court_type_ids: item });
    },
    [onDetailsChange],
  );

  const selectedSurface = useCallback(
    (item: any) => {
      onDetailsChange({ surface_feature_ids: item });
    },
    [onDetailsChange],
  );

  const selectedAccess = useCallback(
    (item: Item) => {
      onDetailsChange({ badges: item?.toString?.() || '' });
    },
    [onDetailsChange],
  );

  const handleAcceptReservation = (isEnabled: boolean) => {
    onDetailsChange({ accepts_reservations: isEnabled });
  };

  useEffect(() => {
    if (CountryCodeList.length > Length.length0 && courtDetails?.country) {
      const result = findCountryByTitle(CountryCodeList, courtDetails.country);
      setSelectedCountry(result);
    }
  }, [courtDetails?.country]);

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollStyle}
        showsVerticalScrollIndicator={false}>
        <Input
          value={courtDetails.court_name}
          onChangeText={value => onDetailsChange({ court_name: value })}
          placeholder={'Labels.exploreScreen.VanuePlaceholder'}
          label={'Labels.exploreScreen.VenueName'}
          containerStyle={styles.innerInputStyle}
          inputStyle={styles.inputStyle}
          parentStyle={styles.parentStyle}
        />

        <View>
          <View style={styles.addressInputContainer}>
            <Input
              value={courtDetails?.street_address}
              onChangeText={value => onDetailsChange({ street_address: value })}
              placeholder={'Labels.addCourt.AddressPlaceholder'}
              label={'Labels.addCourt.Address'}
              containerStyle={styles.addressInnerInputStyle}
              inputStyle={styles.inputStyle}
              parentStyle={styles.parentStyle}
            />
            <TouchableOpacity
              style={styles.toggleContainerStyle}
              onPress={() => toggleExpand()}>
              {addressExpanded ? (
                <ChevronUp width={Width.width24} strokeWidth={Width.width4} />
              ) : (
                <ChevronDown width={Width.width24} strokeWidth={Width.width4} />
              )}
            </TouchableOpacity>
          </View>
          {addressExpanded && (
            <>
              <View style={styles.inputContainerStyle}>
                <Input
                  value={courtDetails?.city}
                  onChangeText={value => onDetailsChange({ city: value })}
                  placeholder={'Labels.addCourt.CityPlaceholder'}
                  label={'Labels.addCourt.City'}
                  containerStyle={styles.innerInputStyle}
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
                  onChange={item =>
                    onDetailsChange({
                      country: item.label,
                      country_id: item.id,
                    })
                  }
                  placeholder={t('Labels.scramble.select')}
                  dropDownStyle={styles.dropDownStyle}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.placeholderStyle}
                  searchPlaceholder={'Search country'}
                  isSearchEnable={true}
                  inputSearchStyle={styles.countrySearchStyle}
                  autoScroll={false}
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
                      ? state?.states?.map(item => ({
                          label: item.title,
                          value: item.title,
                          id: item.id,
                        }))
                      : []
                  }
                  value={courtDetails?.state}
                  onChange={item =>
                    onDetailsChange({ state: item.label, state_id: item.id })
                  }
                  placeholder={t('Labels.addCourt.StatePlaceholder')}
                  dropDownStyle={styles.dropDownStyle}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.placeholderStyle}
                  searchPlaceholder={'Search country'}
                  isSearchEnable={false}
                  inputSearchStyle={styles.countrySearchStyle}
                  autoScroll={false}
                  disable={!courtDetails?.country}
                />
              </View>
              <View style={styles.inputContainerStyle}>
                <Input
                  value={courtDetails?.zipcode}
                  onChangeText={value => onDetailsChange({ zipcode: value })}
                  placeholder={'Labels.addCourt.ZipPlaceholder'}
                  label={'Labels.addCourt.Zip'}
                  containerStyle={styles.innerInputStyle}
                  inputStyle={styles.inputStyle}
                  parentStyle={styles.parentStyle}
                />
              </View>
            </>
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
                content={selectedCountry?.international_country_calling_code}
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
              onChangeText={value => onDetailsChange({ phone: value })}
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
                onChangeText={value => onDetailsChange({ website: value })}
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
        <View>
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
                onDetailsChange({
                  number_of_indoor_courts: value === '' ? null : numValue,
                });
              }
            }}
            placeholder={'Labels.addCourt.numberPlaceholder'}
            label={'Labels.addCourt.NumberOfIndoreCourt'}
            containerStyle={styles.innerInputStyle}
            inputStyle={styles.inputStyle}
            parentStyle={styles.parentStyle}
            keyboardType={KeyboardType.NUMBER_PAD}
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
                onDetailsChange({
                  number_of_outdoor_courts: value === '' ? null : numValue,
                });
              }
            }}
            keyboardType={KeyboardType.NUMBER_PAD}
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
          selectedCountryCode={val => setSelectedCountry(val)}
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
  );
};

export default AddCourtDetails;
