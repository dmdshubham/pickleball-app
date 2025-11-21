import React from 'react';
import { View } from 'react-native';
import Text from '@components/Text';
import { ArrowDown, ArrowUp, CheckCircle } from '@assets/images';
import { Dropdown } from 'react-native-element-dropdown';
import { createStyles } from './styles';
import { CustomDropDownProps, DropDownDataProps } from './types';
import { Color, IconSize, Spacing } from '@constants/common';
import InfoCircle from '@assets/images/info-circle';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import { Placeholders } from '@constants/labels';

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
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const renderItem = (item: DropDownDataProps) => {
    return (
      <View
        style={[
          styles.items,
          itemContainer,
          item?._index === data?.length - 1 ? {} : styles.separatorView,
        ]}>
        <Text content={item.label} style={styles.listTextStyle} />
        {value === item?.value && (
          <CheckCircle
            pathStroke={!theme.dark ? Color.white : null}
            rectFill={!theme.dark ? Color.iris : null}
          />
        )}
      </View>
    );
  };
  return (
    <>
      <Dropdown
        style={[styles.dropDownMainStyle, dropDownStyle]}
        containerStyle={[
          styles.dropDownContainerStyle,
          containerStyle,
          {
            marginBottom: Spacing.small2, // adjust this to align dropdown with field
            zIndex: 9999,
          },
        ]}
        placeholderStyle={[styles.placeHolderTextStyle, placeholderStyle]}
        selectedTextStyle={[styles.selectedTextStyle, selectedTextStyle]}
        iconStyle={styles.iconStyle}
        data={data}
        maxHeight={300}
        labelField="label"
        valueField="value"
        searchField="value"
        search={isSearchEnable}
        searchPlaceholder={Placeholders.SEARCH}
        inputSearchStyle={styles.inputSearchStyle}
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
            <ArrowUp
              color={theme.colors.text}
              height={iconSize}
              width={iconSize}
            />
          ) : (
            <ArrowDown
              color={theme.colors.text}
              height={iconSize}
              width={iconSize}
            />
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
