import { View } from 'react-native';
import Button from '@components/Button';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import { commonStyles } from '@styles/globalStyles';
import { ButtonRole, Percentages } from '@constants/common';
import { useEffect, useState } from 'react';
import { createStyles } from './styles';
import { RenderSelectTimeProps } from '@types/common';
import TimeComponent from '@components/TimeComponent';
import { formatTimeInHHMM } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import moment from 'moment';
import { isiOS } from '@constants/platform';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

const RenderSelectTime = ({
  handleBackPress,
  saveAvailableTime,
  isStartTime,
  isEndTime,
  startTimeValue,
  setStartTimeValue,
  endTimeValue,
  setEndTimeValue,
}: RenderSelectTimeProps) => {
  const [selectedDate, setSelectedDate] = useState<Date>(moment().toDate());

  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);

  const handleSaveTime = () => {
    const formattedStartTime = startTimeValue
      ? formatTimeInHHMM(startTimeValue)
      : null;
    const formattedEndTime = endTimeValue
      ? formatTimeInHHMM(endTimeValue)
      : null;

    if (startTimeValue && endTimeValue) {
      saveAvailableTime(`${formattedStartTime} - ${formattedEndTime}`);
    }
    handleBackPress();
  };
  useEffect(() => {
    if (!isiOS && endTimeValue) {
      handleSaveTime();
    }
  }, [endTimeValue]);

  const handleConfirm = (time: number, setTimeVal: (time: number) => void) => {
    setTimeVal(time);
  };
  if (isiOS) {
    return (
      <ModalView isSwipable={false}>
        <View style={styles.selectTimeContainer}>
          <View style={styles.selectView}>
            <Text
              content={
                isStartTime
                  ? 'Labels.setStatus.SelectStartTime'
                  : 'Labels.setStatus.SelectEndTime'
              }
              style={[globalStyles.primaryText, globalStyles.marginBottom16]}
            />
            <View style={styles.selectSubContainer}>
              {isStartTime ? (
                <View>
                  <TimeComponent
                    selectedTime={startTimeValue}
                    setSelectedTime={setStartTimeValue}
                    fromAvailability={true}
                    selectedDate={selectedDate}
                    setTime={setStartTimeValue}
                  />
                </View>
              ) : null}
              {isEndTime ? (
                <View>
                  <TimeComponent
                    selectedTime={endTimeValue}
                    setSelectedTime={setEndTimeValue}
                    fromAvailability={true}
                    selectedDate={selectedDate}
                    setTime={setEndTimeValue}
                  />
                </View>
              ) : null}
            </View>
            <View style={styles.btnLogin}>
              <Button
                onPress={handleBackPress}
                width={Percentages.percent45}
                title={'Buttons.CANCEL'}
                role={ButtonRole.transparentContainerYellow}
                color={theme.colors.text}
              />
              <TextWrapper style={styles.spacing16} />
              <Button
                onPress={handleSaveTime}
                width={Percentages.percent45}
                color={theme.colors.textActive}
                title={'Buttons.SAVE'}
                role={ButtonRole.primary}
              />
            </View>
          </View>
        </View>
      </ModalView>
    );
  } else {
    return (
      <View style={styles.selectSubContainer}>
        {isStartTime ? (
          <View>
            <DateTimePickerModal
              isVisible={true}
              mode="time"
              onConfirm={time => handleConfirm(time, setStartTimeValue)}
              onCancel={handleBackPress}
            />
          </View>
        ) : null}
        {isEndTime ? (
          <View>
            <DateTimePickerModal
              isVisible={true}
              mode="time"
              onConfirm={time => handleConfirm(time, setEndTimeValue)}
              onCancel={handleBackPress}
            />
          </View>
        ) : null}
      </View>
    );
  }
};

export default RenderSelectTime;
