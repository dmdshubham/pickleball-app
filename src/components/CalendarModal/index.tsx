import { Fragment, useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import moment from 'moment';
import { Calendar, DateData } from 'react-native-calendars';
import { t } from 'i18next';
import TimePicker from '@react-native-community/datetimepicker';
import { CrossIcon } from '@assets/images';
import ModalView from '@components/ModalView';
import {
  Alignment,
  ButtonRole,
  Color,
  Dimension,
  FlexDirection,
  FontSizes,
  Opacity,
  Percentages,
  PickerDisplayEnum,
  PickerModeEnum,
  Spacing,
  Timeout,
  TimePickerButtonEnum,
} from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import { isAndroid, isiOS } from '@constants/platform';
import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import { CalendarDateSelectTypeProps } from './../../types/common';
import { createStyles, CalendarThemeStyle } from './styles';
import { CalenderMode, Themes } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import Button from '@components/Button';
import globalStyles from '@styles/globalStyles';

const CalendarDateSelectModal = ({
  isVisible,
  onPressClose,
  minDate,
  maxDate,
  markedDates,
  theme: propTheme,
  onDayPress,
  initialDate,
  isTimeSelect,
  selectedTime,
  mode,
  timeValue,
  isShowCloseIcon,
}: CalendarDateSelectTypeProps) => {
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(moment().toDate());
  const [time, setTime] = useState<number>(moment().valueOf());
  const hideCalendarView = useRef<boolean>(false);
  const { theme } = useTheme();
  const calendarDateStyles = createStyles(theme);
  useEffect(() => {
    if (isiOS) {
      setTime(moment(selectedDate).valueOf());
    }
  }, [selectedDate]);

  useEffect(() => {
    if (mode === CalenderMode.TIME) {
      setShowTimePicker(true);
      if (isAndroid) {
        hideCalendarView.current = true;
      }
    } else {
      setShowTimePicker(false);
    }
  }, [mode, isVisible]);

  useEffect(() => {
    if (timeValue) {
      setSelectedDate(timeValue);
    }
  }, [timeValue, isVisible]);

  const _handleConfirmButton = (timeStamp?: number) => {
    if (timeStamp) {
      selectedTime && selectedTime(timeStamp);
      onPressClose();
      setTimeout(() => {
        setShowTimePicker(false);
      }, Timeout.timeout200);
    }
  };
  return (
    <ModalView animationType={ANIMATION_TYPE.FADE} visible={isVisible}>
      <TouchableWithoutFeedback
        accessible={false}
        onPress={() => {
          onPressClose();
          setShowTimePicker(false);
        }}>
        <View
          style={[
            calendarDateStyles.calendarModal,
            isAndroid &&
              isTimeSelect &&
              calendarDateStyles.calendarModalBackground,
          ]}>
          <TouchableWithoutFeedback accessible={false}>
            <View>
              {!hideCalendarView.current && (
                <Fragment>
                  {isShowCloseIcon ? (
                    <TouchableOpacity
                      style={calendarDateStyles.crossIconbutton}
                      activeOpacity={Opacity.opacity7}
                      onPress={() => {
                        if (onPressClose) {
                          onPressClose();
                          setTimeout(() => {
                            setShowTimePicker(false);
                          }, Timeout.timeout200);
                        }
                      }}>
                      <CrossIcon
                        height={Dimension.xSmall1}
                        width={Dimension.xSmall1}
                        color={theme.colors.iconColor}
                      />
                    </TouchableOpacity>
                  ) : null}
                  <View style={calendarDateStyles.calendarStyle}>
                    {!showTimePicker && mode !== CalenderMode.TIME && (
                      <Calendar
                        minDate={minDate}
                        onDayPress={(date: DateData) => {
                          if (onDayPress) {
                            onDayPress(date);
                          }
                          if (isTimeSelect) {
                            setShowTimePicker(true);
                            setSelectedDate(moment(date.timestamp).toDate());
                            hideCalendarView.current = isiOS ? false : true;
                          }
                        }}
                        disableMonthChange
                        hideExtraDays
                        maxDate={maxDate}
                        initialDate={initialDate}
                        markedDates={markedDates}
                        theme={
                          propTheme ? propTheme : CalendarThemeStyle(theme)
                        }
                      />
                    )}
                    {isiOS && isTimeSelect && showTimePicker ? (
                      <Fragment>
                        <TimePicker
                          mode={PickerModeEnum.time}
                          onChange={val => setTime(val.nativeEvent.timestamp)}
                          value={selectedDate}
                          display={PickerDisplayEnum.spinner}
                          themeVariant={Themes.LIGHT}
                        />
                        <View
                          style={{
                            justifyContent: Alignment.center,
                            flexDirection: FlexDirection.row,
                            paddingBottom: Spacing.large3,
                          }}>
                          <Button
                            width={Percentages.percent40}
                            title={'Buttons.CANCEL'}
                            role={ButtonRole.transparentContainerYellow}
                            color={theme.colors.text}
                            onPress={() => {
                              if (onPressClose) {
                                onPressClose();
                                setTimeout(() => {
                                  setShowTimePicker(false);
                                }, Timeout.timeout200);
                              }
                            }}
                            style={globalStyles.marginRight12}
                          />
                          <Button
                            width={Percentages.percent40}
                            color={Color.chineseBlack}
                            title={'Buttons.SAVE'}
                            role={ButtonRole.primary}
                            onPress={() => _handleConfirmButton(time)}
                          />
                        </View>
                      </Fragment>
                    ) : null}
                  </View>
                </Fragment>
              )}
              {isAndroid && isTimeSelect && showTimePicker ? (
                <TimePicker
                  mode={PickerModeEnum.time}
                  onChange={val => {
                    if (val?.type === TimePickerButtonEnum.dismissed) {
                      hideCalendarView.current = false;
                      onPressClose();
                      setTimeout(() => {
                        setShowTimePicker(false);
                      }, Timeout.timeout200);
                    }
                    if (val?.type === TimePickerButtonEnum.set) {
                      setTime(val.nativeEvent.timestamp);
                      _handleConfirmButton(val.nativeEvent.timestamp);
                      hideCalendarView.current = false;
                    }
                  }}
                  value={selectedDate}
                  display={PickerDisplayEnum.clock}
                  positiveButton={{
                    label: t('Buttons.CONFIRM'),
                  }}
                />
              ) : null}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </ModalView>
  );
};

export default CalendarDateSelectModal;
