import { ArrowDown } from '@assets/images';
import CalendarDateSelectModal from '@components/CalendarModal';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  Opacity,
} from '@constants/common';
import { CalenderMode } from '@enums/ENUM';
import { t } from 'i18next';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { Alert, TouchableOpacity, View } from 'react-native';
import { DateData } from 'react-native-calendars';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { createStyle } from './styles';
import { isAndroid, isiOS } from '@constants/platform';
import { useTheme } from '@styles/theme/ThemeProvider';
import CustomeDropDown from '@components/CustomeDropDown';
import { useLookupTimezones } from '@screens/HomeFeed/YourProfile/hooks/useLookupTimezones';
import { getTimezoneString } from '@utils/commonUtils';
import { includes } from 'lodash';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

interface DateMonthComponentTypes {
  selectedTime: string;
  minimumTime: string;
  minimumDate: DateData | null;
  setSelectedTime: (val: string) => void;
  setSelectedTimezoneId: (val: string) => void;
  setTimezoneIdentifier: (val: string) => void;
  selectedTimezoneId: string;
}

const getCurrentTimezoneInfo = () => {
  const ianaTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const offsetMinutes = new Date().getTimezoneOffset();
  const utcOffset = -offsetMinutes / CountInt.count60;
  return { ianaTimeZone, utcOffset };
};

const GameTimeComponent = ({
  setSelectedTime,
  selectedTime,
  minimumTime,
  minimumDate,
  setSelectedTimezoneId,
  setTimezoneIdentifier,
  selectedTimezoneId,
}: DateMonthComponentTypes) => {
  const { theme } = useTheme();
  const styles = createStyle(theme);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isSelectedTime, setIsSelectedTime] = useState<Date>();
  const [allTimeZones, setAllTimeZones] = useState([]);
  const [timezone, setTimezone] = useState<string>('');
  const { lookupTimezone, getTimeZones } = useLookupTimezones();
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );

  useEffect(() => {
    if (!lookupTimezone?.length) {
      getTimeZones();
    }
  }, [lookupTimezone]);

  useEffect(() => {
    const setAllTimeZone = () => {
      const tempTimeZone = lookupTimezone?.map(item => ({
        label: getTimezoneString(item),
        value: getTimezoneString(item),
      }));
      setAllTimeZones(tempTimeZone);
      if (selectedTimezoneId) {
        const selected = lookupTimezone?.find(
          item => item?.id === selectedTimezoneId,
        );
        if (selected) {
          setTimezone(getTimezoneString(selected));
          setSelectedTimezoneId(selected.id);
          setTimezoneIdentifier(selected.iana_tz_identifier);
        }
      } else {
        // Keep as it is commented this line for now.
        // const { ianaTimeZone, utcOffset } = getCurrentTimezoneInfo();
        const matched = lookupTimezone?.find(
          tz => tz.id == userData?.timezone_id
        );
        if (matched) {
          setTimezone(getTimezoneString(matched));
          setSelectedTimezoneId(matched.id);
          setTimezoneIdentifier(matched.iana_tz_identifier);
        }
      }
    };
    if (lookupTimezone?.length) {
      setAllTimeZone();
    }
  }, [lookupTimezone, selectedTimezoneId]);

  const showDatePicker = () => {
    if (selectedTime) {
      const parsed = moment(selectedTime, DateFormat.HH_MM_A).toDate();
      setIsSelectedTime(parsed);
    } else {
      setIsSelectedTime(new Date());
    }
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (time: number) => {
    if (minimumTime && minimumDate) {
      const minTime = moment(minimumTime, DateFormat.HH_MM_A).valueOf();
      if (time < minTime) {
        Alert.alert(
          t('Labels.gameScreen.invalidTime'),
          t('Labels.gameScreen.errorTimes'),
        );
        return;
      }
    }
    setSelectedTime(moment(time).format(DateFormat.HH_MM_A));
    setIsSelectedTime(moment(time).toDate());
    hideDatePicker();
  };

  const handleTimeZone = (val: string) => {
    setTimezone(val);
    if (val) {
      const matched = lookupTimezone?.find(item => includes(val, item.name));
      if (matched) {
        setSelectedTimezoneId(matched.id);
        setTimezoneIdentifier(matched.iana_tz_identifier);
      }
    }
  };

  return (
    <View style={styles.monthSubContainer}>
      <TouchableOpacity
        activeOpacity={Opacity.opacity7}
        onPress={showDatePicker}>
        <View style={[styles.dateTextContainer]}>
          <Text
            content={selectedTime || t('Labels.gameScreen.time')}
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            color={selectedTime ? theme.colors.text : Color.dimGray}
          />
          <ArrowDown color={theme.colors.text} />
        </View>
      </TouchableOpacity>

      <CustomeDropDown
        data={allTimeZones}
        value={timezone}
        setValue={handleTimeZone}
        placeholder={t('Labels.onboarding.timezone')}
        dropDownStyle={styles.dropDownStyle}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.placeholderStyle}
      />
      {isiOS && (
        <CalendarDateSelectModal
          onPressClose={hideDatePicker}
          isVisible={isDatePickerVisible}
          initialDate={moment().toString()}
          isTimeSelect
          selectedTime={handleConfirm}
          mode={CalenderMode.TIME}
          timeValue={isSelectedTime}
        />
      )}

      {isAndroid && (
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          date={isSelectedTime ?? new Date()}
          mode="time"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        />
      )}
    </View>
  );
};
export default GameTimeComponent;
