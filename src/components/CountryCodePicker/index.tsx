import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
} from 'react-native';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  Dimension,
  Fonts,
  FontSizes,
  FontWeight,
  Opacity,
} from '@constants/common';
import { rf } from '@utils/commonUtils';
import Input from '@components/TextInput';
import { createStyles } from './styles';
import {
  CountryCodeListProps,
  CountryCodePickerProps,
} from '../../types/common';
import { isiOS } from '@constants/platform';
import globalStyles from '@styles/globalStyles';
import { BehaviourType, KeyboardPersistTapsEnum } from '@enums/ENUM';
import { CrossIcon } from '@assets/images';
import { FlatList } from 'react-native-gesture-handler';
import { useTheme } from '@styles/theme/ThemeProvider';
import * as RNLocalize from 'react-native-localize';
import { useMemo } from 'react';

const PRIORITY_IDS = ['231', '38', '13'];

const CountryCodePicker = ({
  isVisible,
  onRequestClose,
  onDismiss,
  selectedCountryCode,
  countryData,
}: CountryCodePickerProps) => {
  const countryCode = RNLocalize.getCountry();
  const finalList = useMemo(() => {
    const { prioritized, others } = (countryData || []).reduce(
      (acc, item) => {
        if (
          PRIORITY_IDS.includes(item.id) ||
          item.abbreviation_2_digit === countryCode
        ) {
          acc.prioritized.push(item);
        } else {
          acc.others.push(item);
        }
        return acc;
      },
      { prioritized: [], others: [] } as {
        prioritized: CountryCodeListProps[];
        others: CountryCodeListProps[];
      },
    );
    const sortedCountries = prioritized.sort((a, b) => {
      const priorityA = PRIORITY_IDS.indexOf(a.id);
      const priorityB = PRIORITY_IDS.indexOf(b.id);
      if (
        priorityA === CountInt.countMinus1 &&
        priorityB === CountInt.countMinus1
      ) {
        return 0;
      }
      if (priorityA === CountInt.countMinus1) {
        return 1;
      }
      if (priorityB === CountInt.countMinus1) {
        return CountInt.countMinus1;
      }
      return priorityA - priorityB;
    });
    return [...sortedCountries, ...others];
  }, [countryData, countryCode]);

  const [searchText, setSearchText] = useState<string>('');
  const [filteredCountries, setFilteredCountries] =
    useState<CountryCodeListProps[]>(finalList);
  const { theme } = useTheme();
  const codePickerStyles = createStyles(theme);

  useEffect(() => {
    const filteredData =
      finalList &&
      finalList.filter(
        country =>
          country?.title.toLowerCase().includes(searchText.toLowerCase()) ||
          country?.international_country_calling_code?.includes(searchText),
      );
    setFilteredCountries(filteredData);
  }, [searchText, finalList]);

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
                  <View style={codePickerStyles.pickerHeader}>
                    <Text
                      fontSize={rf(FontSizes.fontMedium2)}
                      fontFamily={Fonts.workSansMedium}
                      fontWeight={FontWeight.semiBold}
                      content={'Labels.onboarding.SelectYourCountry'}
                      color={theme.colors.text}
                    />
                    <TouchableOpacity
                      activeOpacity={Opacity.opacity7}
                      onPress={onRequestClose}
                      style={codePickerStyles.closeIcon}>
                      <CrossIcon
                        height={Dimension.xxSmall4}
                        width={Dimension.xxSmall4}
                        color={theme.colors.text}
                      />
                    </TouchableOpacity>
                  </View>
                  <View style={codePickerStyles.bodyContainer}>
                    <Text
                      fontSize={rf(FontSizes.fontMedium1)}
                      fontFamily={Fonts.workSansMedium}
                      color={theme.colors.text}
                      content={'Labels.onboarding.SearchCountry'}
                    />
                    <View
                      style={[
                        codePickerStyles.basedOnLocationWrapper,
                        { marginBottom: CountInt.count0 },
                      ]}>
                      <Input
                        value={searchText}
                        onChangeText={setSearchText}
                        inputStyle={codePickerStyles.searchInput}
                        parentStyle={codePickerStyles.inputParent}
                        containerStyle={codePickerStyles.inputContainer}
                        placeholder={'Placeholders.SEARCH'}
                      />
                    </View>
                    <FlatList
                      keyboardShouldPersistTaps={
                        KeyboardPersistTapsEnum.HANDLED
                      }
                      data={filteredCountries}
                      showsVerticalScrollIndicator={false}
                      extraData={filteredCountries}
                      contentContainerStyle={
                        codePickerStyles.listContainerStyle
                      }
                      ListFooterComponent={<View style={{ height: 16 }} />}
                      keyExtractor={(_, index) => index?.toString()}
                      renderItem={({ item }) => (
                        <TouchableOpacity
                          style={codePickerStyles.countryItem}
                          onPress={() => handleCountrySelect(item)}>
                          <Text
                            fontSize={rf(FontSizes.fontMedium1)}
                            fontFamily={Fonts.workSansMedium}
                            color={theme.colors.contactListText}
                            content={item?.title}
                          />
                          <Text
                            fontSize={rf(FontSizes.fontMedium1)}
                            fontFamily={Fonts.workSansMedium}
                            color={theme.colors.contactListText}
                            content={item?.international_country_calling_code}
                          />
                        </TouchableOpacity>
                      )}
                      ItemSeparatorComponent={itemSeparator}
                    />
                  </View>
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
