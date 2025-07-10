import InputBox from './InputBox';
import { TouchableOpacity, View } from 'react-native';
import {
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
import ChevronUp from '@assets/images/chevronUp';
import ChevronDown from '@assets/images/chevronDown';
import * as RNLocalize from 'react-native-localize';

const InputPhone = ({
  phoneNumberVal,
  setPhoneNumberVal,
  countryCode,
  selectedCountry,
  setSelectedCountry,
  error,
}: {
  phoneNumberVal: string;
  setPhoneNumberVal: (phoneNumberVal: string) => void;
  error: string | null;
}) => {
  const { CountryCodeList, fetchCountryCodeList } = useAuth();
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const [sortedList, setSortedList] = useState([]);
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
    selectedCountry?.international_country_calling_code,
  );
  useEffect(() => {
    fetchCountryCodeList();
  }, []);
  useEffect(() => {
    const countryCode = RNLocalize.getCountry();
    const priorityIds = ['231', '38', '13'];
    const { prioritized, others } = CountryCodeList.reduce(
      (acc, item) => {
        
        if (priorityIds.includes(item.id) || item.abbreviation_2_digit === countryCode) {
          acc.prioritized.push(item);
        } else {
          acc.others.push(item);
        }
        return acc;
      },
      { prioritized: [], others: [] },
    );
  const sortedCountries = prioritized.sort((a, b) => {
  const priorityA = priorityIds.indexOf(a.id);
  const priorityB = priorityIds.indexOf(b.id);

  if (priorityA === -1 && priorityB === -1) return 0;
  if (priorityA === -1) return 1;
  if (priorityB === -1) return -1;
  return priorityA - priorityB;
});

    setSortedList([...sortedCountries, ...others]);

  }, [CountryCodeList]);
  return (
    <>
      <View style={styles.rowInputWrapper}>
        <View style={{ width: Percentages.percent30 }}>
          {showCountryModal ? (
            <CountryCodePicker
              countryData={sortedList}
              selectedCountryCode={val =>
                setSelectedCountry(
                  `${val?.abbreviation_2_digit} ${val?.international_country_calling_code}`,
                )
              }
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
                content={selectedCountry}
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
