import { ArrowDown, CrossIcon } from '@assets/images';
import CalendarDateSelectModal from '@components/CalendarModal';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import {
  Color,
  DateFormat,
  Dimension,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
} from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import { CalenderMode } from '@enums/ENUM';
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
import { CalendarThemeStyle, createStyles } from './styles';
import { isAndroid, isiOS } from '@constants/platform';
import { useTheme } from '@styles/theme/ThemeProvider';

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

const TimePicker = ({
  selectedDate,
  setSelectedDate,
  setSelectedTime,
  selectedTime,
  minimumTime,
  minimumDate,
  maxDate,
  isShowCloseIcon = true,
}: DateMonthComponentTypes) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [showCalendar, setShowCalendar] = useState<boolean>(false);

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isSelectedTime, setIsSelectedTime] = useState<Date>(
    new Date(selectedTime).getTime(),
  );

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
          style={{ width: Percentages.hundred }}
          activeOpacity={Opacity.opacity7}
          onPress={() => showDatePicker()}>
          <View style={[styles.dateTextContainer]}>
            <Text
              content={selectedTime ? selectedTime : 'Labels.scramble.select'}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontMedium1}
              color={
                selectedTime
                  ? theme?.dark
                    ? Color.white
                    : Color.black
                  : Color.dimGray
              }
            />
            <ArrowDown color={Color.dimGray} />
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
          isShowCloseIcon={isShowCloseIcon}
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
export default TimePicker;
