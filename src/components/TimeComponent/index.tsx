import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color, DateFormat, Dimension, Fonts, FontSizes, Opacity, UnitOfTime } from '@constants/common';
import { ArrowDown } from '@assets/images';
import { styles } from './styles';
import TimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import { rf } from '@utils/commonUtils';

interface TimeComponentProps {
  selectedTime: string | null;
  setSelectedTime: (val: moment.Moment) => void;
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
    const formattedTime = moment(date);
    setSelectedTime(formattedTime);
    hideDatePicker();
  };
  return (
    <View style={styles.monthSubContainer}>
      <View style={styles.rowCenter}>
        <TouchableOpacity
          activeOpacity={Opacity.opacity7}
          onPress={showDatePicker}>
          <View style={[styles.dateTextContainer]}>
            <Text
              content={selectedTime ? moment(selectedTime).format(DateFormat.HH_MM_A) : label}
              fontFamily={Fonts.workSansMedium}
              fontSize={rf(FontSizes.fontLarge1)}
              color={selectedTime ? Color.white : Color.dimGray}
            />
            <ArrowDown height={Dimension.xSmall1} width={Dimension.xSmall1}/>
          </View>
        </TouchableOpacity>
      </View>
      <TimePickerModal
        isVisible={isDatePickerVisible}
        mode={UnitOfTime.time}
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
    </View>
  );
};

export default TimeComponent;
