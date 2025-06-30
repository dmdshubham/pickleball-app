import InputBox from './InputBox';
import { View } from 'react-native';
import { Length, Percentages } from '@constants/common';
import { KeyboardType } from '@enums/ENUM';
import { createStyles } from '../styles';
import { useCallback } from 'react';
import { countryPhoneLengthArr } from '../../../../data/DummyDataList';
import CustomeDropDown from '@components/CustomeDropDown';
import { isvalidPhone } from '@utils/commonUtils';
import InfoCircle from '@assets/images/info-circle';
import Text from '@components/Text';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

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

  return (
    <>
      <View style={styles.rowInputWrapper}>
        <View style={{ width: Percentages.percent30 }}>
          {countryCode ? (
            <CustomeDropDown
              data={countryCode}
              value={selectedCountry}
              setValue={setSelectedCountry}
              placeholder={''}
              dropDownStyle={styles.dropDownStyle}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.placeholderStyle}
            />
          ) : null}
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
