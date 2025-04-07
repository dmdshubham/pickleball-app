import { ArrowDown, CrossIcon } from '@assets/images';
import CalendarDateSelectModal from '@components/CalendarModal';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  DateFormat,
  Dimension,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
} from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import { CalendarGameType, CalenderMode } from '@enums/ENUM';
import { rf } from '@utils/commonUtils';
import { t } from 'i18next';
import moment from 'moment';
import { default as React, useState } from 'react';
import {
  Alert,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { CalendarThemeStyle, styles } from './styles';
import { isAndroid, isiOS } from '@constants/platform';

interface DateMonthComponentTypes {
  selectedDate: DateData | null;
  setSelectedDate: (val: DateData) => void;
  selectedTime: string;
  minimumTime: string;
  minimumDate: DateData | null;
  setSelectedTime: (val: string) => void;
  dateInputStyle?: ViewStyle;
}

const DateTimeComponent = ({
  selectedDate,
  setSelectedDate,
  setSelectedTime,
  selectedTime,
  minimumTime,
  minimumDate,
  dateInputStyle,
}: DateMonthComponentTypes) => {
  const [showCalendar, setShowCalendar] = useState<boolean>(false);

  const maxDate = moment()
    .add(CountInt.count1, CalendarGameType.MONTH)
    .valueOf();
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isSelectedTime, setIsSelectedTime] = useState<Date>();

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

  return (
    <View style={styles.monthSubContainer}>
      <View style={styles.rowCenter}>
        <TouchableOpacity
          style={{ width: Percentages.percent48 }}
          activeOpacity={Opacity.opacity7}
          onPress={() => setShowCalendar(true)}>
          <View style={[styles.dateTextContainer, dateInputStyle]}>
            <Text
              content={
                selectedDate
                  ? moment(selectedDate).format(DateFormat.MMM_DD_YYYY)
                  : 'Labels.gameScreen.Date'
              }
              fontFamily={Fonts.interRegular}
              fontSize={rf(FontSizes.fontMedium1)}
              color={selectedDate ? Color.white : Color.dimGray}
            />
            <ArrowDown />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ width: Percentages.percent48 }}
          activeOpacity={Opacity.opacity7}
          onPress={() => showDatePicker()}>
          <View style={[styles.dateTextContainer]}>
            <Text
              content={selectedTime ? selectedTime : 'Labels.gameScreen.time'}
              fontFamily={Fonts.interRegular}
              fontSize={rf(FontSizes.fontMedium1)}
              color={selectedTime ? Color.white : Color.dimGray}
            />
            <ArrowDown />
          </View>
        </TouchableOpacity>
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

      <ModalView animationType={ANIMATION_TYPE.FADE} visible={showCalendar}>
        <TouchableWithoutFeedback
          accessible={false}
          onPress={() => setShowCalendar(false)}>
          <View style={styles.calendarModal}>
            <TouchableOpacity
              style={styles.crossIconbutton}
              activeOpacity={Opacity.opacity7}
              onPress={() => setShowCalendar(false)}>
              <CrossIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
            </TouchableOpacity>
            <TouchableWithoutFeedback accessible={false}>
              <View style={styles.calendarStyle}>
                <Calendar
                  minDate={moment().valueOf()}
                  onDayPress={(day: DateData) => {
                    setSelectedDate(day?.dateString);
                    setShowCalendar(false);
                  }}
                  disableMonthChange
                  hideExtraDays
                  maxDate={maxDate}
                  initialDate={moment().valueOf()}
                  markedDates={{
                    [selectedDate]: {
                      selected: true,
                      disableTouchEvent: true,
                    },
                  }}
                  theme={CalendarThemeStyle}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </ModalView>
    </View>
  );
};
export default DateTimeComponent;
