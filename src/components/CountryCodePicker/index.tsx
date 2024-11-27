import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
} from 'react-native';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import Input from '@components/TextInput';
import { codePickerStyles } from './styles';
import {
  CountryCodeListProps,
  CountryCodePickerProps,
} from '../../types/common';
import { isiOS } from '@constants/platform';
import globalStyles from '@styles/globalStyles';
import { BehaviourType } from '@enums/ENUM';

const CountryCodePicker = ({
  isVisible,
  onRequestClose,
  onDismiss,
  selectedCountryCode,
  countryData,
}: CountryCodePickerProps) => {
  const [searchText, setSearchText] = useState<string>('');
  const [filteredCountries, setFilteredCountries] =
    useState<CountryCodeListProps[]>(countryData);

  useEffect(() => {
    const filteredData =
      countryData &&
      countryData.filter(
        country =>
          country?.title.toLowerCase().includes(searchText.toLowerCase()) ||
          country?.international_country_calling_code?.includes(searchText),
      );
    setFilteredCountries(filteredData);
  }, [searchText]);

  const handleCountrySelect = (country: CountryCodeListProps) => {
    selectedCountryCode(country);
    onDismiss && onDismiss();
  };

  const itemSeparator = () => <View style={codePickerStyles.itemSeparator} />;

  return (
    <View style={codePickerStyles.container}>
      <ModalView
        fromSignup={false}
        visible={isVisible}
        onDismiss={onDismiss}
        onRequestClose={onRequestClose}>
        <TouchableWithoutFeedback onPress={onDismiss}>
          <KeyboardAvoidingView
            style={globalStyles.flex1}
            behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}>
            <View style={codePickerStyles.modalContainer}>
              <TouchableWithoutFeedback>
                <View style={codePickerStyles.modalContent}>
                  <Input
                    value={searchText}
                    onChangeText={setSearchText}
                    inputStyle={codePickerStyles.searchInput}
                    parentStyle={codePickerStyles.inputParent}
                    placeholder={'Placeholders.SEARCH_COUNTRY_CODE'}
                  />
                  <FlatList
                    data={filteredCountries}
                    showsVerticalScrollIndicator={false}
                    extraData={filteredCountries}
                    contentContainerStyle={codePickerStyles.listContainerStyle}
                    keyExtractor={(_, index) => index?.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={codePickerStyles.countryItem}
                        onPress={() => handleCountrySelect(item)}>
                        <Text
                          fontSize={rf(FontSizes.fontSmall4)}
                          fontFamily={Fonts.workSansMedium}
                          content={`${item?.international_country_calling_code} | ${item?.title}`}
                        />
                      </TouchableOpacity>
                    )}
                    ItemSeparatorComponent={itemSeparator}
                  />
                </View>
              </TouchableWithoutFeedback>
            </View>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </ModalView>
    </View>
  );
};

export default CountryCodePicker;
