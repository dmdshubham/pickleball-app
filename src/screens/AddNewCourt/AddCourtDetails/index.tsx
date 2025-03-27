import { ChevronDown, ChevronUp } from '@assets/images';
import CountryCodePicker from '@components/CountryCodePicker';
import Text from '@components/Text';
import Input from '@components/TextInput';
import {
  Dimension,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Spacing,
  Thickness,
} from '@constants/common';
import { useAuth } from '@redux/hooks/useAuth';
import { RootState } from '@redux/store';
import { useTheme } from '@styles/theme/ThemeProvider';
import { CountryCodeListProps } from '@types/common';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import {
  clubOrCourtData,
  countryPhoneLengthArr,
  courtAccessItems,
  courtPublicPrivateData,
  defaultCountryObj,
} from '../../../data/DummyDataList';
import { styles } from './styles';
import UploadCourtImage from './UploadCourtImage';

import AccordionSection from '@components/AccordionSection';
import DynamicRadioButton from '@components/RadioButton';

const AddCourtDetails = ({
  onDetailsChange,
  changeLocation,
  courtDetails,
}: object) => {
  const { amenities } = useSelector(
    (state: RootState) => state?.reducer?.amenities,
  );
  const { netlines } = useSelector(
    (state: RootState) => state?.reducer?.netlines,
  );
  const { t } = useTranslation();

  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeListProps>(defaultCountryObj);
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const _handleToggleModal = () => {
    setShowCountryModal(false);
  };
  const { theme } = useTheme();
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

  const handleVisibilityChange = item => {
    onDetailsChange({ type: t(item?.label) });
  };

  const selectedAmenity = item => {
    onDetailsChange({ amenity_ids: item });
  };
  const selectedAccess = item => {
    onDetailsChange({ badges: item });
  };

  return (
    <View style={styles.container}>
      <ScrollView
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
        <View style={styles.inputContainerStyle}>
          <Input
            value={courtDetails?.street_address}
            onChangeText={value => onDetailsChange({ street_address: value })}
            placeholder={'Labels.addCourt.AddressPlaceholder'}
            label={'Labels.addCourt.Address'}
            containerStyle={styles.innerInputStyle}
            inputStyle={styles.inputStyle}
            parentStyle={styles.parentStyle}
          />
        </View>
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
          <Input
            value={courtDetails?.country}
            onChangeText={value => onDetailsChange({ country: value })}
            placeholder={'Labels.addCourt.CountryPlaceholder'}
            label={'Labels.addCourt.Country'}
            containerStyle={styles.innerInputStyle}
            inputStyle={styles.inputStyle}
            parentStyle={styles.parentStyle}
          />
        </View>
        <View style={styles.inputContainerStyle}>
          <Input
            value={courtDetails?.state}
            onChangeText={value => onDetailsChange({ state: value })}
            placeholder={'Labels.addCourt.StatePlaceholder'}
            label={'Labels.addCourt.State'}
            containerStyle={styles.innerInputStyle}
            inputStyle={styles.inputStyle}
            parentStyle={styles.parentStyle}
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
            />
          </View>
        </View>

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
          <UploadCourtImage />
        </View>
        <View style={styles.divider} />
        <View>
          <DynamicRadioButton
            isRow={false}
            data={courtPublicPrivateData}
            onSelectionChange={handleVisibilityChange}
          />
        </View>
        <View style={styles.divider} />

        <DynamicRadioButton
          isRow={false}
          data={clubOrCourtData}
          onSelectionChange={() => {}}
        />
        <View style={styles.divider} />
        <View>
          <Input
            value={courtDetails.number_of_indoor_courts}
            onChangeText={value =>
              onDetailsChange({ number_of_indoor_courts: value })
            }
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
            value={courtDetails?.number_of_outdoor_courts}
            onChangeText={value =>
              onDetailsChange({ number_of_outdoor_courts: value })
            }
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

        <View style={styles.inputContainerStyle24}>
          <AccordionSection
            title="Access"
            items={courtAccessItems}
            selectedValues={selectedAccess}
          />
        </View>
        <View style={styles.divider} />

        <View>
          <AccordionSection
            title="Amenities"
            items={amenities?.data}
            selectedValues={selectedAmenity}
          />
        </View>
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
    </View>
  );
};

export default AddCourtDetails;
