import React from 'react';
import { View } from 'react-native';
import Text from '@components/Text';
import { ArrowDown, ArrowUp, CheckCircle } from '@assets/images';
import { Dropdown } from 'react-native-element-dropdown';
import { styles } from './styles';
import { CustomDropDownProps, DropDownDataProps } from './types';
import { IconSize } from '@constants/common';
import InfoCircle from '@assets/images/info-circle';
import { useTranslation } from 'react-i18next';

const CustomeDropDown = ({
  data,
  value,
  setValue,
  dropDownStyle,
  placeholder,
  containerStyle,
  itemContainer,
  selectedTextStyle,
  onChange,
  placeholderStyle,
  isSearchEnable = false,
  iconSize = IconSize.medium4,
  error,
  ...rest
}: CustomDropDownProps) => {
  const { t } = useTranslation();
  const renderItem = (item: DropDownDataProps) => {
    return (
      <View style={[styles.items, itemContainer]}>
        <Text content={item.label} style={styles.listTextStyle} />
        {value === item?.value && <CheckCircle />}
      </View>
    );
  };
  return (
    <>
      <Dropdown
        style={[styles.dropDownMainStyle, dropDownStyle]}
        containerStyle={[styles.dropDownContainerStyle, containerStyle]}
        placeholderStyle={[styles.placeHolderTextStyle, placeholderStyle]}
        selectedTextStyle={[styles.selectedTextStyle, selectedTextStyle]}
        iconStyle={styles.iconStyle}
        data={data}
        maxHeight={300}
        labelField="label"
        valueField="value"
        searchField="value"
        search={isSearchEnable}
        placeholder={placeholder}
        autoScroll={false}
        selectedTextProps={{
          allowFontScaling: false,
        }}
        value={value}
        onChange={item => {
          if (value !== item?.value) {
            setValue && setValue(item?.value);
            onChange && onChange(item);
          }
        }}
        renderRightIcon={visible =>
          visible ? (
            <ArrowUp height={iconSize} width={iconSize} />
          ) : (
            <ArrowDown height={iconSize} width={iconSize} />
          )
        }
        renderItem={renderItem}
        showsVerticalScrollIndicator={true}
        keyboardAvoiding={true}
        {...rest}
      />
      {error && (
        <View style={styles.errorViewStyle}>
          <InfoCircle />
          <Text content={t(error)} style={styles.errorText} />
        </View>
      )}
    </>
  );
};

export default CustomeDropDown;
