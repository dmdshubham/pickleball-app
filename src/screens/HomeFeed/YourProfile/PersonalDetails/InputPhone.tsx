import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import { InputProps } from '../types';
import InputBox from './InputBox';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Spacing,
  Thickness,
} from '@constants/common';
import { ChevronDown, ChevronUp } from '@assets/images';
import { KeyboardType } from '@enums/ENUM';
import { styles } from '../styles';
import { useCallback, useEffect, useState } from 'react';
import { CountryCodeListProps } from '@types/common';
import {
  countryPhoneLengthArr,
  defaultCountryObj,
} from '../../../../data/DummyDataList';

const InputPhone = ({
  phoneNumberVal,
  setPhoneNumberVal,
  setShowModal,
  selected,
}: {
  phoneNumberVal: string;
  setPhoneNumberVal: (phoneNumberVal: string) => void;
}) => {
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryCodeListProps>(
    selected ?? defaultCountryObj,
  );

  useEffect(() => {
    selected ? setSelectedCountry(selected) : null;
  }, [selected]);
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
      <TouchableOpacity
        onPress={() => {
          setShowCountryModal(true);
          setShowModal(true);
        }}
        activeOpacity={Opacity.opacity8}
        style={styles.bottom11}>
        <View style={[styles.countryCodeWrapper, { padding: Spacing.small2 }]}>
          <Text
            content={`${selectedCountry?.abbreviation_2_digit} ${selectedCountry?.international_country_calling_code}`}
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            style={styles.countryCodeText}
          />
          {showCountryModal ? (
            <ChevronUp
              pathStroke={Color.white}
              strokeWidth={Thickness.small2}
              height={Dimension.xSmall1}
              width={Dimension.xSmall1}
            />
          ) : (
            <ChevronDown
              pathStroke={Color.white}
              strokeWidth={Thickness.small2}
              height={Dimension.xSmall1}
              width={Dimension.xSmall1}
            />
          )}
        </View>
      </TouchableOpacity>
      <View style={styles.phoneInputWrapper}>
        <InputBox
          value={phoneNumberVal}
          onChangeText={setPhoneNumberVal}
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
