import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color, Dimension, Fonts, FontSizes, Opacity } from '@constants/common';
import { CalendarThemeStyle, styles } from './styles';
import { ArrowDown, CrossIcon } from '@assets/images';
import ModalView from '@components/ModalView';
import { ANIMATION_TYPE } from '@constants/enum';
import { Calendar, DateData, CalendarProps } from 'react-native-calendars';
import { rf } from '@utils/commonUtils';
import moment from 'moment';

interface DateMonthComponentTypes {
  selectedDate: DateData;
  setSelectedDate: (val: DateData) => void;
}

const DateMonthComponent = ({
  selectedDate,
  setSelectedDate,
}: DateMonthComponentTypes) => {
  const [showCalendar, setShowCalendar] = useState<boolean>(false);

  const today = new Date();
  const maxDate = today.setMonth(today.getMonth() + 1);

  return (
    <View style={styles.dateContainer}>
      <View style={styles.monthSubContainer}>
        <Text
          content={'Labels.gameScreen.Date'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
        />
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
              fontSize={rf(FontSizes.fontLarge1)}
              color={selectedDate ? Color.white : Color.dimGray}
            />
            <ArrowDown height={Dimension.xSmall1} width={Dimension.xSmall1} />
          </View>
        </TouchableOpacity>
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
    </View>
  );
};
export default DateMonthComponent;
