import { View } from 'react-native';
import Button from '@components/Button';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import globalStyles from '@styles/globalStyles';
import TimePicker from '@components/TimePicker';
import { ButtonRole, Color, Percentages } from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import { useMemo, useState } from 'react';
import { styles } from './styles';
import { RenderSelectTimeProps } from '@types/common';

const MILLISECONDS_PER_MINUTE = 60 * 1000;
const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;
const MILLISECONDS_PER_DAY = 24 * MILLISECONDS_PER_HOUR;

const RenderSelectTime = ({
  handleBackPress,
  saveAvailableTime,
}: RenderSelectTimeProps) => {
  const [startTimeValue, setStartTimeValue] = useState(
    Date.now() % MILLISECONDS_PER_DAY,
  );
  const [endTimeValue, setEndTimeValue] = useState(
    Date.now() % MILLISECONDS_PER_DAY,
  );

  const wheelProps = {
    wheelHeight: 90,
    itemHeight: 32,
  };
  const [startHour, startMin] = useMemo(() => {
    return [
      Math.floor(startTimeValue / MILLISECONDS_PER_HOUR),
      Math.floor(
        (startTimeValue % MILLISECONDS_PER_HOUR) / MILLISECONDS_PER_MINUTE,
      ),
      Math.floor((startTimeValue % MILLISECONDS_PER_MINUTE) / 1000),
    ];
  }, [startTimeValue]);
  const [endHour, endMin] = useMemo(() => {
    return [
      Math.floor(endTimeValue / MILLISECONDS_PER_HOUR),
      Math.floor(
        (endTimeValue % MILLISECONDS_PER_HOUR) / MILLISECONDS_PER_MINUTE,
      ),
      Math.floor((endTimeValue % MILLISECONDS_PER_MINUTE) / 1000),
    ];
  }, [endTimeValue]);

  const handleSaveTime = () => {
    const startTime = `${startHour < 10 ? '0' : ''}${startHour}:${
      startMin < 10 ? '0' : ''
    }${startMin}`;
    const endTime = `${endHour < 10 ? '0' : ''}${endHour}:${
      endMin < 10 ? '0' : ''
    }${endMin}`;
    saveAvailableTime(`${startTime} - ${endTime}`);
  };
  return (
    <ModalView isSwipable={false}>
      <View style={styles.selectTimeContainer}>
        <View style={styles.selectView}>
          <Text
            content={'Labels.availability.Select_Times'}
            style={[globalStyles.primaryText, globalStyles.marginBottom16]}
          />
          <View style={styles.selectSubContainer}>
            <View style={styles.selectSubView}>
              <Text
                content={'Labels.availability.Start_Time'}
                style={globalStyles.header2}
              />
              <TimePicker
                value={startTimeValue}
                wheelProps={wheelProps}
                textStyle={styles.textStyle}
                onChange={newValue => setStartTimeValue(newValue)}
              />
            </View>
            <View style={styles.selectSubView}>
              <Text
                content={'Labels.availability.End_Time'}
                style={globalStyles.header2}
              />

              <TimePicker
                value={endTimeValue}
                wheelProps={wheelProps}
                textStyle={styles.textStyle}
                onChange={newValue => setEndTimeValue(newValue)}
              />
            </View>
          </View>
          <View style={styles.btnLogin}>
            <Button
              onPress={handleBackPress}
              width={Percentages.percent45}
              title={'Buttons.CANCEL'}
              role={ButtonRole.transparentContainerYellow}
              color={Color.white}
            />
            <TextWrapper style={styles.spacing16} />
            <Button
              onPress={handleSaveTime}
              width={Percentages.percent45}
              color={Color.chineseBlack}
              title={'Buttons.SAVE'}
              role={ButtonRole.primary}
            />
          </View>
        </View>
      </View>
    </ModalView>
  );
};

export default RenderSelectTime;
