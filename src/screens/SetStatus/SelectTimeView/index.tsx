import React, { useState } from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { AvailableTimeList } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';

const SelectTimeView = () => {
  const [timeList, setTimeList] = useState(AvailableTimeList);
  const [showTimeList, setShowTimeList] = useState(false);

  return (
    <View style={styles.container}>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Time}
        listData={timeList}
        plusButtonClick={() => { }}
        toggleButtonClick={() => { }}
        viewButtonClick={() => setShowTimeList(true)}
        radioButtonClick={() => { }}
      />
      {showTimeList ?
        <ModalForCourtAndTimeList
          listData={timeList}
          heading={Labels.setStatus.Available_Times}
          handleClose={() => setShowTimeList(false)}
        />
        : null}
    </View>
  );
};

export default SelectTimeView;
