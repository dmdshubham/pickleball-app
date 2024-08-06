import React, { useState } from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { AvailableTimeList } from '../../../data/DummyDataList';
import SelectCourtsTimeView from '../SelectCourtsTimeView';
import ModalForCourtAndTimeList from '../ModalForCourtAndTimeList';

const SelectTimeView = () => {
  const [timeList, setTimeList] = useState(AvailableTimeList);
  const [showFavouriteCourts, setShowFavouriteCourts] = useState(false);

  return (
    <View style={styles.container}>
      <SelectCourtsTimeView
        heading={Labels.setStatus.Select_Time}
        listData={timeList}
        plusButtonClick={() => { }}
        toggleButtonClick={() => { }}
        viewButtonClick={() => setShowFavouriteCourts(true)}
        radioButtonClick={() => { }}
      />
      {showFavouriteCourts ? <ModalForCourtAndTimeList listData={timeList} heading={Labels.setStatus.Available_Times}  handleClose={() => setShowFavouriteCourts(false)} /> : null}
    </View>
  );
};

export default SelectTimeView;
