import React, { useState } from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { AvailableTimeSetStatus } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';

const SelectTimeView = () => {
  const [timeList, setTimeList] = useState(AvailableTimeSetStatus);

  return (
    <View style={styles.container}>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Time}
        listData={timeList}
        plusButtonClick={() => { }}
        toggleButtonClick={() => { }}
        ViewButtonClick={() => { }}
        radioButtonClick={() => { }}
      />
    </View>
  );
};

export default SelectTimeView;
