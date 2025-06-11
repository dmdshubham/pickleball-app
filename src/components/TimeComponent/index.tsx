import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  Color,
  DateFormat,
  Dimension,
  Fonts,
  FontSizes,
  Opacity,
  PickerDisplayEnum,
  PickerModeEnum,
} from '@constants/common';
import { ArrowDown } from '@assets/images';
import { createStyles, styles } from './styles';
import TimePickerModal from 'react-native-modal-datetime-picker';
import moment, { Moment } from 'moment';
import { getTimeDifferenceFromUTC, rf } from '@utils/commonUtils';
import { SignEnum, Themes, Times } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';
import TimePicker from '@react-native-community/datetimepicker';

interface TimeComponentProps {
  selectedTime: string | null;
  setSelectedTime: (val: Moment) => void;
  label: string;
  fromAvailability?: boolean;
  selectedDate?: string;
  setTime?: (time: string) => void;
}
const TimeComponent = ({
  selectedTime,
  setSelectedTime,
  label,
  fromAvailability,
  selectedDate,
  setTime,
}: TimeComponentProps) => {
  const { hours, minutes, sign } = getTimeDifferenceFromUTC();
  const [isDatePickerVisible, setDatePickerVisibility] =
    useState<boolean>(false);

  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };
  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  const handleConfirm = (date: Date) => {
    const formattedTime = moment(date).local();
    setSelectedTime(formattedTime);
    hideDatePicker();
  };

  let timeWithTimeZone = () => {
    const timeInTimeZone = moment(selectedTime?.timestamp);
    if (sign === SignEnum.plus) {
      timeInTimeZone
        .subtract(hours, Times.HOURS)
        .subtract(minutes, Times.MINUTES);
    } else if (sign === SignEnum.minus) {
      timeInTimeZone.add(hours, Times.HOURS).add(minutes, Times.MINUTES);
    }
    return timeInTimeZone;
  };

  const updatedTime = selectedTime?.timestamp
    ? timeWithTimeZone()
    : selectedTime;

  moment.locale('en');

  return (
    <View style={styles.monthSubContainer}>
      <View style={styles.rowCenter}>
        {!fromAvailability ? (
          <TouchableOpacity
            activeOpacity={Opacity.opacity7}
            onPress={showDatePicker}>
            <View style={[styles.dateTextContainer]}>
              <Text
                content={
                  updatedTime
                    ? moment(updatedTime).format(DateFormat.HH_MM_A)
                    : label
                }
                fontFamily={Fonts.workSansMedium}
                fontSize={rf(FontSizes.fontLarge1)}
                color={selectedTime ? theme.colors.text : Color.dimGray}
              />
              <ArrowDown height={Dimension.xSmall1} width={Dimension.xSmall1} />
            </View>
          </TouchableOpacity>
        ) : null}
      </View>
      {fromAvailability ? (
        <TimePicker
          mode={PickerModeEnum.time}
          onChange={val => {
            setTime(val.nativeEvent.timestamp);
            handleConfirm(val.nativeEvent.timestamp);
            hideDatePicker();
          }}
          value={selectedDate}
          display={PickerDisplayEnum.spinner}
          themeVariant={Themes.DARK}
        />
      ) : (
        <TimePickerModal
          isVisible={isDatePickerVisible}
          mode="time"
          date={updatedTime ? moment(updatedTime).toDate() : moment().toDate()}
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
          is24Hour={false}
        />
      )}
    </View>
  );
};

export default TimeComponent;
