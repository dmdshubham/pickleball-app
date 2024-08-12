import React, { useState } from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { AvailableTimeList, AvailableTimeSetStatus } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';
import AddAvailability from '../AddTimeAvailability';
import { faL } from '@fortawesome/pro-regular-svg-icons';

const SelectTimeView = () => {
  const [timeList, setTimeList] = useState(AvailableTimeList);
  const [showTimeList, setShowTimeList] = useState(false);
  const [showAvailability, setShowAvailability] = useState(false);
  const handleClose = () => {
    setShowAvailability(false);
  }
  return (
    <View style={styles.container}>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Time}
        listData={AvailableTimeSetStatus}
        plusButtonClick={() => setShowAvailability(true)}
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
       {showAvailability ? <AddAvailability fromAddAvailability={true} handleClose={handleClose} /> : null}
    </View>
  );
};

export default SelectTimeView;
