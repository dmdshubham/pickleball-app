import React, { useState } from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';
import AddAvailability from '../AddTimeAvailability';
import { useSelector } from 'react-redux';
import { CourtAndTimeListType } from '@enums/ENUM';
import { SetStatusCallbackProps } from '../SelectCourtsTimeView/Types/types';

const SelectTimeView = ({ onTimeSelect }: SetStatusCallbackProps) => {
  const [showTimeList, setShowTimeList] = useState(false);
  const [showAvailability, setShowAvailability] = useState(false);
  const handleClose = () => {
    setShowAvailability(false);
  };
  const { availableData } = useSelector(
    state => state?.reducer?.getAvailableTime,
  );

  const handleEditTime = () => {
    setShowTimeList(false);
    setShowAvailability(true);
  };

  return (
    <View style={styles.container}>
      <SelectCourtsTimeView
        heading={'Labels.setStatus.Select_Time'}
        listData={availableData}
        plusButtonClick={() => setShowAvailability(true)}
        toggleButtonClick={() => {}}
        viewButtonClick={() => setShowTimeList(true)}
        radioButtonClick={() => {}}
        onTimeSelect={onTimeSelect}
        type={CourtAndTimeListType.TIMES}
      />
      {showTimeList ? (
        <ModalForCourtAndTimeList
          listData={availableData}
          heading={'Labels.setStatus.Available_Times'}
          handleClose={() => setShowTimeList(false)}
          handleEdit={() => handleEditTime()}
          type={CourtAndTimeListType.TIMES}
        />
      ) : null}
      {showAvailability ? (
        <AddAvailability fromAddAvailability={true} handleClose={handleClose} />
      ) : null}
    </View>
  );
};

export default SelectTimeView;
