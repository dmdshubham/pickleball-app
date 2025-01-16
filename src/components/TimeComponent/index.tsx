import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color, DateFormat, Dimension, Fonts, FontSizes, Opacity } from '@constants/common';
import { ArrowDown } from '@assets/images';
import { styles } from './styles';
import TimePickerModal from 'react-native-modal-datetime-picker';
import moment, { Moment } from 'moment';
import { rf } from '@utils/commonUtils';
interface TimeComponentProps {
  selectedTime: string | null; 
  setSelectedTime: (val: Moment) => void; 
  label: string;
} 
const TimeComponent = ({ selectedTime, setSelectedTime, label }: TimeComponentProps) => {
  const [isDatePickerVisible, setDatePickerVisibility] = useState<boolean>(false);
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

  moment.locale('en');

  return (
    <View style={styles.monthSubContainer}>
      <View style={styles.rowCenter}>
        <TouchableOpacity
          activeOpacity={Opacity.opacity7}
          onPress={showDatePicker}
        >
          <View style={[styles.dateTextContainer]}>
            <Text
              content={
                selectedTime
                  ? moment(selectedTime).local().format(DateFormat.HH_MM_A)
                  : label
              }
              fontFamily={Fonts.workSansMedium}
              fontSize={rf(FontSizes.fontLarge1)}
              color={selectedTime ? Color.white : Color.dimGray}
            />
            <ArrowDown height={Dimension.xSmall1} width={Dimension.xSmall1} />
          </View>
        </TouchableOpacity>
      </View>
      <TimePickerModal
        isVisible={isDatePickerVisible}
        mode="time"
        date={selectedTime ? moment(selectedTime).toDate() : new Date()}
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
        is24Hour={false}
      />
    </View>
  );
};

export default TimeComponent;
