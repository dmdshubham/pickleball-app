import InputBox from './InputBox';
import { TouchableOpacity, View } from 'react-native';
import {
  CountInt,
  Dimension,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Percentages,
  Thickness,
} from '@constants/common';
import { KeyboardType } from '@enums/ENUM';
import { createStyles } from '../styles';
import { useCallback, useEffect, useState } from 'react';
import { countryPhoneLengthArr } from '../../../../data/DummyDataList';
import { isvalidPhone } from '@utils/commonUtils';
import InfoCircle from '@assets/images/info-circle';
import Text from '@components/Text';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import CountryCodePicker from '@components/CountryCodePicker';
import { useAuth } from '@redux/hooks/useAuth';
import ChevronDown from '@assets/images/chevronDown';
import { CountryCodeListProps } from '@types/common';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';

const InputPhone = ({
  phoneNumberVal,
  setPhoneNumberVal,
  selectedCountry = null,
  setSelectedCountry,
  error,
}: {
  phoneNumberVal: string;
  setPhoneNumberVal: (phoneNumberVal: string) => void;
  error: string | null;
  selectedCountry: CountryCodeListProps | null;
  setSelectedCountry: (selectedCountry: CountryCodeListProps) => void;
}) => {
  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  const { userData } = useGetUserDetails();
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const _handleToggleModal = () => {
    setShowCountryModal(false);
  };
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const { t } = useTranslation();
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
    selectedCountry?.international_country_calling_code || '',
  );
  useEffect(() => {
    fetchCountryCodeList();
  }, []);

  useEffect(() => {
    if (!CountryCodeList?.length) {
      return;
    }

    let isUserCountrySet = false;
    CountryCodeList?.forEach(code => {
      if (
        userData?.phone_country_id === Number(code?.id) &&
        !isUserCountrySet
      ) {
        setSelectedCountry(code);
        isUserCountrySet = true;
      }
    });

    if (!isUserCountrySet) {
      const locale = Intl.DateTimeFormat().resolvedOptions().locale;
      const country = locale.split('-')[CountInt.count1];
      const usaCode = CountryCodeList.find(
        c => c?.abbreviation_2_digit === country,
      );
      if (usaCode) {
        setSelectedCountry(usaCode);
      }
    }
  }, [CountryCodeList, userData]);

  return (
    <>
      <View style={styles.rowInputWrapper}>
        <View style={{ width: Percentages.percent30 }}>
          {showCountryModal ? (
            <CountryCodePicker
              countryData={CountryCodeList}
              selectedCountryCode={val => setSelectedCountry(val)}
              onDismiss={_handleToggleModal}
              onRequestClose={_handleToggleModal}
              isVisible={showCountryModal}
            />
          ) : null}
          <TouchableOpacity
            onPress={() => setShowCountryModal(true)}
            activeOpacity={Opacity.opacity8}>
            <View style={styles.countryCodeWrapper}>
              <Text
                content={`${selectedCountry?.abbreviation_2_digit} ${selectedCountry?.international_country_calling_code}`}
                fontFamily={Fonts.workSansRegular}
                fontSize={FontSizes.fontMedium1}
              />

              {!showCountryModal ? (
                <ChevronDown
                  pathStroke={theme.colors.arrowColor}
                  strokeWidth={Thickness.small2}
                  height={Dimension.xSmall1}
                  width={Dimension.xSmall1}
                />
              ) : null}
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.phoneInputWrapper}>
          <InputBox
            value={phoneNumberVal}
            onChangeText={(txt: string) => {
              if (isvalidPhone(txt)) {
                setPhoneNumberVal(txt);
              }
            }}
            placeholder={'Placeholders.PHONE_NUMBER'}
            parentStyle={styles.phoneInputParent}
            keyboardType={KeyboardType.PHONE_PAD}
            inputStyle={styles.phoneNumber}
            maxLength={maxNumberLength}
            keyboardType={'numeric'}
          />
        </View>
      </View>
      {error && (
        <View style={styles.errorViewStyle}>
          <InfoCircle />
          <Text content={t(error)} style={styles.errorText} />
        </View>
      )}
    </>
  );
};

export default InputPhone;
