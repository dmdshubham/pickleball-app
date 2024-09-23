import React from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { Color, IconSize, Spacing } from '@constants/common';
import RNPickerSelect from 'react-native-picker-select';
import Icon from '@components/Icon';
import { faChevronDown } from '@fortawesome/pro-regular-svg-icons';
import { pickerSelectStyles, styles } from './styles';
import globalStyles from '@styles/globalStyles';
import TimePicker from '@components/TimePicker';
import TimeZoneList from '../../../../data/timezoneList.json';

const SelectTimeComponent = ({ startTimeValue, setStartTimeValue, selectedTimezone, setSelectedTimezone }: any) => {

    const timeZoneList = TimeZoneList;

    const wheelProps = {
        wheelHeight: 90,
        itemHeight: 32,
    };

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
        <View style={styles.row}>
            <View style={styles.selectSubView}>
                <Text content={Labels.availability.Start_Time} style={globalStyles.header2} />
                <TimePicker
                    value={startTimeValue}
                    wheelProps={wheelProps}
                    textStyle={styles.timeTextStyle}
                    containerStyle={{ height: Spacing.xxxLarge4 }}
                    onChange={(newValue) => setStartTimeValue(newValue)}
                />
            </View>
            <View style={styles.subContainer}>
                <Text
                    content={Labels.availability.Time_Zone}
                    style={[globalStyles.header2, { marginBottom: Spacing.medium4 }]}
                />
                <RNPickerSelect
                    onValueChange={value => setSelectedTimezone(value)}
                    items={timeZoneList}
                    style={pickerSelectStyles}
                    Icon={renderIcon}
                    useNativeAndroidPickerStyle={false}
                    placeholder={{ label: Labels.availability.Time_Zone, value: "00" }}
                    value={selectedTimezone}
                />
            </View>
        </View>
    );
};
export default SelectTimeComponent;
