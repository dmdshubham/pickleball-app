import React from 'react';
import { View } from 'react-native';
import Text from '@components/Text';
import { ArrowDown, ArrowUp } from '@assets/images';
import { Dropdown } from 'react-native-element-dropdown';
import { styles } from './styles';
import { CustomeDropDownProps } from './types';

const CustomeDropDown = ({
  data,
  value,
  setValue,
  dropDownStyle,
  placeholder,
  containerStyle,
  itemContainer
}: CustomeDropDownProps) => {
  const renderItem = item => {
    return (
      <View style={[styles.items, itemContainer]}>
        <Text content={item.label} style={styles.listTextStyle} />
      </View>
    );
  };
  return (
    <Dropdown
      style={[styles.dropDownMainStyle, dropDownStyle]}
      containerStyle={[styles.dropDownContainerStyle, containerStyle]}
      placeholderStyle={styles.placeHolderTextStyle}
      selectedTextStyle={styles.selectedTextStyle}
      iconStyle={styles.iconStyle}
      data={data}
      maxHeight={300}
      labelField="label"
      valueField="value"
      placeholder={placeholder}
      value={value}
      onChange={item => {
        setValue(item.value);
      }}
      renderRightIcon={visible => (visible ? <ArrowUp /> : <ArrowDown />)}
      renderItem={renderItem}
    />
  );
};

export default CustomeDropDown;
