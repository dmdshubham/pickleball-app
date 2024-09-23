import React from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, IconSize } from '@constants/common';
import RNPickerSelect from 'react-native-picker-select';
import Icon from '@components/Icon';
import { faChevronDown } from '@fortawesome/pro-regular-svg-icons';
import moment from 'moment';
import { pickerSelectStyles, styles } from './styles';

const DateMonthComponent = ({ setSelectedDay, selectedDay, setSelectedMonth, selectedMonth }: any) => {

    const months = Array.from({ length: 12 }, (_, i) => ({
        label: moment().month(i).format('MMM'),
        value: i + 1,
        key: i + 1,
    }));

    const days = Array.from({ length: 31 }, (_, i) => ({
        label: `${i + 1}`,
        value: i + 1,
        key: i + 1,
    }));

    const renderIcon = () => (
        <View style={styles.iconContainer}>
            <Icon
                iconName={faChevronDown}
                size={IconSize.medium2}
                color={Color.white}
            />
        </View>
    );

    return (
        <View style={styles.dateContainer}>
            <View style={styles.daySubContainer}>
                <Text
                    content={Labels.onboarding.Day}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontMedium1}
                    style={styles.textStyle}
                />
                <RNPickerSelect
                    onValueChange={value => setSelectedDay(value)}
                    items={days}
                    style={pickerSelectStyles}
                    Icon={renderIcon}
                    useNativeAndroidPickerStyle={false}
                    placeholder={{ label: Labels.onboarding.Day, value: "00" }}
                    value={selectedDay}
                />
            </View>
            <View style={styles.monthSubContainer}>
                <Text
                    content={Labels.onboarding.Month}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontMedium1}
                    style={styles.textStyle}
                />
                <RNPickerSelect
                    onValueChange={value => setSelectedMonth(value)}
                    items={months}
                    style={pickerSelectStyles}
                    Icon={renderIcon}
                    useNativeAndroidPickerStyle={false}
                    placeholder={{ label: Labels.onboarding.Month, value: "00" }}
                    value={selectedMonth}
                />
            </View>
        </View>
    );
};
export default DateMonthComponent;
