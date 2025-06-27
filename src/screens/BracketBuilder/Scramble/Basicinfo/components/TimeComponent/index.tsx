import { ArrowDown } from '@assets/images';
import CalendarDateSelectModal from '@components/CalendarModal';
import Text from '@components/Text';
import {
  Color,
  DateFormat,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
} from '@constants/common';
import { CalenderMode } from '@enums/ENUM';
import { t } from 'i18next';
import moment from 'moment';
import { default as React, useEffect, useState } from 'react';
import { Alert, TouchableOpacity, View, ViewStyle } from 'react-native';
import { DateData } from 'react-native-calendars';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { createStyle } from './styles';
import { isAndroid, isiOS } from '@constants/platform';
import { useTheme } from '@styles/theme/ThemeProvider';
import CustomeDropDown from '@components/CustomeDropDown';
import { useLookupTimezones } from '@screens/HomeFeed/YourProfile/hooks/useLookupTimezones';
import { getTimezoneString } from '@utils/commonUtils';
import { includes } from 'lodash';

interface DateMonthComponentTypes {
  selectedDate: DateData | null;
  setSelectedDate: (val: DateData) => void;
  selectedTime: string;
  minimumTime: string;
  minimumDate: DateData | null;
  setSelectedTime: (val: string) => void;
  dateInputStyle?: ViewStyle;
  maxDate: number | null;
}

const TimeComponent = ({
  setSelectedTime,
  selectedTime,
  minimumTime,
  minimumDate,
}: DateMonthComponentTypes) => {
  const { theme } = useTheme();
  const styles = createStyle(theme);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isSelectedTime, setIsSelectedTime] = useState<Date>();
  const [allTimeZones, setAllTimeZones] = useState([]);
  const [timezone, setTimezone] = useState('');
  const [timezoneId, setId] = useState('');
  const { lookupTimezone, getTimeZones } = useLookupTimezones();

  useEffect(() => {
    const setAllTimeZone = () => {
      const tempTimeZone = lookupTimezone?.flatMap(
        item =>
          ({
            label: getTimezoneString(item),
            value: getTimezoneString(item),
          }) || [],
      );
      setAllTimeZones(tempTimeZone);
    };
    if (lookupTimezone?.length) {
      setAllTimeZone();
    }
  }, [lookupTimezone]);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (time: number) => {
    if (minimumTime && minimumDate) {
      const minTime = moment(minimumTime, DateFormat.hh_mm_a).valueOf();
      if (time < minTime) {
        Alert.alert(
          t('Labels.gameScreen.invalidTime'),
          t('Labels.gameScreen.errorTimes'),
        );
      } else {
        setSelectedTime(moment(time).format(DateFormat.hh_mm_a));
        setIsSelectedTime(moment(time).toDate());
      }
    } else {
      setSelectedTime(moment(time).format(DateFormat.hh_mm_a));
      setIsSelectedTime(moment(time).toDate());
    }

    hideDatePicker();
  };

  const handleTimeZone = val => {
    setTimezone && setTimezone(val);
    if (val) {
      lookupTimezone?.map(item => {
        if (includes(val, item.name)) {
          setId(item.id);
        }
      });
    }
  };

  return (
    <View style={styles.monthSubContainer}>
      <View style={styles.rowCenter}>
        <TouchableOpacity
          style={{ width: Percentages.percent48 }}
          activeOpacity={Opacity.opacity7}
          onPress={() => showDatePicker()}>
          <View style={[styles.dateTextContainer]}>
            <Text
              content={selectedTime ? selectedTime : 'Labels.gameScreen.time'}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              color={selectedTime ? theme.colors.text : Color.dimGray}
            />
            <ArrowDown />
          </View>
        </TouchableOpacity>

        <CustomeDropDown
          data={allTimeZones}
          value={timezone}
          setValue={val => {
            handleTimeZone(val);
          }}
          placeholder={t('Labels.onboarding.timezone')}
          dropDownStyle={styles.dropDownStyle}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.placeholderStyle}
        />
      </View>
      {isiOS && (
        <CalendarDateSelectModal
          onPressClose={() => hideDatePicker()}
          isVisible={isDatePickerVisible}
          initialDate={moment().toString()}
          isTimeSelect
          selectedTime={val => {
            handleConfirm(val);
          }}
          mode={CalenderMode.TIME}
          timeValue={isSelectedTime}
        />
      )}

      {isAndroid && (
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="time"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        />
      )}
    </View>
  );
};
export default TimeComponent;
