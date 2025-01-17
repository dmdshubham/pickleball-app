import { View } from 'react-native';
import Button from '@components/Button';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import globalStyles from '@styles/globalStyles';
import { ButtonRole, Color, Percentages } from '@constants/common';
import { useState } from 'react';
import { styles } from './styles';
import { RenderSelectTimeProps } from '@types/common';
import TimeComponent from '@components/TimeComponent';
import { formatTimeInHHMM, isTimeSame } from '@utils/commonUtils';

const RenderSelectTime = ({
  handleBackPress,
  saveAvailableTime,
}: RenderSelectTimeProps) => {
  const [startTimeValue, setStartTimeValue] = useState(null);
  const [endTimeValue, setEndTimeValue] = useState(null);

  const handleSaveTime = () => {
    const formattedStartTime = formatTimeInHHMM(startTimeValue);
    const formattedEndTime = formatTimeInHHMM(endTimeValue);
    saveAvailableTime(`${formattedStartTime} - ${formattedEndTime}`);
  };
  const checkIsDisabled = () => {
    return isTimeSame(startTimeValue, endTimeValue);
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
            <View>
              <TimeComponent
                selectedTime={startTimeValue}
                setSelectedTime={setStartTimeValue}
                label={'Labels.availability.Start_Time'}
              />
            </View>
            <View>
              <TimeComponent
                selectedTime={endTimeValue}
                setSelectedTime={setEndTimeValue}
                label={'Labels.availability.End_Time'}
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
              disabled={checkIsDisabled()}
              width={Percentages.percent45}
              color={Color.chineseBlack}
              title={'Buttons.SAVE'}
              role={checkIsDisabled() ? ButtonRole.default : ButtonRole.primary}
            />
          </View>
        </View>
      </View>
    </ModalView>
  );
};

export default RenderSelectTime;
