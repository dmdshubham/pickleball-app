import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Length,
  Opacity,
} from '@constants/common';
import { ArrowDown, CrossIcon } from '@assets/images';
import ModalView from '@components/ModalView';
import { ANIMATION_TYPE } from '@constants/enum';
import { Calendar, DateData } from 'react-native-calendars';
import { rf } from '@utils/commonUtils';
import { CalendarThemeStyle, styles } from './styles';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';

interface DateMonthComponentTypes {
  selectedDate: DateData | null;
  setSelectedDate: (val: DateData) => void;
  selectedTime: string;
  setSelectedTime: (val: string) => void;
}

const DateTimeComponent = ({
  selectedDate,
  setSelectedDate,
  setSelectedTime,
  selectedTime,
}: DateMonthComponentTypes) => {
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const today = new Date();
  const maxDate = today.setMonth(today.getMonth() + Length.length1);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = date => {
    setSelectedTime(moment(date).format('hh:mm a'));
    hideDatePicker();
  };

  return (
    <View style={styles.monthSubContainer}>
      <View style={styles.rowCenter}>
        <TouchableOpacity
          activeOpacity={Opacity.opacity7}
          onPress={() => setShowCalendar(true)}>
          <View style={styles.dateTextContainer}>
            <Text
              content={
                selectedDate?.dateString
                  ? selectedDate?.dateString
                  : 'Labels.gameScreen.SelectDate'
              }
              fontFamily={Fonts.workSansMedium}
              fontSize={rf(FontSizes.fontMedium5)}
              color={selectedDate ? Color.white : Color.dimGray}
            />
            <ArrowDown />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={Opacity.opacity7}
          onPress={() => showDatePicker()}>
          <View style={[styles.dateTextContainer, styles.marginLeftLarge2]}>
            <Text
              content={
                selectedTime ? selectedTime : 'Labels.scramble.selectTime'
              }
              fontFamily={Fonts.workSansMedium}
              fontSize={rf(FontSizes.fontMedium5)}
              color={selectedTime ? Color.white : Color.dimGray}
            />
            <ArrowDown />
          </View>
        </TouchableOpacity>
      </View>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="time"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
      <ModalView animationType={ANIMATION_TYPE.FADE} visible={showCalendar}>
        <View style={styles.calendarModal}>
          <TouchableOpacity
            style={styles.crossIconbutton}
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowCalendar(false)}>
            <CrossIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
          </TouchableOpacity>
          <View style={styles.calendarStyle}>
            <Calendar
              minDate={new Date()}
              onDayPress={(day: DateData) => {
                setSelectedDate(day);
                setShowCalendar(false);
              }}
              disableMonthChange
              hideExtraDays
              maxDate={maxDate}
              initialDate={new Date()}
              markedDates={{
                [selectedDate?.dateString]: {
                  selected: true,
                  disableTouchEvent: true,
                },
              }}
              theme={CalendarThemeStyle}
            />
          </View>
        </View>
      </ModalView>
    </View>
  );
};
export default DateTimeComponent;
