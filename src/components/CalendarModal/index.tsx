import { CrossIcon } from '@assets/images';
import ModalView from '@components/ModalView';
import { Dimension, Opacity } from '@constants/common';
import { View } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { calendarDateStyles, CalendarThemeStyle } from './styles';
import { ANIMATION_TYPE } from '@constants/enum';
import { CalendarDateSelectTypeProps } from './../../types/common';

const CalendarDateSeleteModal = ({
  isVisible,
  onPressClose,
  minDate,
  maxDate,
  markedDates,
  theme,
  onDayPress,
  initialDate,
}: CalendarDateSelectTypeProps) => {
  return (
    <ModalView animationType={ANIMATION_TYPE.FADE} visible={isVisible}>
      <View style={calendarDateStyles.calendarModal}>
        <TouchableOpacity
          style={calendarDateStyles.crossIconbutton}
          activeOpacity={Opacity.opacity7}
          onPress={onPressClose}>
          <CrossIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
        </TouchableOpacity>
        <View style={calendarDateStyles.calendarStyle}>
          <Calendar
            minDate={minDate}
            onDayPress={onDayPress}
            disableMonthChange
            hideExtraDays
            maxDate={maxDate}
            initialDate={initialDate}
            markedDates={markedDates}
            theme={theme ? theme : CalendarThemeStyle}
          />
        </View>
      </View>
    </ModalView>
  );
};

export default CalendarDateSeleteModal;
