import InputBox from './InputBox';
import { View } from 'react-native';
import {
  Length,
  Percentages,
} from '@constants/common';
import { KeyboardType } from '@enums/ENUM';
import { styles } from '../styles';
import { useCallback } from 'react';
import {
  countryPhoneLengthArr,
} from '../../../../data/DummyDataList';
import CustomeDropDown from '@components/CustomeDropDown';
import { isvalidPhone } from '@utils/commonUtils';

const InputPhone = ({
  phoneNumberVal,
  setPhoneNumberVal,
  countryCode,
  selectedCountry,
  setSelectedCountry,
}: {
  phoneNumberVal: string;
  setPhoneNumberVal: (phoneNumberVal: string) => void;
}) => {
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
  );
};

export default InputPhone;
